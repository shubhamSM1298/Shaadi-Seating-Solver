"""Garam Baithak seating solver (OR-Tools CP-SAT), built and verified in 6 stages.

Stage 1: each family at exactly one table, table capacity respected
Stage 2: + conflict pairs (the two uncles) at different tables
Stage 3: + elderly families only at warm tables (>= elderly_min_warmth)
Stage 4: + wheelchair families only at accessible tables, with fewer usable chairs
           (each wheelchair consumes `seats_lost_per_wheelchair` extra clearance seats)
Stage 5: + comfort objective (maximise priority-weighted warmth)
Stage 6: + stability penalty for late RSVP repair (minimise moved families first,
           breaking ties by Stage 5 comfort; clear report when infeasible)

Modelling choice: variables are per FAMILY (including friend groups), not per guest,
so "families stay together" holds by construction and the model stays compact.

Usage:
  python seating_solver.py                       # run stages 1-6 (saves plan.json & plan_repaired.json)
  python seating_solver.py --data-dir ./data     # point at a separate data folder
  python seating_solver.py --plan plan.json      # run Stage 6 repair against an existing saved plan
  python seating_solver.py --stage 5             # solve up to a specific stage (1-6)
"""
import argparse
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
    4: "+ wheelchair access and reduced capacity",
    5: "+ comfort objective",
    6: "+ stability penalty (late RSVP repair)",
}


def resolve_data_dir(explicit_dir=None):
    """Use --data-dir if given; otherwise DATA_DIR if populated, else HERE."""
    if explicit_dir:
        return explicit_dir
    if os.path.isfile(os.path.join(DATA_DIR, "guests.csv")):
        return DATA_DIR
    return HERE


def _flag(value):
    return str(value).strip().lower() == "true"


def effective_seats(fam, seats_lost):
    """Seats consumed by a family: headcount plus wheelchair clearance seats."""
    return fam["size"] + fam["wheelchair"] * seats_lost


def family_priority(fam):
    """Who deserves the warm tables most (used in the Stage 5 comfort objective)."""
    return fam["size"] + 3 * fam["elderly"] + 3 * fam["wheelchair"]


def load_data(data_dir=None):
    data_dir = resolve_data_dir(data_dir)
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


def load_late_family(late_path):
    with open(late_path) as f:
        data = json.load(f)
    guests = data["guests"]
    return {
        "id": data["family_id"],
        "size": len(guests),
        "elderly": sum(_flag(g["elderly"]) for g in guests),
        "wheelchair": sum(_flag(g["wheelchair"]) for g in guests),
        "guests": [g["guest_id"] for g in guests],
        "side": data.get("side", "unknown"),
        "group_type": data.get("group_type", "family"),
    }


def diagnose_infeasibility(families, tables, constraints, late_fam=None):
    """Return human-readable reasons why no valid seating assignment exists."""
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]
    reasons = []

    max_cap = max(t["capacity"] for t in tables) if tables else 0
    if late_fam is not None:
        late_eff = effective_seats(late_fam, seats_lost)
        if late_eff > max_cap:
            reasons.append(
                f"{late_fam['id']} needs {late_eff} seats "
                f"({late_fam['size']} guests + {late_fam['wheelchair'] * seats_lost} wheelchair clearance), "
                f"exceeding the largest table capacity ({max_cap})."
            )
    else:
        oversized = [f for f in families if effective_seats(f, seats_lost) > max_cap]
        if oversized:
            reasons.append(
                f"{len(oversized)} family/families exceed max table capacity ({max_cap}): "
                + ", ".join(f["id"] for f in oversized[:5])
            )

    total_cap = sum(t["capacity"] for t in tables)
    total_need = sum(effective_seats(f, seats_lost) for f in families)
    if total_need > total_cap:
        reasons.append(
            f"Total effective seats needed ({total_need}) exceed total hall capacity ({total_cap})."
        )

    warm_tables = [t for t in tables if t["warmth"] >= min_warmth]
    acc_tables = [t for t in tables if t["accessible"]]
    warm_acc_tables = [t for t in warm_tables if t["accessible"]]

    eld_fams = [f for f in families if f["elderly"]]
    if eld_fams:
        eld_need = sum(effective_seats(f, seats_lost) for f in eld_fams)
        warm_cap = sum(t["capacity"] for t in warm_tables)
        if eld_need > warm_cap:
            reasons.append(
                f"Elderly families need {eld_need} effective seats, "
                f"exceeding warm table (>= {min_warmth}) capacity ({warm_cap})."
            )
        if late_fam is not None and late_fam["elderly"]:
            late_eff = effective_seats(late_fam, seats_lost)
            if not any(t["capacity"] >= late_eff for t in warm_tables):
                reasons.append(f"No warm table (>= {min_warmth}) has capacity {late_eff}.")

    wc_fams = [f for f in families if f["wheelchair"]]
    if wc_fams:
        wc_need = sum(effective_seats(f, seats_lost) for f in wc_fams)
        acc_cap = sum(t["capacity"] for t in acc_tables)
        if wc_need > acc_cap:
            reasons.append(
                f"Wheelchair families need {wc_need} effective seats, "
                f"exceeding accessible table capacity ({acc_cap})."
            )
        if late_fam is not None and late_fam["wheelchair"]:
            late_eff = effective_seats(late_fam, seats_lost)
            if not any(t["capacity"] >= late_eff for t in acc_tables):
                reasons.append(f"No accessible table has capacity {late_eff}.")

    both_fams = [f for f in families if f["elderly"] and f["wheelchair"]]
    if both_fams:
        both_need = sum(effective_seats(f, seats_lost) for f in both_fams)
        both_cap = sum(t["capacity"] for t in warm_acc_tables)
        if both_need > both_cap:
            reasons.append(
                f"Elderly + wheelchair families need {both_need} effective seats, "
                f"exceeding warm & accessible table capacity ({both_cap})."
            )
        if late_fam is not None and late_fam["elderly"] and late_fam["wheelchair"]:
            late_eff = effective_seats(late_fam, seats_lost)
            if not any(t["capacity"] >= late_eff for t in warm_acc_tables):
                reasons.append(f"No warm & accessible table has capacity {late_eff}.")

    if not reasons:
        reasons.append(
            "No valid whole-family assignment satisfies capacity, conflicts, "
            "elderly warmth, and wheelchair accessibility simultaneously "
            "(even allowing existing families to move)."
        )
    return reasons


def solve(
    families,
    tables,
    constraints,
    stage=5,
    time_limit=20.0,
    old_plan=None,
    move_penalty=None,
    max_moves=None,
):
    """Build and solve the CP-SAT seating model up to `stage` (1..6).

    For stage 6, pass `old_plan` (dict of family_id -> table_id). If `move_penalty`
    is None, computes the exact dominating penalty so minimising moved families
    strictly takes priority over Stage 5 comfort. `max_moves` optionally caps the
    number of families allowed to change tables (useful for proving optimality).
    """
    if stage not in STAGE_NAMES:
        raise ValueError(f"stage must be in 1..6, got {stage}")
    if stage == 6 and old_plan is None:
        raise ValueError("stage 6 requires old_plan")

    model = cp_model.CpModel()
    F, T = range(len(families)), range(len(tables))
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]
    table_index = {t["id"]: i for i, t in enumerate(tables)}
    fam_index = {fam["id"]: i for i, fam in enumerate(families)}

    if old_plan is not None:
        unknown_tables = sorted({tid for tid in old_plan.values() if tid not in table_index})
        if unknown_tables:
            raise ValueError(f"old_plan references unknown table(s): {unknown_tables}")

    # x[f][t] = 1 iff family f sits at table t
    x = [[model.NewBoolVar(f"x_{f}_{t}") for t in T] for f in F]

    # Stage 1: each family at exactly one table; table capacity respected
    for f in F:
        model.AddExactlyOne(x[f])
    for t in T:
        headcount = sum(families[f]["size"] * x[f][t] for f in F)
        if stage >= 4:
            # Each wheelchair reduces usable chairs at table t by `seats_lost`
            chairs_lost = sum(families[f]["wheelchair"] * seats_lost * x[f][t] for f in F)
            model.Add(headcount <= tables[t]["capacity"] - chairs_lost)
        else:
            model.Add(headcount <= tables[t]["capacity"])

    # Stage 2: conflicting guests never share a table
    if stage >= 2:
        for c in constraints["conflicts"]:
            if c["family_a"] not in fam_index or c["family_b"] not in fam_index:
                raise ValueError(f"Conflict references unknown family: {c}")
            fa, fb = fam_index[c["family_a"]], fam_index[c["family_b"]]
            for t in T:
                model.Add(x[fa][t] + x[fb][t] <= 1)

    # Stage 3: elderly families only at warm tables (>= elderly_min_warmth)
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

    # Optional hard cap on moved families (used in tests to prove minimum move count)
    if stage == 6 and max_moves is not None:
        moved_terms = []
        for f, fam in enumerate(families):
            old_tid = old_plan.get(fam["id"])
            if old_tid is not None:
                moved_terms.append(1 - x[f][table_index[old_tid]])
        model.Add(sum(moved_terms) <= max_moves)

    # Objective for Stage 5 (comfort) and Stage 6 (stability penalty + comfort tie-break)
    applied_penalty = None
    if stage >= 5:
        scaled_warmths = [round(t["warmth"] * 10) for t in tables]
        if stage == 6:
            # Warm-start existing families at their saved tables
            for f, fam in enumerate(families):
                old_tid = old_plan.get(fam["id"])
                if old_tid is not None:
                    model.AddHint(x[f][table_index[old_tid]], 1)

            if move_penalty is None:
                warmth_span = max(scaled_warmths) - min(scaled_warmths)
                applied_penalty = sum(family_priority(f) * warmth_span for f in families) + 1
            else:
                applied_penalty = move_penalty

            terms = []
            for f, fam in enumerate(families):
                old_tid = old_plan.get(fam["id"])
                prio = family_priority(fam)
                for t, tbl in enumerate(tables):
                    warmth_reward = prio * scaled_warmths[t]
                    penalty = applied_penalty if (old_tid is not None and tbl["id"] != old_tid) else 0
                    terms.append((warmth_reward - penalty) * x[f][t])
            model.Maximize(sum(terms))
        else:
            model.Maximize(
                sum(
                    family_priority(families[f]) * scaled_warmths[t] * x[f][t]
                    for f in F
                    for t in T
                )
            )

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.num_workers = 8
    started = time.time()
    status = solver.Solve(model)
    elapsed = round(time.time() - started, 2)

    result = {
        "stage": stage,
        "status": solver.StatusName(status),
        "seconds": elapsed,
        "objective": None,
        "comfort_score": None,
        "move_penalty": applied_penalty,
        "moved": None,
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
            tbl_map = {t["id"]: t for t in tables}
            result["objective"] = solver.ObjectiveValue()
            result["comfort_score"] = sum(
                family_priority(fam) * round(tbl_map[plan[fam["id"]]]["warmth"] * 10)
                for fam in families
            )
        if stage == 6:
            result["moved"] = [
                (fid, old_plan[fid], plan[fid])
                for fid in sorted(old_plan)
                if fid in plan and old_plan[fid] != plan[fid]
            ]
    return result


def repair_plan(old_plan, families, late_fam, tables, constraints, time_limit=20.0, move_penalty=None):
    """Stage 6 convenience wrapper: add late_fam and re-solve with minimal disruption."""
    existing_ids = {f["id"] for f in families}
    if late_fam["size"] <= 0:
        raise ValueError(f"Late RSVP family {late_fam['id']} has no guests.")
    if late_fam["id"] in existing_ids or late_fam["id"] in old_plan:
        raise ValueError(f"Late RSVP family {late_fam['id']} already exists.")
    return solve(
        families + [late_fam],
        tables,
        constraints,
        stage=6,
        time_limit=time_limit,
        old_plan=old_plan,
        move_penalty=move_penalty,
    )


def verify(plan, families, tables, constraints, stage=5):
    """Independent check of all rules active at `stage` (1..6)."""
    problems = []
    tbl = {t["id"]: t for t in tables}
    fam = {f["id"]: f for f in families}
    load = {t["id"]: 0 for t in tables}

    for fid, f in fam.items():
        if fid not in plan:
            problems.append(f"{fid} has no table")
            continue
        tid = plan[fid]
        if tid not in tbl:
            problems.append(f"{fid} assigned to unknown table {tid}")
            continue
        t = tbl[tid]
        extra = f["wheelchair"] * constraints["seats_lost_per_wheelchair"] if stage >= 4 else 0
        load[tid] += f["size"] + extra
        if stage >= 3 and f["elderly"] and t["warmth"] < constraints["elderly_min_warmth"]:
            problems.append(f"{fid} (elderly) at cold table {tid} ({t['warmth']})")
        if stage >= 4 and f["wheelchair"] and not t["accessible"]:
            problems.append(f"{fid} (wheelchair) at inaccessible table {tid}")

    for tid, used in load.items():
        if used > tbl[tid]["capacity"]:
            problems.append(f"{tid} over capacity: {used}/{tbl[tid]['capacity']}")

    for c in constraints["conflicts"] if stage >= 2 else []:
        fa, fb = c["family_a"], c["family_b"]
        if fa in plan and fb in plan and plan[fa] == plan[fb]:
            problems.append(f"conflict pair {c['guest_a']}/{c['guest_b']} share {plan[fa]}")
    return problems


def comfort_score(plan, families, tables):
    tbl = {t["id"]: t for t in tables}
    return sum(
        family_priority(fam) * round(tbl[plan[fam["id"]]]["warmth"] * 10)
        for fam in families
    )


def avg_warmth(plan, families, tables, selector=lambda f: True):
    tbl = {t["id"]: t for t in tables}
    guests = sum(f["size"] for f in families if selector(f))
    total = sum(f["size"] * tbl[plan[f["id"]]]["warmth"] for f in families if selector(f))
    return total / guests if guests else 0.0


def table_loads(plan, families, tables, seats_lost):
    load = {t["id"]: 0 for t in tables}
    fam_map = {f["id"]: f for f in families}
    for fid, tid in plan.items():
        load[tid] += effective_seats(fam_map[fid], seats_lost)
    return load


def format_diff(moved, late_id, new_table):
    n = len(moved)
    word = "family" if n == 1 else "families"
    return f"{n} {word} moved, the new family ({late_id}) is at {new_table}"


def summarise(plan, families, tables, constraints, stage=5):
    tbl = {t["id"]: t for t in tables}
    print(f"  tables used: {len(set(plan.values()))}/{len(tables)}")
    print(
        f"  avg warmth per guest: all {avg_warmth(plan, families, tables):.1f} | "
        f"elderly families {avg_warmth(plan, families, tables, lambda f: f['elderly']):.1f} | "
        f"wheelchair families {avg_warmth(plan, families, tables, lambda f: f['wheelchair']):.1f}"
    )
    if stage >= 2:
        for c in constraints["conflicts"]:
            print(f"  conflict: {c['guest_a']} at {plan[c['family_a']]}, {c['guest_b']} at {plan[c['family_b']]}")
    if stage >= 4:
        for f in families:
            if f["wheelchair"]:
                t = tbl[plan[f["id"]]]
                print(f"  wheelchair {f['id']} -> {t['id']} (accessible={t['accessible']}, warmth={t['warmth']})")


def main():
    parser = argparse.ArgumentParser(description="Garam Baithak 6-stage seating solver")
    parser.add_argument("--data-dir", default=None, help="folder containing guests.csv, tables.csv, constraints.json")
    parser.add_argument("--plan", default=None, help="saved plan.json to repair in Stage 6 (skips overwriting plan.json)")
    parser.add_argument("--plan-out", default=None, help="output path for Stage 5 plan (default: <data-dir>/plan.json)")
    parser.add_argument("--late", default=None, help="late_rsvp.json path (default: <data-dir>/late_rsvp.json)")
    parser.add_argument("--out", default=None, help="repaired plan output path (default: <data-dir>/plan_repaired.json)")
    parser.add_argument("--stage", type=int, choices=range(1, 7), default=6, help="run up to this stage (1-6)")
    parser.add_argument("--time-limit", type=float, default=20.0, help="CP-SAT time limit per stage in seconds")
    args = parser.parse_args()

    data_dir = resolve_data_dir(args.data_dir)
    late_path = args.late or os.path.join(data_dir, "late_rsvp.json")
    plan_out = args.plan_out or os.path.join(data_dir, "plan.json")
    repaired_out = args.out or os.path.join(data_dir, "plan_repaired.json")

    families, tables, constraints = load_data(data_dir)
    seats_lost = constraints["seats_lost_per_wheelchair"]
    print(f"{len(families)} families, {sum(f['size'] for f in families)} guests, "
          f"{sum(effective_seats(f, seats_lost) for f in families)} effective seats, {len(tables)} tables\n")

    base_plan = None
    if args.plan and args.stage == 6:
        with open(args.plan) as f:
            base_plan = json.load(f)
        problems = verify(base_plan, families, tables, constraints, stage=5)
        print(f"Loaded saved plan from {args.plan} "
              f"(stage 5 violations: {len(problems)}, comfort: {comfort_score(base_plan, families, tables)})")
    else:
        for stage in range(1, min(args.stage, 5) + 1):
            r = solve(families, tables, constraints, stage=stage, time_limit=args.time_limit)
            line = f"Stage {stage} [{STAGE_NAMES[stage]}]: {r['status']} in {r['seconds']}s"
            if r["comfort_score"] is not None:
                line += f", comfort {r['comfort_score']:.0f}"
            print(line)
            if r["plan"] is None:
                if r["status"] == "INFEASIBLE":
                    for reason in diagnose_infeasibility(families, tables, constraints):
                        print(f"  - {reason}")
                return 1
            problems = verify(r["plan"], families, tables, constraints, stage=stage)
            print(f"  violations: {len(problems)} | "
                  f"tables: {len(set(r['plan'].values()))}/{len(tables)} | "
                  f"avg warmth all/eld/wc: "
                  f"{avg_warmth(r['plan'], families, tables):.1f}/"
                  f"{avg_warmth(r['plan'], families, tables, lambda f: f['elderly']):.1f}/"
                  f"{avg_warmth(r['plan'], families, tables, lambda f: f['wheelchair']):.1f}")
            if problems:
                print("  ", problems[:5])
                return 1
            base_plan = r["plan"]

        if args.stage >= 5:
            print("\nStage 5 plan summary:")
            summarise(base_plan, families, tables, constraints, stage=5)
            with open(plan_out, "w") as f:
                json.dump(base_plan, f, indent=2, sort_keys=True)
            print(f"Saved {plan_out}")

    if args.stage == 6:
        if not os.path.isfile(late_path):
            print(f"\nERROR: late RSVP file not found: {late_path}")
            return 1
        late_fam = load_late_family(late_path)
        meta_path = os.path.join(data_dir, "meta.json")
        if os.path.isfile(meta_path):
            with open(meta_path) as f:
                meta = json.load(f)
            if meta.get("late_rsvp_size") != late_fam["size"]:
                print(f"\nNote: meta.json lists late_rsvp_size={meta.get('late_rsvp_size')}, "
                      f"but {os.path.basename(late_path)} has {late_fam['size']} guests (using {late_fam['size']}).")

        print(f"\nStage 6 [{STAGE_NAMES[6]}]: {late_fam['id']} "
              f"(size {late_fam['size']}, effective {effective_seats(late_fam, seats_lost)}, "
              f"elderly {late_fam['elderly']}, wheelchair {late_fam['wheelchair']})")
        r6 = repair_plan(base_plan, families, late_fam, tables, constraints, time_limit=args.time_limit)
        if r6["plan"] is None:
            if r6["status"] == "INFEASIBLE":
                print(f"  CANNOT FIT ({r6['status']} in {r6['seconds']}s): "
                      f"{late_fam['id']} cannot be seated without breaking seating rules.")
                for reason in diagnose_infeasibility(families + [late_fam], tables, constraints, late_fam=late_fam):
                    print(f"    - {reason}")
            else:
                print(f"  NO SOLUTION FOUND ({r6['status']} in {r6['seconds']}s): timed out.")
            return 1

        all_fams = families + [late_fam]
        problems = verify(r6["plan"], all_fams, tables, constraints, stage=6)
        if problems:
            print(f"  ERROR: {len(problems)} violation(s):", problems[:5])
            return 1

        new_table = r6["plan"][late_fam["id"]]
        moved = r6["moved"]
        print(f"  {r6['status']} in {r6['seconds']}s | move penalty {r6['move_penalty']:,} | violations: 0")
        print(f"  {format_diff(moved, late_fam['id'], new_table)}")
        fam_map = {f["id"]: f for f in all_fams}
        tbl_map = {t["id"]: t for t in tables}
        for fid, old_t, new_t in moved:
            fm = fam_map[fid]
            print(f"    {fid} (size {fm['size']}, eld {fm['elderly']}, wc {fm['wheelchair']}): "
                  f"{old_t} -> {new_t}")
        old_loads = table_loads(base_plan, families, tables, seats_lost)
        new_loads = table_loads(r6["plan"], all_fams, tables, seats_lost)
        nt = tbl_map[new_table]
        print(f"    {new_table}: load {old_loads[new_table]}/{nt['capacity']} -> "
              f"{new_loads[new_table]}/{nt['capacity']} (warmth {nt['warmth']}, accessible {nt['accessible']})")

        with open(repaired_out, "w") as f:
            json.dump(r6["plan"], f, indent=2, sort_keys=True)
        print(f"Saved {repaired_out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
