"""AI-assisted natural language floor plan generator & geometric validator.

Handles flexible organiser prompts:
  - Table layouts (round, rectangular, square, VIP seating)
  - Theater / auditorium chair-only layouts (e.g. "0 tables, 250 chairs, 1 stage")
  - Mixed layouts (tables + standalone chairs + sofas + VIP seating)
  - Focal areas (front/center/circular stage, mandap, multiple stages)
  - Zones & structure (dance floor, buffet/dining, reception desk, rooms, stairs, pillars)
  - Entrances & clear emergency exits

Validates geometry (collisions, out-of-bounds, blocked exits, aisle spacing,
capacity, sightlines), computes 0-100 quality scores/feedback, and proposes
collision-free replacement coordinates for problem tables.
"""
from __future__ import annotations

import math
import re
from typing import Any, Dict, List, Optional, Tuple

WORD_NUMS = {
    "zero": 0, "no": 0, "none": 0,
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
    "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10,
    "twelve": 12, "fifteen": 15, "twenty": 20, "thirty": 30,
}

NON_COLLIDING_TYPES = {"room", "dance_floor", "dining_area", "stairs", "text_label", "measurement"}
TABLE_TYPES = {"round_table", "rect_table", "square_table", "vip_seating"}
SEAT_TYPES = {"chair", "sofa"}
FOCAL_TYPES = {"stage", "mandap"}
DOOR_TYPES = {"entrance", "exit", "door", "emergency_exit"}
EXIT_TYPES = {"exit", "emergency_exit", "entrance"}


def _word_to_int(tok: str) -> Optional[int]:
    tok = tok.strip().lower()
    if tok.isdigit():
        return int(tok)
    return WORD_NUMS.get(tok)


def parse_layout_prompt(prompt: str, req: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Extract structured floor-plan requirements from natural language + optional overrides."""
    txt = (prompt or "").lower()
    req = req or {}

    # Theme detection
    theme = "banquet"
    if any(k in txt for k in ("wedding", "mandap", "shaadi", "bride", "groom", "sangeet")):
        theme = "wedding"
    elif any(k in txt for k in ("office", "corporate", "conference", "boardroom", "summit", "executive")):
        theme = "office"
    elif any(k in txt for k in ("concert", "arena", "auditorium", "theater", "theatre", "show", "music")):
        theme = "concert"
    if req.get("theme"):
        theme = str(req["theme"]).lower()

    # Table shape
    table_type = "rect_table" if theme == "office" else "round_table"
    if "rect" in txt or "rectangular" in txt or "long table" in txt:
        table_type = "rect_table"
    elif "square" in txt:
        table_type = "square_table"
    elif "round" in txt or "circular" in txt:
        table_type = "round_table"
    if req.get("table_type") in TABLE_TYPES:
        table_type = req["table_type"]

    # Chairs / seats PER table
    seats_per_table = 8 if table_type == "rect_table" else (4 if table_type == "square_table" else 10)
    m_seats_per = re.search(
        r"(\d+|one|two|three|four|five|six|eight|ten|twelve)\s*(?:chairs?|seats?|people|guests?)\s*(?:per|each|at\s+each|a)\s*table",
        txt,
    )
    if m_seats_per:
        val = _word_to_int(m_seats_per.group(1))
        if val is not None and val > 0:
            seats_per_table = max(2, min(16, val))
    if req.get("seats_per_table"):
        seats_per_table = max(2, min(16, int(req["seats_per_table"])))

    # Standalone chairs (NOT followed by "per/each/a table")
    standalone_chairs = 0
    txt_no_per = re.sub(
        r"(\d+|one|two|three|four|five|six|eight|ten|twelve)\s*(?:chairs?|seats?)\s*(?:per|each|at\s+each|a)\s*table",
        "",
        txt,
    )
    m_chairs = re.search(r"(\d+|zero|no|one|two|three|four|five|six|eight|ten|twenty|thirty)\s*(?:standalone\s+|theater\s+|theatre\s+|audience\s+)?chairs?", txt_no_per)
    if m_chairs:
        val = _word_to_int(m_chairs.group(1))
        if val is not None:
            standalone_chairs = max(0, min(600, val))
    if req.get("chair_count") is not None:
        standalone_chairs = max(0, min(600, int(req["chair_count"])))

    # Sofas & VIP tables
    sofa_count = 0
    m_sofas = re.search(r"(\d+|one|two|three|four|five|six|eight|ten)\s*(?:vip\s+|lounge\s+)?sofas?", txt)
    if m_sofas:
        val = _word_to_int(m_sofas.group(1))
        if val is not None:
            sofa_count = max(0, min(24, val))

    vip_table_count = 0
    m_vip = re.search(r"(\d+|one|two|three|four|five|six|eight|ten)\s*vip\s*(?:tables?|seating|lounges?)", txt)
    if m_vip:
        val = _word_to_int(m_vip.group(1))
        if val is not None:
            vip_table_count = max(0, min(16, val))

    # Guest target
    target_guests: Optional[int] = None
    m_guests = re.search(r"(?:for\s+)?(\d{2,4})\s*(?:guests?|people|attendees?|employees?|persons?)", txt)
    if m_guests:
        target_guests = max(4, min(1200, int(m_guests.group(1))))
    if req.get("target_guests"):
        target_guests = max(4, min(1200, int(req["target_guests"])))

    # Table count — explicitly allow 0 / no / zero tables!
    explicit_zero_tables = bool(re.search(r"\b(0|zero|no|without)\s+(?:round\s+|rect(?:angular)?\s+|square\s+|dining\s+)?tables?\b", txt))
    m_tables = re.search(
        r"\b(\d+|zero|no|one|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty)\s*(?:round\s+|rect(?:angular)?\s+|square\s+|dining\s+)?tables?\b",
        txt,
    )
    if explicit_zero_tables:
        table_count = 0
    elif m_tables:
        val = _word_to_int(m_tables.group(1))
        table_count = max(0, min(80, val if val is not None else 20))
    elif standalone_chairs > 0:
        # User asked for chairs (e.g. "250 chairs and a stage") without mentioning tables
        table_count = 0
    elif target_guests:
        table_count = max(1, min(80, math.ceil(target_guests / max(1, seats_per_table))))
    else:
        table_count = 16
    if req.get("table_count") is not None:
        table_count = max(0, min(80, int(req["table_count"])))

    if target_guests is None:
        target_guests = table_count * seats_per_table + standalone_chairs + sofa_count * 3 + vip_table_count * 6

    # Dimensions (optional, e.g. "45m x 30m" or "45 by 30")
    hall_w: Optional[float] = None
    hall_h: Optional[float] = None
    m_dim = re.search(r"(\d{2,3}(?:\.\d+)?)\s*(?:m|meter|metre|meters|metres)?\s*(?:x|×|by)\s*(\d{2,3}(?:\.\d+)?)", txt)
    if m_dim:
        hall_w = max(20.0, min(110.0, float(m_dim.group(1))))
        hall_h = max(16.0, min(85.0, float(m_dim.group(2))))
    if req.get("hall_width"):
        hall_w = max(20.0, min(110.0, float(req["hall_width"])))
    if req.get("hall_height"):
        hall_h = max(16.0, min(85.0, float(req["hall_height"])))

    # Stage / Mandap
    include_mandap = ("mandap" in txt) or (theme == "wedding" and "no mandap" not in txt and "without mandap" not in txt and "stage" not in txt)
    stage_count = 0
    m_stage = re.search(r"\b(\d+|zero|no|one|two)\s*(?:main\s+|front\s+|center\s+|centre\s+|circular\s+)?stages?\b", txt)
    if m_stage:
        val = _word_to_int(m_stage.group(1))
        stage_count = max(0, min(2, val if val is not None else 1))
    elif "no stage" in txt or "without stage" in txt:
        stage_count = 0
    elif "stage" in txt or (not include_mandap):
        stage_count = 1
    if req.get("include_stage") is not None:
        stage_count = 1 if req["include_stage"] else 0
    if req.get("include_mandap") is not None:
        include_mandap = bool(req["include_mandap"])

    stage_pos = "center" if ("center stage" in txt or "centre stage" in txt or "circular stage" in txt or "middle stage" in txt) else "front"

    # Emergency exits
    emergency_exits = 2
    m_ex = re.search(r"\b(\d+|zero|no|one|two|three|four)\s*(?:clear\s+|open\s+)?(?:emergency\s+)?exits?\b", txt)
    if m_ex:
        val = _word_to_int(m_ex.group(1))
        if val is not None:
            emergency_exits = max(0, min(4, val))
    if req.get("emergency_exits") is not None:
        emergency_exits = max(0, min(4, int(req["emergency_exits"])))

    # Additional requested elements
    pillar_count = 0
    m_pil = re.search(r"\b(\d+|one|two|three|four|six|eight)\s*pillars?\b", txt)
    if m_pil:
        pillar_count = max(0, min(12, _word_to_int(m_pil.group(1)) or 0))

    stair_count = 0
    m_st = re.search(r"\b(\d+|one|two|three|four)\s*(?:stairs?|staircases?|escalators?)\b", txt)
    if m_st:
        stair_count = max(0, min(4, _word_to_int(m_st.group(1)) or 0))

    room_count = 0
    m_rm = re.search(r"\b(\d+|one|two|three|four)\s*(?:rooms?|lounges?|green\s*rooms?|restrooms?)\b", txt)
    if m_rm:
        room_count = max(0, min(4, _word_to_int(m_rm.group(1)) or 0))
    elif any(k in txt for k in ("green room", "restroom", "lounge", "washroom")):
        room_count = 1

    include_dance_floor = "dance" in txt or bool(req.get("include_dance_floor"))
    include_buffet = ("buffet" in txt or "dining area" in txt or "food" in txt) or bool(req.get("include_buffet"))
    include_reception = ("reception" in txt or "registration desk" in txt or "check-in" in txt) or bool(req.get("include_reception"))
    arrangement = "fan" if ("fan" in txt or "arc" in txt or theme == "wedding") else "rows"
    if req.get("arrangement") in ("rows", "fan"):
        arrangement = req["arrangement"]

    return {
        "theme": theme,
        "table_type": table_type,
        "table_count": table_count,
        "seats_per_table": seats_per_table,
        "chair_count": standalone_chairs,
        "sofa_count": sofa_count,
        "vip_table_count": vip_table_count,
        "target_guests": target_guests,
        "hall_width": hall_w,
        "hall_height": hall_h,
        "stage_count": stage_count,
        "include_stage": stage_count > 0,
        "include_mandap": include_mandap,
        "stage_position": stage_pos,
        "emergency_exits": emergency_exits,
        "include_entrance": True,
        "include_dance_floor": include_dance_floor,
        "include_buffet": include_buffet,
        "include_reception": include_reception,
        "pillar_count": pillar_count,
        "stair_count": stair_count,
        "room_count": room_count,
        "arrangement": arrangement,
    }


def _footprint(item: Dict[str, Any], include_chairs: bool = False) -> Tuple[float, float]:
    w = max(0.3, float(item.get("w", 2.0) or 2.0))
    h = max(0.25, float(item.get("h", 2.0) or 2.0))
    rot = abs(float(item.get("rotation", 0) or 0)) % 180
    if 45 <= rot <= 135:
        w, h = h, w
    if include_chairs and item.get("type") in TABLE_TYPES:
        pad = 0.85 if item.get("type") == "round_table" else 0.75
        w += pad
        h += pad
    return w, h


def _aabb(item: Dict[str, Any], shrink: float = 0.92, include_chairs: bool = False) -> Tuple[float, float, float, float]:
    w, h = _footprint(item, include_chairs=include_chairs)
    cx = float(item.get("x", 0) or 0)
    cy = float(item.get("y", 0) or 0)
    return (cx - w * 0.5 * shrink, cy - h * 0.5 * shrink, cx + w * 0.5 * shrink, cy + h * 0.5 * shrink)


def _boxes_overlap(a: Tuple[float, float, float, float], b: Tuple[float, float, float, float]) -> bool:
    return a[0] < b[2] and a[2] > b[0] and a[1] < b[3] and a[3] > b[1]


def _exit_clearance_zone(door: Dict[str, Any], hall_w: float, hall_h: float, depth: float = 2.6) -> Tuple[float, float, float, float]:
    cx, cy = float(door.get("x", 0)), float(door.get("y", 0))
    dw, _ = _footprint(door, include_chairs=False)
    pad = max(2.2, dw + 0.6)
    dists = {"top": cy, "bottom": hall_h - cy, "left": cx, "right": hall_w - cx}
    wall = min(dists, key=dists.get)
    if wall == "left":
        return (0.0, cy - pad * 0.5, min(hall_w, cx + depth), cy + pad * 0.5)
    if wall == "right":
        return (max(0.0, cx - depth), cy - pad * 0.5, hall_w, cy + pad * 0.5)
    if wall == "top":
        return (cx - pad * 0.5, 0.0, cx + pad * 0.5, min(hall_h, cy + depth))
    return (cx - pad * 0.5, max(0.0, cy - depth), cx + pad * 0.5, hall_h)


def _find_free_position(
    target_item: Dict[str, Any],
    fixed_items: List[Dict[str, Any]],
    hall_w: float,
    hall_h: float,
    doors: List[Dict[str, Any]],
) -> Optional[Tuple[float, float]]:
    w, h = _footprint(target_item, include_chairs=True)
    margin_x = max(1.8, w * 0.5 + 0.5)
    margin_y = max(1.8, h * 0.5 + 0.5)
    exit_zones = [_exit_clearance_zone(d, hall_w, hall_h, depth=2.6) for d in doors]
    obstacles = [_aabb(it, shrink=1.0, include_chairs=True) for it in fixed_items]

    ox, oy = float(target_item.get("x", hall_w * 0.5)), float(target_item.get("y", hall_h * 0.5))
    best: Optional[Tuple[float, float, float]] = None
    step = 1.0
    y = margin_y
    while y <= hall_h - margin_y:
        x = margin_x
        while x <= hall_w - margin_x:
            cand = (x - w * 0.5, y - h * 0.5, x + w * 0.5, y + h * 0.5)
            if not any(_boxes_overlap(cand, ez) for ez in exit_zones) and not any(_boxes_overlap(cand, ob) for ob in obstacles):
                dist = math.hypot(x - ox, y - oy)
                if best is None or dist < best[0]:
                    best = (dist, round(x, 1), round(y, 1))
            x += step
        y += step
    return (best[1], best[2]) if best else None


def validate_layout_geometry(
    items: List[Dict[str, Any]],
    hall_w: float,
    hall_h: float,
    target_guests: Optional[int] = None,
) -> Dict[str, Any]:
    tables = [it for it in items if it.get("type") in TABLE_TYPES]
    chairs = [it for it in items if it.get("type") == "chair"]
    sofas = [it for it in items if it.get("type") == "sofa"]
    focals = [it for it in items if it.get("type") in FOCAL_TYPES]
    doors = [it for it in items if it.get("type") in EXIT_TYPES]
    checkable = [it for it in items if it.get("type") not in NON_COLLIDING_TYPES and it.get("type") not in DOOR_TYPES]

    total_seats = (
        sum(int(t.get("capacity") or t.get("chairs") or 0) for t in tables)
        + sum(int(c.get("capacity") or 1) for c in chairs)
        + sum(int(s.get("capacity") or 3) for s in sofas)
    )
    overlaps: List[Dict[str, Any]] = []
    bad_ids = set()

    # Fast spatial grid bucketing so even 400+ chairs validate in < 20ms
    cell_size = 4.0
    buckets: Dict[Tuple[int, int], List[int]] = {}
    boxes = [_aabb(it, shrink=0.90, include_chairs=False) for it in checkable]
    for idx, b in enumerate(boxes):
        gx0, gy0 = int(math.floor(b[0] / cell_size)), int(math.floor(b[1] / cell_size))
        gx1, gy1 = int(math.floor(b[2] / cell_size)), int(math.floor(b[3] / cell_size))
        for gx in range(gx0, gx1 + 1):
            for gy in range(gy0, gy1 + 1):
                buckets.setdefault((gx, gy), []).append(idx)

    seen_pairs = set()
    for idxs in buckets.values():
        if len(idxs) < 2:
            continue
        for i_pos in range(len(idxs)):
            i = idxs[i_pos]
            a = checkable[i]
            ba = boxes[i]
            for j_pos in range(i_pos + 1, len(idxs)):
                j = idxs[j_pos]
                pair = (i, j) if i < j else (j, i)
                if pair in seen_pairs:
                    continue
                seen_pairs.add(pair)
                b = checkable[j]
                if a.get("type") == "wall" and b.get("type") == "wall":
                    continue
                if _boxes_overlap(ba, boxes[j]):
                    overlaps.append({
                        "a": a["id"],
                        "b": b["id"],
                        "a_label": a.get("label", a["id"]),
                        "b_label": b.get("label", b["id"]),
                    })
                    bad_ids.add(a["id"])
                    bad_ids.add(b["id"])

    out_of_bounds: List[Dict[str, Any]] = []
    for it in checkable:
        bx1, by1, bx2, by2 = _aabb(it, shrink=0.96, include_chairs=False)
        if bx1 < -0.15 or by1 < -0.15 or bx2 > hall_w + 0.15 or by2 > hall_h + 0.15:
            out_of_bounds.append({"id": it["id"], "label": it.get("label", it["id"])})
            bad_ids.add(it["id"])

    blocked_exits: List[Dict[str, Any]] = []
    seating_and_focals = tables + chairs + sofas + focals
    for d in doors:
        ez = _exit_clearance_zone(d, hall_w, hall_h, depth=2.6)
        for it in seating_and_focals:
            bi = _aabb(it, shrink=0.92, include_chairs=(it.get("type") in TABLE_TYPES))
            if _boxes_overlap(ez, bi):
                dist = round(math.hypot(float(it["x"]) - float(d["x"]), float(it["y"]) - float(d["y"])), 1)
                blocked_exits.append({
                    "door_id": d["id"],
                    "door_label": d.get("label", d["id"]),
                    "door_type": d.get("doorType", d.get("type", "Exit")),
                    "blocker_id": it["id"],
                    "blocker_label": it.get("label", it["id"]),
                    "distance_m": dist,
                })
                bad_ids.add(it["id"])

    # Aisle spacing: for tables measure chair-ring-to-chair-ring; for theater chairs measure row-to-row walkways
    min_edge_gap = None
    avg_edge_gap = None
    recommended_aisle = 1.5 if len(tables) >= 16 else (0.55 if (chairs and not tables) else 1.2)
    aisle_status = "good"

    if tables:
        nearest_gaps: List[float] = []
        for i in range(len(tables)):
            ta = tables[i]
            wa, ha = _footprint(ta, include_chairs=True)
            n_min = None
            for j in range(len(tables)):
                if i == j:
                    continue
                tb = tables[j]
                wb, hb = _footprint(tb, include_chairs=True)
                dx = max(0.0, abs(float(ta["x"]) - float(tb["x"])) - 0.5 * (wa + wb))
                dy = max(0.0, abs(float(ta["y"]) - float(tb["y"])) - 0.5 * (ha + hb))
                g = math.hypot(dx, dy)
                if n_min is None or g < n_min:
                    n_min = g
            if n_min is not None:
                nearest_gaps.append(n_min)
        if nearest_gaps:
            min_edge_gap = round(min(nearest_gaps), 2)
            avg_edge_gap = round(sum(nearest_gaps) / len(nearest_gaps), 2)
            if min_edge_gap < 0.7:
                aisle_status = "tight"
            elif min_edge_gap < recommended_aisle - 0.15:
                aisle_status = "narrow"
    elif chairs:
        # Measure distinct row-to-row clear legroom in theater chair layouts
        row_ys = sorted({round(float(c["y"]), 1) for c in chairs})
        if len(row_ys) >= 2:
            row_gaps = [max(0.0, row_ys[i + 1] - row_ys[i] - 0.65) for i in range(len(row_ys) - 1)]
            min_edge_gap = round(min(row_gaps), 2)
            avg_edge_gap = round(sum(row_gaps) / len(row_gaps), 2)
            if min_edge_gap < 0.35:
                aisle_status = "tight"
            elif min_edge_gap < 0.48:
                aisle_status = "narrow"

    # Sightlines toward focal stage / mandap
    avg_sightline = None
    view_items = tables + chairs[:200] + sofas
    if view_items and focals:
        fc = focals[0]
        fx, fy = float(fc["x"]), float(fc["y"])
        max_d = max(10.0, math.hypot(hall_w, hall_h) * 0.85)
        scores = []
        for t in view_items:
            dist = math.hypot(float(t["x"]) - fx, float(t["y"]) - fy)
            angle_pen = abs(float(t["x"]) - fx) / max(8.0, hall_w * 0.65)
            scores.append(max(25.0, min(100.0, 100.0 - (dist / max_d) * 48.0 - angle_pen * 14.0)))
        avg_sightline = round(sum(scores) / len(scores), 1)

    suggested_moves: List[Dict[str, Any]] = []
    movable_bad = [t for t in tables if t["id"] in bad_ids]
    placed_so_far = [it for it in checkable if it["id"] not in {m["id"] for m in movable_bad}]
    for mt in movable_bad[:12]:
        pos = _find_free_position(mt, placed_so_far, hall_w, hall_h, doors)
        if pos is not None:
            nx, ny = pos
            if math.hypot(nx - float(mt["x"]), ny - float(mt["y"])) >= 0.4:
                suggested_moves.append({
                    "id": mt["id"],
                    "label": mt.get("label", mt["id"]),
                    "from_x": round(float(mt["x"]), 1),
                    "from_y": round(float(mt["y"]), 1),
                    "to_x": nx,
                    "to_y": ny,
                    "reason": "Clear exit / resolve overlap",
                })
                placed_so_far.append({**mt, "x": nx, "y": ny})

    score = 100
    score -= min(45, len(overlaps) * 14)
    score -= min(30, len(blocked_exits) * 15)
    score -= min(20, len(out_of_bounds) * 10)
    if aisle_status == "tight":
        score -= 15
    elif aisle_status == "narrow":
        score -= 7
    if len(doors) < 2:
        score -= 8
    if target_guests and total_seats < target_guests:
        score -= min(18, round(((target_guests - total_seats) / max(1, target_guests)) * 30))
    score = max(0, min(100, int(round(score))))
    grade = "Excellent" if score >= 88 else ("Good" if score >= 72 else ("Needs Review" if score >= 50 else "Critical"))

    feedback: List[Dict[str, str]] = []
    if overlaps:
        feedback.append({"severity": "critical", "title": f"{len(overlaps)} overlapping pair(s) detected", "detail": "Objects collide on the canvas. Click 'Apply Suggested Moves' or drag them apart."})
    else:
        feedback.append({"severity": "good", "title": "Zero object collisions", "detail": "All seats, tables, stages, and partitions are cleanly separated."})

    if blocked_exits:
        names = ", ".join(sorted({b["door_label"] for b in blocked_exits}))
        feedback.append({"severity": "critical", "title": f"{len(blocked_exits)} blocked exit clearance(s)", "detail": f"Keep at least 2.6 m clear in front of: {names}."})
    elif doors:
        feedback.append({"severity": "good", "title": f"{len(doors)} door/exit path(s) clear", "detail": "Egress zones in front of all entrances and emergency exits are unobstructed."})
    else:
        feedback.append({"severity": "warn", "title": "No exits placed", "detail": "Add at least one Main Entrance and two Emergency Exits for safety compliance."})

    if min_edge_gap is not None:
        aisle_kind = "row legroom" if (chairs and not tables) else "aisle spacing"
        if aisle_status == "tight":
            feedback.append({"severity": "warn", "title": f"Tight {aisle_kind} ({min_edge_gap:.2f} m clear)", "detail": f"Recommended minimum is {recommended_aisle:.2f} m."})
        elif aisle_status == "narrow":
            feedback.append({"severity": "warn", "title": f"Narrow {aisle_kind} ({min_edge_gap:.2f} m clear)", "detail": f"Consider widening walkways to {recommended_aisle:.2f} m."})
        else:
            feedback.append({"severity": "good", "title": f"Healthy {aisle_kind} ({min_edge_gap:.2f} m min / {avg_edge_gap:.2f} m avg)", "detail": f"Meets recommended {recommended_aisle:.2f} m clearance."})

    if target_guests and total_seats < target_guests:
        feedback.append({"severity": "warn", "title": f"Capacity shortfall ({total_seats}/{target_guests} seats)", "detail": "Add more chairs or tables to meet target guest count."})

    if avg_sightline is not None:
        feedback.append({"severity": "good" if avg_sightline >= 65 else "warn", "title": f"Stage/Mandap sightline score: {avg_sightline}/100", "detail": "Front-centre placement improves viewing angle."})

    return {
        "score": score,
        "grade": grade,
        "valid": len(overlaps) == 0 and len(blocked_exits) == 0 and len(out_of_bounds) == 0,
        "capacity": {
            "total_tables": len(tables),
            "total_chairs": len(chairs),
            "total_sofas": len(sofas),
            "total_seats": total_seats,
            "target_guests": target_guests,
            "meets_target": (target_guests is None or total_seats >= target_guests),
        },
        "aisle_spacing": {
            "min_clear_m": min_edge_gap,
            "avg_clear_m": avg_edge_gap,
            "recommended_m": recommended_aisle,
            "status": aisle_status,
        },
        "sightline_score": avg_sightline,
        "overlaps": overlaps,
        "out_of_bounds": out_of_bounds,
        "blocked_exits": blocked_exits,
        "suggested_moves": suggested_moves,
        "feedback": feedback,
    }


def generate_ai_layout(prompt: str, requirements: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    merged_req = dict(requirements or {})
    bedrock_meta: Dict[str, Any] = {"engine": "deterministic-nlp", "bedrock_enabled": False}
    try:
        from aws_services import parse_layout_with_bedrock

        b_spec, bedrock_meta = parse_layout_with_bedrock(prompt)
        if b_spec:
            key_map = {
                "event_type": "theme",
                "table_count": "table_count",
                "seats_per_table": "seats_per_table",
                "standalone_chairs": "chair_count",
                "vip_tables": "vip_table_count",
                "sofas": "sofa_count",
                "stage_count": "stage_count",
                "stage_position": "stage_position",
                "mandap": "include_mandap",
                "dance_floor": "include_dance_floor",
                "buffet": "include_buffet",
                "reception": "include_reception",
                "rooms": "room_count",
                "stairs": "stairs_count",
                "pillars": "pillar_count",
                "exits": "emergency_exits",
                "hall_width_m": "hall_width",
                "hall_height_m": "hall_height",
            }
            for bk, sk in key_map.items():
                if bk in b_spec and sk not in merged_req:
                    merged_req[sk] = b_spec[bk]
            if "table_shape" in b_spec and "table_type" not in merged_req:
                shape_map = {"table_round": "round_table", "table_rect": "rect_table", "table_square": "square_table"}
                if b_spec["table_shape"] in shape_map:
                    merged_req["table_type"] = shape_map[b_spec["table_shape"]]
    except Exception:
        pass

    spec = parse_layout_prompt(prompt, merged_req)
    n_tables = spec["table_count"]
    seats = spec["seats_per_table"]
    n_chairs = spec["chair_count"]
    n_sofas = spec["sofa_count"]
    n_vip = spec["vip_table_count"]
    t_type = spec["table_type"]
    theme = spec["theme"]

    # Table dimensions
    if t_type == "round_table":
        tw = 2.0 if seats <= 8 else (2.2 if seats <= 10 else 2.5)
        th = tw
        col_pitch = tw + 2.55
        row_pitch = th + 2.55
    elif t_type == "rect_table":
        tw, th = (3.4, 1.4) if seats <= 8 else (4.0, 1.5)
        col_pitch = tw + 2.2
        row_pitch = th + 2.75
    else:
        tw, th = 2.0, 2.0
        col_pitch = tw + 2.35
        row_pitch = th + 2.35

    # Theater chair grid geometry (when standalone chairs requested)
    ch_w, ch_h = 0.65, 0.65
    ch_col_pitch = 0.90
    ch_row_pitch = 1.25  # 0.60m clear legroom between rows!
    ch_cols = 0
    ch_rows = 0
    if n_chairs > 0:
        ch_cols = max(8, min(26, int(math.ceil(math.sqrt(n_chairs * 1.9)))))
        if ch_cols % 2 == 1:
            ch_cols += 1  # even split across center aisle
        ch_rows = int(math.ceil(n_chairs / ch_cols))

    t_cols = max(2, min(10, int(math.ceil(math.sqrt(n_tables * 1.45))))) if n_tables > 0 else 0
    t_rows = int(math.ceil(n_tables / t_cols)) if n_tables > 0 else 0

    side_pad = 4.5 + (5.5 if spec["include_dance_floor"] else 0.0)
    top_pad = 7.6 if (spec["include_stage"] or spec["include_mandap"]) else 4.0
    if spec["stage_position"] == "center":
        top_pad = 4.8
    vip_band_h = 3.8 if (n_vip > 0 or n_sofas > 0) else 0.0
    bot_pad = 6.0 if spec["include_buffet"] else 4.4

    req_w_tables = (t_cols * col_pitch + side_pad * 2 + 2.6) if n_tables > 0 else 0.0
    req_w_chairs = (ch_cols * ch_col_pitch + 2.6 + side_pad * 2) if n_chairs > 0 else 0.0
    req_h_tables = (t_rows * row_pitch) if n_tables > 0 else 0.0
    req_h_chairs = (ch_rows * ch_row_pitch) if n_chairs > 0 else 0.0
    gap_between = 2.5 if (n_tables > 0 and n_chairs > 0) else 0.0

    min_w = max(req_w_tables, req_w_chairs, 30.0)
    min_h = top_pad + vip_band_h + req_h_tables + gap_between + req_h_chairs + bot_pad

    hall_w = round(max(spec["hall_width"] or 0.0, min_w, 30.0), 1)
    hall_h = round(max(spec["hall_height"] or 0.0, min_h, 22.0), 1)

    items: List[Dict[str, Any]] = []

    # 1) Focal Stage / Mandap
    if spec["include_mandap"]:
        mw, mh = min(7.4, hall_w * 0.24), 4.2
        items.append({
            "id": "MANDAP",
            "type": "mandap",
            "label": "MANDAP",
            "x": round(hall_w / 2.0, 1),
            "y": 3.2,
            "w": round(mw, 1),
            "h": mh,
            "rotation": 0,
            "color": "#fde8c9",
            "stroke": "#b8442f",
        })
    if spec["stage_count"] > 0:
        if spec["stage_position"] == "center":
            items.append({
                "id": "STG1",
                "type": "custom_shape",
                "label": "Circular Stage",
                "x": round(hall_w / 2.0, 1),
                "y": round(hall_h / 2.0, 1),
                "w": 4.8,
                "h": 4.8,
                "rotation": 0,
                "color": "#e3ebf3",
                "stroke": "#1e4d78",
                "shape": "circle",
            })
        else:
            sw = min(13.0, hall_w * 0.34)
            items.append({
                "id": "STG1",
                "type": "stage",
                "label": "MAIN STAGE",
                "x": round(hall_w / 2.0, 1),
                "y": 2.8 if not spec["include_mandap"] else 3.0,
                "w": round(sw, 1),
                "h": 3.2,
                "rotation": 0,
                "color": "#e3ebf3",
                "stroke": "#1e4d78",
            })
            if spec["stage_count"] >= 2:
                items.append({
                    "id": "STG2",
                    "type": "stage",
                    "label": "SIDE STAGE",
                    "x": round(hall_w - 4.2, 1),
                    "y": round(hall_h * 0.5, 1),
                    "w": 3.0,
                    "h": 7.0,
                    "rotation": 0,
                    "color": "#e3ebf3",
                    "stroke": "#1e4d78",
                })

    # 2) Optional Zones (Dance Floor, Buffet, Reception, Rooms, Stairs)
    if spec["include_dance_floor"]:
        items.append({
            "id": "DF1",
            "type": "dance_floor",
            "label": "Dance Floor",
            "x": 4.6,
            "y": round(hall_h * 0.5, 1),
            "w": 5.0,
            "h": 6.4,
            "rotation": 0,
            "color": "#f8edf4",
            "stroke": "#6d2d6e",
        })

    if spec["include_buffet"]:
        bw = min(11.0, hall_w * 0.28)
        items.append({
            "id": "BUF1",
            "type": "dining_area",
            "label": "Buffet Counter",
            "x": round(max(bw * 0.5 + 1.5, hall_w * 0.22), 1),
            "y": round(hall_h - 2.2, 1),
            "w": round(bw, 1),
            "h": 2.0,
            "rotation": 0,
            "color": "#e5f4ec",
            "stroke": "#25704c",
        })

    if spec["include_reception"]:
        items.append({
            "id": "REC1",
            "type": "reception_desk",
            "label": "Reception Desk",
            "x": round(hall_w * 0.78, 1),
            "y": round(hall_h - 2.1, 1),
            "w": 3.6,
            "h": 1.1,
            "rotation": 0,
            "color": "#e6f0f7",
            "stroke": "#3b6f99",
        })

    for ri in range(spec["room_count"]):
        items.append({
            "id": f"RM{ri + 1}",
            "type": "room",
            "label": "Green Room" if ri == 0 else f"Lounge Room {ri + 1}",
            "x": round(3.4 if ri % 2 == 0 else hall_w - 3.4, 1),
            "y": round(3.0 + (ri // 2) * 5.0, 1),
            "w": 5.2,
            "h": 3.6,
            "rotation": 0,
            "color": "#f4f7fa",
            "stroke": "#64748b",
        })

    for si in range(spec["stair_count"]):
        items.append({
            "id": f"STR{si + 1}",
            "type": "stairs",
            "label": f"Stairs {si + 1}",
            "x": round(3.6 if si % 2 == 0 else hall_w - 3.6, 1),
            "y": round(hall_h - 2.0, 1),
            "w": 2.8,
            "h": 1.1,
            "rotation": 0,
            "stairDir": "h",
            "color": "#f1f5f9",
            "stroke": "#475569",
        })

    for pi in range(spec["pillar_count"]):
        items.append({
            "id": f"PIL{pi + 1}",
            "type": "pillar",
            "label": f"P{pi + 1}",
            "x": round(3.2 if pi % 2 == 0 else hall_w - 3.2, 1),
            "y": round(top_pad + (pi // 2) * max(4.0, (hall_h - top_pad - bot_pad) / max(1, spec["pillar_count"] // 2)), 1),
            "w": 0.9,
            "h": 0.9,
            "rotation": 0,
            "color": "#d5c7b5",
            "stroke": "#5f4f41",
        })

    # 3) Main Entrance & Clear Emergency Exits
    if spec["include_entrance"]:
        items.append({
            "id": "ENT1",
            "type": "entrance",
            "label": "Main Entrance",
            "x": round(hall_w / 2.0, 1),
            "y": round(hall_h - 0.35, 1),
            "w": 3.8,
            "h": 0.7,
            "rotation": 0,
            "doorType": "Main Entrance",
            "accessible": True,
            "color": "#e5f4ec",
            "stroke": "#25704c",
        })

    exit_positions = [
        (0.35, round(hall_h * 0.42, 1), 90),
        (round(hall_w - 0.35, 1), round(hall_h * 0.42, 1), 90),
        (0.35, round(hall_h * 0.72, 1), 90),
        (round(hall_w - 0.35, 1), round(hall_h * 0.72, 1), 90),
    ]
    for i in range(spec["emergency_exits"]):
        ex, ey, erot = exit_positions[i]
        items.append({
            "id": f"EX{i + 1}",
            "type": "emergency_exit",
            "label": f"Emergency Exit {i + 1}",
            "x": ex,
            "y": ey,
            "w": 2.4,
            "h": 0.7,
            "rotation": erot,
            "doorType": "Emergency Exit",
            "accessible": True,
            "color": "#fce9e9",
            "stroke": "#a82828",
        })

    cursor_y = top_pad
    usable_left = side_pad
    usable_right = hall_w - 4.5
    cx_center = (usable_left + usable_right) / 2.0

    # 4) Front VIP seating / Sofas row (if requested)
    if n_vip > 0 or n_sofas > 0:
        vip_total = n_vip + n_sofas
        vip_pitch = min(4.2, (usable_right - usable_left) / max(1, vip_total))
        for vi in range(n_vip):
            vx = cx_center + (vi - (vip_total - 1) / 2.0) * vip_pitch
            items.append({
                "id": f"VIP{vi + 1}",
                "type": "vip_seating",
                "label": f"VIP {vi + 1}",
                "x": round(vx, 1),
                "y": round(cursor_y + 0.8, 1),
                "w": 3.0,
                "h": 1.5,
                "rotation": 0,
                "capacity": 6,
                "chairs": 6,
                "color": "#fdf1d6",
                "stroke": "#b45309",
            })
        for si in range(n_sofas):
            sx = cx_center + (n_vip + si - (vip_total - 1) / 2.0) * vip_pitch
            items.append({
                "id": f"SOFA{si + 1}",
                "type": "sofa",
                "label": f"Sofa {si + 1}",
                "x": round(sx, 1),
                "y": round(cursor_y + 0.8, 1),
                "w": 2.4,
                "h": 1.0,
                "rotation": 0,
                "capacity": 3,
                "chairs": 3,
                "color": "#f5e6ef",
                "stroke": "#8f3769",
            })
        cursor_y += vip_band_h

    # 5) Tables (if table_count > 0)
    if n_tables > 0:
        grid_w = usable_right - usable_left
        placed = 0
        for r in range(t_rows):
            in_row = min(t_cols, n_tables - placed)
            if in_row <= 0:
                break
            y = cursor_y + th * 0.5 + r * row_pitch
            for c in range(in_row):
                spread = min(col_pitch, (grid_w - 2.2) / max(1, in_row))
                if in_row >= 4:
                    left_side = c < math.ceil(in_row / 2)
                    idx_from_center = (math.ceil(in_row / 2) - 1 - c) if left_side else (c - math.ceil(in_row / 2))
                    sign = -1 if left_side else 1
                    x = cx_center + sign * (2.1 + idx_from_center * spread + tw * 0.35)
                    y_eff = y + (idx_from_center * 0.35) if spec["arrangement"] == "fan" else y
                else:
                    x = cx_center + (c - (in_row - 1) / 2.0) * spread
                    y_eff = y

                if spec["include_stage"] and spec["stage_position"] == "center":
                    if math.hypot(x - hall_w / 2.0, y_eff - hall_h / 2.0) < 4.5:
                        y_eff += 4.6 if y_eff >= hall_h / 2.0 else -4.6

                x = max(tw * 0.5 + 3.0, min(hall_w - tw * 0.5 - 3.0, x))
                y_eff = max(top_pad * 0.65, min(hall_h - bot_pad * 0.6, y_eff))

                placed += 1
                tid = f"T{placed:02d}"
                accessible = (c in (0, in_row - 1) or (in_row >= 4 and c in (math.ceil(in_row / 2) - 1, math.ceil(in_row / 2))))
                stroke = "#1e4d78" if theme == "office" else ("#b45309" if theme == "banquet" else "#c4412a")
                items.append({
                    "id": tid,
                    "type": t_type,
                    "label": tid,
                    "x": round(x, 1),
                    "y": round(y_eff, 1),
                    "w": tw,
                    "h": th,
                    "rotation": 0,
                    "capacity": seats,
                    "chairs": seats,
                    "accessible": accessible,
                    "color": "#fffdf8",
                    "stroke": stroke,
                })
        cursor_y += t_rows * row_pitch + gap_between

    # 6) Standalone Theater / Auditorium Chair Rows (if chair_count > 0)
    if n_chairs > 0:
        half = ch_cols // 2
        aisle_half = 1.25  # 2.5m center walkway between left & right chair blocks
        placed_c = 0
        for r in range(ch_rows):
            in_row = min(ch_cols, n_chairs - placed_c)
            if in_row <= 0:
                break
            cy = cursor_y + ch_h * 0.5 + r * ch_row_pitch
            row_left = math.ceil(in_row / 2)
            row_right = in_row - row_left
            for lc in range(row_left):
                placed_c += 1
                cx = cx_center - aisle_half - (row_left - 1 - lc) * ch_col_pitch - ch_w * 0.5
                items.append({
                    "id": f"C{placed_c:03d}",
                    "type": "chair",
                    "label": f"C{placed_c}",
                    "x": round(cx, 2),
                    "y": round(cy, 2),
                    "w": ch_w,
                    "h": ch_h,
                    "rotation": 0,
                    "capacity": 1,
                    "chairs": 1,
                    "color": "#f2e6d3",
                    "stroke": "#5f4f41",
                })
            for rc in range(row_right):
                placed_c += 1
                cx = cx_center + aisle_half + rc * ch_col_pitch + ch_w * 0.5
                items.append({
                    "id": f"C{placed_c:03d}",
                    "type": "chair",
                    "label": f"C{placed_c}",
                    "x": round(cx, 2),
                    "y": round(cy, 2),
                    "w": ch_w,
                    "h": ch_h,
                    "rotation": 0,
                    "capacity": 1,
                    "chairs": 1,
                    "color": "#f2e6d3",
                    "stroke": "#5f4f41",
                })

    validation = validate_layout_geometry(items, hall_w, hall_h, target_guests=spec["target_guests"])
    if validation["suggested_moves"]:
        move_map = {m["id"]: (m["to_x"], m["to_y"]) for m in validation["suggested_moves"]}
        for it in items:
            if it["id"] in move_map:
                it["x"], it["y"] = move_map[it["id"]]
        validation = validate_layout_geometry(items, hall_w, hall_h, target_guests=spec["target_guests"])

    desc_parts = []
    if n_tables > 0:
        desc_parts.append(f"{n_tables} {t_type.replace('_', ' ')}(s) × {seats} seats")
    if n_chairs > 0:
        desc_parts.append(f"{n_chairs} theater chairs")
    if n_vip > 0:
        desc_parts.append(f"{n_vip} VIP seating")
    if n_sofas > 0:
        desc_parts.append(f"{n_sofas} sofa(s)")
    if spec["stage_count"] > 0:
        desc_parts.append(f"{spec['stage_count']} stage(s)")
    if spec["include_mandap"]:
        desc_parts.append("1 mandap")
    desc_parts.append(f"{spec['emergency_exits']} clear emergency exit(s)")

    summary = (
        f"Generated {theme.title()} proposal: {', '.join(desc_parts)} "
        f"({validation['capacity']['total_seats']} total seats) in a {hall_w:.0f}m × {hall_h:.0f}m hall. "
        f"Quality Score: {validation['score']}/100 ({validation['grade']})."
    )
    return {
        "spec": spec,
        "hall_width": hall_w,
        "hall_height": hall_h,
        "items": items,
        "validation": validation,
        "summary": summary,
        "ai_engine": bedrock_meta,
    }
