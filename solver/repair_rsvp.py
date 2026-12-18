"""Repair a saved Garam Baithak seating plan to accommodate late_rsvp.json.

Minimises the number of previously seated families that must change tables
(with a warmth tie-breaker), keeping all stage 4 hard constraints intact:
  - families stay together at exactly one table
  - table capacity respected (including extra clearance seats per wheelchair)
  - conflicting guests at different tables
  - elderly families only at warm tables (>= elderly_min_warmth)
  - wheelchair families only at wheelchair-accessible tables

Usage:
  python repair_rsvp.py
  python repair_rsvp.py --data-dir path/to/data
  python repair_rsvp.py --plan plan.json --late late_rsvp.json --out plan_repaired.json
"""
import argparse
import json
import os
import sys
import time

from ortools.sat.python import cp_model

from seating_solver import DATA_DIR, HERE, _flag, family_priority, load_data, verify


def resolve_data_dir(explicit_dir=None):
    """Use --data-dir if given; otherwise DATA_DIR if populated, else HERE."""
    if explicit_dir:
        return explicit_dir
    if os.path.isfile(os.path.join(DATA_DIR, "guests.csv")):
        return DATA_DIR
    return HERE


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


def effective_seats(fam, seats_lost):
    return fam["size"] + fam["wheelchair"] * seats_lost


def diagnose_infeasibility(all_families, late_fam, tables, constraints):
    """Return human-readable reasons why the late family cannot fit."""
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]
    reasons = []

    max_cap = max(t["capacity"] for t in tables)
    late_eff = effective_seats(late_fam, seats_lost)
    if late_eff > max_cap:
        reasons.append(
            f"{late_fam['id']} needs {late_eff} seats "
            f"({late_fam['size']} guests + {late_fam['wheelchair'] * seats_lost} wheelchair clearance), "
            f"exceeding the largest table capacity ({max_cap})."
        )

    total_cap = sum(t["capacity"] for t in tables)
    total_need = sum(effective_seats(f, seats_lost) for f in all_families)
    if total_need > total_cap:
        reasons.append(
            f"Total effective seats needed ({total_need}) exceed total hall capacity ({total_cap})."
        )

    warm_tables = [t for t in tables if t["warmth"] >= min_warmth]
    acc_tables = [t for t in tables if t["accessible"]]
    warm_acc_tables = [t for t in warm_tables if t["accessible"]]

    if late_fam["elderly"]:
        if not any(t["capacity"] >= late_eff for t in warm_tables):
            reasons.append(f"No warm table (>= {min_warmth}) has capacity {late_eff}.")
        eld_need = sum(effective_seats(f, seats_lost) for f in all_families if f["elderly"])
        warm_cap = sum(t["capacity"] for t in warm_tables)
        if eld_need > warm_cap:
            reasons.append(
                f"Elderly families need {eld_need} effective seats, exceeding warm table capacity ({warm_cap})."
            )

    if late_fam["wheelchair"]:
        if not any(t["capacity"] >= late_eff for t in acc_tables):
            reasons.append(f"No accessible table has capacity {late_eff}.")
        wc_need = sum(effective_seats(f, seats_lost) for f in all_families if f["wheelchair"])
        acc_cap = sum(t["capacity"] for t in acc_tables)
        if wc_need > acc_cap:
            reasons.append(
                f"Wheelchair families need {wc_need} effective seats, exceeding accessible table capacity ({acc_cap})."
            )

    if late_fam["elderly"] and late_fam["wheelchair"]:
        if not any(t["capacity"] >= late_eff for t in warm_acc_tables):
            reasons.append(f"No warm & accessible table has capacity {late_eff}.")
        both_need = sum(
            effective_seats(f, seats_lost)
            for f in all_families
            if f["elderly"] and f["wheelchair"]
        )
        both_cap = sum(t["capacity"] for t in warm_acc_tables)
        if both_need > both_cap:
            reasons.append(
                f"Elderly + wheelchair families need {both_need} effective seats, "
                f"exceeding warm & accessible table capacity ({both_cap})."
            )

    if not reasons:
        reasons.append(
            "No valid whole-family assignment exists that satisfies table capacities, "
            "conflicts, elderly warmth, and wheelchair accessibility simultaneously "
            "(even allowing existing families to move)."
        )
    return reasons


def repair_plan(old_plan, families, late_fam, tables, constraints, time_limit=20.0):
    """Re-solve with a provably dominating move penalty to minimise moved families."""
    all_families = families + [late_fam]
    F, T = range(len(all_families)), range(len(tables))
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]
    table_index = {t["id"]: i for i, t in enumerate(tables)}
    fam_index = {fam["id"]: i for i, fam in enumerate(all_families)}

    # Check that old_plan references known tables
    unknown_tables = {tid for tid in old_plan.values() if tid not in table_index}
    if unknown_tables:
        raise ValueError(f"Saved plan references unknown table(s): {sorted(unknown_tables)}")

    model = cp_model.CpModel()
    x = [[model.NewBoolVar(f"x_{f}_{t}") for t in T] for f in F]

    # 1. Each family (including late RSVP) at exactly one table; capacity respected
    for f in F:
        model.AddExactlyOne(x[f])
    for t in T:
        used = [effective_seats(all_families[f], seats_lost) * x[f][t] for f in F]
        model.Add(sum(used) <= tables[t]["capacity"])

    # 2. Conflicting guests at different tables
    for c in constraints["conflicts"]:
        if c["family_a"] not in fam_index or c["family_b"] not in fam_index:
            raise ValueError(f"Conflict references unknown family: {c}")
        fa, fb = fam_index[c["family_a"]], fam_index[c["family_b"]]
        for t in T:
            model.Add(x[fa][t] + x[fb][t] <= 1)

    # 3. Elderly families only at warm tables
    for f in F:
        if all_families[f]["elderly"]:
            for t in T:
                if tables[t]["warmth"] < min_warmth:
                    model.Add(x[f][t] == 0)

    # 4. Wheelchair families only at accessible tables
    for f in F:
        if all_families[f]["wheelchair"]:
            for t in T:
                if not tables[t]["accessible"]:
                    model.Add(x[f][t] == 0)

    # Warm-start existing families at their saved tables
    for f, fam in enumerate(all_families):
        old_tid = old_plan.get(fam["id"])
        if old_tid is not None:
            model.AddHint(x[f][table_index[old_tid]], 1)

    # Objective: lexicographically minimise moved families first, then maximise warmth.
    # move_penalty strictly exceeds the maximum possible warmth swing across ALL families.
    scaled_warmths = [round(t["warmth"] * 10) for t in tables]
    warmth_span = max(scaled_warmths) - min(scaled_warmths)
    move_penalty = sum(family_priority(f) * warmth_span for f in all_families) + 1

    terms = []
    for f, fam in enumerate(all_families):
        old_tid = old_plan.get(fam["id"])
        prio = family_priority(fam)
        for t, tbl in enumerate(tables):
            warmth_reward = prio * scaled_warmths[t]
            penalty = move_penalty if (old_tid is not None and tbl["id"] != old_tid) else 0
            terms.append((warmth_reward - penalty) * x[f][t])
    model.Maximize(sum(terms))

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.num_workers = 8
    started = time.time()
    status = solver.Solve(model)
    elapsed = round(time.time() - started, 2)
    status_name = solver.StatusName(status)

    if status not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        return None, status_name, elapsed, move_penalty

    new_plan = {}
    for f, fam in enumerate(all_families):
        for t, tbl in enumerate(tables):
            if solver.Value(x[f][t]):
                new_plan[fam["id"]] = tbl["id"]
    return new_plan, status_name, elapsed, move_penalty


def table_load(plan, all_families, tables, seats_lost):
    load = {t["id"]: 0 for t in tables}
    fam_map = {f["id"]: f for f in all_families}
    for fid, tid in plan.items():
        load[tid] += effective_seats(fam_map[fid], seats_lost)
    return load


def main():
    parser = argparse.ArgumentParser(description="Repair a saved seating plan for a late RSVP family")
    parser.add_argument("--data-dir", default=None, help="folder with guests.csv, tables.csv, constraints.json")
    parser.add_argument("--plan", default=None, help="path to saved plan.json (default: <data-dir>/plan.json)")
    parser.add_argument("--late", default=None, help="path to late_rsvp.json (default: <data-dir>/late_rsvp.json)")
    parser.add_argument("--out", default=None, help="output path (default: <data-dir>/plan_repaired.json)")
    parser.add_argument("--time-limit", type=float, default=20.0, help="CP-SAT time limit in seconds")
    args = parser.parse_args()

    data_dir = resolve_data_dir(args.data_dir)
    plan_path = args.plan or os.path.join(data_dir, "plan.json")
    late_path = args.late or os.path.join(data_dir, "late_rsvp.json")
    out_path = args.out or os.path.join(data_dir, "plan_repaired.json")

    with open(plan_path) as f:
        old_plan = json.load(f)

    families, tables, constraints = load_data(data_dir)
    late_fam = load_late_family(late_path)
    seats_lost = constraints["seats_lost_per_wheelchair"]

    if late_fam["size"] <= 0:
        print(f"ERROR: {late_fam['id']} in {late_path} contains no guests.")
        return 1

    existing_ids = {f["id"] for f in families}
    if late_fam["id"] in existing_ids or late_fam["id"] in old_plan:
        print(f"ERROR: {late_fam['id']} is already present in the existing guest list or saved plan.")
        return 1

    missing_from_plan = sorted(existing_ids - set(old_plan))
    if missing_from_plan:
        print(f"Note: {len(missing_from_plan)} existing family/families missing from saved plan "
              f"(will be placed without a move penalty): {missing_from_plan[:5]}")

    meta_path = os.path.join(data_dir, "meta.json")
    if os.path.isfile(meta_path):
        with open(meta_path) as f:
            meta = json.load(f)
        if meta.get("late_rsvp_size") != late_fam["size"]:
            print(f"Note: meta.json lists late_rsvp_size={meta.get('late_rsvp_size')}, "
                  f"but {os.path.basename(late_path)} contains {late_fam['size']} guests "
                  f"(using {late_fam['size']}).")

    all_families = families + [late_fam]
    fam_map = {f["id"]: f for f in all_families}
    tbl_map = {t["id"]: t for t in tables}

    print(
        f"Repairing plan for {late_fam['id']} "
        f"(size {late_fam['size']}, effective seats {effective_seats(late_fam, seats_lost)}, "
        f"elderly {late_fam['elderly']}, wheelchair {late_fam['wheelchair']})..."
    )

    new_plan, status, elapsed, move_penalty = repair_plan(
        old_plan, families, late_fam, tables, constraints, time_limit=args.time_limit
    )

    if new_plan is None:
        if status == "INFEASIBLE":
            print(f"\nCANNOT FIT ({status} in {elapsed}s): "
                  f"{late_fam['id']} cannot be seated anywhere without breaking the rules.")
            for reason in diagnose_infeasibility(all_families, late_fam, tables, constraints):
                print(f"  - {reason}")
        else:
            print(f"\nNO SOLUTION FOUND ({status} in {elapsed}s): "
                  f"Could not determine feasibility within --time-limit {args.time_limit}s.")
        return 1

    problems = verify(new_plan, all_families, tables, constraints, stage=5)
    if problems:
        print(f"ERROR: {len(problems)} rule violation(s) found:", problems[:5])
        return 1

    moved = [
        (fid, old_plan[fid], new_plan[fid])
        for fid in sorted(old_plan)
        if fid in new_plan and old_plan[fid] != new_plan[fid]
    ]
    new_table = new_plan[late_fam["id"]]
    n_moved = len(moved)
    word = "family" if n_moved == 1 else "families"

    optimality_note = "" if status == "OPTIMAL" else " (time limit reached; may not be minimum moves)"
    print(f"Solved: {status} in {elapsed}s | move penalty {move_penalty:,} | 0 rule violations{optimality_note}")
    print(f"{n_moved} {word} moved, the new family is at {new_table}")

    for fid, old_t, new_t in moved:
        f = fam_map[fid]
        print(f"  {fid} (size {f['size']}, elderly {f['elderly']}, wheelchair {f['wheelchair']}): "
              f"{old_t} (warmth {tbl_map[old_t]['warmth']}) -> {new_t} (warmth {tbl_map[new_t]['warmth']})")

    old_load = table_load(old_plan, families, tables, seats_lost)
    new_load = table_load(new_plan, all_families, tables, seats_lost)
    nt = tbl_map[new_table]
    print(
        f"  {new_table}: load {old_load[new_table]}/{nt['capacity']} -> "
        f"{new_load[new_table]}/{nt['capacity']} "
        f"(warmth {nt['warmth']}, accessible {nt['accessible']})"
    )

    with open(out_path, "w") as f:
        json.dump(new_plan, f, indent=2, sort_keys=True)
    print(f"Saved {out_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
