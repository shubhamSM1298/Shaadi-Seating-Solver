"""Independent Wedding Seating Allocation Strategy.

Optimises:
  - Hard constraints: every family together, table capacity (+ wheelchair clearance),
    conflicting guests apart, wheelchair users at accessible tables, elderly warmth floor
  - Soft preferences: winter comfort, front-centre mandap visibility, VIP sightlines,
    draft avoidance, walking distance comfort, Bride/Groom wing clustering
Uses Greedy Warm-Start + OR-Tools CP-SAT with early-stop relative gap tolerance,
plus fast Priority Greedy + Local Search for very large weddings.
"""
import time
from typing import Any, Dict, List, Optional

from ortools.sat.python import cp_model

from .base import (
    ScoreWeights,
    SeatingMetrics,
    build_conflict_lookup,
    choose_algorithm,
    compute_total_score,
    count_moved,
    effective_table_load,
    greedy_assign,
    local_search_improve,
    precompute_table_metrics,
    validate_table_assignment,
)

WEDDING_WEIGHTS = ScoreWeights(
    priority=0.22,            # VIP & grandparent mandap visibility
    group_togetherness=0.20,  # family intact + Bride/Groom wing clustering
    accessibility=0.14,       # wheelchair accessible + walking comfort
    viewing_quality=0.24,     # Priority 2: good front-centre mandap view for all guests
    preference=0.16,          # winter comfort & cold draft shielding
    table_utilisation=0.04,   # keep comfortable aisle spacing
    conflict_penalty=80.0,
    movement_penalty=1.0,
    violation_penalty=100.0,
)


def _wedding_pair_score(fam: Dict[str, Any], tbl: Dict[str, Any], g: Dict[str, float]) -> float:
    size = fam["size"]
    elderly = fam.get("elderly", 0)
    wc = fam.get("wheelchair", 0)
    children = fam.get("children", 0)
    vip = 1 if fam.get("vip") else 0
    is_couple = 1 if fam.get("couples", 0) > 0 and fam.get("group_type") == "family" else 0
    is_family = 1 if fam.get("group_type", "family") == "family" else 0

    comfort_term = 10.0 * (size + 3.0 * elderly + 2.5 * wc + 1.0 * children) * g["warmth"]
    vis_term = 6.5 * (1.0 * size + 2.8 * vip * size + 2.0 * elderly + 1.5 * is_couple) * g["visibility"]
    draft_term = -2.8 * (0.6 * size + 2.5 * elderly + 1.8 * children + 1.2 * wc) * (100.0 - g["draft_shield"])
    walk_term = 1.6 * (0.25 * size + 2.2 * elderly + 2.5 * wc + 1.2 * children) * g["walk_comfort"]

    cluster = 0.0
    side = fam.get("side")
    if is_family and side in ("groom", "bride"):
        on_left = g["on_left"] > 0.5
        if (side == "groom" and on_left) or (side == "bride" and not on_left):
            cluster = 180.0 * size
    return comfort_term + vis_term + draft_term + walk_term + cluster


def optimize_wedding(
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    constraints: Dict[str, Any],
    *,
    time_limit: float = 8.0,
    prev_plan: Optional[Dict[str, str]] = None,
) -> Dict[str, Any]:
    started = time.perf_counter()
    geom = precompute_table_metrics(tables)
    seats_lost = constraints["seats_lost_per_wheelchair"]
    min_warmth = constraints["elderly_min_warmth"]
    conflict_adj = build_conflict_lookup(constraints)
    algo = choose_algorithm(len(units), len(tables), time_limit)

    def pair_score(u: Dict[str, Any], t: Dict[str, Any]) -> float:
        return _wedding_pair_score(u, t, geom[t["id"]])

    def feasible(u: Dict[str, Any], t: Dict[str, Any], _ld, occ) -> bool:
        if u.get("wheelchair", 0) > 0 and not t.get("accessible", False):
            return False
        if u.get("elderly", 0) > 0 and t.get("warmth", 0) < min_warmth:
            return False
        bad = conflict_adj.get(u["id"], set())
        return not any(o in bad for o in occ[t["id"]])

    greedy_plan, iterations = greedy_assign(
        units, tables,
        score_fn=lambda u, t, ld, cap: pair_score(u, t),
        feasible_fn=feasible,
        priority_key=lambda u: (
            0 if u.get("wheelchair", 0) > 0 else 1,
            0 if u.get("elderly", 0) > 0 else 1,
            0 if u.get("vip") else 1,
            -u["size"],
            u["id"],
        ),
        seats_lost_per_wc=seats_lost,
    )

    plan = None
    status_name = "INFEASIBLE"
    if algo == "greedy_warmstart_cpsat":
        model = cp_model.CpModel()
        F, T = range(len(units)), range(len(tables))
        fam_idx = {u["id"]: i for i, u in enumerate(units)}
        x = [[model.NewBoolVar(f"wx_{f}_{t}") for t in T] for f in F]

        for f in F:
            model.AddExactlyOne(x[f])
        for t in T:
            model.Add(sum(effective_table_load(units[f], seats_lost) * x[f][t] for f in F) <= tables[t]["capacity"])
        for c in constraints.get("conflicts", []):
            fa, fb = c.get("family_a"), c.get("family_b")
            if fa in fam_idx and fb in fam_idx:
                ia, ib = fam_idx[fa], fam_idx[fb]
                for t in T:
                    model.Add(x[ia][t] + x[ib][t] <= 1)
        for f, u in enumerate(units):
            if u.get("elderly", 0) > 0:
                for t, tbl in enumerate(tables):
                    if tbl["warmth"] < min_warmth:
                        model.Add(x[f][t] == 0)
            if u.get("wheelchair", 0) > 0:
                for t, tbl in enumerate(tables):
                    if not tbl["accessible"]:
                        model.Add(x[f][t] == 0)

        if greedy_plan:
            t_idx = {t["id"]: i for i, t in enumerate(tables)}
            for f, u in enumerate(units):
                if u["id"] in greedy_plan:
                    model.AddHint(x[f][t_idx[greedy_plan[u["id"]]]], 1)

        terms = []
        move_pen = 5000 if prev_plan else 0
        for f, u in enumerate(units):
            old_tid = prev_plan.get(u["id"]) if prev_plan else None
            for t, tbl in enumerate(tables):
                val = int(round(pair_score(u, tbl)))
                if old_tid and old_tid != tbl["id"]:
                    val -= move_pen
                terms.append(val * x[f][t])
        model.Maximize(sum(terms))

        solver = cp_model.CpSolver()
        solver.parameters.max_time_in_seconds = time_limit
        solver.parameters.relative_gap_limit = 0.015
        solver.parameters.num_workers = 8
        status = solver.Solve(model)
        status_name = solver.StatusName(status)
        iterations += int(solver.NumBranches())
        if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
            plan = {units[f]["id"]: tables[t]["id"] for f in F for t in T if solver.Value(x[f][t])}
    elif greedy_plan:
        plan, ls_iters = local_search_improve(
            greedy_plan, units, tables, pair_score, conflict_adj,
            seats_lost_per_wc=seats_lost, check_wc=True, check_warmth_min=min_warmth,
            max_seconds=min(2.0, time_limit),
        )
        iterations += ls_iters
        status_name = "LOCAL_OPTIMAL"

    elapsed = time.perf_counter() - started
    result: Dict[str, Any] = {
        "mode": "wedding",
        "status": status_name,
        "seconds": round(elapsed, 2),
        "plan": plan,
    }
    if plan:
        violations = validate_table_assignment(
            plan, units, tables, constraints,
            seats_lost_per_wc=seats_lost,
            check_elderly_warmth=True,
            check_wheelchair_access=True,
        )
        total_people = sum(u["size"] for u in units) or 1
        avg_warm = sum(u["size"] * geom[plan[u["id"]]]["warmth"] for u in units) / total_people
        avg_vis = sum(u["size"] * geom[plan[u["id"]]]["visibility"] for u in units) / total_people
        avg_walk = sum(u["size"] * geom[plan[u["id"]]]["walk_comfort"] for u in units) / total_people
        avg_draft = sum(u["size"] * geom[plan[u["id"]]]["draft_shield"] for u in units) / total_people
        fams = [u for u in units if u.get("group_type", "family") == "family" and u.get("side") in ("groom", "bride")]
        clustered = sum(
            1 for u in fams
            if (u["side"] == "groom" and geom[plan[u["id"]]]["on_left"] > 0.5)
            or (u["side"] == "bride" and geom[plan[u["id"]]]["on_left"] <= 0.5)
        )
        wing_pct = 100.0 * clustered / max(1, len(fams))
        wc_ok = 100.0 if not any("Wheelchair" in v for v in violations) else 0.0
        used_seats = sum(effective_table_load(u, seats_lost) for u in units)
        total_seats = sum(t["capacity"] for t in tables) or 1
        moved = count_moved(prev_plan, plan)
        breakdown = {
            "priority": round(avg_vis, 2),
            "group_togetherness": round(wing_pct, 2),
            "accessibility": round(0.5 * wc_ok + 0.5 * avg_walk, 2),
            "viewing_quality": round(avg_vis, 2),
            "preference": round(0.6 * avg_warm + 0.4 * avg_draft, 2),
            "table_utilisation": round(min(100.0, 100.0 * used_seats / total_seats), 2),
        }
        score = compute_total_score(breakdown, WEDDING_WEIGHTS, moved_count=moved, violation_count=len(violations))
        metrics = SeatingMetrics(
            theme="wedding",
            algorithm=algo,
            status=status_name,
            seconds=elapsed,
            iterations=iterations,
            allocated_count=len(plan),
            unassigned_count=len(units) - len(plan),
            violations=violations,
            score=score,
            moved_count=moved,
            score_breakdown=breakdown,
        )
        result["metrics"] = metrics.to_dict()
    return result
