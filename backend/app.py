"""Garam Baithak API (FastAPI) - wraps the seating solver, the late-RSVP repair
and the wedding generator so the floor-plan UI can drive them.

Run from the backend folder:
    pip install -r requirements.txt
    uvicorn app:app --reload --port 8000
Interactive docs: http://localhost:8000/docs

State lives in memory (one wedding, a stack of plan versions). Day 3 swaps the
storage for DynamoDB and the solver calls for Lambda; the endpoints stay the same.
"""
import csv
import json
import os
import subprocess
import sys
import threading
import time
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
SOLVER_DIR = ROOT / "solver"
sys.path.insert(0, str(SOLVER_DIR))

import repair_rsvp as rr  # noqa: E402
import seating_solver as ss  # noqa: E402

DATA_DIR = Path(os.environ.get("GB_DATA_DIR", SOLVER_DIR / "data"))


def _now():
    return time.strftime("%Y-%m-%dT%H:%M:%S")


def _flag(value):
    return str(value).strip().lower() == "true"


# ---------------------------------------------------------------- state
class State:
    def __init__(self):
        self.lock = threading.RLock()
        self.load()

    def load(self):
        """(Re)load the wedding from DATA_DIR and clear every plan."""
        self.families, self.tables, self.constraints = ss.load_data(str(DATA_DIR))
        with open(DATA_DIR / "guests.csv", newline="") as f:
            guest_rows = list(csv.DictReader(f))
        with open(DATA_DIR / "floor_layout.json") as f:
            self.layout = json.load(f)
        with open(DATA_DIR / "meta.json") as f:
            self.meta = json.load(f)
        with open(DATA_DIR / "late_rsvp.json") as f:
            self.late_default = json.load(f)

        self.unit_info = {}
        for g in guest_rows:
            u = self.unit_info.setdefault(
                g["family_id"], {"type": g["group_type"], "side": g["side"], "members": []}
            )
            u["members"].append({
                "guest_id": g["guest_id"], "name": g["name"], "age": int(g["age"]),
                "elderly": _flag(g["elderly"]), "wheelchair": _flag(g["wheelchair"]),
            })
        self.late_families = []      # accepted late RSVP units, in order
        self.versions = []           # plan history, newest last
        self.default_late_used = False

    # -- helpers
    def current_families(self):
        count = self.versions[-1]["late_count"] if self.versions else 0
        return self.families + self.late_families[:count]

    def unit_payload(self, fam):
        info = self.unit_info[fam["id"]]
        return {
            "id": fam["id"], "type": info["type"], "side": info["side"], "size": fam["size"],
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
            if gtype == "family" and body.size < 2 or gtype == "family" and body.size > 6:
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
            "guests": [m["guest_id"] for m in members],
            "side": side, "group_type": gtype,
        }
        return fam, {"type": gtype, "side": side, "members": members}, used_default


S = State()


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
        "moved": v["moved"], "new_unit": v.get("new_unit"),
        "solver": v.get("solver"),
        "history": [{"version": x["version"], "kind": x["kind"], "moved": len(x["moved"]),
                     "created": x["created"]} for x in S.versions],
    }


def wedding_payload():
    fams = S.current_families()
    d = S.late_default
    return {
        "meta": S.meta,
        "hall": S.layout["hall"],
        "heaters": S.layout["heaters"], "doors": S.layout["doors"],
        "open_sides": S.layout["open_sides"], "features": S.layout.get("features", []),
        "tables": [{"id": t["id"], "x": t["x"], "y": t["y"], "capacity": t["capacity"],
                    "accessible": t["accessible"], "warmth": t["warmth"]} for t in S.tables],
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


def push_version(kind, plan, moved, **extra):
    S.versions.append({
        "version": (S.versions[-1]["version"] + 1) if S.versions else 1,
        "kind": kind, "created": _now(), "plan": plan, "moved": moved,
        "late_count": len(S.late_families), **extra,
    })


# ---------------------------------------------------------------- request models
class SolveIn(BaseModel):
    time_limit: float = Field(8.0, ge=1, le=60)
    use_saved: bool = False       # use solver/data/plan.json if it is valid (repeatable demos)
    save: bool = False            # write the new plan to solver/data/plan.json


class RsvpIn(BaseModel):
    size: Optional[int] = Field(None, ge=1, le=10)      # omit to use the prepared late RSVP
    group_type: Optional[str] = Field(None, pattern="^(family|friends)$")
    side: Optional[str] = Field(None, pattern="^(groom|bride)$")
    elderly: int = Field(0, ge=0)
    wheelchair: int = Field(0, ge=0)
    time_limit: float = Field(10.0, ge=1, le=60)


class GenerateIn(BaseModel):
    seed: Optional[int] = Field(None, ge=0)
    hall: Optional[str] = Field(None, pattern="^[AB]$")
    attending: Optional[int] = Field(None, ge=100, le=500)


# ---------------------------------------------------------------- app
app = FastAPI(title="Garam Baithak seating API", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


@app.get("/api/health")
def health():
    return {"status": "ok", "wedding_seed": S.meta.get("seed"), "hall": S.meta.get("hall_name")}


@app.get("/api/wedding")
def get_wedding():
    """Everything the UI needs: hall, tables, guest groups, rules and the current plan (or null)."""
    with S.lock:
        return wedding_payload()


@app.post("/api/solve")
def solve(body: Optional[SolveIn] = None):
    """Seat everyone from scratch (keeps any late RSVP groups already accepted)."""
    body = body or SolveIn()
    with S.lock:
        fams = S.current_families()
        plan, info = None, None
        if body.use_saved and (DATA_DIR / "plan.json").is_file():
            with open(DATA_DIR / "plan.json") as f:
                saved = json.load(f)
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
            with open(DATA_DIR / "plan.json", "w") as f:
                json.dump(plan, f, indent=2, sort_keys=True)
        push_version("solve", plan, [], solver=info)
        return version_payload()


@app.post("/api/rsvp")
def late_rsvp(body: Optional[RsvpIn] = None):
    """A late family or friend group arrives: repair the current plan with the fewest moves."""
    body = body or RsvpIn()
    with S.lock:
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
    with S.lock:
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
    with S.lock:
        S.load()
        return wedding_payload()


@app.post("/api/generate")
def generate(body: Optional[GenerateIn] = None):
    """Make a new random wedding (optionally pick seed, hall A or B, head-count)."""
    body = body or GenerateIn()
    cmd = [sys.executable, str(SOLVER_DIR / "generate_data.py"), "--out", str(DATA_DIR)]
    if body.seed is not None:
        cmd += ["--seed", str(body.seed)]
    if body.hall:
        cmd += ["--hall", body.hall]
    if body.attending is not None:
        cmd += ["--attending", str(body.attending)]
    with S.lock:
        done = subprocess.run(cmd, capture_output=True, text=True)
        if done.returncode != 0:
            raise HTTPException(500, f"Generator failed: {done.stderr[-300:]}")
        S.load()
        return wedding_payload()
