"""Independent Banquet Seating Allocation Strategy.

Completely distinct from Wedding — NO Bride/Groom wing clustering, NO ceremony mandap logic.
Optimises:
  - Hard constraints: table capacity (+ wheelchair clearance), groups stay together,
    conflicting guests apart, wheelchair accessibility
  - Soft preferences:
      * Table utilisation (minimises scattered empty seats across half-empty tables!)
      * VIP & chief-guest premium front table placement
      * Guest comfort & walking distance
      * Dietary/seating preference clustering
Uses Greedy Warm-Start + OR-Tools CP-SAT (bin-packing utilisation reward!) with early stopping.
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

BANQUET_WEIGHTS = ScoreWeights(
    priority=0.20,            # VIP & chief guest front tables
    group_togetherness=0.22,  # families & corporate/social groups intact
    accessibility=0.14,       # wheelchair access & short walking distance
    viewing_quality=0.12,     # stage / host table view
    preference=0.12,          # comfort & dietary/warmth preference
    table_utilisation=0.20,   # minimise scattered empty seats!
    conflict_penalty=80.0,
    movement_penalty=1.0,
    violation_penalty=100.0,
)


def _banquet_pair_score(u: Dict[str, Any], g: Dict[str, float]) -> float:
    size = u["size"]
    vip = 1 if u.get("vip") else 0
    wc = u.get("wheelchair", 0)
    elderly = u.get("elderly", 0)
    # ZERO Bride/Groom wing clustering! Prioritise VIP stage view, comfort & walking ease
    vip_term = (3.5 * vip + 0.6) * size * g["prestige"]
    walk_term = (1.8 * wc + 1.4 * elderly + 0.4) * g["walk_comfort"] * 4.0
    comfort_term = (1.0 * elderly + 0.6) * size * g["warmth"] * 2.0
    return vip_term + walk_term + comfort_term


def optimize_banquet(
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
    conflict_adj = build_conflict_lookup(constraints)
    algo = choose_algorithm(len(units), len(tables), time_limit)

    def pair_score(u: Dict[str, Any], t: Dict[str, Any]) -> float:
        return _banquet_pair_score(u, geom[t["id"]])

    def greedy_score(u: Dict[str, Any], t: Dict[str, Any], cur_load: int, cap: int) -> float:
        # Reward tighter table packing so Banquet avoids scattered half-empty tables!
        need = effective_table_load(u, seats_lost)
        fill_bonus = 450.0 * ((cur_load + need) / max(1, cap)) if cur_load > 0 else 0.0
        return pair_score(u, t) + fill_bonus

    def feasible(u: Dict[str, Any], t: Dict[str, Any], _ld, occ) -> bool:
        if u.get("wheelchair", 0) > 0 and not t.get("accessible", False):
            return False
        bad = conflict_adj.get(u["id"], set())
        return not any(o in bad for o in occ[t["id"]])

    greedy_plan, iterations = greedy_assign(
        units, tables,
        score_fn=greedy_score,
        feasible_fn=feasible,
        priority_key=lambda u: (
            0 if u.get("vip") else 1,
            0 if u.get("wheelchair", 0) > 0 else 1,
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
        x = [[model.NewBoolVar(f"bx_{f}_{t}") for t in T] for f in F]
        used_t = [model.NewBoolVar(f"bt_{t}") for t in T]

        for f in F:
            model.AddExactlyOne(x[f])
        for t in T:
            ld = sum(effective_table_load(units[f], seats_lost) * x[f][t] for f in F)
            model.Add(ld <= tables[t]["capacity"] * used_t[t])
        for c in constraints.get("conflicts", []):
            fa, fb = c.get("family_a"), c.get("family_b")
            if fa in fam_idx and fb in fam_idx:
                ia, ib = fam_idx[fa], fam_idx[fb]
                for t in T:
                    model.Add(x[ia][t] + x[ib][t] <= 1)
        for f, u in enumerate(units):
            if u.get("wheelchair", 0) > 0:
                for t, tbl in enumerate(tables):
                    if not tbl["accessible"]:
                        model.Add(x[f][t] == 0)

        if greedy_plan:
            t_idx = {t["id"]: i for i, t in enumerate(tables)}
            used_set = set(greedy_plan.values())
            for f, u in enumerate(units):
                if u["id"] in greedy_plan:
                    model.AddHint(x[f][t_idx[greedy_plan[u["id"]]]], 1)
            for t, tbl in enumerate(tables):
                model.AddHint(used_t[t], 1 if tbl["id"] in used_set else 0)

        terms = []
        move_pen = 5000 if prev_plan else 0
        for f, u in enumerate(units):
            old_tid = prev_plan.get(u["id"]) if prev_plan else None
            for t, tbl in enumerate(tables):
                val = int(round(pair_score(u, tbl)))
                if old_tid and old_tid != tbl["id"]:
                    val -= move_pen
                terms.append(val * x[f][t])
        # Minimise number of opened tables (compact dining layout, fewer scattered empty chairs!)
        for t in T:
            terms.append(-650 * used_t[t])
        model.Maximize(sum(terms))

        solver = cp_model.CpSolver()
        solver.parameters.max_time_in_seconds = time_limit
        solver.parameters.relative_gap_limit = 0.02
        solver.parameters.num_workers = 8
        status = solver.Solve(model)
        status_name = solver.StatusName(status)
        iterations += int(solver.NumBranches())
        if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
            plan = {units[f]["id"]: tables[t]["id"] for f in F for t in T if solver.Value(x[f][t])}
    elif greedy_plan:
        plan, ls_iters = local_search_improve(
            greedy_plan, units, tables, pair_score, conflict_adj,
            seats_lost_per_wc=seats_lost, check_wc=True,
            max_seconds=min(2.0, time_limit),
        )
        iterations += ls_iters
        status_name = "LOCAL_OPTIMAL"

    elapsed = time.perf_counter() - started
    result: Dict[str, Any] = {
        "mode": "banquet",
        "status": status_name,
        "seconds": round(elapsed, 2),
        "plan": plan,
    }
    if plan:
        violations = validate_table_assignment(
            plan, units, tables, constraints,
            seats_lost_per_wc=seats_lost,
            check_elderly_warmth=False,
            check_wheelchair_access=True,
        )
        tbl_map = {t["id"]: t for t in tables}
        opened = set(plan.values())
        used_seats = sum(effective_table_load(u, seats_lost) for u in units)
        opened_cap = sum(tbl_map[tid]["capacity"] for tid in opened) or 1
        packing_util = 100.0 * used_seats / opened_cap
        total_people = sum(u["size"] for u in units) or 1
        vip_units = [u for u in units if u.get("vip")]
        vip_prestige = (
            sum(u["size"] * geom[plan[u["id"]]]["prestige"] for u in vip_units) / max(1, sum(u["size"] for u in vip_units))
            if vip_units else sum(u["size"] * geom[plan[u["id"]]]["prestige"] for u in units) / total_people
        )
        avg_walk = sum(u["size"] * geom[plan[u["id"]]]["walk_comfort"] for u in units) / total_people
        avg_warm = sum(u["size"] * geom[plan[u["id"]]]["warmth"] for u in units) / total_people
        avg_vis = sum(u["size"] * geom[plan[u["id"]]]["visibility"] for u in units) / total_people
        wc_ok = 100.0 if not any("Wheelchair" in v for v in violations) else 0.0
        moved = count_moved(prev_plan, plan)

        breakdown = {
            "priority": round(vip_prestige, 2),
            "group_togetherness": 100.0,
            "accessibility": round(0.5 * wc_ok + 0.5 * avg_walk, 2),
            "viewing_quality": round(avg_vis, 2),
            "preference": round(avg_warm, 2),
            "table_utilisation": round(min(100.0, packing_util), 2),
        }
        score = compute_total_score(breakdown, BANQUET_WEIGHTS, moved_count=moved, violation_count=len(violations))
        metrics = SeatingMetrics(
            theme="banquet",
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
        result["opened_tables"] = len(opened)
        result["packing_efficiency_pct"] = round(packing_util, 1)
    return result
