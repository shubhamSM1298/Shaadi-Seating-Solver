"""Garam Baithak API (FastAPI): wraps the seating solver, the late-RSVP repair
and the wedding generator so the floor-plan UI can drive them.

Runs two ways with the same code:
  local   uvicorn app:app --reload --port 8000        (state kept in memory)
  AWS     Lambda container image, handler app.handler  (state kept in DynamoDB)

Lambda forgets everything between requests, so each request first loads the
session from the store and each change is saved back. The wedding itself is not
stored: it is rebuilt from its seed by the generator (which is deterministic).

Environment variables (all optional locally):
  GB_TABLE            DynamoDB table name. Unset = keep state in memory.
  GB_WORK_DIR         where generated weddings are written (Lambda: /tmp/wedding)
  GB_SOLVER_DIR       folder holding generate_data.py, seating_solver.py, repair_rsvp.py
  GB_DATA_DIR         the default wedding (default: <solver>/data)
  GB_ALLOWED_ORIGINS  comma-separated list for CORS (default: *)
"""
import base64
import copy
import csv
import json
import logging
import os
import random
import subprocess
import sys
import threading
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

logging.basicConfig(
    level=os.environ.get("LOG_LEVEL", "INFO"),
    format='{"ts":"%(asctime)s","level":"%(levelname)s","logger":"%(name)s","msg":"%(message)s"}',
)
logger = logging.getLogger("event-seating-studio")

ROOT = Path(__file__).resolve().parent.parent
SOLVER_DIR = Path(os.environ.get("GB_SOLVER_DIR") or ROOT / "solver")
sys.path.insert(0, str(SOLVER_DIR))

import repair_rsvp as rr  # noqa: E402
import seating_solver as ss  # noqa: E402
import engine as opt_engine  # noqa: E402
import aws_services  # noqa: E402
import registration as reg_mod  # noqa: E402

DEFAULT_DATA_DIR = Path(os.environ.get("GB_DATA_DIR") or SOLVER_DIR / "data")
WORK_DIR = Path(os.environ.get("GB_WORK_DIR") or DEFAULT_DATA_DIR)
MAX_VERSIONS_KEPT = 25      # keeps the DynamoDB item far below its 400 KB limit


def _now():
    return time.strftime("%Y-%m-%dT%H:%M:%S")


def _flag(value):
    return str(value).strip().lower() == "true"


# ---------------------------------------------------------------- storage
class MemoryStore:
    """Local development: the session lives in this process."""
    kind = "memory"

    def __init__(self):
        self._blob = None

    def get(self):
        return json.loads(self._blob) if self._blob else None

    def put(self, data):
        self._blob = json.dumps(data)


class DynamoStore:
    """AWS DynamoDB partitioned multi-item store.

    Splits application state across logical partition keys so individual records
    stay far below DynamoDB's 400 KB item limit:
      - session#state     (hall config, versions, late families, office state)
      - concert#tickets   (tickets, pending proposal, change history)
      - reg#wedding       (wedding registration config & guest records)
      - reg#office        (office registration config & guest records)
      - reg#concert       (concert registration config & guest records)
      - reg#banquet       (banquet registration config & guest records)
      - reg#templates     (saved reusable registration templates)
    Includes automatic backwards-compatible read fallback from legacy `wedding#current`.
    """
    kind = "dynamodb"
    LEGACY_KEY = {"pk": "wedding#current"}
    PARTITIONS = (
        "session#state",
        "concert#tickets",
        "reg#wedding",
        "reg#office",
        "reg#concert",
        "reg#banquet",
        "reg#templates",
    )

    def __init__(self, table_name, table_resource=None):
        if table_resource is None:
            import boto3  # already present in the Lambda Python image
            table_resource = boto3.resource("dynamodb").Table(table_name)
        self.table = table_resource

    def _get_part(self, pk):
        item = self.table.get_item(Key={"pk": pk}).get("Item")
        return json.loads(item["blob"]) if item and "blob" in item else None

    def _put_part(self, pk, payload):
        self.table.put_item(Item={"pk": pk, "blob": json.dumps(payload), "updated": _now()})

    def get(self):
        state = self._get_part("session#state")
        if state is None:
            # Backwards compatibility for tables created before partitioning
            legacy = self.table.get_item(Key=self.LEGACY_KEY).get("Item")
            return json.loads(legacy["blob"]) if legacy and "blob" in legacy else None

        concert = self._get_part("concert#tickets") or {}
        state.update(concert)

        reg_configs = {}
        reg_guests = {}
        has_reg = False
        for th in ("wedding", "office", "concert", "banquet"):
            part = self._get_part(f"reg#{th}")
            if part is not None:
                has_reg = True
                if "config" in part:
                    reg_configs[th] = part["config"]
                reg_guests[th] = part.get("guests", [])
        templates = self._get_part("reg#templates")
        if has_reg or templates is not None:
            state["registration"] = {
                "configs": reg_configs,
                "guests": reg_guests,
                "templates": templates or [],
            }
        return state

    def put(self, data):
        session_blob = {
            "config": data.get("config"),
            "versions": data.get("versions", []),
            "late_families": data.get("late_families", []),
            "late_unit_info": data.get("late_unit_info", {}),
            "reg_families": data.get("reg_families", []),
            "reg_unit_info": data.get("reg_unit_info", {}),
            "default_late_used": data.get("default_late_used", False),
            "office_categories": data.get("office_categories", {}),
            "office_late_ids": data.get("office_late_ids", []),
            "office_pending_proposal": data.get("office_pending_proposal"),
            "office_change_history": data.get("office_change_history", []),
            "custom_layouts": data.get("custom_layouts", []),
            "custom_geometry": data.get("custom_geometry"),
            "active_theme": data.get("active_theme", "wedding"),
            "theme_states": data.get("theme_states", {}),
            "theme_cleared": data.get("theme_cleared", False),
        }
        self._put_part("session#state", session_blob)

        concert_blob = {
            "concert_tickets": data.get("concert_tickets"),
            "concert_pending_proposal": data.get("concert_pending_proposal"),
            "concert_change_history": data.get("concert_change_history", []),
            "concert_section_layout": data.get("concert_section_layout"),
        }
        self._put_part("concert#tickets", concert_blob)

        reg = data.get("registration")
        if reg:
            for th in ("wedding", "office", "concert", "banquet"):
                if th in reg.get("configs", {}) or th in reg.get("guests", {}):
                    self._put_part(f"reg#{th}", {
                        "config": reg.get("configs", {}).get(th),
                        "guests": reg.get("guests", {}).get(th, []),
                    })
            self._put_part("reg#templates", reg.get("templates", []))


def make_store():
    table = os.environ.get("GB_TABLE")
    return DynamoStore(table) if table else MemoryStore()


STORE = make_store()


# ---------------------------------------------------------------- wedding files
def prepare_work_dir(cfg):
    """Make sure WORK_DIR holds the wedding described by cfg (regenerating it from the seed if not)."""
    marker = WORK_DIR / ".config.json"
    try:
        if marker.is_file() and (WORK_DIR / "guests.csv").is_file() and json.loads(marker.read_text()) == cfg:
            return WORK_DIR
    except (OSError, ValueError):
        pass
    WORK_DIR.mkdir(parents=True, exist_ok=True)
    cmd = [sys.executable, str(SOLVER_DIR / "generate_data.py"), "--out", str(WORK_DIR), "--seed", str(cfg["seed"])]
    if cfg.get("hall"):
        cmd += ["--hall", cfg["hall"]]
    if cfg.get("attending") is not None:
        cmd += ["--attending", str(cfg["attending"])]
    if cfg.get("tables") is not None:
        cmd += ["--tables", str(cfg["tables"])]
    if cfg.get("seats_per_table") is not None:
        cmd += ["--seats-per-table", str(cfg["seats_per_table"])]
    if cfg.get("width") is not None:
        cmd += ["--width", str(cfg["width"])]
    if cfg.get("height") is not None:
        cmd += ["--height", str(cfg["height"])]
    if cfg.get("arrangement"):
        cmd += ["--arrangement", str(cfg["arrangement"])]
    done = subprocess.run(cmd, capture_output=True, text=True)
    if done.returncode != 0:
        raise HTTPException(500, f"Generator failed: {done.stderr[-300:]}")
    (WORK_DIR / "plan.json").unlink(missing_ok=True)       # a saved plan belongs to the old wedding
    marker.write_text(json.dumps(cfg))
    return WORK_DIR


# ---------------------------------------------------------------- state
class State:
    def __init__(self):
        self.lock = threading.RLock()
        self._static_key = None
        self.config = None
        self.data_dir = DEFAULT_DATA_DIR
        self.base_unit_info = {}
        self.active_theme = "wedding"
        self.theme_states = {}
        self.theme_cleared = False
        self.clear_dynamic()

    # -- the wedding itself (read from files, never stored in DynamoDB)
    def load_static(self, data_dir):
        self.data_dir = Path(data_dir)
        self.families, self.tables, self.constraints = ss.load_data(str(data_dir))
        with open(self.data_dir / "guests.csv", newline="") as f:
            guest_rows = list(csv.DictReader(f))
        with open(self.data_dir / "floor_layout.json") as f:
            self.layout = json.load(f)
        with open(self.data_dir / "meta.json") as f:
            self.meta = json.load(f)
        with open(self.data_dir / "late_rsvp.json") as f:
            self.late_default = json.load(f)
        self.base_unit_info = {}
        for g in guest_rows:
            u = self.base_unit_info.setdefault(
                g["family_id"], {"type": g["group_type"], "side": g["side"], "vip": False, "members": []}
            )
            is_vip = _flag(g.get("vip", ""))
            if is_vip:
                u["vip"] = True
            u["members"].append({
                "guest_id": g["guest_id"], "name": g["name"], "age": int(g["age"]),
                "elderly": _flag(g["elderly"]), "wheelchair": _flag(g["wheelchair"]),
                "role": g.get("role") or ("grandparent" if _flag(g["elderly"]) else ("friend" if g["group_type"] == "friends" else ("child" if int(g["age"]) < 18 else "relative"))),
                "vip": is_vip,
            })

    def ensure_static(self, cfg):
        key = json.dumps(cfg, sort_keys=True)
        if key == self._static_key:
            return
        self.load_static(DEFAULT_DATA_DIR if cfg is None else prepare_work_dir(cfg))
        self._static_key = key

    # -- per-theme isolation snapshots (wedding / office / banquet; concert is already separate)
    @staticmethod
    def _norm_theme(raw):
        t = (raw or "wedding").strip().lower()
        if t == "corporate":
            return "office"
        if t == "festive":
            return "banquet"
        return t if t in ("wedding", "office", "concert", "banquet") else "wedding"

    def _capture_snapshot(self):
        return {
            "config": copy.deepcopy(self.config),
            "theme_cleared": bool(self.theme_cleared),
            "versions": copy.deepcopy(self.versions),
            "late_families": copy.deepcopy(self.late_families),
            "late_unit_info": {f["id"]: copy.deepcopy(self.unit_info[f["id"]]) for f in self.late_families if f["id"] in self.unit_info},
            "reg_families": copy.deepcopy(getattr(self, "reg_families", [])),
            "reg_unit_info": copy.deepcopy(getattr(self, "reg_unit_info", {})),
            "default_late_used": bool(self.default_late_used),
            "office_categories": copy.deepcopy(self.office_categories),
            "office_late_ids": list(self.office_late_ids),
            "office_pending_proposal": copy.deepcopy(self.office_pending_proposal),
            "office_change_history": copy.deepcopy(self.office_change_history[-30:]),
            "custom_geometry": copy.deepcopy(self.custom_geometry),
        }

    def _apply_snapshot(self, snap):
        cfg = snap.get("config")
        self.ensure_static(cfg)
        self.config = copy.deepcopy(cfg)
        self.theme_cleared = bool(snap.get("theme_cleared", False))
        self.versions = copy.deepcopy(snap.get("versions", []))
        self.late_families = copy.deepcopy(snap.get("late_families", []))
        self.default_late_used = bool(snap.get("default_late_used", False))
        self.office_categories = copy.deepcopy(snap.get("office_categories", {}))
        self.office_late_ids = list(snap.get("office_late_ids", []))
        self.office_pending_proposal = copy.deepcopy(snap.get("office_pending_proposal", None))
        self.office_change_history = copy.deepcopy(snap.get("office_change_history", []))
        self.custom_geometry = copy.deepcopy(snap.get("custom_geometry", None))
        if self.custom_geometry and self.custom_geometry.get("tables"):
            self.tables = list(self.custom_geometry["tables"])
            self.layout = {
                **self.layout,
                "hall": {
                    **self.layout["hall"],
                    "width": self.custom_geometry["width"],
                    "height": self.custom_geometry["height"],
                },
            }
        self.unit_info = dict(self.base_unit_info)
        self.unit_info.update(copy.deepcopy(snap.get("late_unit_info", {})))
        # Restore any guests synced from Registration Studio for this theme
        self.reg_families = copy.deepcopy(snap.get("reg_families", []))
        self.reg_unit_info = copy.deepcopy(snap.get("reg_unit_info", {}))
        self.unit_info.update(self.reg_unit_info)

    def switch_theme(self, target_raw):
        target = self._norm_theme(target_raw)
        cur = self._norm_theme(self.active_theme)
        if cur != "concert":
            self.theme_states[cur] = self._capture_snapshot()
        self.active_theme = target
        if target != "concert":
            if target in self.theme_states:
                self._apply_snapshot(self.theme_states[target])
            else:
                # Fresh isolated snapshot for an unvisited theme (0 leaked guests/plans from other themes)
                fresh = {
                    "config": None,
                    "theme_cleared": True,
                    "versions": [],
                    "late_families": [],
                    "late_unit_info": {},
                    "default_late_used": False,
                    "office_categories": {},
                    "office_late_ids": [],
                    "office_pending_proposal": None,
                    "office_change_history": [],
                    "custom_geometry": None,
                }
                self.theme_states[target] = fresh
                self._apply_snapshot(fresh)

    def clear_theme_only(self, target_raw=None, clear_guests=True):
        target = self._norm_theme(target_raw or self.active_theme)
        if target == "concert":
            self.concert_tickets = []
            self.concert_pending_proposal = None
            self.concert_change_history = []
            if self.registration and isinstance(self.registration.get("guests"), dict):
                self.registration["guests"]["concert"] = []
            return
        # Save current active theme first if clearing a different theme
        if target != self._norm_theme(self.active_theme) and self._norm_theme(self.active_theme) != "concert":
            self.theme_states[self._norm_theme(self.active_theme)] = self._capture_snapshot()
        empty_snap = {
            "config": copy.deepcopy(self.config) if target == self._norm_theme(self.active_theme) else (self.theme_states.get(target, {}).get("config")),
            "theme_cleared": bool(clear_guests),
            "versions": [],
            "late_families": [],
            "late_unit_info": {},
            "reg_families": [],
            "reg_unit_info": {},
            "default_late_used": False,
            "office_categories": {},
            "office_late_ids": [],
            "office_pending_proposal": None,
            "office_change_history": [],
            "custom_geometry": copy.deepcopy(self.custom_geometry) if target == self._norm_theme(self.active_theme) else (self.theme_states.get(target, {}).get("custom_geometry")),
        }
        self.theme_states[target] = empty_snap
        if target == self._norm_theme(self.active_theme):
            self._apply_snapshot(empty_snap)
        if self.registration and isinstance(self.registration.get("guests"), dict) and target in self.registration["guests"]:
            self.registration["guests"][target] = []

    # -- the session (plan history and late guests, saved in the store)
    def clear_dynamic(self):
        self.theme_cleared = False
        self.late_families = []      # accepted late RSVP units, in order
        self.reg_families = []       # guests synced from Registration Studio
        self.reg_unit_info = {}
        self.versions = []           # plan history, newest last
        self.default_late_used = False
        self.office_categories = {}  # unit_id -> corporate category key (Office mode only)
        self.office_late_ids = []    # unit_ids that confirmed late (status, NOT category)
        self.office_pending_proposal = None
        self.office_change_history = []
        self.concert_tickets = None  # independent Concert payment-based ticket list
        self.concert_pending_proposal = None
        self.concert_change_history = []
        self.concert_section_layout = None
        self.custom_layouts = []
        self.custom_geometry = None
        self.registration = None
        self.theme_states = {}
        self.unit_info = dict(self.base_unit_info)

    def sync(self):
        """Load the latest session from the store (every request starts here)."""
        dyn = STORE.get() or {}
        cfg = dyn.get("config")
        self.ensure_static(cfg)
        self.config = cfg
        self.versions = dyn.get("versions", [])
        self.late_families = dyn.get("late_families", [])
        self.default_late_used = dyn.get("default_late_used", False)
        self.office_categories = dyn.get("office_categories", {})
        self.office_late_ids = dyn.get("office_late_ids", [])
        self.office_pending_proposal = dyn.get("office_pending_proposal", None)
        self.office_change_history = dyn.get("office_change_history", [])
        self.concert_tickets = dyn.get("concert_tickets", None)
        self.concert_pending_proposal = dyn.get("concert_pending_proposal", None)
        self.concert_change_history = dyn.get("concert_change_history", [])
        self.concert_section_layout = dyn.get("concert_section_layout", None)
        self.custom_layouts = dyn.get("custom_layouts", [])
        self.custom_geometry = dyn.get("custom_geometry", None)
        if self.custom_geometry and self.custom_geometry.get("tables"):
            self.tables = list(self.custom_geometry["tables"])
            self.layout = {
                **self.layout,
                "hall": {
                    **self.layout["hall"],
                    "width": self.custom_geometry["width"],
                    "height": self.custom_geometry["height"],
                },
            }
        self.active_theme = self._norm_theme(dyn.get("active_theme", "wedding"))
        self.theme_states = dyn.get("theme_states", {})
        self.theme_cleared = bool(dyn.get("theme_cleared", False))
        self.registration = dyn.get("registration", None)
        self.reg_families = copy.deepcopy(dyn.get("reg_families", []))
        self.reg_unit_info = copy.deepcopy(dyn.get("reg_unit_info", {}))
        self.unit_info = dict(self.base_unit_info)
        self.unit_info.update(dyn.get("late_unit_info", {}))
        self.unit_info.update(self.reg_unit_info)

    def persist(self):
        self.versions = self.versions[-MAX_VERSIONS_KEPT:]
        cur = self._norm_theme(self.active_theme)
        if cur != "concert":
            self.theme_states[cur] = self._capture_snapshot()
        STORE.put({
            "active_theme": self.active_theme,
            "theme_states": self.theme_states,
            "theme_cleared": self.theme_cleared,
            "config": self.config,
            "versions": self.versions,
            "late_families": self.late_families,
            "late_unit_info": {f["id"]: self.unit_info[f["id"]] for f in self.late_families if f["id"] in self.unit_info},
            "reg_families": getattr(self, "reg_families", []),
            "reg_unit_info": getattr(self, "reg_unit_info", {}),
            "default_late_used": self.default_late_used,
            "office_categories": self.office_categories,
            "office_late_ids": self.office_late_ids,
            "office_pending_proposal": self.office_pending_proposal,
            "office_change_history": self.office_change_history[-30:],
            "concert_tickets": self.concert_tickets,
            "concert_pending_proposal": self.concert_pending_proposal,
            "concert_change_history": self.concert_change_history[-30:],
            "concert_section_layout": self.concert_section_layout,
            "custom_layouts": self.custom_layouts[-20:],
            "custom_geometry": self.custom_geometry,
            "registration": self.registration,
        })

    # -- helpers
    def current_families(self):
        base = [] if self.theme_cleared else self.families
        reg_f = list(getattr(self, "reg_families", []))
        count = self.versions[-1]["late_count"] if self.versions else 0
        return base + reg_f + self.late_families[:count]

    def unit_payload(self, fam):
        info = self.unit_info[fam["id"]]
        return {
            "id": fam["id"], "type": info["type"], "side": info["side"], "size": fam["size"],
            "vip": bool(info.get("vip") or fam.get("vip")),
            "elderly": fam["elderly"], "wheelchair": fam["wheelchair"], "members": info["members"],
        }

    def next_guest_number(self):
        numbers = [int(m["guest_id"][1:]) for u in self.unit_info.values() for m in u["members"]]
        return max(numbers) + 1

    def build_late(self, body):
        """Turn an RSVP request into a late unit (a family dict plus display info)."""
        fid = f"L{len(self.late_families) + 1:03d}"
        used_default = False
        if body.size is None:
            if self.default_late_used:
                raise HTTPException(400, "The prepared late RSVP was already used. "
                                         "Send size, group_type and side to add another.")
            d = self.late_default
            gtype, side, used_default = d.get("group_type", "family"), d.get("side", "groom"), True
            members = [{"guest_id": g["guest_id"], "name": g["name"], "age": int(g["age"]),
                        "elderly": _flag(g["elderly"]), "wheelchair": _flag(g["wheelchair"])}
                       for g in d["guests"]]
        else:
            if body.elderly > body.size or body.wheelchair > body.size:
                raise HTTPException(422, "elderly and wheelchair cannot exceed size")
            gtype, side = body.group_type or "family", body.side or "groom"
            if gtype == "family" and not 2 <= body.size <= 6:
                raise HTTPException(422, "a family has 2 to 6 people (use group_type friends for 1 to 10)")
            n0 = self.next_guest_number()
            members = []
            for i in range(body.size):
                is_elderly, is_wc = i < body.elderly, i >= body.size - body.wheelchair
                n = n0 + i
                members.append({
                    "guest_id": f"G{n:03d}",
                    "name": f"Guest_{n:03d}" if gtype == "family" else f"{side.capitalize()}Friend_{n:03d}",
                    "age": 75 if is_elderly else (35 if gtype == "family" else 28),
                    "elderly": is_elderly, "wheelchair": is_wc,
                })
        fam = {
            "id": fid, "size": len(members),
            "elderly": sum(m["elderly"] for m in members),
            "wheelchair": sum(m["wheelchair"] for m in members),
            "grandparents": sum(m["elderly"] for m in members),
            "parents": 0,
            "couples": len(members) if gtype == "family" and len(members) == 2 else 0,
            "children": 0,
            "friends": len(members) if gtype == "friends" else 0,
            "relatives": len(members) if gtype == "family" and len(members) != 2 else 0,
            "vip": False,
            "guests": [m["guest_id"] for m in members],
            "side": side, "group_type": gtype,
        }
        return fam, {"type": gtype, "side": side, "members": members}, used_default


S = State()


@contextmanager
def session(write=False):
    """One request: take the lock, load the session, and (for changes) save it back."""
    with S.lock:
        S.sync()
        yield
        if write:
            S.persist()


# ---------------------------------------------------------------- payload builders
def compute_stats(plan, families, tables, constraints, unit_info):
    tbl = {t["id"]: t for t in tables}
    lost = constraints["seats_lost_per_wheelchair"]

    def avg(select):
        people = sum(f["size"] for f in families if select(f))
        if not people:
            return None
        total = sum(f["size"] * tbl[plan[f["id"]]]["warmth"] for f in families if select(f))
        return round(total / people, 1)

    seats_used = sum(f["size"] + f["wheelchair"] * lost for f in families)
    seats_total = sum(t["capacity"] for t in tables)
    return {
        "guests": sum(f["size"] for f in families),
        "units": len(families),
        "tables_used": len(set(plan.values())),
        "seats_total": seats_total,
        "seats_free": seats_total - seats_used,
        "avg_warmth": avg(lambda f: True),
        "avg_warmth_elderly": avg(lambda f: f["elderly"] > 0),
        "avg_warmth_wheelchair": avg(lambda f: f["wheelchair"] > 0),
        "avg_warmth_groom": avg(lambda f: unit_info[f["id"]]["side"] == "groom"),
        "avg_warmth_bride": avg(lambda f: unit_info[f["id"]]["side"] == "bride"),
    }


def moved_details(old_plan, new_plan, families):
    tbl = {t["id"]: t for t in S.tables}
    fam = {f["id"]: f for f in families}
    out = []
    for fid in sorted(old_plan):
        if fid in new_plan and old_plan[fid] != new_plan[fid]:
            f, info = fam[fid], S.unit_info[fid]
            out.append({
                "id": fid, "type": info["type"], "side": info["side"], "size": f["size"],
                "elderly": f["elderly"], "wheelchair": f["wheelchair"],
                "from": old_plan[fid], "to": new_plan[fid],
                "from_warmth": tbl[old_plan[fid]]["warmth"], "to_warmth": tbl[new_plan[fid]]["warmth"],
            })
    return out


def version_payload():
    v = S.versions[-1]
    fams = S.current_families()
    mode = v.get("mode", "wedding")
    if mode in ("office", "concert") and v.get("scorecard"):
        sc = v["scorecard"]
        viols = [] if sc.get("hard_ok") else ["Constraint violation in plan"]
    else:
        sc = ss.evaluate_scorecard(v["plan"], fams, S.tables, S.constraints)
        viols = ss.verify(v["plan"], fams, S.tables, S.constraints, stage=5)
    out = {
        "version": v["version"], "kind": v["kind"], "mode": mode, "created": v["created"],
        "plan": v["plan"],
        "stats": compute_stats(v["plan"], fams, S.tables, S.constraints, S.unit_info),
        "violations": viols,
        "scorecard": sc,
        "moved": v["moved"], "new_unit": v.get("new_unit"),
        "solver": v.get("solver"),
        "history": [{"version": x["version"], "kind": x["kind"], "moved": len(x["moved"]),
                     "created": x["created"]} for x in S.versions],
    }
    for k in ("office_roles", "table_prestige", "table_sections", "concert_tiers", "table_tiers", "metrics"):
        if k in v:
            out[k] = v[k]
    out["office_categories"] = dict(S.office_categories)
    out["office_late_ids"] = list(S.office_late_ids)
    return out


def wedding_payload():
    fams = S.current_families()
    d = S.late_default
    layout_meta = {lt["table_id"]: lt for lt in S.layout.get("tables", []) if "table_id" in lt}
    payload = {
        "active_theme": S.active_theme,
        "meta": {**S.meta, "attending": sum(f["size"] for f in fams)} if (S.theme_cleared or getattr(S, "reg_families", [])) else S.meta,
        "hall": S.layout["hall"],
        "heaters": S.layout["heaters"], "doors": S.layout["doors"],
        "open_sides": S.layout["open_sides"], "features": S.layout.get("features", []),
        "tables": [{
            "id": t["id"], "x": t["x"], "y": t["y"], "capacity": t["capacity"],
            "accessible": t["accessible"], "warmth": t["warmth"],
            "mandap_visibility": t.get("mandap_visibility", 70.0),
            "draft_exposure": t.get("draft_exposure", 30.0),
            "walking_distance": t.get("walking_distance", 15.0),
            **({"row": layout_meta[t["id"]]["row"]} if "row" in layout_meta.get(t["id"], {}) else {}),
            **({"wing": layout_meta[t["id"]]["wing"]} if "wing" in layout_meta.get(t["id"], {}) else {}),
        } for t in S.tables],
        "units": [S.unit_payload(f) for f in fams],
        "constraints": S.constraints,
        "prepared_late_rsvp": {
            "available": not S.default_late_used,
            "size": len(d["guests"]), "group_type": d.get("group_type"), "side": d.get("side"),
            "elderly": sum(_flag(g["elderly"]) for g in d["guests"]),
            "wheelchair": sum(_flag(g["wheelchair"]) for g in d["guests"]),
        },
        "current": version_payload() if S.versions else None,
        "office_categories": dict(S.office_categories),
        "office_late_ids": list(S.office_late_ids),
        "office_pending_proposal": S.office_pending_proposal,
        "office_change_history": list(S.office_change_history),
    }
    for opt_key in ("arrangement", "stage", "mandap", "buffets", "main_entrance",
                    "emergency_exits", "walkways", "accessible_routes", "washroom"):
        if opt_key in S.layout:
            payload[opt_key] = S.layout[opt_key]
    return payload


def push_version(kind, plan, moved, **extra):
    S.versions.append({
        "version": (S.versions[-1]["version"] + 1) if S.versions else 1,
        "kind": kind, "created": _now(), "plan": plan, "moved": moved,
        "late_count": len(S.late_families), **extra,
    })


# ---------------------------------------------------------------- request models
class SolveIn(BaseModel):
    time_limit: float = Field(8.0, ge=1, le=60)
    use_saved: bool = False       # use data/plan.json if it is valid (repeatable demos)
    save: bool = False            # write the new plan to data/plan.json (local only)
    mode: Optional[str] = Field("wedding", pattern="^(wedding|office|concert|banquet)$")


class RsvpIn(BaseModel):
    size: Optional[int] = Field(None, ge=1, le=10)      # omit to use the prepared late RSVP
    group_type: Optional[str] = Field(None, pattern="^(family|friends)$")
    side: Optional[str] = Field(None, pattern="^(groom|bride)$")
    elderly: int = Field(0, ge=0)
    wheelchair: int = Field(0, ge=0)
    time_limit: float = Field(10.0, ge=1, le=60)
    # Optional Office corporate fields (ignored by Wedding/Banquet)
    mode: Optional[str] = Field(None, pattern="^(wedding|office|concert|banquet)$")
    office_category: Optional[str] = None
    guest_name: Optional[str] = None
    department: Optional[str] = None
    is_late_rsvp: Optional[bool] = True


class OfficeCategoryIn(BaseModel):
    unit_id: str
    office_category: str
    auto_reseat: bool = True
    time_limit: float = Field(8.0, ge=1, le=30)


class ConcertTicketIn(BaseModel):
    guest_name: str = Field(..., min_length=1, max_length=100)
    ticket_category: str
    ticket_price: Optional[int] = Field(None, ge=0)
    amount_paid: int = Field(0, ge=0)
    payment_status: str = Field("Paid", pattern="^(Paid|Partial|Unpaid|Cancelled|Refunded)$")
    booking_date: Optional[str] = None
    requested_seat: Optional[str] = None
    requested_seats: Optional[List[str]] = None


class ConcertTicketPatchIn(BaseModel):
    ticket_category: Optional[str] = None
    ticket_price: Optional[int] = Field(None, ge=0)
    amount_paid: Optional[int] = Field(None, ge=0)
    payment_status: Optional[str] = Field(None, pattern="^(Paid|Partial|Unpaid|Cancelled|Refunded)$")


class GenerateIn(BaseModel):
    seed: Optional[int] = Field(None, ge=0)
    hall: Optional[str] = Field(None, pattern="^[BM]$")
    attending: Optional[int] = Field(None, ge=8, le=1200)
    tables: Optional[int] = Field(None, ge=4, le=100)
    seats_per_table: Optional[int] = Field(None, ge=4, le=12)
    width: Optional[float] = Field(None, ge=24, le=90)
    height: Optional[float] = Field(None, ge=18, le=70)
    arrangement: Optional[str] = Field(None, pattern="^(fan|rows)$")


# ---------------------------------------------------------------- app
app = FastAPI(title="Event Seating Studio API", version="1.0.0")
ORIGINS = [o.strip() for o in os.environ.get("GB_ALLOWED_ORIGINS", "*").split(",") if o.strip()]
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["*"], allow_headers=["*"])


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled error on %s %s: %s", request.method, request.url.path, exc)
    return JSONResponse(
        status_code=500,
        content={"detail": "An unexpected server error occurred. Please try again."},
    )


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "version": "1.0.0",
        "store": STORE.kind,
        "partitions": list(DynamoStore.PARTITIONS) if STORE.kind == "dynamodb" else ["memory"],
        "strategies": list(opt_engine.STRATEGY_REGISTRY.keys()),
        "aws_services": aws_services.get_aws_services_status(),
    }


class S3UploadUrlIn(BaseModel):
    filename: str = Field(..., min_length=1, max_length=140)
    content_type: str = Field("image/png", max_length=80)
    prefix: str = Field("floorplans", max_length=40)


class S3LayoutSaveIn(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    layout: Dict[str, Any]


@app.post("/api/aws/s3/upload-url")
def aws_s3_upload_url(body: S3UploadUrlIn):
    """Generate a presigned Amazon S3 PUT URL for floor plan blueprint uploads."""
    return aws_services.create_presigned_upload(
        filename=body.filename,
        content_type=body.content_type,
        prefix=body.prefix,
    )


@app.post("/api/aws/s3/layouts")
def aws_s3_save_layout(body: S3LayoutSaveIn):
    """Persist a custom floor plan JSON into Amazon S3 (SSE-S3 encrypted)."""
    return aws_services.save_layout_to_s3(body.name, body.layout)


@app.get("/api/aws/s3/layouts")
def aws_s3_list_layouts():
    """List custom floor plan JSONs stored in Amazon S3."""
    return aws_services.list_s3_layouts()


@app.get("/api/wedding")
def get_wedding():
    """Everything the UI needs: hall, tables, guest groups, rules and the current plan (or null)."""
    with session():
        return wedding_payload()


@app.post("/api/solve")
def solve(body: Optional[SolveIn] = None):
    """Seat everyone using the dedicated engine for the active mode (office / concert / wedding)."""
    body = body or SolveIn()
    mode = body.mode or "wedding"
    with session(write=True):
        fams = S.current_families()
        if not S.tables:
            raise HTTPException(
                400,
                {
                    "fits": False,
                    "status": "NO_TABLES",
                    "message": "No tables configured in the hall layout. Please configure or build a layout before running seating allocation.",
                    "suggestions": ["Open Layout Builder to add tables"],
                },
            )
        if not fams or sum(f.get("size", 0) for f in fams) == 0:
            noun = "employees" if mode == "office" else "guests"
            noun_sing = "employee" if mode == "office" else "guest"
            raise HTTPException(
                400,
                {
                    "fits": False,
                    "status": "NO_DATA",
                    "message": f"No {noun_sing} data found. Please register {noun} or generate mock data first before running seating allocation.",
                    "suggestions": [f"Open Registration to add {noun}", f"Open Mock Allocation to generate mock {noun}"],
                },
            )
        extra = {"mode": mode}

        if mode == "office":
            r = opt_engine.optimize_office(fams, S.tables, S.constraints, time_limit=body.time_limit, unit_categories=S.office_categories)
            if r["plan"] is None:
                raise HTTPException(409, {"fits": False, "status": r["status"], "message": "No valid office hierarchy seating plan found.", "suggestions": ["Add more tables", "Lower attendee count"]})
            plan, info = r["plan"], {"status": r["status"], "seconds": r["seconds"]}
            extra["scorecard"] = r["scorecard"]
            extra["office_roles"] = r["unit_roles"]
            extra["table_prestige"] = r["table_prestige"]
            extra["table_sections"] = r["table_sections"]
            extra["metrics"] = r.get("metrics")
        elif mode == "concert":
            r = ss.solve_concert(fams, S.tables, S.constraints, time_limit=body.time_limit)
            if r["plan"] is None:
                raise HTTPException(409, {"fits": False, "status": r["status"], "message": "No valid payment-tier concert seating plan found.", "suggestions": ["Add more tables", "Lower attendee count"]})
            plan, info = r["plan"], {"status": r["status"], "seconds": r["seconds"]}
            extra["scorecard"] = r["scorecard"]
            extra["concert_tiers"] = r["unit_tiers"]
            extra["table_tiers"] = r["table_tiers"]
        elif mode == "banquet":
            r = opt_engine.optimize_banquet(fams, S.tables, S.constraints, time_limit=body.time_limit)
            if r["plan"] is None:
                raise HTTPException(409, {"fits": False, "status": r["status"], "message": "No valid banquet seating plan found.", "suggestions": ["Add more tables", "Lower guest count"]})
            plan, info = r["plan"], {"status": r["status"], "seconds": r["seconds"]}
            extra["metrics"] = r.get("metrics")
        else:
            plan, info = None, None
            saved_path = S.data_dir / "plan.json"
            if body.use_saved and saved_path.is_file():
                saved = json.loads(saved_path.read_text())
                if set(saved) == {f["id"] for f in fams} and not ss.verify(saved, fams, S.tables, S.constraints):
                    plan, info = saved, {"status": "SAVED", "seconds": 0}
            if plan is None:
                r = opt_engine.optimize_wedding(fams, S.tables, S.constraints, time_limit=body.time_limit)
                if r["plan"] is None:
                    guests = sum(f["size"] for f in fams)
                    total_cap = sum(t["capacity"] for t in S.tables)
                    seats_lost = S.constraints.get("seats_lost_per_wheelchair", 2)
                    eff_load = sum(f["size"] + f.get("wheelchair", 0) * seats_lost for f in fams)
                    wc_units = sum(1 for f in fams if f.get("wheelchair", 0) > 0)
                    acc_tables = sum(1 for t in S.tables if t.get("accessible"))
                    elderly_min = S.constraints.get("elderly_min_warmth", 70)
                    elderly_units = sum(1 for f in fams if f.get("elderly", 0) > 0)
                    warm_tables = sum(1 for t in S.tables if t.get("warmth", 0) >= elderly_min)
                    reasons = []
                    if eff_load > total_cap:
                        reasons.append(f"Effective seats needed ({eff_load}, incl. wheelchair clearance) exceeds hall capacity ({total_cap}).")
                    if wc_units > acc_tables:
                        reasons.append(f"{wc_units} wheelchair group(s) exceed {acc_tables} accessible table(s).")
                    if elderly_units > 0 and warm_tables == 0:
                        reasons.append(f"No tables meet the elderly warmth threshold ({elderly_min}).")
                    if not reasons:
                        reasons.append(f"Solver returned {r['status']} for {guests} guests across {len(fams)} groups in {total_cap} seats.")
                    raise HTTPException(409, {
                        "fits": False, "status": r["status"],
                        "message": " ".join(reasons),
                        "suggestions": ["Add a table", "Increase seats per table", "Lower the head-count", "Switch to Mandap Hall"],
                    })
                plan, info = r["plan"], {"status": r["status"], "seconds": r["seconds"]}
                extra["metrics"] = r.get("metrics")
            if body.save:
                try:
                    saved_path.write_text(json.dumps(plan, indent=2, sort_keys=True))
                except OSError:
                    raise HTTPException(400, "This deployment cannot save plan.json")

        push_version("solve", plan, [], solver=info, **extra)
        return version_payload()


@app.post("/api/rsvp")
def late_rsvp(body: Optional[RsvpIn] = None):
    """A late RSVP arrives: repair Wedding/Banquet minimally, OR allocate Office strictly by corporate category."""
    body = body or RsvpIn()
    with session(write=True):
        if not S.versions:
            raise HTTPException(409, "Solve the plan first (POST /api/solve)")
        fams = S.current_families()
        old_plan = S.versions[-1]["plan"]

        # ---- Dedicated Office Late RSVP (retains corporate category & Front/Second Row priority) ----
        if body.mode == "office":
            cat = body.office_category or "employee"
            if cat not in ss.OFFICE_RANKS:
                raise HTTPException(422, f"Invalid corporate category '{cat}'")
            sz = body.size or 1
            if not 1 <= sz <= 10:
                raise HTTPException(422, "size must be between 1 and 10")
            fid = f"C{len(S.late_families) + 1:03d}"
            n0 = S.next_guest_number()
            rank_info = ss.OFFICE_RANKS[cat]
            is_vip = rank_info["rank"] >= 3
            base_name = (body.guest_name or rank_info["label"]).strip()
            members = [{
                "guest_id": f"G{n0 + i:03d}",
                "name": base_name if sz == 1 else f"{base_name} #{i + 1}",
                "age": 38,
                "elderly": False,
                "wheelchair": False,
                "role": cat,
                "vip": is_vip,
            } for i in range(sz)]
            late = {
                "id": fid, "size": sz, "elderly": 0, "wheelchair": 0,
                "grandparents": 0, "parents": 0, "couples": 0, "children": 0,
                "friends": 0, "relatives": sz, "vip": is_vip,
                "guests": [m["guest_id"] for m in members],
                "side": "groom", "group_type": "corporate",
                "office_category": cat,
                "department": (body.department or "").strip(),
                "is_late_rsvp": bool(body.is_late_rsvp if body.is_late_rsvp is not None else True),
            }
            info = {
                "type": "corporate", "side": "groom", "vip": is_vip,
                "office_category": cat, "department": late["department"],
                "is_late_rsvp": late["is_late_rsvp"], "members": members,
            }
            next_cats = dict(S.office_categories)
            next_cats[fid] = cat
            r = ss.solve_office(fams + [late], S.tables, S.constraints,
                                time_limit=body.time_limit, unit_categories=next_cats, prev_plan=old_plan)
            if r["plan"] is None:
                return {
                    "fits": False, "status": r["status"], "seconds": r["seconds"],
                    "reasons": ["Hall capacity cannot fit this additional corporate group without splitting."],
                    "suggestions": ["Add another table", "Reduce group size"],
                }
            S.late_families.append(late)
            S.unit_info[fid] = info
            S.office_categories[fid] = cat
            if late["is_late_rsvp"] and fid not in S.office_late_ids:
                S.office_late_ids.append(fid)
            new_plan = r["plan"]
            moved = []
            for old_fid in sorted(old_plan):
                if old_fid in new_plan and old_plan[old_fid] != new_plan[old_fid]:
                    moved.append({
                        "id": old_fid,
                        "category": r["unit_roles"].get(old_fid, {}).get("label", "Corporate"),
                        "size": next((f["size"] for f in fams if f["id"] == old_fid), 1),
                        "from": old_plan[old_fid], "to": new_plan[old_fid],
                        "from_section": r["table_sections"].get(old_plan[old_fid], ""),
                        "to_section": r["table_sections"].get(new_plan[old_fid], ""),
                    })
            push_version("repair", new_plan, moved, mode="office",
                         solver={"status": r["status"], "seconds": r["seconds"]},
                         scorecard=r["scorecard"],
                         office_roles=r["unit_roles"],
                         table_prestige=r["table_prestige"],
                         table_sections=r["table_sections"],
                         new_unit={
                             "id": fid, "table": new_plan[fid], "size": sz,
                             "type": "corporate", "office_category": cat,
                             "category_label": rank_info["label"],
                             "section": r["table_sections"].get(new_plan[fid], rank_info["section"]),
                             "is_late_rsvp": late["is_late_rsvp"],
                         })
            payload = version_payload()
            payload["fits"] = True
            return payload

        late, info, used_default = S.build_late(body)

        new_plan, status, seconds, _ = rr.repair_plan(
            old_plan, fams, late, S.tables, S.constraints, time_limit=body.time_limit)

        if new_plan is None:
            if status == "INFEASIBLE":
                reasons = rr.diagnose_infeasibility(fams + [late], late, S.tables, S.constraints)
            else:
                reasons = ["The solver ran out of time before deciding. Try a larger time_limit."]
            return {
                "fits": False, "status": status, "seconds": seconds,
                "unit": {"size": late["size"], "type": late["group_type"], "side": late["side"],
                         "elderly": late["elderly"], "wheelchair": late["wheelchair"]},
                "reasons": reasons,
                "suggestions": ["Add an extra table", "Lower the head-count",
                                "Seat part of the group at a second table"],
            }

        S.late_families.append(late)
        S.unit_info[late["id"]] = info
        S.default_late_used = S.default_late_used or used_default
        moved = moved_details(old_plan, new_plan, fams)
        push_version("repair", new_plan, moved, used_default=used_default,
                     solver={"status": status, "seconds": seconds, "minimum_moves_proven": status == "OPTIMAL"},
                     new_unit={"id": late["id"], "table": new_plan[late["id"]], "size": late["size"],
                               "type": late["group_type"], "side": late["side"]})
        payload = version_payload()
        payload["fits"] = True
        return payload


def _make_office_unit(body):
    cat = body.office_category or "employee"
    if cat not in ss.OFFICE_RANKS:
        raise HTTPException(422, f"Invalid corporate category '{cat}'")
    sz = body.size or 1
    if not 1 <= sz <= 10:
        raise HTTPException(422, "size must be between 1 and 10")
    fid = f"C{len(S.late_families) + 1:03d}"
    n0 = S.next_guest_number()
    rank_info = ss.OFFICE_RANKS[cat]
    is_vip = rank_info["rank"] >= 3
    base_name = (body.guest_name or rank_info["label"]).strip()
    members = [{
        "guest_id": f"G{n0 + i:03d}",
        "name": base_name if sz == 1 else f"{base_name} #{i + 1}",
        "age": 38, "elderly": False, "wheelchair": False,
        "role": cat, "vip": is_vip,
    } for i in range(sz)]
    late = {
        "id": fid, "size": sz, "elderly": 0, "wheelchair": 0,
        "grandparents": 0, "parents": 0, "couples": 0, "children": 0,
        "friends": 0, "relatives": sz, "vip": is_vip,
        "guests": [m["guest_id"] for m in members],
        "side": "groom", "group_type": "corporate",
        "office_category": cat,
        "department": (body.department or "").strip(),
        "is_late_rsvp": bool(body.is_late_rsvp if body.is_late_rsvp is not None else True),
    }
    info = {
        "type": "corporate", "side": "groom", "vip": is_vip,
        "office_category": cat, "department": late["department"],
        "is_late_rsvp": late["is_late_rsvp"], "members": members,
    }
    return late, info, cat, rank_info


@app.post("/api/office/rsvp/propose")
def propose_office_rsvp(body: RsvpIn):
    """Step 1: Compute a minimal-movement Office reallocation proposal WITHOUT modifying live seats."""
    with session(write=True):
        if not S.versions:
            raise HTTPException(409, "Seat the Office hall first before proposing Late RSVP changes.")
        fams = S.current_families()
        old_plan = dict(S.versions[-1]["plan"])
        late, info, cat, rank_info = _make_office_unit(body)
        next_cats = dict(S.office_categories)
        # Lock every existing unit's current corporate role so adding a late guest never shifts other roles!
        for uid, rinfo in (S.versions[-1].get("office_roles") or {}).items():
            if uid not in next_cats and rinfo.get("title"):
                next_cats[uid] = rinfo["title"]
        next_cats[late["id"]] = cat

        # Fast-path minimal-movement check: if the late guest's entitled section has a table with open capacity,
        # place them in the highest-prestige open table there with ZERO existing guests moved!
        r = None
        if late["id"] not in old_plan:
            loads = {t["id"]: 0 for t in S.tables}
            for f in fams:
                if f["id"] in old_plan:
                    loads[old_plan[f["id"]]] += f["size"]
            prev_secs = S.versions[-1].get("table_sections") or opt_engine.office_table_sections(S.tables)
            prev_prest = S.versions[-1].get("table_prestige") or {}
            open_in_sec = [
                t["id"] for t in S.tables
                if prev_secs.get(t["id"]) == rank_info["section"]
                and loads[t["id"]] + late["size"] <= t["capacity"]
            ]
            # Guarantee Chairman/MD/VIP never get stuffed behind an empty front-row seat
            if open_in_sec:
                best_tid = max(open_in_sec, key=lambda tid: prev_prest.get(tid, 0.0))
                new_plan = dict(old_plan)
                new_plan[late["id"]] = best_tid
                all_units = fams + [late]
                all_roles = opt_engine.assign_office_hierarchy(all_units, unit_categories=next_cats)
                r = {
                    "plan": new_plan,
                    "status": "OPTIMAL",
                    "seconds": 0.0,
                    "unit_roles": all_roles,
                    "table_prestige": prev_prest,
                    "table_sections": prev_secs,
                    "scorecard": S.versions[-1].get("scorecard"),
                }

        if r is None:
            r = opt_engine.optimize_office(fams + [late], S.tables, S.constraints,
                                time_limit=body.time_limit, unit_categories=next_cats, prev_plan=old_plan)
        if r["plan"] is None:
            return {
                "fits": False,
                "status": r["status"],
                "warnings": [
                    f"No valid seat exists for {info['members'][0]['name']} ({rank_info['label']}, {late['size']} seat(s)) without exceeding hall capacity.",
                    "Existing seating assignments have been preserved unchanged.",
                ],
                "changes": [],
            }

        new_plan = r["plan"]
        sec_map = r["table_sections"]
        new_tid = new_plan[late["id"]]
        new_sec = sec_map.get(new_tid, rank_info["section"])
        changes = [{
            "id": late["id"],
            "guest": info["members"][0]["name"],
            "category": rank_info["label"],
            "size": late["size"],
            "previous_seat": "Not Assigned",
            "proposed_seat": f"Table {int(new_tid[1:])} ({new_sec})",
            "previous_table": None,
            "proposed_table": new_tid,
            "is_new": True,
        }]
        for old_fid in sorted(old_plan):
            if old_fid in new_plan and old_plan[old_fid] != new_plan[old_fid]:
                prev_t, prop_t = old_plan[old_fid], new_plan[old_fid]
                role_lbl = r["unit_roles"].get(old_fid, {}).get("label", "Corporate")
                sz = next((f["size"] for f in fams if f["id"] == old_fid), 1)
                g_name = S.unit_info.get(old_fid, {}).get("members", [{}])[0].get("name", old_fid)
                g_name = g_name.replace("Uncle_", "Executive_").replace("Aunt_", "Director_").replace("Cousin_", "Manager_")
                changes.append({
                    "id": old_fid,
                    "guest": g_name,
                    "category": role_lbl,
                    "size": sz,
                    "previous_seat": f"Table {int(prev_t[1:])} ({sec_map.get(prev_t, '')})",
                    "proposed_seat": f"Table {int(prop_t[1:])} ({sec_map.get(prop_t, '')})",
                    "previous_table": prev_t,
                    "proposed_table": prop_t,
                    "is_new": False,
                })

        affected = len(changes) - 1
        proposal = {
            "proposal_id": f"OP-{int(time.time() * 1000) % 1000000}",
            "created": _now(),
            "fits": True,
            "mode": "office",
            "late": late,
            "info": info,
            "category": cat,
            "category_label": rank_info["label"],
            "target_section": new_sec,
            "new_plan": new_plan,
            "scorecard": r["scorecard"],
            "office_roles": r["unit_roles"],
            "table_prestige": r["table_prestige"],
            "table_sections": sec_map,
            "solver": {"status": r["status"], "seconds": r["seconds"]},
            "changes": changes,
            "affected_count": affected,
            "notification_summary": (
                f"Ready to notify {info['members'][0]['name']} (assigned {new_sec})"
                + (f" and {affected} relocated guest group(s)." if affected else " — no existing guests moved.")
            ),
        }
        S.office_pending_proposal = proposal
        return {k: v for k, v in proposal.items() if k not in ("late", "info", "new_plan", "scorecard", "office_roles", "table_prestige", "table_sections")}


@app.post("/api/office/rsvp/confirm")
def confirm_office_rsvp():
    """Step 2: Approve & execute the pending Office reallocation proposal atomically."""
    with session(write=True):
        prop = S.office_pending_proposal
        if not prop:
            raise HTTPException(404, "No pending Office reallocation proposal to confirm.")
        late = prop["late"]
        new_plan = prop["new_plan"]
        fams = S.current_families() + [late]

        # Final safety validation: capacity & unique unit assignment
        load = {t["id"]: 0 for t in S.tables}
        for f in fams:
            tid = new_plan.get(f["id"])
            if not tid or tid not in load:
                raise HTTPException(409, "Proposal validation failed: missing seat assignment. Previous plan preserved.")
            load[tid] += f["size"]
        for t in S.tables:
            if load[t["id"]] > t["capacity"]:
                raise HTTPException(409, f"Capacity exceeded at {t['id']}. Previous plan preserved.")

        S.late_families.append(late)
        S.unit_info[late["id"]] = prop["info"]
        S.office_categories[late["id"]] = prop["category"]
        if late.get("is_late_rsvp") and late["id"] not in S.office_late_ids:
            S.office_late_ids.append(late["id"])

        moved_only = [c for c in prop["changes"] if not c["is_new"]]
        push_version(
            "repair", new_plan,
            [{"id": m["id"], "category": m["category"], "size": m["size"],
              "from": m["previous_table"], "to": m["proposed_table"]} for m in moved_only],
            mode="office",
            solver=prop["solver"],
            scorecard=prop["scorecard"],
            office_roles=prop["office_roles"],
            table_prestige=prop["table_prestige"],
            table_sections=prop["table_sections"],
            new_unit={
                "id": late["id"], "table": new_plan[late["id"]], "size": late["size"],
                "type": "corporate", "office_category": prop["category"],
                "category_label": prop["category_label"],
                "section": prop["target_section"],
                "is_late_rsvp": late.get("is_late_rsvp", True),
            },
        )
        aws_notif = aws_services.publish_reallocation_alert(
            event_theme="office",
            summary_text=f"{prop['changes'][0]['guest']} ({prop['category_label']}) confirmed; {prop['affected_count']} seat(s) updated.",
            affected_guests=prop["changes"],
        )
        history_entry = {
            "id": prop["proposal_id"],
            "timestamp": _now(),
            "trigger_guest": prop["changes"][0]["guest"],
            "category": prop["category_label"],
            "changes": prop["changes"],
            "affected_count": prop["affected_count"],
            "notified": [c["guest"] for c in prop["changes"]],
            "aws_notification": aws_notif,
        }
        S.office_change_history.insert(0, history_entry)
        S.office_pending_proposal = None
        payload = wedding_payload()
        payload["confirmed_entry"] = history_entry
        payload["aws_notification"] = aws_notif
        return payload


@app.post("/api/office/rsvp/cancel")
def cancel_office_rsvp():
    """Step 2 (reject): Cancel pending Office reallocation proposal without altering live seats."""
    with session(write=True):
        S.office_pending_proposal = None
        return wedding_payload()


@app.post("/api/office/category")
def update_office_category(body: OfficeCategoryIn):
    """Change a corporate unit's category immediately and optionally re-seat by priority."""
    if body.office_category not in ss.OFFICE_RANKS:
        raise HTTPException(422, f"Invalid corporate category '{body.office_category}'")
    with session(write=True):
        fams = S.current_families()
        if not any(f["id"] == body.unit_id for f in fams):
            raise HTTPException(404, f"Unit '{body.unit_id}' not found")
        S.office_categories[body.unit_id] = body.office_category
        if body.unit_id in S.unit_info:
            S.unit_info[body.unit_id]["office_category"] = body.office_category
            S.unit_info[body.unit_id]["vip"] = ss.OFFICE_RANKS[body.office_category]["rank"] >= 3
        if body.auto_reseat and S.versions and S.versions[-1].get("mode") == "office":
            old_plan = S.versions[-1]["plan"]
            r = ss.solve_office(fams, S.tables, S.constraints,
                                time_limit=body.time_limit,
                                unit_categories=S.office_categories, prev_plan=old_plan)
            if r["plan"] is not None:
                push_version("solve", r["plan"], [], mode="office",
                             solver={"status": r["status"], "seconds": r["seconds"]},
                             scorecard=r["scorecard"],
                             office_roles=r["unit_roles"],
                             table_prestige=r["table_prestige"],
                             table_sections=r["table_sections"])
        return wedding_payload()


# ==============================================================================
# INDEPENDENT CONCERT PAYMENT-BASED TICKETING & SEAT ALLOCATION API
# Zero elderly, zero family/friends, zero heating/warmth/temperature logic.
# ==============================================================================
CONCERT_CATEGORIES = {
    "VIP Platinum": {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 6500, "rank": 6},
    "VIP Gold":     {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 5000, "rank": 5},
    "High":         {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 4000, "rank": 4},
    "Premium":      {"section": "medium", "section_label": "Section 2 - Middle (Medium)", "default_price": 3200, "rank": 3},
    "Medium":       {"section": "medium", "section_label": "Section 2 - Middle (Medium)", "default_price": 2200, "rank": 2},
    "Low":          {"section": "low", "section_label": "Section 3 - Rear (Low)", "default_price": 1200, "rank": 1},
}

CONCERT_SECTION_LAYOUT = [
    {"id": "high", "label": "Section 1 - Front (High)", "short": "Front · High", "rows": 3, "cols": 14, "prefix": "S1"},
    {"id": "medium", "label": "Section 2 - Middle (Medium)", "short": "Middle · Medium", "rows": 4, "cols": 16, "prefix": "S2"},
    {"id": "low", "label": "Section 3 - Rear (Low)", "short": "Rear · Low", "rows": 4, "cols": 18, "prefix": "S3"},
]

_CONCERT_FIRST = [
    "Aarav", "Ananya", "Aditya", "Diya", "Arjun", "Isha", "Karan", "Kavya", "Rohan", "Meera",
    "Vikram", "Neha", "Siddharth", "Pooja", "Nikhil", "Priya", "Varun", "Riya", "Pranav", "Sneha",
    "Kabir", "Tanvi", "Ishaan", "Shreya", "Dhruv", "Aditi", "Mihir", "Nandini", "Tejas", "Divya",
    "Omkar", "Swati", "Karthik", "Harini", "Ganesh", "Sowmya", "Deepak", "Pallavi", "Sanjay", "Rekha",
]
_CONCERT_LAST = [
    "Sharma", "Verma", "Gupta", "Reddy", "Nair", "Iyer", "Patel", "Deshmukh", "Joshi", "Kulkarni",
    "Rao", "Kapoor", "Malhotra", "Mehta", "Menon", "Agarwal", "Mukherjee", "Singh", "Bhatia", "Jain",
]


def _active_concert_layout():
    return S.concert_section_layout or CONCERT_SECTION_LAYOUT


def _next_concert_ticket_num(tickets):
    nums = [
        int(str(t.get("ticket_id", ""))[3:])
        for t in (tickets or [])
        if str(t.get("ticket_id", "")).startswith("TKT") and str(t.get("ticket_id", ""))[3:].isdigit()
    ]
    return max(nums, default=len(tickets or [])) + 1


def _concert_seat_pool():
    pools = {}
    for sec in _active_concert_layout():
        seats = []
        for r in range(1, sec["rows"] + 1):
            for c in range(1, sec["cols"] + 1):
                seats.append({"row_number": f"R{r}", "seat_number": f"{sec['prefix']}-R{r}-{c:02d}"})
        pools[sec["id"]] = seats
    return pools


def _allocate_concert_seats(tickets, preserve_existing=False):
    """Delegate strictly to the independent ConcertStrategy inside solver.engine."""
    res = opt_engine.optimize_concert_tickets(
        tickets, section_layout=_active_concert_layout(), preserve_existing=preserve_existing,
    )
    return res["overflow"]


class ConcertMockIn(BaseModel):
    customer_count: int = Field(120, ge=1, le=2000)
    seed: Optional[int] = None
    include_unpaid: bool = True


def _seed_concert_tickets(seed=2026, customer_count=None, include_unpaid=True):
    rng = random.Random(seed)
    used_names = set()

    def next_name():
        for _ in range(500):
            n = f"{rng.choice(_CONCERT_FIRST)} {rng.choice(_CONCERT_LAST)}"
            if n not in used_names:
                used_names.add(n)
                return n
        return f"Guest {len(used_names) + 1}"

    if customer_count is None:
        plan_counts = [
            ("VIP Platinum", 10, "Paid"),
            ("VIP Gold", 12, "Paid"),
            ("High", 12, "Paid"),
            ("Premium", 24, "Paid"),
            ("Medium", 28, "Paid"),
            ("Low", 46, "Paid"),
            # Demonstrate unpaid / partial / cancelled / refunded handling cleanly
            ("VIP Gold", 2, "Partial"),
            ("Premium", 2, "Unpaid"),
            ("Medium", 1, "Cancelled"),
            ("Low", 1, "Refunded"),
        ]
    else:
        total = max(1, int(customer_count))
        layout = _active_concert_layout()
        sec_cap = {s["id"]: int(s["rows"]) * int(s["cols"]) for s in layout}
        # Reserve ~4% (max 6) non-Paid tickets when requested so status handling can be tested
        extras = []
        paid_total = total
        if include_unpaid and total >= 12:
            n_partial = max(1, min(2, total // 40))
            n_unpaid = max(1, min(2, total // 40))
            n_cancel = 1 if total >= 25 else 0
            n_refund = 1 if total >= 35 else 0
            for cat, cnt, status in (
                ("VIP Gold", n_partial, "Partial"),
                ("Premium", n_unpaid, "Unpaid"),
                ("Medium", n_cancel, "Cancelled"),
                ("Low", n_refund, "Refunded"),
            ):
                if cnt > 0 and paid_total > cnt:
                    extras.append((cat, cnt, status))
                    paid_total -= cnt

        # Proportional split across tiers capped by section capacities
        s1_cap = max(1, sec_cap.get("high", 42))
        s2_cap = max(1, sec_cap.get("medium", 64))
        s3_cap = max(1, sec_cap.get("low", 72))
        raw_s1 = min(s1_cap, max(0, round(paid_total * (s1_cap / (s1_cap + s2_cap + s3_cap)))))
        raw_s2 = min(s2_cap, max(0, round(paid_total * (s2_cap / (s1_cap + s2_cap + s3_cap)))))
        raw_s3 = max(0, paid_total - raw_s1 - raw_s2)
        if raw_s3 > s3_cap:
            spill = raw_s3 - s3_cap
            raw_s3 = s3_cap
            take_s2 = min(spill, max(0, s2_cap - raw_s2))
            raw_s2 += take_s2
            spill -= take_s2
            take_s1 = min(spill, max(0, s1_cap - raw_s1))
            raw_s1 += take_s1
            spill -= take_s1
            raw_s3 += spill  # Keep total exact even if exceeding hall capacity

        vp = raw_s1 // 3
        vg = raw_s1 // 3
        hi = raw_s1 - vp - vg
        pr = int(round(raw_s2 * 0.45))
        md = raw_s2 - pr

        plan_counts = [
            ("VIP Platinum", vp, "Paid"),
            ("VIP Gold", vg, "Paid"),
            ("High", hi, "Paid"),
            ("Premium", pr, "Paid"),
            ("Medium", md, "Paid"),
            ("Low", raw_s3, "Paid"),
        ] + extras

    tickets = []
    tid = 1
    for cat, count, status in plan_counts:
        info = CONCERT_CATEGORIES[cat]
        price = info["default_price"]
        for _ in range(count):
            paid = price if status in ("Paid", "Cancelled", "Refunded") else (price // 2 if status == "Partial" else 0)
            day = rng.randint(1, 28)
            month = rng.choice([10, 11, 12])
            tickets.append({
                "ticket_id": f"TKT{tid:04d}",
                "guest_name": next_name(),
                "ticket_category": cat,
                "ticket_price": price,
                "amount_paid": paid,
                "payment_status": status,
                "booking_date": f"2026-{month:02d}-{day:02d}",
                "assigned_section": "Unassigned",
                "row_number": "",
                "seat_number": "",
            })
            tid += 1
    _allocate_concert_seats(tickets)
    return tickets


def _concert_payload():
    tickets = S.concert_tickets if S.concert_tickets is not None else []
    sections = []
    for sec in _active_concert_layout():
        cap = sec["rows"] * sec["cols"]
        confirmed = [tk for tk in tickets if tk["assigned_section"] == sec["label"]]
        rev = sum(int(tk["amount_paid"]) for tk in tickets if CONCERT_CATEGORIES[tk["ticket_category"]]["section"] == sec["id"] and tk["payment_status"] in ("Paid", "Partial"))
        sections.append({
            **sec,
            "capacity": cap,
            "confirmed": len(confirmed),
            "available": cap - len(confirmed),
            "revenue": rev,
        })
    status_counts = {s: sum(1 for tk in tickets if tk["payment_status"] == s)
                     for s in ("Paid", "Partial", "Unpaid", "Cancelled", "Refunded")}
    cat_counts = {c: sum(1 for tk in tickets if tk["ticket_category"] == c) for c in CONCERT_CATEGORIES}
    revenue_confirmed = sum(int(tk["amount_paid"]) for tk in tickets if tk["payment_status"] == "Paid")
    revenue_partial = sum(int(tk["amount_paid"]) for tk in tickets if tk["payment_status"] == "Partial")
    revenue_refunded = sum(int(tk["amount_paid"]) for tk in tickets if tk["payment_status"] == "Refunded")
    layout_active = _active_concert_layout()
    res_metrics = opt_engine.optimize_concert_tickets(
        tickets, section_layout=layout_active, preserve_existing=True,
    )["metrics"]
    from engine.concert import compute_hall_view_rankings
    taken_set = {tk["seat_number"] for tk in tickets if tk.get("seat_number")}
    view_analysis = compute_hall_view_rankings(layout_active, taken_set)
    return {
        "categories": CONCERT_CATEGORIES,
        "sections": sections,
        "tickets": tickets,
        "metrics": res_metrics,
        "view_analysis": view_analysis,
        "pending_proposal": (
            {k: v for k, v in S.concert_pending_proposal.items() if k != "proposed_tickets"}
            if S.concert_pending_proposal else None
        ),
        "change_history": list(S.concert_change_history),
        "summary": {
            "total_tickets": len(tickets),
            "total_capacity": sum(s["capacity"] for s in sections),
            "confirmed_seats": sum(1 for tk in tickets if tk["seat_number"]),
            "status_counts": status_counts,
            "category_counts": cat_counts,
            "revenue_confirmed": revenue_confirmed,
            "revenue_partial": revenue_partial,
            "revenue_refunded": revenue_refunded,
        },
    }


@app.post("/api/concert/rsvp/propose")
def propose_concert_rsvp(body: ConcertTicketIn):
    """Step 1: Propose a payment-verified Concert Late RSVP seat assignment WITHOUT mutating live tickets."""
    if body.ticket_category not in CONCERT_CATEGORIES:
        raise HTTPException(422, f"Invalid ticket category '{body.ticket_category}'")
    with session(write=True):
        if S.concert_tickets is None:
            S.concert_tickets = []
        info = CONCERT_CATEGORIES[body.ticket_category]
        price = body.ticket_price if body.ticket_price is not None else info["default_price"]
        status = body.payment_status
        paid = body.amount_paid
        if status == "Paid" and paid < price:
            status = "Partial" if paid > 0 else "Unpaid"
        elif status == "Unpaid":
            paid = 0
        elif status == "Partial" and paid >= price:
            status = "Paid"

        if status != "Paid" or paid < price:
            return {
                "fits": False,
                "status": "PAYMENT_REQUIRED",
                "warnings": [
                    f"Cannot assign a confirmed seat for status '{status}' (paid ₹{paid:,} of ₹{price:,}).",
                    "Only fully Paid tickets receive confirmed concert seats. Existing seats are unchanged.",
                ],
                "changes": [],
            }

        # Clone current tickets so live state is untouched until organiser confirms
        working = [dict(t) for t in S.concert_tickets]
        prev_by_id = {t["ticket_id"]: t for t in S.concert_tickets}
        next_num = _next_concert_ticket_num(working)
        new_tid = f"TKT{next_num:04d}"
        new_tk = {
            "ticket_id": new_tid,
            "guest_name": body.guest_name.strip(),
            "ticket_category": body.ticket_category,
            "ticket_price": price,
            "amount_paid": paid,
            "payment_status": "Paid",
            "booking_date": body.booking_date or time.strftime("%Y-%m-%d"),
            "assigned_section": "Unassigned",
            "row_number": "",
            "seat_number": "",
        }
        working.append(new_tk)
        # Minimal-movement allocation: preserve every valid existing seat in its entitled section first!
        pools = _concert_seat_pool()
        taken = set()
        for wt in working:
            if wt["ticket_id"] == new_tid:
                continue
            if wt["payment_status"] != "Paid" or not wt["seat_number"]:
                wt["assigned_section"] = "Unassigned"
                wt["row_number"] = ""
                wt["seat_number"] = ""
                continue
            expected_sec = CONCERT_CATEGORIES[wt["ticket_category"]]["section_label"]
            if wt["assigned_section"] == expected_sec and wt["seat_number"] not in taken:
                taken.add(wt["seat_number"])
            else:
                wt["seat_number"] = ""

        sec_id = info["section"]
        open_slot = next((s for s in pools[sec_id] if s["seat_number"] not in taken), None)
        overflow = []
        if open_slot:
            new_tk["assigned_section"] = info["section_label"]
            new_tk["row_number"] = open_slot["row_number"]
            new_tk["seat_number"] = open_slot["seat_number"]
            taken.add(open_slot["seat_number"])
        else:
            # Section is full — try clean entitlement-preserving reallocation (will return SECTION_FULL if truly full)
            overflow = _allocate_concert_seats(working)

        if new_tid in overflow or not new_tk["seat_number"]:
            return {
                "fits": False,
                "status": "SECTION_FULL",
                "warnings": [
                    f"{info['section_label']} is completely full — cannot seat {new_tk['guest_name']} without downgrading their entitlement.",
                    "Existing confirmed seats remain preserved unchanged.",
                ],
                "changes": [],
            }

        # Strict entitlement check: verify NO existing ticket was downgraded below its section
        for wt in working:
            if wt["ticket_id"] == new_tid or wt["payment_status"] != "Paid":
                continue
            expected_sec = CONCERT_CATEGORIES[wt["ticket_category"]]["section_label"]
            if wt["assigned_section"] != expected_sec:
                return {
                    "fits": False,
                    "status": "ENTITLEMENT_CONFLICT",
                    "warnings": ["Proposed change would violate an existing ticket holder's purchased section entitlement. Aborted."],
                    "changes": [],
                }

        changes = [{
            "id": new_tid,
            "guest": new_tk["guest_name"],
            "category": new_tk["ticket_category"],
            "previous_seat": "Not Assigned",
            "proposed_seat": f"{new_tk['seat_number']} ({new_tk['assigned_section']})",
            "is_new": True,
        }]
        for wt in working:
            if wt["ticket_id"] == new_tid:
                continue
            old = prev_by_id.get(wt["ticket_id"])
            if old and old["seat_number"] != wt["seat_number"]:
                changes.append({
                    "id": wt["ticket_id"],
                    "guest": wt["guest_name"],
                    "category": wt["ticket_category"],
                    "previous_seat": old["seat_number"] or "Not Assigned",
                    "proposed_seat": wt["seat_number"] or "Not Assigned",
                    "is_new": False,
                })

        affected = len(changes) - 1
        proposal = {
            "proposal_id": f"CP-{int(time.time() * 1000) % 1000000}",
            "created": _now(),
            "fits": True,
            "mode": "concert",
            "trigger_guest": new_tk["guest_name"],
            "category": new_tk["ticket_category"],
            "target_section": new_tk["assigned_section"],
            "proposed_tickets": working,
            "changes": changes,
            "affected_count": affected,
            "notification_summary": (
                f"Ready to notify {new_tk['guest_name']} ({new_tk['seat_number']}, {new_tk['assigned_section']})"
                + (f" and {affected} adjusted ticket holder(s) — zero entitlements downgraded." if affected else " — no existing seats moved.")
            ),
        }
        S.concert_pending_proposal = proposal
        return {k: v for k, v in proposal.items() if k != "proposed_tickets"}


@app.post("/api/concert/rsvp/confirm")
def confirm_concert_rsvp():
    """Step 2: Approve & commit the pending Concert reallocation proposal atomically."""
    with session(write=True):
        prop = S.concert_pending_proposal
        if not prop:
            raise HTTPException(404, "No pending Concert reallocation proposal to confirm.")
        proposed = prop["proposed_tickets"]
        # Final consistency checks: unique ticket IDs, unique seats, Paid-only seating
        tids = [t["ticket_id"] for t in proposed]
        seats = [t["seat_number"] for t in proposed if t["seat_number"]]
        if len(tids) != len(set(tids)):
            raise HTTPException(409, "Duplicate ticket ID detected. Previous plan preserved.")
        if len(seats) != len(set(seats)):
            raise HTTPException(409, "Duplicate seat assignment detected. Previous plan preserved.")
        for t in proposed:
            if t["seat_number"] and t["payment_status"] != "Paid":
                raise HTTPException(409, "Unpaid ticket cannot receive a confirmed seat. Previous plan preserved.")

        S.concert_tickets = proposed
        aws_notif = aws_services.publish_reallocation_alert(
            event_theme="concert",
            summary_text=f"{prop['trigger_guest']} ({prop['category']}) confirmed; {prop['affected_count']} seat(s) updated.",
            affected_guests=prop["changes"],
        )
        history_entry = {
            "id": prop["proposal_id"],
            "timestamp": _now(),
            "trigger_guest": prop["trigger_guest"],
            "category": prop["category"],
            "changes": prop["changes"],
            "affected_count": prop["affected_count"],
            "notified": [c["guest"] for c in prop["changes"]],
            "aws_notification": aws_notif,
        }
        S.concert_change_history.insert(0, history_entry)
        S.concert_pending_proposal = None
        payload = _concert_payload()
        payload["confirmed_entry"] = history_entry
        payload["aws_notification"] = aws_notif
        return payload


@app.post("/api/concert/rsvp/cancel")
def cancel_concert_rsvp():
    """Step 2 (reject): Cancel pending Concert reallocation proposal without altering live seats."""
    with session(write=True):
        S.concert_pending_proposal = None
        return _concert_payload()


@app.get("/api/concert/tickets")
def get_concert_tickets():
    with session(write=True):
        return _concert_payload()


@app.post("/api/concert/tickets")
def create_concert_ticket(body: ConcertTicketIn):
    if body.ticket_category not in CONCERT_CATEGORIES:
        raise HTTPException(422, f"Invalid ticket category '{body.ticket_category}'")
    with session(write=True):
        if S.concert_tickets is None:
            S.concert_tickets = []
        info = CONCERT_CATEGORIES[body.ticket_category]
        # Support booking 1 to 4 exact clicked seats in one atomic request
        raw_seats = []
        if body.requested_seats:
            raw_seats = [str(s).strip().upper() for s in body.requested_seats if str(s).strip()]
        elif body.requested_seat and str(body.requested_seat).strip():
            raw_seats = [str(body.requested_seat).strip().upper()]
        # Deduplicate while preserving selection order
        seats_req = list(dict.fromkeys(raw_seats))
        if len(seats_req) > 4:
            raise HTTPException(422, "You can book at most 4 seats in a single booking.")

        price = body.ticket_price if body.ticket_price is not None else info["default_price"]
        status = body.payment_status
        seat_count = max(1, len(seats_req))
        total_price = price * seat_count
        paid_total = body.amount_paid
        # Enforce strict payment integrity across the whole multi-seat booking
        if status == "Paid" and paid_total < total_price:
            status = "Partial" if paid_total > 0 else "Unpaid"
        elif status == "Unpaid":
            paid_total = 0
        elif status == "Partial" and paid_total >= total_price:
            status = "Paid"

        manual_slots = []
        if seats_req:
            pools = _concert_seat_pool()
            layout_meta = {x["id"]: x["label"] for x in _active_concert_layout()}
            for code in seats_req:
                found_slot = None
                found_sec = None
                for sec_id, pool in pools.items():
                    hit = next((s for s in pool if s["seat_number"].upper() == code), None)
                    if hit:
                        found_slot = hit
                        found_sec = sec_id
                        break
                if not found_slot:
                    raise HTTPException(422, f"Seat '{code}' does not exist in the current Concert layout.")
                sec_lbl = found_slot.get("section_label") or layout_meta.get(found_sec, found_sec)
                if found_sec != info["section"]:
                    raise HTTPException(
                        422,
                        f"Seat '{code}' is in {sec_lbl}, which does not match category '{body.ticket_category}' ({info['section_label']}).",
                    )
                already_held = next((x for x in S.concert_tickets if (x.get("seat_number") or "").upper() == code), None)
                if already_held:
                    raise HTTPException(409, f"Seat '{code}' is already booked by {already_held['guest_name']} ({already_held['ticket_id']}).")
                manual_slots.append((found_slot, sec_lbl))

        next_num = _next_concert_ticket_num(S.concert_tickets)
        booking_id = f"BK{int(time.time() * 1000) % 1000000:06d}" if seat_count > 1 else ""
        bdate = body.booking_date or time.strftime("%Y-%m-%d")
        created_tickets = []
        remaining_paid = paid_total

        for idx in range(seat_count):
            # Split payment cleanly across tickets in a group booking
            if status == "Paid":
                this_paid = price
            elif status == "Unpaid":
                this_paid = 0
            else:
                this_paid = min(price, remaining_paid) if idx < seat_count - 1 else remaining_paid
                remaining_paid = max(0, remaining_paid - this_paid)

            tk = {
                "ticket_id": f"TKT{next_num + idx:04d}",
                "guest_name": body.guest_name.strip(),
                "ticket_category": body.ticket_category,
                "ticket_price": price,
                "amount_paid": this_paid,
                "payment_status": status,
                "booking_date": bdate,
                "booking_id": booking_id or f"TKT{next_num + idx:04d}",
                "assigned_section": "Unassigned",
                "row_number": "",
                "seat_number": "",
            }
            if manual_slots and status == "Paid" and paid_total >= total_price:
                slot_obj, slot_lbl = manual_slots[idx]
                tk["assigned_section"] = slot_lbl
                tk["row_number"] = slot_obj["row_number"]
                tk["seat_number"] = slot_obj["seat_number"]
            S.concert_tickets.append(tk)
            created_tickets.append(tk)

        if manual_slots and status == "Paid" and paid_total >= total_price:
            overflow = opt_engine.optimize_concert_tickets(
                S.concert_tickets, section_layout=_active_concert_layout(), preserve_existing=True,
            ).get("overflow", [])
        elif manual_slots:
            overflow = []
        else:
            overflow = _allocate_concert_seats(S.concert_tickets)

        payload = _concert_payload()
        payload["created_ticket"] = created_tickets[0]
        payload["created_tickets"] = created_tickets
        payload["overflow"] = overflow
        return payload


@app.patch("/api/concert/tickets/{ticket_id}")
def update_concert_ticket(ticket_id: str, body: ConcertTicketPatchIn):
    with session(write=True):
        if S.concert_tickets is None:
            S.concert_tickets = []
        tk = next((x for x in S.concert_tickets if x["ticket_id"] == ticket_id), None)
        if not tk:
            raise HTTPException(404, f"Ticket '{ticket_id}' not found")
        if body.ticket_category is not None:
            if body.ticket_category not in CONCERT_CATEGORIES:
                raise HTTPException(422, f"Invalid ticket category '{body.ticket_category}'")
            tk["ticket_category"] = body.ticket_category
            if body.ticket_price is None:
                tk["ticket_price"] = CONCERT_CATEGORIES[body.ticket_category]["default_price"]
        if body.ticket_price is not None:
            tk["ticket_price"] = body.ticket_price
        if body.amount_paid is not None:
            tk["amount_paid"] = body.amount_paid
        if body.payment_status is not None:
            cur_status = tk["payment_status"]
            if cur_status in ("Cancelled", "Refunded") and body.payment_status in ("Cancelled", "Refunded"):
                raise HTTPException(409, f"Ticket '{ticket_id}' is already {cur_status}.")
            tk["payment_status"] = body.payment_status
            if body.payment_status == "Paid" and body.amount_paid is None:
                tk["amount_paid"] = tk["ticket_price"]
            elif body.payment_status == "Unpaid":
                tk["amount_paid"] = 0
        # Auto-downgrade Paid if amount_paid < ticket_price
        if tk["payment_status"] == "Paid" and int(tk["amount_paid"]) < int(tk["ticket_price"]):
            tk["payment_status"] = "Partial" if int(tk["amount_paid"]) > 0 else "Unpaid"
        # Preserve every other guest's seat in place so cancelling/refunding visually releases THAT exact seat!
        _allocate_concert_seats(S.concert_tickets, preserve_existing=True)
        payload = _concert_payload()
        payload["updated_ticket"] = tk
        return payload


@app.post("/api/concert/allocate")
def reallocate_concert_tickets():
    with session(write=True):
        if not S.concert_tickets:
            raise HTTPException(
                400,
                {
                    "fits": False,
                    "status": "NO_DATA",
                    "message": "No concert ticket data found. Please register guests or generate mock data first before running allocation.",
                    "suggestions": ["Open Registration to add tickets", "Open Mock Allocation to generate mock customers"],
                },
            )
        overflow = _allocate_concert_seats(S.concert_tickets)
        payload = _concert_payload()
        payload["overflow"] = overflow
        return payload


@app.post("/api/concert/mock")
def mock_concert_tickets(body: ConcertMockIn):
    with session(write=True):
        use_seed = int(body.seed) if body.seed is not None else random.randint(1000, 999999)
        S.concert_tickets = _seed_concert_tickets(
            seed=use_seed,
            customer_count=body.customer_count,
            include_unpaid=body.include_unpaid,
        )
        S.concert_pending_proposal = None
        payload = _concert_payload()
        payload["mock_seed"] = use_seed
        payload["requested_count"] = body.customer_count
        return payload


# ==============================================================================
# DYNAMIC EVENT REGISTRATION API (Wedding, Office, Concert, Banquet)
# ==============================================================================
class RegGuestIn(BaseModel):
    name: str
    category_id: str
    group_name: str = ""
    members: int = Field(1, ge=1)
    rsvp_status: str = "Confirmed"
    custom_values: dict = Field(default_factory=dict)


class RegImportIn(BaseModel):
    csv_text: str


class RegTemplateIn(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)


def _reg_payload(theme_raw: str):
    try:
        theme = reg_mod.normalize_theme(theme_raw)
    except ValueError as e:
        raise HTTPException(422, str(e))
    reg = reg_mod.ensure_reg_store(S)
    cfg = reg["configs"][theme]
    guests = reg["guests"][theme]
    return {
        "theme": theme,
        "config": cfg,
        "guests": guests,
        "summary": reg_mod.compute_registration_summary(cfg, guests, theme),
        "templates": [t for t in reg["templates"] if t.get("theme") == theme],
        "supported_field_types": sorted(reg_mod.SUPPORTED_FIELD_TYPES),
    }


@app.get("/api/registration/{theme}")
def get_registration(theme: str):
    with session(write=True):
        return _reg_payload(theme)


@app.put("/api/registration/{theme}/config")
def save_registration_config(theme: str, body: dict):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    clean, errors = reg_mod.validate_config(body, norm)
    if errors:
        raise HTTPException(422, {"message": "Invalid registration configuration", "errors": errors})
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        reg["configs"][norm] = clean
        return _reg_payload(norm)


@app.post("/api/registration/{theme}/templates")
def save_registration_template(theme: str, body: RegTemplateIn):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        cfg = reg["configs"][norm]
        tpl = {
            "id": f"TPL-{int(time.time() * 1000) % 1000000}",
            "name": body.name.strip(),
            "theme": norm,
            "config": json.loads(json.dumps(cfg)),
            "created": _now(),
        }
        reg["templates"].insert(0, tpl)
        payload = _reg_payload(norm)
        payload["saved_template"] = tpl
        return payload


@app.post("/api/registration/{theme}/guests")
def add_registration_guest(theme: str, body: RegGuestIn):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        cfg = reg["configs"][norm]
        guests = reg["guests"][norm]
        entry, errors = reg_mod.validate_guest_entry(cfg, body.model_dump(), guests, norm)
        if errors:
            raise HTTPException(422, {"message": errors[0], "errors": errors})
        guests.append(entry)
        payload = _reg_payload(norm)
        payload["guest"] = entry
        return payload


@app.put("/api/registration/{theme}/guests/{guest_id}")
def edit_registration_guest(theme: str, guest_id: str, body: RegGuestIn):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        cfg = reg["configs"][norm]
        guests = reg["guests"][norm]
        idx = next((i for i, g in enumerate(guests) if g["guest_id"] == guest_id), None)
        if idx is None:
            raise HTTPException(404, f"Registration '{guest_id}' not found")
        entry, errors = reg_mod.validate_guest_entry(cfg, body.model_dump(), guests, norm, editing_id=guest_id)
        if errors:
            raise HTTPException(422, {"message": errors[0], "errors": errors})
        guests[idx] = entry
        payload = _reg_payload(norm)
        payload["guest"] = entry
        return payload


@app.delete("/api/registration/{theme}/guests/{guest_id}")
def delete_registration_guest(theme: str, guest_id: str):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        guests = reg["guests"][norm]
        new_list = [g for g in guests if g["guest_id"] != guest_id]
        if len(new_list) == len(guests):
            raise HTTPException(404, f"Registration '{guest_id}' not found")
        reg["guests"][norm] = new_list
        return _reg_payload(norm)


@app.post("/api/registration/{theme}/import")
def import_registration_csv(theme: str, body: RegImportIn):
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        cfg = reg["configs"][norm]
        guests = reg["guests"][norm]
        res = reg_mod.parse_bulk_csv(body.csv_text, cfg, guests, norm)
        guests.extend(res["added"])
        payload = _reg_payload(norm)
        payload["import_result"] = {k: v for k, v in res.items() if k != "added"}
        return payload


@app.post("/api/registration/{theme}/sync-to-solver")
def sync_registration_to_solver(theme: str):
    """Explicit handoff from Registration into the matching seating strategy (never runs silently!)."""
    try:
        norm = reg_mod.normalize_theme(theme)
    except ValueError as e:
        raise HTTPException(422, str(e))
    with session(write=True):
        reg = reg_mod.ensure_reg_store(S)
        guests = reg["guests"][norm]
        if not guests:
            raise HTTPException(422, "Add at least one registration before syncing to the seating engine.")
        if norm == "concert":
            if S.concert_tickets is None:
                S.concert_tickets = []
            existing_names = {t["guest_name"].lower() for t in S.concert_tickets}
            synced = 0
            next_num = _next_concert_ticket_num(S.concert_tickets)
            for g in guests:
                if g["name"].lower() in existing_names:
                    continue
                cv = g.get("custom_values") or {}
                raw_cat = g["category_id"] if g["category_id"] in CONCERT_CATEGORIES else "Medium"
                price = int(cv.get("ticket_price", CONCERT_CATEGORIES[raw_cat]["default_price"]) or 0)
                paid = int(cv.get("amount_paid", 0) or 0)
                status = str(cv.get("payment_status") or "Unpaid")
                if status == "Paid" and paid < price:
                    status = "Partial" if paid > 0 else "Unpaid"
                S.concert_tickets.append({
                    "ticket_id": cv.get("ticket_id") or f"TKT{next_num:04d}",
                    "guest_name": g["name"],
                    "ticket_category": raw_cat,
                    "ticket_price": price,
                    "amount_paid": paid,
                    "payment_status": status,
                    "booking_date": str(cv.get("booking_date") or time.strftime("%Y-%m-%d")),
                    "assigned_section": "Unassigned",
                    "row_number": "",
                    "seat_number": "",
                })
                existing_names.add(g["name"].lower())
                next_num += 1
                synced += 1
            _allocate_concert_seats(S.concert_tickets, preserve_existing=True)
            return {
                "theme": norm,
                "synced": synced,
                "message": f"Synced {synced} concert registration(s). Only fully Paid tickets received confirmed seats.",
                "concert": _concert_payload(),
            }
        # Wedding / Office / Banquet: sync registered guests straight into the active theme's Guest List & solver state
        if S._norm_theme(S.active_theme) != norm:
            S.switch_theme(norm)
        if not hasattr(S, "reg_families"):
            S.reg_families = []
        if not hasattr(S, "reg_unit_info"):
            S.reg_unit_info = {}
        base_units = S.current_families()
        existing_names = {
            m.get("name", "").strip().lower()
            for u in base_units
            for m in S.unit_info.get(u["id"], {}).get("members", [])
        }
        existing_ids = {u["id"] for u in base_units}
        synced = 0
        synced_people = 0
        next_idx = len(S.reg_families) + 1
        n_guest = max(
            [int(m["guest_id"][1:]) for u in S.unit_info.values() for m in u.get("members", []) if str(m.get("guest_id", "")).startswith("G") and str(m.get("guest_id", ""))[1:].isdigit()] or [0]
        ) + 1

        for g in guests:
            gname = str(g.get("name", "")).strip()
            if not gname or gname.lower() in existing_names:
                continue
            cv = g.get("custom_values") or {}
            cid = str(g.get("category_id") or "")
            size = max(1, int(g.get("members", 1) or 1))
            raw_side = str(cv.get("side") or "").strip().lower()
            side = "bride" if raw_side == "bride" else ("groom" if raw_side == "groom" else "neutral")
            acc_str = str(cv.get("accessibility") or "").lower()
            wc_count = 1 if ("wheelchair" in acc_str or cid == "wheelchair") else 0
            elderly_count = 1 if ("elderly" in acc_str or cid == "elderly" or "grandparent" in str(cv.get("relationship", "")).lower()) else 0
            vip_flag = bool(
                cid in ("vip", "chairman", "md", "director", "gm", "vip_guest", "important_client", "business_partner")
                or str(cv.get("vip_status", "")).lower() in ("true", "1", "yes")
            )
            gtype = "friends" if cid in ("friends", "friends_relatives", "individual") else ("corporate" if norm == "office" else "family")

            uid = f"R{next_idx:03d}"
            while uid in existing_ids:
                next_idx += 1
                uid = f"R{next_idx:03d}"
            existing_ids.add(uid)

            members = []
            for m_i in range(size):
                gid = f"G{n_guest:03d}"
                n_guest += 1
                members.append({
                    "guest_id": gid,
                    "name": gname if m_i == 0 else f"{gname} ({m_i + 1})",
                    "age": 72 if (m_i == 0 and elderly_count) else 34,
                    "elderly": bool(m_i == 0 and elderly_count),
                    "wheelchair": bool(m_i == 0 and wc_count),
                    "role": cid or gtype,
                    "vip": vip_flag,
                })
            fam = {
                "id": uid,
                "size": size,
                "elderly": elderly_count,
                "wheelchair": wc_count,
                "grandparents": elderly_count,
                "parents": 0,
                "couples": 2 if size == 2 else 0,
                "children": 0,
                "friends": size if gtype == "friends" else 0,
                "relatives": size if gtype == "family" else 0,
                "vip": vip_flag,
                "guests": [m["guest_id"] for m in members],
                "side": side,
                "group_type": gtype,
            }
            u_info = {
                "type": gtype,
                "side": side,
                "vip": vip_flag,
                "members": members,
            }
            S.reg_families.append(fam)
            S.reg_unit_info[uid] = u_info
            S.unit_info[uid] = u_info
            if norm == "office":
                S.office_categories[uid] = cid if cid else "employee"
            existing_names.add(gname.lower())
            synced += 1
            synced_people += size
            next_idx += 1

        # Keep S.theme_cleared intact so previously cleared themes show ONLY the newly registered guests!
        S.theme_states[norm] = S._capture_snapshot()
        return {
            "theme": norm,
            "synced": synced,
            "total_guests": sum(f["size"] for f in S.current_families()),
            "message": (
                f"Synced {synced} {norm} registration(s) ({synced_people} guest(s)) into the Guest List."
                if synced > 0
                else f"All {len(guests)} {norm} registration(s) are already in the Guest List."
            ),
            "wedding": wedding_payload(),
        }


# ==============================================================================
# CUSTOM HALL & LAYOUT PRESETS (reusable across Wedding, Office, Concert, Banquet)
# ==============================================================================
class CustomLayoutIn(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)
    hall: str = Field("M", pattern="^[BM]$")
    tables: int = Field(40, ge=4, le=100)
    seats_per_table: int = Field(10, ge=4, le=12)
    arrangement: str = Field("fan", pattern="^(fan|rows)$")
    width: Optional[float] = Field(None, ge=24, le=90)
    height: Optional[float] = Field(None, ge=18, le=70)
    attending: Optional[int] = Field(None, ge=8, le=1200)
    concert_sections: Optional[list] = None


class ConcertSectionDim(BaseModel):
    id: str = Field(..., pattern="^(high|medium|low)$")
    rows: int = Field(..., ge=1, le=10)
    cols: int = Field(..., ge=4, le=30)


class ConcertLayoutIn(BaseModel):
    sections: list[ConcertSectionDim]


class AnalyzeImageIn(BaseModel):
    image_b64: str = Field(..., min_length=10)
    hall_width_m: float = Field(50.0, ge=15.0, le=120.0)
    hall_height_m: float = Field(32.0, ge=12.0, le=90.0)
    default_seats: int = Field(12, ge=2, le=16)


@app.post("/api/layouts/analyze-image")
def analyze_layout_image(body: AnalyzeImageIn):
    """Auto-detect tables, chairs, circular stage, and doors from an uploaded floor plan image."""
    raw_b64 = body.image_b64.strip()
    if "," in raw_b64 and raw_b64.startswith("data:"):
        raw_b64 = raw_b64.split(",", 1)[1]
    try:
        img_bytes = base64.b64decode(raw_b64)
    except Exception:
        raise HTTPException(422, "Invalid base64 image payload.")
    if len(img_bytes) > 15 * 1024 * 1024:
        raise HTTPException(413, "Image too large (max 15 MB).")
    try:
        from floorplan_cv import analyze_floorplan_image
    except ImportError as exc:
        raise HTTPException(501, f"Image analyzer dependencies not installed: {exc}")
    try:
        return analyze_floorplan_image(
            img_bytes,
            hall_width_m=body.hall_width_m,
            hall_height_m=body.hall_height_m,
            default_seats=body.default_seats,
        )
    except Exception as exc:
        logger.warning("floorplan_cv failed: %s", exc)
        raise HTTPException(422, f"Could not analyze floor plan image: {exc}")


class AiLayoutIn(BaseModel):
    prompt: str = Field("", max_length=600)
    requirements: Optional[dict] = None


class ValidateLayoutIn(BaseModel):
    items: list = Field(default_factory=list)
    hall_width: float = Field(44.0, ge=10.0, le=120.0)
    hall_height: float = Field(30.0, ge=10.0, le=90.0)
    target_guests: Optional[int] = None


@app.post("/api/layouts/ai-generate")
def ai_generate_layout(body: AiLayoutIn):
    """Generate a geometrically validated floor-plan proposal from natural language & requirements."""
    from ai_layout import generate_ai_layout
    return generate_ai_layout(body.prompt, body.requirements)


@app.post("/api/layouts/validate")
def validate_layout(body: ValidateLayoutIn):
    """Run geometric validation (overlaps, blocked exits, aisle spacing, sightlines & fix suggestions)."""
    from ai_layout import validate_layout_geometry
    return validate_layout_geometry(
        body.items,
        hall_w=body.hall_width,
        hall_h=body.hall_height,
        target_guests=body.target_guests,
    )


@app.get("/api/layouts")
def get_custom_layouts():
    with session():
        return {
            "layouts": list(S.custom_layouts),
            "concert_sections": _active_concert_layout(),
        }


@app.post("/api/layouts")
def save_custom_layout(body: CustomLayoutIn):
    with session(write=True):
        item = {
            "id": f"LAY-{int(time.time() * 1000) % 1000000}",
            "name": body.name.strip(),
            "hall": body.hall,
            "tables": body.tables,
            "seats_per_table": body.seats_per_table,
            "arrangement": body.arrangement,
            "width": body.width,
            "height": body.height,
            "attending": body.attending,
            "concert_sections": body.concert_sections or _active_concert_layout(),
            "created": _now(),
        }
        S.custom_layouts.insert(0, item)
        return {"saved": item, "layouts": list(S.custom_layouts)}


@app.delete("/api/layouts/{layout_id}")
def delete_custom_layout(layout_id: str):
    with session(write=True):
        before = len(S.custom_layouts)
        S.custom_layouts = [x for x in S.custom_layouts if x["id"] != layout_id]
        if len(S.custom_layouts) == before:
            raise HTTPException(404, f"Layout '{layout_id}' not found")
        return {"layouts": list(S.custom_layouts)}


@app.put("/api/concert/layout")
def update_concert_layout(body: ConcertLayoutIn):
    with session(write=True):
        base_map = {s["id"]: dict(s) for s in CONCERT_SECTION_LAYOUT}
        next_layout = []
        for s in body.sections:
            item = base_map[s.id]
            item["rows"] = s.rows
            item["cols"] = s.cols
            next_layout.append(item)
        if {s["id"] for s in next_layout} != {"high", "medium", "low"}:
            raise HTTPException(422, "Must provide all 3 sections: high, medium, low")
        # Order Front -> Middle -> Rear
        order = {"high": 0, "medium": 1, "low": 2}
        next_layout.sort(key=lambda x: order[x["id"]])
        S.concert_section_layout = next_layout
        if S.concert_tickets is None:
            S.concert_tickets = []
        overflow = _allocate_concert_seats(S.concert_tickets, preserve_existing=False) if S.concert_tickets else []
        payload = _concert_payload()
        payload["overflow"] = overflow
        return payload


def _active_hall_tables():
    """Return active hall dimensions + tables (applies saved custom drag-and-drop geometry if present)."""
    geom = S.custom_geometry
    if geom and geom.get("tables"):
        return geom["width"], geom["height"], geom["tables"]
    return S.layout["hall"]["width"], S.layout["hall"]["height"], S.tables


def _recompute_table_metrics(tables, width, height):
    """Recompute warmth, mandap/stage visibility, and walking distance after dragging/resizing tables."""
    import math
    heaters = S.layout.get("heaters", [])
    mandap = S.layout.get("mandap")
    mx = mandap["cx"] if mandap else width / 2.0
    my = mandap["cy"] if mandap else 2.5
    ent = S.layout.get("main_entrance") or {"x": width / 2.0, "y": height}
    max_d = math.hypot(width, height) or 1.0
    out = []
    for t in tables:
        x = max(1.2, min(width - 1.2, round(float(t["x"]), 2)))
        y = max(1.2, min(height - 1.2, round(float(t["y"]), 2)))
        cap = max(2, min(16, int(t.get("capacity", 10))))
        acc = bool(t.get("accessible", False))
        # Warmth from nearest heaters (matches generator feel)
        if heaters:
            w_val = 54.0
            for h in heaters:
                d = math.hypot(x - h["x"], y - h["y"])
                w_val += 24.0 / (1.0 + (d / 7.5) ** 1.7)
            warmth = round(max(50.0, min(96.0, w_val)), 1)
        else:
            warmth = 68.0
        # Visibility from front-centre mandap / stage
        dv = math.hypot(x - mx, y - my)
        vis = round(max(30.0, min(99.0, 100.0 * (1.0 - dv / (max_d * 0.92)))), 1)
        # Walking distance from main entrance
        walk = round(math.hypot(x - ent["x"], y - ent["y"]), 1)
        out.append({
            "id": str(t["id"]),
            "x": x,
            "y": y,
            "capacity": cap,
            "accessible": acc,
            "warmth": warmth,
            "mandap_visibility": vis,
            "draft_exposure": round(max(10.0, min(75.0, 20.0 + (1.0 - min(x, width - x) / (width / 2.0)) * 35.0)), 1),
            "walking_distance": walk,
        })
    return out


class LayoutTableIn(BaseModel):
    id: str
    x: float
    y: float
    capacity: int = Field(10, ge=2, le=16)
    accessible: bool = False


class LayoutGeometryIn(BaseModel):
    width: float = Field(..., ge=20, le=120)
    height: float = Field(..., ge=14, le=90)
    tables: list[LayoutTableIn] = Field(..., min_length=1, max_length=120)


@app.put("/api/layout/geometry")
def save_layout_geometry(body: LayoutGeometryIn):
    """Persist dragged table coordinates, added/deleted tables, capacities & hall dimensions.

    Automatically recomputes warmth, visibility & walking distance so every theme
    (Wedding, Office, Banquet) optimises against the customised layout.
    """
    with session(write=True):
        recomputed = _recompute_table_metrics([t.model_dump() for t in body.tables], body.width, body.height)
        S.custom_geometry = {
            "width": round(float(body.width), 1),
            "height": round(float(body.height), 1),
            "tables": recomputed,
        }
        # Apply live to S.tables & S.layout copy
        S.tables = recomputed
        S.layout = {
            **S.layout,
            "hall": {**S.layout["hall"], "width": S.custom_geometry["width"], "height": S.custom_geometry["height"]},
        }
        # Drop stale plan assignments referencing deleted tables
        if S.versions:
            valid_ids = {t["id"] for t in recomputed}
            last_plan = S.versions[-1]["plan"]
            if any(tid not in valid_ids for tid in last_plan.values()):
                S.versions = []
        logger.info("Saved custom hall geometry: %.1fx%.1fm, %d tables", body.width, body.height, len(recomputed))
        return wedding_payload()


@app.delete("/api/layout/geometry")
def reset_layout_geometry():
    """Revert to the generated default hall geometry."""
    with session(write=True):
        S.custom_geometry = None
        S.load_static(S.data_dir)
        return wedding_payload()


@app.post("/api/undo")
def undo():
    """Go back one plan version (and remove the late group that version added)."""
    with session(write=True):
        if len(S.versions) < 2:
            raise HTTPException(400, "Nothing to undo")
        S.versions.pop()
        keep = S.versions[-1]["late_count"]
        for gone in S.late_families[keep:]:
            S.unit_info.pop(gone["id"], None)
        S.late_families = S.late_families[:keep]
        S.default_late_used = any(v.get("used_default") for v in S.versions)
        return version_payload()


class ThemeSwitchIn(BaseModel):
    theme: str = Field(..., min_length=1, max_length=24)


class ResetIn(BaseModel):
    theme: Optional[str] = None


@app.post("/api/theme/switch")
def switch_theme(body: ThemeSwitchIn):
    """Save the current theme's data snapshot and switch to another theme without erasing or sharing data."""
    with session(write=True):
        S.switch_theme(body.theme)
        return {
            "active_theme": S.active_theme,
            "wedding": wedding_payload(),
            "concert": _concert_payload(),
        }


@app.post("/api/reset")
def reset(body: Optional[ResetIn] = None):
    """Clear data for one theme (preserving all other themes) or all themes when theme='all'."""
    with session(write=True):
        target = (body.theme if body and body.theme else None)
        if not target or target.lower() == "all":
            S.clear_dynamic()
        else:
            S.clear_theme_only(target, clear_guests=True)
        return {
            "cleared_theme": target or "all",
            "active_theme": S.active_theme,
            "wedding": wedding_payload(),
            "concert": _concert_payload(),
        }


@app.post("/api/generate")
def generate(body: Optional[GenerateIn] = None):
    """Generate mock data for the active theme only without affecting other themes, Concert, or Registration."""
    body = body or GenerateIn()
    cfg = {
        "seed": body.seed if body.seed is not None else random.SystemRandom().randrange(1_000_000),
        "hall": body.hall or "M",
        "attending": body.attending,
        "tables": body.tables,
        "seats_per_table": body.seats_per_table,
        "width": body.width,
        "height": body.height,
        "arrangement": body.arrangement,
    }
    with session(write=True):
        S.load_static(prepare_work_dir(cfg))
        S._static_key = json.dumps(cfg, sort_keys=True)
        S.config = cfg
        S.theme_cleared = False
        S.late_families = []
        S.reg_families = []
        S.reg_unit_info = {}
        S.versions = []
        S.default_late_used = False
        S.office_categories = {}
        S.office_late_ids = []
        S.office_pending_proposal = None
        S.office_change_history = []
        S.custom_geometry = None
        S.unit_info = dict(S.base_unit_info)
        cur = S._norm_theme(S.active_theme)
        if cur != "concert":
            S.theme_states[cur] = S._capture_snapshot()
        return wedding_payload()


# ---------------------------------------------------------------- AWS Lambda entry point
try:
    from mangum import Mangum

    handler = Mangum(app, lifespan="off")
except ImportError:           # local development does not need Mangum
    handler = None
