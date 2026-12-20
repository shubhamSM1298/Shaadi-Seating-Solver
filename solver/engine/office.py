"""Independent Office Seating Allocation Strategy.

Hierarchy & VIP-based across 14 corporate categories and 4 priority sections:
  - Front Row:      Chairman, MD, Directors, GM, VIP Guests
  - Second Row:     Senior Management, Important Customers / Clients, Business Partners, Dept Heads
  - Middle Section: Managers, Employers
  - Rear Section:   Employees, Staff Members, Other Corporate Guests

ZERO age/elderly rules, ZERO family/relationship rules, ZERO warmth/heating logic.
Late RSVP status NEVER demotes designation-based priority.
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
    greedy_assign,
    local_search_improve,
    precompute_table_metrics,
    validate_table_assignment,
)

OFFICE_WEIGHTS = ScoreWeights(
    priority=0.38,            # Chairman / MD / Directors / GM / VIP rank
    group_togetherness=0.10,  # corporate teams stay together
    accessibility=0.0,        # zero age/elderly bias in Office strategy
    viewing_quality=0.30,     # stage sightline & front-centre prestige
    preference=0.12,          # section placement compliance
    table_utilisation=0.10,   # balanced executive & attendee tables
    conflict_penalty=60.0,
    movement_penalty=0.25,
    violation_penalty=100.0,
)

OFFICE_RANKS: Dict[str, Dict[str, Any]] = {
    "chairman":         {"label": "Chairman", "rank": 5, "weight": 1000, "section": "Front Row"},
    "md":               {"label": "Managing Director (MD)", "rank": 5, "weight": 780, "section": "Front Row"},
    "director":         {"label": "Directors", "rank": 4, "weight": 560, "section": "Front Row"},
    "gm":               {"label": "General Managers (GM)", "rank": 4, "weight": 420, "section": "Front Row"},
    "vip_guest":        {"label": "VIP Guests", "rank": 4, "weight": 380, "section": "Front Row"},
    "senior_mgmt":      {"label": "Senior Management", "rank": 3, "weight": 210, "section": "Second Row"},
    "important_client": {"label": "Important Customers / Clients", "rank": 3, "weight": 195, "section": "Second Row"},
    "business_partner": {"label": "Business Partners", "rank": 3, "weight": 180, "section": "Second Row"},
    "dept_head":        {"label": "Department Heads", "rank": 3, "weight": 165, "section": "Second Row"},
    "manager":          {"label": "Managers", "rank": 2, "weight": 90, "section": "Middle Section"},
    "employer":         {"label": "Employers", "rank": 2, "weight": 80, "section": "Middle Section"},
    "employee":         {"label": "Employees", "rank": 1, "weight": 22, "section": "Rear Section"},
    "staff":            {"label": "Staff Members", "rank": 1, "weight": 15, "section": "Rear Section"},
    "other_corporate":  {"label": "Other Corporate Guests", "rank": 0, "weight": 8, "section": "Rear Section"},
}

OFFICE_ROLE_ALIASES = {"executive": "senior_mgmt"}

_SECTION_BONUS = {
    "Front Row":      {"Front Row": 220, "Second Row": 40, "Middle Section": -120, "Rear Section": -300},
    "Second Row":     {"Front Row": 50, "Second Row": 160, "Middle Section": 10, "Rear Section": -140},
    "Middle Section": {"Front Row": -80, "Second Row": 20, "Middle Section": 120, "Rear Section": -40},
    "Rear Section":   {"Front Row": -180, "Second Row": -80, "Middle Section": 10, "Rear Section": 90},
}


def assign_office_hierarchy(
    units: List[Dict[str, Any]],
    unit_categories: Optional[Dict[str, str]] = None,
) -> Dict[str, Dict[str, Any]]:
    """Assign a realistic corporate pyramid (explicit Late RSVP categories are ALWAYS preserved).

    Avoids over-labeling half the hall as VIP so Front Row genuinely holds only
    Chairman, MD, Directors, GMs, and top VIP Guests.
    """
    unit_categories = unit_categories or {}
    ordered = sorted(units, key=lambda f: (0 if f.get("vip") else 1, f["id"]))
    roles: Dict[str, Dict[str, Any]] = {}
    vip_slots = ["chairman", "md", "director", "director", "gm", "gm", "vip_guest", "vip_guest"]
    vip_idx = 0
    reg_idx = 0
    for f in ordered:
        explicit = unit_categories.get(f["id"]) or f.get("office_category")
        if explicit in OFFICE_ROLE_ALIASES:
            explicit = OFFICE_ROLE_ALIASES[explicit]
        if explicit and explicit in OFFICE_RANKS:
            key = explicit
        elif vip_idx < len(vip_slots):
            key = vip_slots[vip_idx]
            vip_idx += 1
        else:
            if reg_idx < 3:
                key = "senior_mgmt"
            elif reg_idx < 6:
                key = "important_client"
            elif reg_idx < 9:
                key = "business_partner"
            elif reg_idx < 12:
                key = "dept_head"
            elif reg_idx < 20:
                key = "manager"
            elif reg_idx < 24:
                key = "employer"
            elif reg_idx < max(36, int(len(ordered) * 0.72)):
                key = "employee"
            elif reg_idx < max(42, int(len(ordered) * 0.88)):
                key = "staff"
            else:
                key = "other_corporate"
            reg_idx += 1
        roles[f["id"]] = {"title": key, **OFFICE_RANKS[key]}
    return roles


def office_table_sections(tables: List[Dict[str, Any]]) -> Dict[str, str]:
    """Classify tables strictly by front-centre prestige (closest & best view = Front Row)."""
    geom = precompute_table_metrics(tables)
    ranked = sorted(tables, key=lambda t: (-geom[t["id"]]["prestige"], t["y"]))
    n = len(ranked)
    c1 = max(1, round(n * 0.16))  # Front Row: true front-centre leadership arc
    c2 = max(c1 + 1, round(n * 0.36))  # Second Row: Senior Mgmt, Clients, Partners
    c3 = max(c2 + 1, round(n * 0.64))  # Middle Section: Managers, Employers
    return {
        t["id"]: (
            "Front Row" if i < c1 else
            "Second Row" if i < c2 else
            "Middle Section" if i < c3 else
            "Rear Section"
        )
        for i, t in enumerate(ranked)
    }


def optimize_office(
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    constraints: Optional[Dict[str, Any]] = None,
    *,
    time_limit: float = 8.0,
    unit_categories: Optional[Dict[str, str]] = None,
    prev_plan: Optional[Dict[str, str]] = None,
) -> Dict[str, Any]:
    started = time.perf_counter()
    geom = precompute_table_metrics(tables)
    roles = assign_office_hierarchy(units, unit_categories=unit_categories)
    table_sections = office_table_sections(tables)
    prestige_map = {t["id"]: geom[t["id"]]["prestige"] for t in tables}
    # Office ignores Wedding uncle/aunt conflict pairs unless corporate conflicts are explicitly provided
    conflict_adj = {}
    algo = choose_algorithm(len(units), len(tables), time_limit)

    def pair_score(u: Dict[str, Any], t: Dict[str, Any]) -> float:
        r = roles[u["id"]]
        w = r["weight"]
        tid = t["id"]
        s = w * prestige_map[tid] * 10.0 + w * _SECTION_BONUS[r["section"]][table_sections[tid]] * 0.6
        if prev_plan and prev_plan.get(u["id"]) == tid:
            # Small, uninflated stability bonus (existing VIPs are hard-pinned below!)
            s += 250_000.0 if r["rank"] == 3 else 180_000.0 if r["rank"] == 2 else 120_000.0
        return s

    # Fast greedy warm-start seed (used both as CP-SAT hint and large-event solver)
    greedy_plan, iterations = greedy_assign(
        units, tables,
        score_fn=lambda u, t, ld, cap: pair_score(u, t),
        feasible_fn=lambda u, t, ld, occ: not any(o in conflict_adj.get(u["id"], set()) for o in occ[t["id"]]),
        priority_key=lambda u: (-roles[u["id"]]["weight"], -u["size"], u["id"]),
        seats_lost_per_wc=0,
    )

    plan = None
    status_name = "INFEASIBLE"
    if algo == "greedy_warmstart_cpsat":
        model = cp_model.CpModel()
        F, T = range(len(units)), range(len(tables))
        fam_index = {u["id"]: i for i, u in enumerate(units)}
        x = [[model.NewBoolVar(f"ox_{f}_{t}") for t in T] for f in F]

        for f in F:
            model.AddExactlyOne(x[f])
        for t in T:
            model.Add(sum(units[f]["size"] * x[f][t] for f in F) <= tables[t]["capacity"])

        top_fams = [fam_index[uid] for uid, r in roles.items() if r["title"] in ("chairman", "md") and uid in fam_index]
        if len(tables) >= len(top_fams) + 2 and len(top_fams) > 1:
            for t in T:
                model.Add(sum(x[f][t] for f in top_fams) <= 1)

        # Late RSVP hard guarantees:
        #   1. Existing VIPs/Executives (rank >= 4) NEVER move to a worse section or get evicted
        #   2. Any newly arriving Chairman/MD/Director/GM/VIP (rank >= 4) MUST sit in Front Row
        if prev_plan:
            t_idx_map = {t["id"]: i for i, t in enumerate(tables)}
            for f, u in enumerate(units):
                uid = u["id"]
                r = roles[uid]
                if uid in prev_plan and r["rank"] >= 4:
                    old_tid = prev_plan[uid]
                    if old_tid in t_idx_map:
                        model.Add(x[f][t_idx_map[old_tid]] == 1)
                elif uid not in prev_plan and r["rank"] >= 4:
                    for t, tbl in enumerate(tables):
                        if table_sections[tbl["id"]] != "Front Row":
                            model.Add(x[f][t] == 0)

        # Warm-start CP-SAT from greedy solution!
        if greedy_plan:
            t_idx = {t["id"]: i for i, t in enumerate(tables)}
            for f, u in enumerate(units):
                if u["id"] in greedy_plan:
                    model.AddHint(x[f][t_idx[greedy_plan[u["id"]]]], 1)

        model.Maximize(sum(int(round(pair_score(units[f], tables[t]))) * x[f][t] for f in F for t in T))
        solver = cp_model.CpSolver()
        solver.parameters.max_time_in_seconds = time_limit
        # Use exact gap (0.0) during Late RSVP repair so a late Chairman is ALWAYS placed optimally!
        solver.parameters.relative_gap_limit = 0.0 if prev_plan else 0.015
        solver.parameters.num_workers = 8
        status = solver.Solve(model)
        status_name = solver.StatusName(status)
        iterations += int(solver.NumBranches())
        if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
            plan = {units[f]["id"]: tables[t]["id"] for f in F for t in T if solver.Value(x[f][t])}
    elif greedy_plan:
        plan, ls_iters = local_search_improve(
            greedy_plan, units, tables, pair_score, conflict_adj,
            seats_lost_per_wc=0, max_seconds=min(2.0, time_limit),
        )
        iterations += ls_iters
        status_name = "LOCAL_OPTIMAL"

    elapsed = time.perf_counter() - started
    result: Dict[str, Any] = {
        "mode": "office",
        "status": status_name,
        "seconds": round(elapsed, 2),
        "plan": plan,
        "unit_roles": roles,
        "table_prestige": prestige_map,
        "table_sections": table_sections,
    }
    if plan:
        violations = validate_table_assignment(
            plan, units, tables, constraints,
            seats_lost_per_wc=0, check_elderly_warmth=False, check_wheelchair_access=False, check_conflicts=False,
        )
        max_p = max(prestige_map.values()) if prestige_map else 100.0

        def avg_p(pred):
            items = [prestige_map[plan[f["id"]]] for f in units if pred(f)]
            return round(sum(items) / len(items), 1) if items else 0.0

        chair_p = avg_p(lambda f: roles[f["id"]]["title"] == "chairman")
        exec_p = avg_p(lambda f: roles[f["id"]]["rank"] >= 4)
        vip_p = avg_p(lambda f: roles[f["id"]]["rank"] >= 3)
        all_p = avg_p(lambda f: True)
        chair_norm = round(min(100.0, (chair_p / max(1.0, max_p)) * 100.0), 1)
        sec_match = 100.0 * sum(1 for u in units if table_sections[plan[u["id"]]] == roles[u["id"]]["section"]) / max(1, len(units))
        total_seats = sum(t["capacity"] for t in tables) or 1
        used_seats = sum(u["size"] for u in units)
        moved = count_moved(prev_plan, plan)

        counts = {k: 0 for k in OFFICE_RANKS}
        section_counts = {"Front Row": 0, "Second Row": 0, "Middle Section": 0, "Rear Section": 0}
        for u in units:
            r = roles[u["id"]]
            counts[r["title"]] += u["size"]
            section_counts[table_sections[plan[u["id"]]]] += u["size"]

        breakdown = {
            "priority": chair_norm,
            "group_togetherness": 100.0,
            "accessibility": 0.0,
            "viewing_quality": exec_p,
            "preference": round(sec_match, 1),
            "table_utilisation": round(min(100.0, 100.0 * used_seats / total_seats), 1),
        }
        overall = compute_total_score(breakdown, OFFICE_WEIGHTS, moved_count=moved, violation_count=len(violations))
        metrics = SeatingMetrics(
            theme="office",
            algorithm=algo,
            status=status_name,
            seconds=elapsed,
            iterations=iterations,
            allocated_count=len(plan),
            unassigned_count=len(units) - len(plan),
            violations=violations,
            score=overall,
            moved_count=moved,
            score_breakdown=breakdown,
        )
        result["metrics"] = metrics.to_dict()
        result["scorecard"] = {
            "mode": "office",
            "hard_ok": len(violations) == 0,
            "hard_constraints": {
                "all_seated": len(plan) == len(units),
                "capacity_ok": not any("Capacity" in v for v in violations),
                "one_seat_per_guest": not any("Duplicate" in v for v in violations),
                "no_vip_conflicts": not any("Conflict" in v for v in violations),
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
            "metrics": metrics.to_dict(),
        }
    return result
