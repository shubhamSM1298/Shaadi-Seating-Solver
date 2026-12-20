"""Shared Seating Optimisation Engine.

Provides reusable, theme-agnostic building blocks shared by the four independent
strategies (`concert`, `office`, `wedding`, `banquet`):
  - Precomputed table/seat geometry & viewing score cache
  - Shared hard-constraint validation (duplicates, capacity, conflicts, access)
  - Configurable multi-term scoring function (separate weights per theme!)
  - Adaptive algorithm selector (Greedy Warm-Start + CP-SAT vs Large-Scale Local Search)
  - Performance telemetry & structured metrics
"""
from dataclasses import dataclass, field
import time
from typing import Any, Callable, Dict, List, Optional, Tuple


@dataclass
class ScoreWeights:
    """Theme-specific weights for the shared optimisation score formula.

    Total Score =
      priority + group_togetherness + accessibility + viewing_quality
      + preference + table_utilisation
      - conflict_penalty - movement_penalty - violation_penalty
    """
    priority: float = 0.25
    group_togetherness: float = 0.15
    accessibility: float = 0.10
    viewing_quality: float = 0.20
    preference: float = 0.15
    table_utilisation: float = 0.15
    conflict_penalty: float = 50.0
    movement_penalty: float = 0.5
    violation_penalty: float = 100.0


@dataclass
class SeatingMetrics:
    theme: str
    algorithm: str
    status: str
    seconds: float
    iterations: int
    allocated_count: int
    unassigned_count: int
    violations: List[str]
    score: float
    moved_count: int = 0
    score_breakdown: Dict[str, float] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "theme": self.theme,
            "algorithm": self.algorithm,
            "status": self.status,
            "seconds": round(self.seconds, 4),
            "iterations": self.iterations,
            "allocated_count": self.allocated_count,
            "unassigned_count": self.unassigned_count,
            "violation_count": len(self.violations),
            "violations": self.violations,
            "score": round(self.score, 2),
            "moved_count": self.moved_count,
            "score_breakdown": {k: round(v, 2) for k, v in self.score_breakdown.items()},
        }


def precompute_table_metrics(tables: List[Dict[str, Any]]) -> Dict[str, Dict[str, float]]:
    """Precompute normalised front proximity, centre alignment, viewing, and prestige scores once per hall."""
    if not tables:
        return {}
    mid_x = sum(t["x"] for t in tables) / len(tables)
    min_y = min(t["y"] for t in tables)
    max_y = max(t["y"] for t in tables)
    span_y = max(1.0, max_y - min_y)
    max_dx = max((abs(t["x"] - mid_x) for t in tables), default=1.0) or 1.0
    max_walk = max((t.get("walking_distance", 25.0) for t in tables), default=25.0) or 25.0

    cache: Dict[str, Dict[str, float]] = {}
    for t in tables:
        front = 100.0 * max(0.0, 1.0 - (t["y"] - min_y) / span_y)
        center = 100.0 * max(0.0, 1.0 - (abs(t["x"] - mid_x) / max_dx) * 0.78)
        vis = float(t.get("mandap_visibility", 0.55 * front + 0.45 * center))
        walk_norm = 100.0 * max(0.0, 1.0 - t.get("walking_distance", max_walk * 0.5) / max_walk)
        draft_ok = 100.0 - float(t.get("draft_exposure", 30.0))
        prestige = round(0.45 * vis + 0.35 * front + 0.20 * center, 2)
        cache[t["id"]] = {
            "front": round(front, 2),
            "center": round(center, 2),
            "visibility": round(vis, 2),
            "walk_comfort": round(walk_norm, 2),
            "draft_shield": round(draft_ok, 2),
            "prestige": prestige,
            "warmth": float(t.get("warmth", 65.0)),
            "on_left": 1.0 if t["x"] < mid_x else 0.0,
        }
    return cache


def effective_table_load(fam: Dict[str, Any], seats_lost_per_wc: int = 0) -> int:
    return int(fam["size"]) + int(fam.get("wheelchair", 0)) * int(seats_lost_per_wc)


def validate_table_assignment(
    plan: Dict[str, str],
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    constraints: Optional[Dict[str, Any]] = None,
    *,
    seats_lost_per_wc: int = 0,
    check_elderly_warmth: bool = False,
    check_wheelchair_access: bool = False,
    check_conflicts: bool = True,
) -> List[str]:
    """Shared hard-constraint validator protecting all table-based themes."""
    violations: List[str] = []
    tbl_map = {t["id"]: t for t in tables}
    unit_map = {u["id"]: u for u in units}
    load = {t["id"]: 0 for t in tables}
    seen_guests = set()

    for u in units:
        uid = u["id"]
        if uid not in plan:
            violations.append(f"Unassigned group: {uid}")
            continue
        tid = plan[uid]
        if tid not in tbl_map:
            violations.append(f"Unknown table '{tid}' assigned to {uid}")
            continue
        for gid in u.get("guests", []):
            if gid in seen_guests:
                violations.append(f"Duplicate active guest assignment: {gid}")
            seen_guests.add(gid)
        load[tid] += effective_table_load(u, seats_lost_per_wc)
        tbl = tbl_map[tid]
        if check_wheelchair_access and u.get("wheelchair", 0) > 0 and not tbl.get("accessible", False):
            violations.append(f"Wheelchair group {uid} placed at non-accessible table {tid}")
        if check_elderly_warmth and u.get("elderly", 0) > 0:
            min_w = (constraints or {}).get("elderly_min_warmth", 70)
            if tbl.get("warmth", 0) < min_w:
                violations.append(f"Elderly group {uid} below warmth floor ({tbl.get('warmth', 0)} < {min_w}) at {tid}")

    for t in tables:
        if load[t["id"]] > t["capacity"]:
            violations.append(f"Capacity exceeded at {t['id']}: {load[t['id']]} / {t['capacity']}")

    if check_conflicts and constraints:
        for c in constraints.get("conflicts", []):
            fa, fb = c.get("family_a"), c.get("family_b")
            if fa in plan and fb in plan and plan[fa] == plan[fb]:
                if fa in unit_map and fb in unit_map:
                    violations.append(f"Conflict violated: {fa} and {fb} share {plan[fa]}")
    return violations


def build_conflict_lookup(constraints: Optional[Dict[str, Any]]) -> Dict[str, set]:
    adj: Dict[str, set] = {}
    for c in (constraints or {}).get("conflicts", []):
        fa, fb = c.get("family_a"), c.get("family_b")
        if fa and fb:
            adj.setdefault(fa, set()).add(fb)
            adj.setdefault(fb, set()).add(fa)
    return adj


def choose_algorithm(num_units: int, num_tables: int, time_limit: float) -> str:
    """Select the best algorithm based on event size and performance budget."""
    if num_units * num_tables <= 12_000 and time_limit >= 1.5:
        return "greedy_warmstart_cpsat"
    return "priority_greedy_local_search"


def greedy_assign(
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    score_fn: Callable[[Dict[str, Any], Dict[str, Any], int, int], float],
    feasible_fn: Callable[[Dict[str, Any], Dict[str, Any], Dict[str, int], Dict[str, List[str]]], bool],
    priority_key: Callable[[Dict[str, Any]], Tuple],
    seats_lost_per_wc: int = 0,
) -> Tuple[Optional[Dict[str, str]], int]:
    """Fast priority-ordered greedy initial assignment used for warm-starting CP-SAT and large events."""
    ordered = sorted(units, key=priority_key)
    load = {t["id"]: 0 for t in tables}
    occupants: Dict[str, List[str]] = {t["id"]: [] for t in tables}
    plan: Dict[str, str] = {}
    iters = 0

    for u in ordered:
        need = effective_table_load(u, seats_lost_per_wc)
        best_t = None
        best_s = float("-inf")
        for t in tables:
            iters += 1
            if load[t["id"]] + need > t["capacity"]:
                continue
            if not feasible_fn(u, t, load, occupants):
                continue
            s = score_fn(u, t, load[t["id"]], t["capacity"])
            if s > best_s:
                best_s = s
                best_t = t
        if best_t is None:
            return None, iters
        plan[u["id"]] = best_t["id"]
        load[best_t["id"]] += need
        occupants[best_t["id"]].append(u["id"])
    return plan, iters


def local_search_improve(
    plan: Dict[str, str],
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    pair_score: Callable[[Dict[str, Any], Dict[str, Any]], float],
    conflict_adj: Dict[str, set],
    *,
    seats_lost_per_wc: int = 0,
    check_wc: bool = False,
    check_warmth_min: Optional[float] = None,
    max_seconds: float = 1.5,
) -> Tuple[Dict[str, str], int]:
    """Fast hill-climbing relocate + swap local search for very large events."""
    started = time.perf_counter()
    cur = dict(plan)
    tbl_map = {t["id"]: t for t in tables}
    unit_map = {u["id"]: u for u in units}
    load = {t["id"]: 0 for t in tables}
    occ: Dict[str, set] = {t["id"]: set() for t in tables}
    for u in units:
        tid = cur[u["id"]]
        load[tid] += effective_table_load(u, seats_lost_per_wc)
        occ[tid].add(u["id"])

    def allowed(u: Dict[str, Any], t: Dict[str, Any], ignore_id: Optional[str] = None) -> bool:
        if check_wc and u.get("wheelchair", 0) > 0 and not t.get("accessible", False):
            return False
        if check_warmth_min is not None and u.get("elderly", 0) > 0 and t.get("warmth", 0) < check_warmth_min:
            return False
        bad = conflict_adj.get(u["id"], set())
        if bad:
            for other in occ[t["id"]]:
                if other != ignore_id and other in bad:
                    return False
        return True

    iters = 0
    improved = True
    while improved and (time.perf_counter() - started) < max_seconds:
        improved = False
        # 1. Single-group relocation moves
        for u in units:
            if (time.perf_counter() - started) >= max_seconds:
                break
            uid = u["id"]
            src = cur[uid]
            src_t = tbl_map[src]
            need = effective_table_load(u, seats_lost_per_wc)
            cur_s = pair_score(u, src_t)
            best_t = None
            best_gain = 0.01
            for t in tables:
                iters += 1
                if t["id"] == src or load[t["id"]] + need > t["capacity"]:
                    continue
                if not allowed(u, t):
                    continue
                gain = pair_score(u, t) - cur_s
                if gain > best_gain:
                    best_gain = gain
                    best_t = t
            if best_t is not None:
                load[src] -= need
                occ[src].remove(uid)
                load[best_t["id"]] += need
                occ[best_t["id"]].add(uid)
                cur[uid] = best_t["id"]
                improved = True

        # 2. Pairwise swap moves
        n = len(units)
        for i in range(n):
            if (time.perf_counter() - started) >= max_seconds:
                break
            ua = units[i]
            ta_id = cur[ua["id"]]
            ta = tbl_map[ta_id]
            na = effective_table_load(ua, seats_lost_per_wc)
            for j in range(i + 1, n):
                iters += 1
                ub = units[j]
                tb_id = cur[ub["id"]]
                if ta_id == tb_id:
                    continue
                tb = tbl_map[tb_id]
                nb = effective_table_load(ub, seats_lost_per_wc)
                if load[ta_id] - na + nb > ta["capacity"] or load[tb_id] - nb + na > tb["capacity"]:
                    continue
                if not allowed(ua, tb, ignore_id=ub["id"]) or not allowed(ub, ta, ignore_id=ua["id"]):
                    continue
                gain = (pair_score(ua, tb) + pair_score(ub, ta)) - (pair_score(ua, ta) + pair_score(ub, tb))
                if gain > 0.01:
                    load[ta_id] += nb - na
                    load[tb_id] += na - nb
                    occ[ta_id].remove(ua["id"])
                    occ[ta_id].add(ub["id"])
                    occ[tb_id].remove(ub["id"])
                    occ[tb_id].add(ua["id"])
                    cur[ua["id"]] = tb_id
                    cur[ub["id"]] = ta_id
                    ta_id, ta = tb_id, tb
                    improved = True
    return cur, iters


def compute_total_score(
    components: Dict[str, float],
    weights: ScoreWeights,
    *,
    conflict_count: int = 0,
    moved_count: int = 0,
    violation_count: int = 0,
) -> float:
    """Shared configurable optimisation scoring formula."""
    pos = (
        weights.priority * components.get("priority", 0.0)
        + weights.group_togetherness * components.get("group_togetherness", 0.0)
        + weights.accessibility * components.get("accessibility", 0.0)
        + weights.viewing_quality * components.get("viewing_quality", 0.0)
        + weights.preference * components.get("preference", 0.0)
        + weights.table_utilisation * components.get("table_utilisation", 0.0)
    )
    pen = (
        weights.conflict_penalty * conflict_count
        + weights.movement_penalty * moved_count
        + weights.violation_penalty * violation_count
    )
    return round(max(0.0, min(100.0, pos - pen)), 2)


def count_moved(old_plan: Optional[Dict[str, str]], new_plan: Dict[str, str]) -> int:
    if not old_plan:
        return 0
    return sum(1 for k, old_v in old_plan.items() if k in new_plan and new_plan[k] != old_v)
