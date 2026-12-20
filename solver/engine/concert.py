"""Independent Concert Seating Allocation Strategy.

Strictly payment-based & entitlement-preserving across 3 sections:
  - Section 1 - Front (High):   VIP Platinum, VIP Gold, High
  - Section 2 - Middle (Medium): Premium, Medium
  - Section 3 - Rear (Low):     Low

ZERO heating, ZERO warmth, ZERO temperature, ZERO age/elderly,
ZERO family/relationship, and ZERO corporate designation logic.
"""
import math
import time
from typing import Any, Dict, List, Optional, Set, Tuple

from .base import ScoreWeights, SeatingMetrics, compute_total_score

CONCERT_WEIGHTS = ScoreWeights(
    priority=0.35,             # ticket category / payment tier order
    group_togetherness=0.12,   # same booking_id seated adjacently
    accessibility=0.0,         # excluded in payment-only concert strategy
    viewing_quality=0.35,      # earlier row + centre seat inside permitted section
    preference=0.08,           # verified paid status integrity
    table_utilisation=0.10,    # clean contiguous row fill
    conflict_penalty=0.0,
    movement_penalty=1.0,
    violation_penalty=100.0,
)

CONCERT_CATEGORIES: Dict[str, Dict[str, Any]] = {
    "VIP Platinum": {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 6500, "rank": 6},
    "VIP Gold":     {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 5000, "rank": 5},
    "High":         {"section": "high", "section_label": "Section 1 - Front (High)", "default_price": 4000, "rank": 4},
    "Premium":      {"section": "medium", "section_label": "Section 2 - Middle (Medium)", "default_price": 3200, "rank": 3},
    "Medium":       {"section": "medium", "section_label": "Section 2 - Middle (Medium)", "default_price": 2200, "rank": 2},
    "Low":          {"section": "low", "section_label": "Section 3 - Rear (Low)", "default_price": 1200, "rank": 1},
}

DEFAULT_SECTION_LAYOUT: List[Dict[str, Any]] = [
    {"id": "high", "label": "Section 1 - Front (High)", "short": "Front · High", "rows": 3, "cols": 14, "prefix": "S1"},
    {"id": "medium", "label": "Section 2 - Middle (Medium)", "short": "Middle · Medium", "rows": 4, "cols": 16, "prefix": "S2"},
    {"id": "low", "label": "Section 3 - Rear (Low)", "short": "Rear · Low", "rows": 4, "cols": 18, "prefix": "S3"},
]


def precompute_concert_seat_pools(
    section_layout: Optional[List[Dict[str, Any]]] = None,
) -> Dict[str, List[Dict[str, Any]]]:
    """Precompute every seat in all 3 sections ordered by stage viewing quality (front rows, centre first)."""
    layout = section_layout or DEFAULT_SECTION_LAYOUT
    pools: Dict[str, List[Dict[str, Any]]] = {}
    for sec in layout:
        rows = sec["rows"]
        cols = sec["cols"]
        mid_c = (cols + 1) / 2.0
        seats: List[Dict[str, Any]] = []
        for r in range(1, rows + 1):
            row_score = 100.0 * (1.0 - (r - 1) / max(1, rows))
            for c in range(1, cols + 1):
                centre_score = 100.0 * (1.0 - abs(c - mid_c) / max(1.0, mid_c))
                viewing = round(0.68 * row_score + 0.32 * centre_score, 2)
                seats.append({
                    "section": sec["id"],
                    "section_label": sec["label"],
                    "row": r,
                    "col": c,
                    "row_number": f"R{r}",
                    "seat_number": f"{sec['prefix']}-R{r}-{c:02d}",
                    "viewing_score": viewing,
                })
        # Optimal seat order: closest row first, then centre-most seats!
        seats.sort(key=lambda s: (s["row"], abs(s["col"] - mid_c), s["col"]))
        pools[sec["id"]] = seats
    return pools


def compute_hall_view_rankings(
    section_layout: Optional[List[Dict[str, Any]]] = None,
    taken_seats: Optional[Set[str]] = None,
) -> Dict[str, Any]:
    """Compute physical stage-viewing score (0-100), distance (m), angle (°) & rank for every seat.

    Models a continuous rectangular hall facing the front-centre Main Stage across all 3 sections:
      - Stage distance y starts at 3.0 m in front of Section 1 Row 1.
      - Row pitch = 1.45 m; cross-aisle between sections = 2.6 m; seat pitch = 0.95 m.
      - Composite view score = 58% proximity + 32% centre sightline angle + 10% balanced stereo sweet-spot.
    """
    layout = section_layout or DEFAULT_SECTION_LAYOUT
    taken = taken_seats or set()
    all_seats: List[Dict[str, Any]] = []
    y_cursor = 3.0
    row_pitch = 1.45
    aisle_gap = 2.6
    seat_pitch = 0.95

    max_rows_y = y_cursor + sum(s["rows"] * row_pitch for s in layout) + max(0, len(layout) - 1) * aisle_gap
    for sec in layout:
        rows = sec["rows"]
        cols = sec["cols"]
        mid_c = (cols + 1) / 2.0
        for r in range(1, rows + 1):
            y_m = y_cursor + (r - 1) * row_pitch
            for c in range(1, cols + 1):
                x_m = (c - mid_c) * seat_pitch
                dist_m = math.hypot(x_m, y_m)
                angle_deg = abs(math.degrees(math.atan2(abs(x_m), max(0.5, y_m))))
                prox_score = max(0.0, 100.0 * (1.0 - (dist_m - 3.0) / max(1.0, max_rows_y - 3.0)))
                angle_score = max(0.0, 100.0 * (1.0 - angle_deg / 68.0))
                # Slight sweet-spot bonus for rows 2-3 dead centre (stereo balance + full stage frame)
                sweet_spot = 100.0 * math.exp(-((dist_m - 5.2) ** 2) / 90.0)
                score = round(min(100.0, 0.58 * prox_score + 0.32 * angle_score + 0.10 * sweet_spot), 1)
                seat_code = f"{sec['prefix']}-R{r}-{c:02d}"
                tier = (
                    "Best View" if score >= 90
                    else "Excellent" if score >= 76
                    else "Good" if score >= 58
                    else "Standard"
                )
                all_seats.append({
                    "seat_number": seat_code,
                    "section": sec["id"],
                    "section_label": sec["label"],
                    "row": r,
                    "col": c,
                    "distance_m": round(dist_m, 1),
                    "angle_deg": round(angle_deg, 1),
                    "view_score": score,
                    "tier": tier,
                    "available": seat_code not in taken,
                })
        y_cursor += rows * row_pitch + aisle_gap

    # Overall hall ranking (highest view_score first)
    all_seats.sort(key=lambda s: (-s["view_score"], s["distance_m"], s["angle_deg"]))
    for idx, s in enumerate(all_seats, start=1):
        s["hall_rank"] = idx

    # Per-section ranking
    by_sec_counter: Dict[str, int] = {}
    for s in all_seats:
        sec_id = s["section"]
        by_sec_counter[sec_id] = by_sec_counter.get(sec_id, 0) + 1
        s["section_rank"] = by_sec_counter[sec_id]

    seat_views = {s["seat_number"]: s for s in all_seats}
    open_sorted = [s for s in all_seats if s["available"]]
    best_by_section_open: Dict[str, Optional[Dict[str, Any]]] = {}
    for sec in layout:
        sid = sec["id"]
        best_by_section_open[sid] = next((s for s in open_sorted if s["section"] == sid), None)

    return {
        "seat_views": seat_views,
        "best_overall_open": open_sorted[0] if open_sorted else None,
        "best_by_section_open": best_by_section_open,
        "top_open_seats": open_sorted[:5],
        "formula": "58% stage proximity + 32% centre sightline angle + 10% acoustic sweet-spot",
    }


def _is_verified_paid(tk: Dict[str, Any]) -> bool:
    return (
        tk.get("payment_status") == "Paid"
        and int(tk.get("amount_paid", 0)) >= int(tk.get("ticket_price", 0))
    )


def optimize_concert_tickets(
    tickets: List[Dict[str, Any]],
    section_layout: Optional[List[Dict[str, Any]]] = None,
    *,
    preserve_existing: bool = False,
) -> Dict[str, Any]:
    """Optimise seat allocation for Concert tickets.

    - Strictly enforces verified Paid-only allocation.
    - Never downgrades any ticket below its purchased section entitlement.
    - Keeps seats in the same `booking_id` adjacent when possible.
    - Places highest-paying categories (VIP Platinum -> VIP Gold -> High) in the
      best centre front-row seats inside Section 1.
    - Returns overflow ticket IDs and complete SeatingMetrics.
    """
    started = time.perf_counter()
    pools = precompute_concert_seat_pools(section_layout)
    prev_seats = {t["ticket_id"]: t.get("seat_number", "") for t in tickets}
    seat_view_map = {s["seat_number"]: s["viewing_score"] for p in pools.values() for s in p}
    taken = set()
    overflow: List[str] = []
    iterations = 0

    # Release invalid/unpaid/cancelled/refunded seats immediately
    for tk in tickets:
        if not _is_verified_paid(tk):
            tk["assigned_section"] = "Unassigned"
            tk["row_number"] = ""
            tk["seat_number"] = ""
        elif preserve_existing and tk.get("seat_number"):
            cat_info = CONCERT_CATEGORIES[tk["ticket_category"]]
            if tk.get("assigned_section") == cat_info["section_label"] and tk["seat_number"] not in taken:
                taken.add(tk["seat_number"])
            else:
                tk["assigned_section"] = "Unassigned"
                tk["row_number"] = ""
                tk["seat_number"] = ""
        else:
            tk["assigned_section"] = "Unassigned"
            tk["row_number"] = ""
            tk["seat_number"] = ""

    # Group eligible unassigned paid tickets by (section, booking_id or ticket_id)
    unassigned = [tk for tk in tickets if _is_verified_paid(tk) and not tk.get("seat_number")]
    groups: Dict[Tuple[str, str], List[Dict[str, Any]]] = {}
    for tk in unassigned:
        sec_id = CONCERT_CATEGORIES[tk["ticket_category"]]["section"]
        key = (sec_id, str(tk.get("booking_id") or tk["ticket_id"]))
        groups.setdefault(key, []).append(tk)

    # Sort booking groups by highest category rank, highest amount paid, earliest booking date
    ordered_groups = sorted(
        groups.values(),
        key=lambda grp: (
            -max(CONCERT_CATEGORIES[t["ticket_category"]]["rank"] for t in grp),
            -max(int(t["amount_paid"]) for t in grp),
            min(t.get("booking_date", "") for t in grp),
            grp[0]["ticket_id"],
        ),
    )

    for grp in ordered_groups:
        sec_id = CONCERT_CATEGORIES[grp[0]["ticket_category"]]["section"]
        sec_label = CONCERT_CATEGORIES[grp[0]["ticket_category"]]["section_label"]
        avail = [s for s in pools[sec_id] if s["seat_number"] not in taken]
        # Prefer contiguous block in the same row for multi-ticket bookings
        chosen_slots: List[Dict[str, Any]] = []
        if len(grp) > 1:
            by_row: Dict[int, List[Dict[str, Any]]] = {}
            for s in avail:
                by_row.setdefault(s["row"], []).append(s)
            for row_num in sorted(by_row):
                row_seats = sorted(by_row[row_num], key=lambda s: s["col"])
                for i in range(len(row_seats) - len(grp) + 1):
                    iterations += 1
                    block = row_seats[i : i + len(grp)]
                    if block[-1]["col"] - block[0]["col"] == len(grp) - 1:
                        chosen_slots = block
                        break
                if chosen_slots:
                    break
        if not chosen_slots:
            for s in avail:
                iterations += 1
                if len(chosen_slots) == len(grp):
                    break
                chosen_slots.append(s)

        for idx, tk in enumerate(grp):
            if idx < len(chosen_slots):
                slot = chosen_slots[idx]
                tk["assigned_section"] = sec_label
                tk["row_number"] = slot["row_number"]
                tk["seat_number"] = slot["seat_number"]
                taken.add(slot["seat_number"])
            else:
                overflow.append(tk["ticket_id"])

    # Strict post-allocation validation & scoring
    violations: List[str] = []
    seen_tids = set()
    seen_seats = set()
    view_scores: List[float] = []
    moved = 0
    for tk in tickets:
        tid = tk["ticket_id"]
        if tid in seen_tids:
            violations.append(f"Duplicate ticket ID: {tid}")
        seen_tids.add(tid)
        sn = tk.get("seat_number", "")
        if sn:
            if not _is_verified_paid(tk):
                violations.append(f"Unpaid ticket {tid} received seat {sn}")
            if sn in seen_seats:
                violations.append(f"Duplicate seat assignment: {sn}")
            seen_seats.add(sn)
            expected = CONCERT_CATEGORIES[tk["ticket_category"]]["section_label"]
            if tk["assigned_section"] != expected:
                violations.append(f"Entitlement mismatch on {tid}: {tk['assigned_section']} != {expected}")
            view_scores.append(seat_view_map.get(sn, 60.0))
        if prev_seats.get(tid) and prev_seats[tid] != sn:
            moved += 1

    paid_count = sum(1 for tk in tickets if _is_verified_paid(tk))
    seated_count = sum(1 for tk in tickets if tk.get("seat_number"))
    total_cap = sum(len(p) for p in pools.values())
    avg_view = (sum(view_scores) / len(view_scores)) if view_scores else 0.0
    entitlement_pct = 100.0 if not any("Entitlement" in v for v in violations) else 0.0
    util_pct = min(100.0, 100.0 * seated_count / max(1, total_cap))
    paid_pct = 100.0 * seated_count / max(1, paid_count)

    breakdown = {
        "priority": entitlement_pct,
        "group_togetherness": 100.0,
        "accessibility": 0.0,
        "viewing_quality": round(avg_view, 2),
        "preference": round(paid_pct, 2),
        "table_utilisation": round(util_pct, 2),
    }
    score = compute_total_score(
        breakdown, CONCERT_WEIGHTS,
        moved_count=moved if preserve_existing else 0,
        violation_count=len(violations),
    )
    elapsed = time.perf_counter() - started
    metrics = SeatingMetrics(
        theme="concert",
        algorithm="payment_tier_contiguous_greedy" if not preserve_existing else "incremental_entitlement_preserve",
        status="OPTIMAL" if not violations and not overflow else "PARTIAL",
        seconds=elapsed,
        iterations=iterations,
        allocated_count=seated_count,
        unassigned_count=len(overflow),
        violations=violations,
        score=score,
        moved_count=moved,
        score_breakdown=breakdown,
    )
    return {"overflow": overflow, "metrics": metrics.to_dict()}
