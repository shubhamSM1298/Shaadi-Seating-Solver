"""Garam Baithak seating solver (OR-Tools CP-SAT), built in stages.

Stage 1: capacity + families stay together
Stage 2: + conflict pairs (the two uncles) at different tables
Stage 3: + elderly families only at warm tables
Stage 4: + wheelchair families only at accessible tables, with extra clearance seats
Stage 5: + comfort objective (priority-weighted warmth)

Modelling choice: variables are per FAMILY, not per guest, so "families stay
together" holds by construction and the model stays small (110 x 40 booleans).
"""
import csv
import json
import os
import sys
import time

from ortools.sat.python import cp_model

HERE = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(HERE, "data")

STAGE_NAMES = {
    1: "capacity + families together",
    2: "+ uncles apart",
    3: "+ elderly at warm tables",
    4: "+ wheelchair access and space",
    5: "+ comfort objective",
}


def _flag(value):
    return str(value).strip().lower() == "true"


def load_data(data_dir=DATA_DIR):
    with open(os.path.join(data_dir, "guests.csv")) as f:
        guests = list(csv.DictReader(f))
    with open(os.path.join(data_dir, "tables.csv")) as f:
        tables = list(csv.DictReader(f))
    with open(os.path.join(data_dir, "constraints.json")) as f:
        constraints = json.load(f)

    families = {}
    for g in guests:
        fam = families.setdefault(
            g["family_id"],
            {"id": g["family_id"], "size": 0, "elderly": 0, "wheelchair": 0, "guests": []},
        )
        fam["size"] += 1
        fam["elderly"] += _flag(g["elderly"])
        fam["wheelchair"] += _flag(g["wheelchair"])
        fam["guests"].append(g["guest_id"])

    tables = [
        {
            "id": t["table_id"],
            "x": float(t["x"]),
            "y": float(t["y"]),
            "capacity": int(t["capacity"]),
            "accessible": _flag(t["wheelchair_accessible"]),
            "warmth": float(t["warmth_score"]),
        }
        for t in tables
    ]
    return list(families.values()), tables, constraints


def family_priority(fam):
    """Who deserves the warm tables most (used in the comfort objective)."""
    return fam["size"] + 3 * fam["elderly"] + 3 * fam["wheelchair"]


def solve(families, tables, constraints, stage=5, time_limit=20.0):
    model = cp_model.CpModel()
    F, T = range(len(families)), range(len(tables))
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]

    # x[f][t] = 1 if family f sits at table t
    x = [[model.NewBoolVar(f"x_{f}_{t}") for t in T] for f in F]

    # Stage 1: each family at exactly one table; capacity respected
    for f in F:
        model.AddExactlyOne(x[f])
    for t in T:
        used = []
        for f in F:
            fam = families[f]
            # a wheelchair user needs extra clearance seats beyond their own seat
            extra = fam["wheelchair"] * seats_lost if stage >= 4 else 0
            used.append((fam["size"] + extra) * x[f][t])
        model.Add(sum(used) <= tables[t]["capacity"])

    # Stage 2: conflicting guests never share a table
    if stage >= 2:
        fam_index = {fam["id"]: i for i, fam in enumerate(families)}
        for c in constraints["conflicts"]:
            fa, fb = fam_index[c["family_a"]], fam_index[c["family_b"]]
            for t in T:
                model.Add(x[fa][t] + x[fb][t] <= 1)

    # Stage 3: elderly families only at warm tables
    if stage >= 3:
        for f in F:
            if families[f]["elderly"]:
                for t in T:
                    if tables[t]["warmth"] < min_warmth:
                        model.Add(x[f][t] == 0)

    # Stage 4: wheelchair families only at accessible tables
    if stage >= 4:
        for f in F:
            if families[f]["wheelchair"]:
                for t in T:
                    if not tables[t]["accessible"]:
                        model.Add(x[f][t] == 0)

    # Stage 5: maximise priority-weighted warmth
    if stage >= 5:
        model.Maximize(
            sum(
                family_priority(families[f]) * round(tables[t]["warmth"] * 10) * x[f][t]
                for f in F
                for t in T
            )
        )

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.num_workers = 8
    started = time.time()
    status = solver.Solve(model)
    elapsed = time.time() - started

    result = {
        "stage": stage,
        "status": solver.StatusName(status),
        "seconds": round(elapsed, 2),
        "objective": None,
        "plan": None,
    }
    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        plan = {}
        for f in F:
            for t in T:
                if solver.Value(x[f][t]):
                    plan[families[f]["id"]] = tables[t]["id"]
        result["plan"] = plan
        if stage >= 5:
            result["objective"] = solver.ObjectiveValue()
    return result


def verify(plan, families, tables, constraints, stage=5):
    """Independent check of the rules active at `stage`. Returns a list of violations."""
    problems = []
    tbl = {t["id"]: t for t in tables}
    fam = {f["id"]: f for f in families}
    load = {t["id"]: 0 for t in tables}

    for fid, f in fam.items():
        if fid not in plan:
            problems.append(f"{fid} has no table")
            continue
        t = tbl[plan[fid]]
        extra = f["wheelchair"] * constraints["seats_lost_per_wheelchair"] if stage >= 4 else 0
        load[t["id"]] += f["size"] + extra
        if stage >= 3 and f["elderly"] and t["warmth"] < constraints["elderly_min_warmth"]:
            problems.append(f"{fid} (elderly) at cold table {t['id']} ({t['warmth']})")
        if stage >= 4 and f["wheelchair"] and not t["accessible"]:
            problems.append(f"{fid} (wheelchair) at inaccessible table {t['id']}")
    for tid, used in load.items():
        if used > tbl[tid]["capacity"]:
            problems.append(f"{tid} over capacity: {used}/{tbl[tid]['capacity']}")
    for c in constraints["conflicts"] if stage >= 2 else []:
        if plan[c["family_a"]] == plan[c["family_b"]]:
            problems.append(f"conflict pair {c['guest_a']}/{c['guest_b']} share {plan[c['family_a']]}")
    return problems


def summarise(plan, families, tables, constraints):
    tbl = {t["id"]: t for t in tables}
    fam = {f["id"]: f for f in families}

    def avg_warmth(selector):
        guests = sum(f["size"] for f in fam.values() if selector(f))
        total = sum(f["size"] * tbl[plan[f["id"]]]["warmth"] for f in fam.values() if selector(f))
        return total / guests if guests else 0

    print(f"  tables used: {len(set(plan.values()))}/{len(tables)}")
    print(f"  avg warmth per guest: all {avg_warmth(lambda f: True):.1f} | "
          f"elderly families {avg_warmth(lambda f: f['elderly']):.1f} | "
          f"wheelchair families {avg_warmth(lambda f: f['wheelchair']):.1f}")
    for c in constraints["conflicts"]:
        print(f"  uncles: {c['guest_a']} at {plan[c['family_a']]}, {c['guest_b']} at {plan[c['family_b']]}")
    for f in families:
        if f["wheelchair"]:
            t = tbl[plan[f["id"]]]
            print(f"  wheelchair family {f['id']} -> {t['id']} (accessible, warmth {t['warmth']})")


def main():
    families, tables, constraints = load_data()
    print(f"{len(families)} families, {sum(f['size'] for f in families)} guests, {len(tables)} tables\n")

    final = None
    for stage in range(1, 6):
        r = solve(families, tables, constraints, stage=stage)
        line = f"Stage {stage} [{STAGE_NAMES[stage]}]: {r['status']} in {r['seconds']}s"
        if r["objective"] is not None:
            line += f", objective {r['objective']:.0f}"
        print(line)
        if r["plan"] is None:
            print("  no plan found; stop here and check the data")
            return 1
        problems = verify(r["plan"], families, tables, constraints, stage=stage)
        print(f"  rule violations at this stage: {len(problems)}")
        if problems:
            print("  ", problems[:5])
        final = r

    print("\nFinal plan (stage 5):")
    problems = verify(final["plan"], families, tables, constraints, stage=5)
    print(f"  rule violations: {len(problems)}")
    summarise(final["plan"], families, tables, constraints)

    out = os.path.join(DATA_DIR, "plan.json")
    with open(out, "w") as f:
        json.dump(final["plan"], f, indent=2, sort_keys=True)
    print(f"\nSaved {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
