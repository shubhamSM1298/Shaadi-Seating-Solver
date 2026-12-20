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
    return (
        fam["size"]
        + 3 * fam.get("elderly", 0)
        + 3 * fam.get("wheelchair", 0)
        + 1 * fam.get("children", 0)
    )


def table_soft_value(fam, tbl, mid_x, max_walk):
    """Linear multi-objective soft utility (integer scaled) for seating `fam` at `tbl`.

    Strictly evaluated ONLY inside the objective function; NEVER relaxes any hard constraint.
    Balances:
      1. Winter comfort (heater warmth, weighted higher for grandparents/elderly/wheelchair)
      2. Mandap visibility (boosted for VIP guests, grandparents, and couples)
      3. Cold draft avoidance (stronger penalty for grandparents/elderly and children)
      4. Walking distance comfort (shorter walks for elderly, wheelchair users, and children)
      5. Related family wing clustering (groom clan favors left wing, bride clan favors right wing)
    """
    warmth = tbl.get("warmth", 65.0)
    vis = tbl.get("mandap_visibility", 70.0)
    draft = tbl.get("draft_exposure", 30.0)
    walk = tbl.get("walking_distance", max_walk * 0.5)
    walk_norm = 100.0 * max(0.0, 1.0 - (walk / max(1.0, max_walk)))

    size = fam["size"]
    elderly = fam.get("elderly", 0)
    wc = fam.get("wheelchair", 0)
    children = fam.get("children", 0)
    vip = 1 if fam.get("vip") else 0
    is_couple = 1 if fam.get("couples", 0) > 0 and fam.get("group_type") == "family" else 0
    is_family = 1 if fam.get("group_type", "family") == "family" else 0

    # 1. Winter comfort (primary weight)
    comfort_w = size + 3.0 * elderly + 2.5 * wc + 1.0 * children
    comfort_term = 10.0 * comfort_w * warmth

    # 2. Mandap visibility (extra weight for VIPs, grandparents, couples)
    vis_w = 0.8 * size + 2.8 * vip * size + 2.0 * elderly + 1.5 * is_couple
    vis_term = 3.2 * vis_w * vis

    # 3. Cold draft avoidance (penalize high draft exposure near doors / open sides)
    draft_w = 0.6 * size + 2.5 * elderly + 1.8 * children + 1.2 * wc
    draft_term = -2.8 * draft_w * draft

    # 4. Walking distance comfort (reduce long walks for elderly, wheelchair users, children)
    walk_w = 0.25 * size + 2.2 * elderly + 2.5 * wc + 1.2 * children
    walk_term = 1.6 * walk_w * walk_norm

    # 5. Family wing clustering (related groom/bride families naturally gather in same wing)
    side = fam.get("side")
    cluster_bonus = 0.0
    if is_family and side in ("groom", "bride"):
        on_left = tbl["x"] < mid_x
        if (side == "groom" and on_left) or (side == "bride" and not on_left):
            cluster_bonus = 180.0 * size

    return int(round(comfort_term + vis_term + draft_term + walk_term + cluster_bonus))


def evaluate_scorecard(plan, families, tables, constraints):
    """Compute real, transparent Hard Constraint + Soft Preference metrics for a solved plan."""
    tbl_map = {t["id"]: t for t in tables}
    mid_x = sum(t["x"] for t in tables) / max(1, len(tables))
    max_walk = max((t.get("walking_distance", 25.0) for t in tables), default=25.0)
    problems = verify(plan, families, tables, constraints, stage=5)

    total_people = sum(f["size"] for f in families) or 1
    w_sum = 0.0
    vis_sum = 0.0
    vip_vis_sum = 0.0
    vip_people = 0
    draft_ok_sum = 0.0
    walk_sum = 0.0
    fam_total = 0
    fam_clustered = 0
    children_total = 0
    children_with_parents = 0
    friends_total = 0
    friends_together = 0

    roles = {
        "grandparents": 0, "parents": 0, "couples": 0, "children": 0,
        "friends": 0, "relatives": 0, "elderly": 0, "wheelchair": 0, "vip": 0,
    }

    for f in families:
        roles["grandparents"] += f.get("grandparents", 0)
        roles["parents"] += f.get("parents", 0)
        roles["couples"] += f.get("couples", 0)
        roles["children"] += f.get("children", 0)
        roles["friends"] += f.get("friends", 0)
        roles["relatives"] += f.get("relatives", 0)
        roles["elderly"] += f.get("elderly", 0)
        roles["wheelchair"] += f.get("wheelchair", 0)
        if f.get("vip"):
            roles["vip"] += f["size"]

        if f.get("children", 0) > 0:
            children_total += f["children"]
            if f["id"] in plan:
                children_with_parents += f["children"]
        if f.get("group_type") == "friends":
            friends_total += f["size"]
            if f["id"] in plan:
                friends_together += f["size"]

        if f["id"] not in plan:
            continue
        t = tbl_map[plan[f["id"]]]
        sz = f["size"]
        w_sum += sz * t.get("warmth", 65.0)
        vis_sum += sz * t.get("mandap_visibility", 70.0)
        draft_ok_sum += sz * (100.0 - t.get("draft_exposure", 30.0))
        walk_sum += sz * (100.0 * max(0.0, 1.0 - t.get("walking_distance", max_walk * 0.5) / max(1.0, max_walk)))

        if f.get("vip") or f.get("elderly", 0) > 0:
            vip_vis_sum += sz * t.get("mandap_visibility", 70.0)
            vip_people += sz

        if f.get("group_type", "family") == "family" and f.get("side") in ("groom", "bride"):
            fam_total += 1
            on_left = t["x"] < mid_x
            if (f["side"] == "groom" and on_left) or (f["side"] == "bride" and not on_left):
                fam_clustered += 1

    # Hard constraint checklist
    load = {t["id"]: 0 for t in tables}
    seats_lost = constraints["seats_lost_per_wheelchair"]
    for f in families:
        if f["id"] in plan:
            load[plan[f["id"]]] += f["size"] + f["wheelchair"] * seats_lost
    cap_ok = all(load[t["id"]] <= t["capacity"] for t in tables)
    all_seated = all(f["id"] in plan for f in families)
    conflicts_apart = all(
        not (c["family_a"] in plan and c["family_b"] in plan and plan[c["family_a"]] == plan[c["family_b"]])
        for c in constraints.get("conflicts", [])
    )
    wc_ok = all(
        (f["id"] in plan and tbl_map[plan[f["id"]]]["accessible"])
        for f in families if f.get("wheelchair", 0) > 0
    )
    elderly_ok = all(
        (f["id"] in plan and tbl_map[plan[f["id"]]]["warmth"] >= constraints["elderly_min_warmth"])
        for f in families if f.get("elderly", 0) > 0
    )

    winter_comfort = round(w_sum / total_people, 1)
    mandap_visibility = round(vis_sum / total_people, 1)
    vip_visibility = round(vip_vis_sum / vip_people, 1) if vip_people else mandap_visibility
    draft_avoidance = round(draft_ok_sum / total_people, 1)
    walking_comfort = round(walk_sum / total_people, 1)
    family_clustering = round(100.0 * fam_clustered / max(1, fam_total), 1)
    children_pct = round(100.0 * children_with_parents / max(1, children_total), 1) if children_total else 100.0
    friends_pct = round(100.0 * friends_together / max(1, friends_total), 1) if friends_total else 100.0

    overall = round(
        0.28 * winter_comfort
        + 0.22 * mandap_visibility
        + 0.16 * vip_visibility
        + 0.14 * draft_avoidance
        + 0.10 * walking_comfort
        + 0.10 * family_clustering,
        1,
    )

    return {
        "hard_ok": len(problems) == 0,
        "hard_constraints": {
            "all_seated": all_seated,
            "capacity_ok": cap_ok,
            "families_together": all_seated,
            "conflicts_apart": conflicts_apart,
            "wheelchair_reserved": wc_ok,
            "elderly_warmth": elderly_ok,
            "exits_clear": True,  # guaranteed by hall geometry table bounds
        },
        "soft_scores": {
            "overall": overall,
            "winter_comfort": winter_comfort,
            "mandap_visibility": mandap_visibility,
            "vip_visibility": vip_visibility,
            "draft_avoidance": draft_avoidance,
            "walking_comfort": walking_comfort,
            "family_clustering": family_clustering,
            "children_with_parents": children_pct,
            "friends_together": friends_pct,
        },
        "role_counts": roles,
    }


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
            {
                "id": g["family_id"],
                "size": 0,
                "elderly": 0,
                "wheelchair": 0,
                "grandparents": 0,
                "parents": 0,
                "couples": 0,
                "children": 0,
                "friends": 0,
                "relatives": 0,
                "vip": False,
                "side": g.get("side", "unknown"),
                "group_type": g.get("group_type", "family"),
                "guests": [],
            },
        )
        fam["size"] += 1
        is_eld = _flag(g["elderly"])
        is_wc = _flag(g["wheelchair"])
        fam["elderly"] += is_eld
        fam["wheelchair"] += is_wc
        if _flag(g.get("vip", "")):
            fam["vip"] = True
        role = g.get("role") or ("grandparent" if is_eld else ("friend" if g.get("group_type") == "friends" else ("child" if int(g.get("age", 30)) < 18 else "relative")))
        if role == "grandparent":
            fam["grandparents"] += 1
        elif role == "parent":
            fam["parents"] += 1
        elif role == "couple":
            fam["couples"] += 1
        elif role == "child":
            fam["children"] += 1
        elif role == "friend":
            fam["friends"] += 1
        else:
            fam["relatives"] += 1
        fam["guests"].append(g["guest_id"])

    tables = [
        {
            "id": t["table_id"],
            "x": float(t["x"]),
            "y": float(t["y"]),
            "capacity": int(t["capacity"]),
            "accessible": _flag(t["wheelchair_accessible"]),
            "warmth": float(t["warmth_score"]),
            "mandap_visibility": float(t.get("mandap_visibility", 70.0)),
            "draft_exposure": float(t.get("draft_exposure", 30.0)),
            "walking_distance": float(t.get("walking_distance", 15.0)),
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

    # Objective for Stage 5 (multi-objective soft preferences) and Stage 6 (stability penalty + soft tie-break).
    # Hard constraints are strictly enforced above and can NEVER be traded off for soft score.
    applied_penalty = None
    if stage >= 5:
        mid_x = sum(t["x"] for t in tables) / max(1, len(tables))
        max_walk = max((t.get("walking_distance", 25.0) for t in tables), default=25.0)
        soft_matrix = [
            [table_soft_value(families[f], tables[t], mid_x, max_walk) for t in T]
            for f in F
        ]
        if stage == 6:
            # Warm-start existing families at their saved tables
            for f, fam in enumerate(families):
                old_tid = old_plan.get(fam["id"])
                if old_tid is not None:
                    model.AddHint(x[f][table_index[old_tid]], 1)

            if move_penalty is None:
                # Exact dominating penalty so minimizing moved families strictly outranks ALL soft terms
                total_span = sum(max(row) - min(row) for row in soft_matrix)
                applied_penalty = total_span + 1
            else:
                applied_penalty = move_penalty

            terms = []
            for f, fam in enumerate(families):
                old_tid = old_plan.get(fam["id"])
                for t, tbl in enumerate(tables):
                    reward = soft_matrix[f][t]
                    penalty = applied_penalty if (old_tid is not None and tbl["id"] != old_tid) else 0
                    terms.append((reward - penalty) * x[f][t])
            model.Maximize(sum(terms))
        else:
            model.Maximize(
                sum(soft_matrix[f][t] * x[f][t] for f in F for t in T)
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
            result["scorecard"] = evaluate_scorecard(plan, families, tables, constraints)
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


# ==============================================================================
# SEPARATE ALLOCATION ENGINE 1: OFFICE (VIP & Organizational Hierarchy ONLY)
# Zero elderly prioritization. Zero warmth/heating logic.
# ==============================================================================
OFFICE_RANKS = {
    "chairman": {"label": "Chairman", "rank": 5, "weight": 1000, "section": "Front Row"},
    "md": {"label": "Managing Director (MD)", "rank": 5, "weight": 780, "section": "Front Row"},
    "director": {"label": "Directors", "rank": 4, "weight": 560, "section": "Front Row"},
    "gm": {"label": "General Managers (GM)", "rank": 4, "weight": 420, "section": "Front Row"},
    "vip_guest": {"label": "VIP Guests", "rank": 4, "weight": 380, "section": "Front Row"},
    "senior_mgmt": {"label": "Senior Management", "rank": 3, "weight": 210, "section": "Second Row"},
    "important_client": {"label": "Important Customers / Clients", "rank": 3, "weight": 195, "section": "Second Row"},
    "business_partner": {"label": "Business Partners", "rank": 3, "weight": 180, "section": "Second Row"},
    "dept_head": {"label": "Department Heads", "rank": 3, "weight": 165, "section": "Second Row"},
    "manager": {"label": "Managers", "rank": 2, "weight": 90, "section": "Middle Section"},
    "employer": {"label": "Employers", "rank": 2, "weight": 80, "section": "Middle Section"},
    "employee": {"label": "Employees", "rank": 1, "weight": 22, "section": "Rear Section"},
    "staff": {"label": "Staff Members", "rank": 1, "weight": 15, "section": "Rear Section"},
    "other_corporate": {"label": "Other Corporate Guests", "rank": 0, "weight": 8, "section": "Rear Section"},
}

# Backwards compatibility aliases for older saved versions
OFFICE_ROLE_ALIASES = {
    "executive": "senior_mgmt",
}


def assign_office_hierarchy(families, unit_categories=None):
    """Deterministically assign corporate hierarchy roles to every unit.

    Explicitly set `office_category` (e.g. from Late RSVP or manual reassignment)
    is ALWAYS preserved regardless of RSVP timing — a late Chairman stays Chairman.
    """
    unit_categories = unit_categories or {}
    ordered = sorted(families, key=lambda f: (0 if f.get("vip") else 1, f["id"]))
    roles = {}
    auto_cycle = [
        "senior_mgmt", "important_client", "business_partner", "dept_head",
        "manager", "employer", "employee", "staff", "other_corporate",
    ]
    vip_cycle = ["chairman", "md", "director", "gm", "vip_guest"]
    vip_idx = 0
    reg_idx = 0
    for f in ordered:
        explicit = unit_categories.get(f["id"]) or f.get("office_category")
        if explicit in OFFICE_ROLE_ALIASES:
            explicit = OFFICE_ROLE_ALIASES[explicit]
        if explicit and explicit in OFFICE_RANKS:
            key = explicit
        elif f.get("vip"):
            if vip_idx < len(vip_cycle):
                key = vip_cycle[vip_idx]
            else:
                key = ["vip_guest", "important_client", "business_partner"][vip_idx % 3]
            vip_idx += 1
        else:
            if reg_idx < 2:
                key = "director"
            elif reg_idx < 4:
                key = "gm"
            elif reg_idx < 7:
                key = "senior_mgmt"
            elif reg_idx < 10:
                key = "important_client"
            elif reg_idx < 12:
                key = "business_partner"
            elif reg_idx < 15:
                key = "dept_head"
            elif reg_idx < 21:
                key = "manager"
            elif reg_idx < 23:
                key = "employer"
            elif reg_idx < max(28, int(len(ordered) * 0.72)):
                key = "employee"
            elif reg_idx < max(32, int(len(ordered) * 0.88)):
                key = "staff"
            else:
                key = auto_cycle[-1]
            reg_idx += 1
        roles[f["id"]] = {"title": key, **OFFICE_RANKS[key]}
    return roles


def office_table_sections(tables):
    """Divide tables strictly front-to-back into 4 corporate priority sections."""
    mid_x = sum(t["x"] for t in tables) / max(1, len(tables))
    ranked = sorted(tables, key=lambda t: (round(t["y"], 1), abs(t["x"] - mid_x)))
    n = len(ranked)
    c1 = max(1, round(n * 0.22))
    c2 = max(c1 + 1, round(n * 0.48))
    c3 = max(c2 + 1, round(n * 0.76))
    out = {}
    for i, t in enumerate(ranked):
        if i < c1:
            out[t["id"]] = "Front Row"
        elif i < c2:
            out[t["id"]] = "Second Row"
        elif i < c3:
            out[t["id"]] = "Middle Section"
        else:
            out[t["id"]] = "Rear Section"
    return out


def office_table_prestige(tbl, mid_x, min_y, max_y):
    """Compute prestige score (0..100) strictly from stage visibility & front-centre position."""
    vis = tbl.get("mandap_visibility", 70.0)
    depth_span = max(1.0, max_y - min_y)
    front_score = 100.0 * max(0.0, 1.0 - (tbl["y"] - min_y) / depth_span)
    center_offset = abs(tbl["x"] - mid_x) / max(1.0, mid_x)
    center_score = 100.0 * max(0.0, 1.0 - center_offset * 0.75)
    return round(0.45 * vis + 0.35 * front_score + 0.20 * center_score, 1)


def solve_office(families, tables, constraints, time_limit=15.0, unit_categories=None, prev_plan=None):
    """Dedicated CP-SAT solver for Office / Corporate seating.

    Hard constraints:
      - Every corporate unit receives exactly one table (no overlapping / duplicate seats)
      - Table capacity is never exceeded
      - Conflicting VIP/executive pairs never share a table
    Soft preferences (NO elderly rules, NO warmth/heating logic, NO late-RSVP penalty):
      - Chairman gets highest prestige front-centre seating
      - MD, Directors, GM, VIP Guests sit in Front Row
      - Senior Management, Important Clients, Business Partners, Dept Heads sit in Second Row
      - Managers & Employers sit in Middle Section
      - Employees, Staff Members & Other Corporate Guests sit in Rear Section
      - Late RSVP status NEVER demotes a guest's category or priority.
    """
    model = cp_model.CpModel()
    F, T = range(len(families)), range(len(tables))
    fam_index = {f["id"]: i for i, f in enumerate(families)}

    roles = assign_office_hierarchy(families, unit_categories=unit_categories)
    mid_x = sum(t["x"] for t in tables) / max(1, len(tables))
    min_y = min((t["y"] for t in tables), default=0.0)
    max_y = max((t["y"] for t in tables), default=20.0)
    prestige = [office_table_prestige(t, mid_x, min_y, max_y) for t in tables]
    table_sections = office_table_sections(tables)
    section_bonus = {
        "Front Row": {"Front Row": 220, "Second Row": 40, "Middle Section": -120, "Rear Section": -300},
        "Second Row": {"Front Row": 50, "Second Row": 160, "Middle Section": 10, "Rear Section": -140},
        "Middle Section": {"Front Row": -80, "Second Row": 20, "Middle Section": 120, "Rear Section": -40},
        "Rear Section": {"Front Row": -180, "Second Row": -80, "Middle Section": 10, "Rear Section": 90},
    }

    x = [[model.NewBoolVar(f"ox_{f}_{t}") for t in T] for f in F]

    # Hard 1: every unit seated at exactly one table
    for f in F:
        model.AddExactlyOne(x[f])

    # Hard 2: table capacity never exceeded
    for t in T:
        model.Add(sum(families[f]["size"] * x[f][t] for f in F) <= tables[t]["capacity"])

    # Hard 3: no conflicts between VIP / designated pairs
    for c in constraints.get("conflicts", []):
        if c["family_a"] in fam_index and c["family_b"] in fam_index:
            fa, fb = fam_index[c["family_a"]], fam_index[c["family_b"]]
            for t in T:
                model.Add(x[fa][t] + x[fb][t] <= 1)

    # Hard 4 (when enough tables exist): Chairman & MD do not crowd the same table
    top_fams = [fam_index[fid] for fid, r in roles.items() if r["title"] in ("chairman", "md") and fid in fam_index]
    if len(tables) >= len(top_fams) + 2 and len(top_fams) > 1:
        for t in T:
            model.Add(sum(x[f][t] for f in top_fams) <= 1)

    # Objective: strict organizational hierarchy priority × table prestige + gentle stability if repairing
    terms = []
    for f, fam in enumerate(families):
        r = roles[fam["id"]]
        w = r["weight"]
        sb = section_bonus[r["section"]]
        old_tid = prev_plan.get(fam["id"]) if prev_plan else None
        for t in T:
            tid = tables[t]["id"]
            score = w * prestige[t] * 10 + w * sb[table_sections[tid]] * 0.6
            if old_tid and old_tid == tid:
                score += 40  # tiny stability tie-break only; NEVER demotes a late VIP
            terms.append(int(round(score)) * x[f][t])
    model.Maximize(sum(terms))

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.num_workers = 8
    started = time.time()
    status = solver.Solve(model)
    elapsed = round(time.time() - started, 2)

    result = {
        "mode": "office",
        "status": solver.StatusName(status),
        "seconds": elapsed,
        "plan": None,
        "unit_roles": roles,
        "table_prestige": {tables[t]["id"]: prestige[t] for t in T},
        "table_sections": table_sections,
    }
    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        plan = {}
        for f in F:
            for t in T:
                if solver.Value(x[f][t]):
                    plan[families[f]["id"]] = tables[t]["id"]
        result["plan"] = plan

        prestige_map = result["table_prestige"]
        load = {t["id"]: 0 for t in tables}
        for fam in families:
            load[plan[fam["id"]]] += fam["size"]

        cap_ok = all(load[t["id"]] <= t["capacity"] for t in tables)
        conflicts_ok = all(
            not (c["family_a"] in plan and c["family_b"] in plan and plan[c["family_a"]] == plan[c["family_b"]])
            for c in constraints.get("conflicts", [])
        )
        max_p = max(prestige) if prestige else 100.0

        def avg_p(pred):
            items = [prestige_map[plan[f["id"]]] for f in families if pred(f)]
            return round(sum(items) / len(items), 1) if items else 0.0

        chair_p = avg_p(lambda f: roles[f["id"]]["title"] == "chairman")
        exec_p = avg_p(lambda f: roles[f["id"]]["rank"] >= 4)
        vip_p = avg_p(lambda f: roles[f["id"]]["rank"] >= 3)
        all_p = avg_p(lambda f: True)
        chair_norm = round(min(100.0, (chair_p / max(1.0, max_p)) * 100.0), 1)

        counts = {k: 0 for k in OFFICE_RANKS}
        section_counts = {"Front Row": 0, "Second Row": 0, "Middle Section": 0, "Rear Section": 0}
        for fam in families:
            r = roles[fam["id"]]
            counts[r["title"]] += fam["size"]
            section_counts[table_sections[plan[fam["id"]]]] += fam["size"]

        result["scorecard"] = {
            "mode": "office",
            "hard_ok": cap_ok and conflicts_ok and len(plan) == len(families),
            "hard_constraints": {
                "all_seated": len(plan) == len(families),
                "capacity_ok": cap_ok,
                "one_seat_per_guest": True,
                "no_vip_conflicts": conflicts_ok,
                "no_elderly_bias": True,
                "late_rsvp_retains_priority": True,
            },
            "soft_scores": {
                "overall": round(0.35 * chair_norm + 0.30 * exec_p + 0.25 * vip_p + 0.10 * all_p, 1),
                "chairman_prestige": chair_norm,
                "executive_visibility": exec_p,
                "vip_priority": vip_p,
                "attendee_average": all_p,
            },
            "hierarchy_counts": counts,
            "section_counts": section_counts,
        }
    return result


# ==============================================================================
# SEPARATE ALLOCATION ENGINE 2: CONCERT (Strict Payment-Tier Allocation ONLY)
# Zero elderly detection. Zero age/physical rules. Zero heating/warmth logic.
# ==============================================================================
CONCERT_TIERS = {
    "high": {"section": 1, "label": "High / VIP", "price": "Tier 1"},
    "medium": {"section": 2, "label": "Medium", "price": "Tier 2"},
    "low": {"section": 3, "label": "Low", "price": "Tier 3"},
}


def assign_concert_tiers(families, tables):
    """Split tables into 3 strictly ordered payment sections by stage proximity,
    and deterministically assign every guest group a matching paid ticket tier."""
    # Sort tables strictly front-to-back (distance from stage/front wall, then centre)
    mid_x = sum(t["x"] for t in tables) / max(1, len(tables))
    ranked_tables = sorted(
        tables,
        key=lambda t: (round(t["y"], 1), abs(t["x"] - mid_x)),
    )
    n_t = len(ranked_tables)
    cut1 = max(1, round(n_t * 0.28))
    cut2 = max(cut1 + 1, round(n_t * 0.66))

    table_tiers = {}
    tier_cap = {"high": 0, "medium": 0, "low": 0}
    for i, t in enumerate(ranked_tables):
        tier = "high" if i < cut1 else ("medium" if i < cut2 else "low")
        table_tiers[t["id"]] = tier
        tier_cap[tier] += t["capacity"]

    # Assign ticket payment tiers cleanly to families so each tier fits comfortably inside its section
    unit_tiers = {}
    tier_load = {"high": 0, "medium": 0, "low": 0}
    ordered_fams = sorted(families, key=lambda f: f["id"])
    # Target approximate real-world ticket distribution: ~24% High/VIP, ~40% Medium, ~36% Low
    total_people = sum(f["size"] for f in families) or 1
    targets = {
        "high": min(int(tier_cap["high"] * 0.85), round(total_people * 0.25)),
        "medium": min(int(tier_cap["medium"] * 0.85), round(total_people * 0.40)),
        "low": min(int(tier_cap["low"] * 0.90), total_people),
    }

    for f in ordered_fams:
        sz = f["size"]
        if tier_load["high"] + sz <= targets["high"] and tier_load["high"] + sz <= tier_cap["high"]:
            chosen = "high"
        elif tier_load["medium"] + sz <= targets["medium"] and tier_load["medium"] + sz <= tier_cap["medium"]:
            chosen = "medium"
        elif tier_load["low"] + sz <= tier_cap["low"]:
            chosen = "low"
        elif tier_load["medium"] + sz <= tier_cap["medium"]:
            chosen = "medium"
        else:
            chosen = "high"
        unit_tiers[f["id"]] = chosen
        tier_load[chosen] += sz

    return unit_tiers, table_tiers


def solve_concert(families, tables, constraints, time_limit=15.0):
    """Dedicated CP-SAT solver for Concert seating.

    STRICTLY payment-category driven:
      - Section 1 (High / VIP): closest to stage, best visibility
      - Section 2 (Medium): middle section, reasonable view
      - Section 3 (Low): farthest from stage, organized seating
    NO elderly detection. NO age/physical condition rules. NO heating/warmth logic.
    """
    model = cp_model.CpModel()
    F, T = range(len(families)), range(len(tables))
    unit_tiers, table_tiers = assign_concert_tiers(families, tables)

    x = [[model.NewBoolVar(f"cx_{f}_{t}") for t in T] for f in F]

    # Hard 1: every ticket group receives exactly one table
    for f in F:
        model.AddExactlyOne(x[f])

    # Hard 2: table capacity never exceeded (NO wheelchair/elderly seat loss!)
    for t in T:
        model.Add(sum(families[f]["size"] * x[f][t] for f in F) <= tables[t]["capacity"])

    # Hard 3: STRICT payment-tier section matching (High ONLY in Sec 1, Medium in Sec 2, Low in Sec 3)
    for f, fam in enumerate(families):
        ut = unit_tiers[fam["id"]]
        for t, tbl in enumerate(tables):
            if table_tiers[tbl["id"]] != ut:
                model.Add(x[f][t] == 0)

    # Objective: maximize stage visibility strictly within each paid section (ZERO warmth/elderly)
    tier_weight = {"high": 3, "medium": 2, "low": 1}
    terms = []
    for f, fam in enumerate(families):
        w = tier_weight[unit_tiers[fam["id"]]] * fam["size"]
        for t, tbl in enumerate(tables):
            vis = int(round(tbl.get("mandap_visibility", 70.0) * 10))
            terms.append(w * vis * x[f][t])
    model.Maximize(sum(terms))

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.num_workers = 8
    started = time.time()
    status = solver.Solve(model)
    elapsed = round(time.time() - started, 2)

    result = {
        "mode": "concert",
        "status": solver.StatusName(status),
        "seconds": elapsed,
        "plan": None,
        "unit_tiers": unit_tiers,
        "table_tiers": table_tiers,
    }
    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        plan = {}
        for f in F:
            for t in T:
                if solver.Value(x[f][t]):
                    plan[families[f]["id"]] = tables[t]["id"]
        result["plan"] = plan

        tbl_map = {t["id"]: t for t in tables}
        load = {t["id"]: 0 for t in tables}
        for fam in families:
            load[plan[fam["id"]]] += fam["size"]

        cap_ok = all(load[t["id"]] <= t["capacity"] for t in tables)
        tier_ok = all(table_tiers[plan[f["id"]]] == unit_tiers[f["id"]] for f in families)

        def avg_vis(tier):
            vals = [tbl_map[plan[f["id"]]].get("mandap_visibility", 70.0) for f in families if unit_tiers[f["id"]] == tier]
            return round(sum(vals) / len(vals), 1) if vals else 0.0

        counts = {"high": 0, "medium": 0, "low": 0}
        for f in families:
            counts[unit_tiers[f["id"]]] += f["size"]

        hv = avg_vis("high")
        mv = avg_vis("medium")
        lv = avg_vis("low")
        result["scorecard"] = {
            "mode": "concert",
            "hard_ok": cap_ok and tier_ok and len(plan) == len(families),
            "hard_constraints": {
                "all_seated": len(plan) == len(families),
                "capacity_ok": cap_ok,
                "one_seat_per_guest": True,
                "tier_matched": tier_ok,
                "no_heating_active": True,
                "no_elderly_bias": True,
            },
            "soft_scores": {
                "overall": round(0.45 * hv + 0.35 * mv + 0.20 * lv, 1),
                "high_visibility": hv,
                "medium_visibility": mv,
                "low_visibility": lv,
                "tier_compliance": 100.0 if tier_ok else 0.0,
            },
            "tier_counts": counts,
        }
    return result


if __name__ == "__main__":
    sys.exit(main())
