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
import csv
import json
import os
import random
import subprocess
import sys
import threading
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
SOLVER_DIR = Path(os.environ.get("GB_SOLVER_DIR") or ROOT / "solver")
sys.path.insert(0, str(SOLVER_DIR))

import repair_rsvp as rr  # noqa: E402
import seating_solver as ss  # noqa: E402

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
    """AWS: the session is one DynamoDB item (a JSON string, so no number-type surprises)."""
    kind = "dynamodb"
    KEY = {"pk": "wedding#current"}

    def __init__(self, table_name):
        import boto3  # already present in the Lambda Python image
        self.table = boto3.resource("dynamodb").Table(table_name)

    def get(self):
        item = self.table.get_item(Key=self.KEY).get("Item")
        return json.loads(item["blob"]) if item else None

    def put(self, data):
        self.table.put_item(Item={**self.KEY, "blob": json.dumps(data), "updated": _now()})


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

    # -- the session (plan history and late guests, saved in the store)
    def clear_dynamic(self):
        self.late_families = []      # accepted late RSVP units, in order
        self.versions = []           # plan history, newest last
        self.default_late_used = False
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
        self.unit_info = dict(self.base_unit_info)
        self.unit_info.update(dyn.get("late_unit_info", {}))

    def persist(self):
        self.versions = self.versions[-MAX_VERSIONS_KEPT:]
        STORE.put({
            "config": self.config,
            "versions": self.versions,
            "late_families": self.late_families,
            "late_unit_info": {f["id"]: self.unit_info[f["id"]] for f in self.late_families},
            "default_late_used": self.default_late_used,
        })

    # -- helpers
    def current_families(self):
        count = self.versions[-1]["late_count"] if self.versions else 0
        return self.families + self.late_families[:count]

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
    return {
        "version": v["version"], "kind": v["kind"], "created": v["created"],
        "plan": v["plan"],
        "stats": compute_stats(v["plan"], fams, S.tables, S.constraints, S.unit_info),
        "violations": ss.verify(v["plan"], fams, S.tables, S.constraints, stage=5),
        "scorecard": ss.evaluate_scorecard(v["plan"], fams, S.tables, S.constraints),
        "moved": v["moved"], "new_unit": v.get("new_unit"),
        "solver": v.get("solver"),
        "history": [{"version": x["version"], "kind": x["kind"], "moved": len(x["moved"]),
                     "created": x["created"]} for x in S.versions],
    }


def wedding_payload():
    fams = S.current_families()
    d = S.late_default
    layout_meta = {lt["table_id"]: lt for lt in S.layout.get("tables", []) if "table_id" in lt}
    payload = {
        "meta": S.meta,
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


class RsvpIn(BaseModel):
    size: Optional[int] = Field(None, ge=1, le=10)      # omit to use the prepared late RSVP
    group_type: Optional[str] = Field(None, pattern="^(family|friends)$")
    side: Optional[str] = Field(None, pattern="^(groom|bride)$")
    elderly: int = Field(0, ge=0)
    wheelchair: int = Field(0, ge=0)
    time_limit: float = Field(10.0, ge=1, le=60)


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
app = FastAPI(title="Garam Baithak seating API", version="0.2.0")
ORIGINS = [o.strip() for o in os.environ.get("GB_ALLOWED_ORIGINS", "*").split(",") if o.strip()]
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["*"], allow_headers=["*"])


@app.get("/api/health")
def health():
    return {"status": "ok", "store": STORE.kind}


@app.get("/api/wedding")
def get_wedding():
    """Everything the UI needs: hall, tables, guest groups, rules and the current plan (or null)."""
    with session():
        return wedding_payload()


@app.post("/api/solve")
def solve(body: Optional[SolveIn] = None):
    """Seat everyone from scratch (keeps any late RSVP groups already accepted)."""
    body = body or SolveIn()
    with session(write=True):
        fams = S.current_families()
        plan, info = None, None
        saved_path = S.data_dir / "plan.json"
        if body.use_saved and saved_path.is_file():
            saved = json.loads(saved_path.read_text())
            if set(saved) == {f["id"] for f in fams} and not ss.verify(saved, fams, S.tables, S.constraints):
                plan, info = saved, {"status": "SAVED", "seconds": 0}
        if plan is None:
            r = ss.solve(fams, S.tables, S.constraints, stage=5, time_limit=body.time_limit)
            if r["plan"] is None:
                guests = sum(f["size"] for f in fams)
                raise HTTPException(409, {
                    "fits": False, "status": r["status"],
                    "message": f"No valid plan for {guests} guests in {sum(t['capacity'] for t in S.tables)} seats. "
                               "Families stay together, so a nearly full hall can be impossible.",
                    "suggestions": ["Add a table", "Lower the head-count", "Split a large group across two tables"],
                })
            plan, info = r["plan"], {"status": r["status"], "seconds": r["seconds"]}
        if body.save:
            try:
                saved_path.write_text(json.dumps(plan, indent=2, sort_keys=True))
            except OSError:
                raise HTTPException(400, "This deployment cannot save plan.json")
        push_version("solve", plan, [], solver=info)
        return version_payload()


@app.post("/api/rsvp")
def late_rsvp(body: Optional[RsvpIn] = None):
    """A late family or friend group arrives: repair the current plan with the fewest moves."""
    body = body or RsvpIn()
    with session(write=True):
        if not S.versions:
            raise HTTPException(409, "Solve the plan first (POST /api/solve)")
        fams = S.current_families()
        late, info, used_default = S.build_late(body)
        old_plan = S.versions[-1]["plan"]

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


@app.post("/api/reset")
def reset():
    """Clear all plans and late groups; keep the same wedding (for another take of the demo)."""
    with session(write=True):
        S.clear_dynamic()
        return wedding_payload()


@app.post("/api/generate")
def generate(body: Optional[GenerateIn] = None):
    """Make a new wedding with Mandap Hall (M) or Courtyard Hall (B), any table count, capacity, dimensions, or guest count."""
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
        S.clear_dynamic()
        return wedding_payload()


# ---------------------------------------------------------------- AWS Lambda entry point
try:
    from mangum import Mangum

    handler = Mangum(app, lifespan="off")
except ImportError:           # local development does not need Mangum
    handler = None
