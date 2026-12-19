"""Garam Baithak data generator: a configurable winter wedding for the seating solver.

Supports three hall layouts:
  M  Mandap Hall     rectangular hall with FRONT-CENTRE mandap & stage (never at
                     the geometric centre), ANY number of round dining tables
                     arranged in fan-shaped arcs or organized rows, oriented so
                     guests face the mandap, plus main entrance, emergency exits,
                     doors, open sides, heaters, walkways, wheelchair-accessible
                     routes, food serving areas, and washroom direction.
  A  Grand Hall      fixed 10 x 5 grid (50 tables), corner heaters
  B  Courtyard Hall  two blocks either side of a central dance floor (50 tables)

Usage examples:
  python generate_data.py                                        # default Mandap Hall
  python generate_data.py --hall M --tables 28 --attending 180   # any tables & guests
  python generate_data.py --hall M --tables 40 --seats-per-table 8 --arrangement rows
  python generate_data.py --hall M --width 52 --height 34 --tables 48 --attending 300
  python generate_data.py --hall A --seed 42                     # classic Grand Hall
"""
import argparse
import csv
import json
import math
import os
import random

HERE = os.path.dirname(os.path.abspath(__file__))

TOTAL_SEATS = 500
SEATS_PER_TABLE = 10
SEATS_LOST_PER_WHEELCHAIR = 2

# ---------- Guest list rules ----------
FAMILY_SIZE_WEIGHTS = {2: 20, 3: 25, 4: 25, 5: 18, 6: 12}
FRIEND_SHARE = (0.12, 0.25)
CONFLICT_NAMES = [("Uncle_A", "Uncle_B"), ("Aunt_C", "Aunt_D"), ("Cousin_E", "Cousin_F")]


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


def round1(v):
    return round(v, 1)


# ---------- Classic Halls A & B ----------
def hall_a():
    positions = [(2.5 + col * 2.8, 2 + row * 4, col in {2, 3, 6, 7})
                 for row in range(5) for col in range(10)]
    return {
        "id": "A", "name": "Grand Hall", "width": 30, "height": 20,
        "heaters": [{"id": "H1", "x": 2, "y": 2}, {"id": "H2", "x": 28, "y": 2},
                    {"id": "H3", "x": 2, "y": 18}, {"id": "H4", "x": 28, "y": 18}],
        "doors": [{"id": "D1", "x": 15, "y": 0}, {"id": "D2", "x": 30, "y": 10}],
        "open_sides": [{"id": "O1", "start": [0, 0], "end": [0, 20]},
                       {"id": "O2", "start": [0, 20], "end": [30, 20]}],
        "features": [],
        "positions": positions,
        "elderly_min_warmth": 70,
        "seats_per_table": SEATS_PER_TABLE,
    }


def hall_b():
    positions = []
    for x0, inner in ((2.5, lambda c: c >= 3), (22.3, lambda c: c <= 1)):
        for r in range(5):
            for c in range(5):
                positions.append((x0 + 2.8 * c, 4 + 3.6 * r, inner(c)))
    return {
        "id": "B", "name": "Courtyard Hall", "width": 36, "height": 22,
        "heaters": [{"id": "H1", "x": 1, "y": 9}, {"id": "H2", "x": 18, "y": 12}],
        "doors": [{"id": "D1", "x": 18, "y": 22}, {"id": "D2", "x": 36, "y": 8}],
        "open_sides": [{"id": "O1", "start": [0, 0], "end": [36, 0]},
                       {"id": "O2", "start": [36, 0], "end": [36, 22]}],
        "features": [{"type": "dance_floor", "x": 15.5, "y": 2, "width": 5, "height": 18}],
        "positions": positions,
        "elderly_min_warmth": 72,
        "seats_per_table": SEATS_PER_TABLE,
    }


# ---------- Configurable Rectangular Mandap Hall (ANY table count) ----------
def split_tables_into_rows(n, arrangement):
    """Split ANY table count n into balanced symmetrical rows/arcs."""
    if n <= 0:
        return []
    # Pick a balanced row count targeting roughly 2:1 width:depth banquet proportions
    rows = max(1, min(8, round(math.sqrt(n / 1.8))))
    if n >= 6 and rows < 2:
        rows = 2
    if n >= 18 and rows < 3:
        rows = 3
    if n >= 32 and rows < 4:
        rows = 4
    if n >= 38 and arrangement == "fan":
        rows = 5
    if n >= 60:
        rows = 6

    if arrangement == "fan" and rows >= 2:
        # Taper front arcs slightly narrower and widen rear arcs (even counts when possible)
        raw = [0.76 + (0.52 * i) / (rows - 1) for i in range(rows)]
        s = sum(raw)
        counts = [max(1, round(n * w / s)) for w in raw]
        # Prefer even counts per arc for clean Left/Right symmetry around the main aisle
        for i in range(rows):
            if counts[i] % 2 == 1 and counts[i] > 1 and sum(counts) > n:
                counts[i] -= 1
            elif counts[i] % 2 == 1 and sum(counts) < n:
                counts[i] += 1
        # Adjust precisely to hit sum(counts) == n
        idx = rows - 1
        while sum(counts) < n:
            counts[idx] += 1
            idx = (idx - 1) % rows
        idx = 0
        while sum(counts) > n:
            if counts[idx] > 1:
                counts[idx] -= 1
            idx = (idx + 1) % rows
        counts.sort()
        return counts

    # Organized rows: balanced even-ish rows
    base, rem = divmod(n, rows)
    counts = [base + (1 if i >= rows - rem else 0) for i in range(rows)]
    return counts


def auto_hall_dimensions(table_count, arrangement, seats_per_table):
    """Compute realistic rectangular hall dimensions (m) with comfortable walkways."""
    counts = split_tables_into_rows(table_count, arrangement)
    rows = len(counts)
    max_in_row = max(counts) if counts else 2
    max_per_wing = math.ceil(max_in_row / 2)
    chair_outer = 1.48 if seats_per_table >= 8 else 1.38
    table_step_x = chair_outer * 2 + 1.05
    table_step_y = chair_outer * 2 + 1.15

    # Width: side margins + both wings + central walkway
    main_aisle = clamp(3.4 + 0.02 * table_count, 3.2, 4.4)
    w = max_per_wing * 2 * table_step_x + main_aisle + 4.8
    w = round(clamp(w, 26, 84))

    # Height: front stage + promenade + table rows + rear buffet walkway + buffets
    stage_d = 4.6
    promenade = 2.6
    rear_walk = 2.6
    buffet_zone = 2.9
    h = stage_d + 0.7 + promenade + max(0, rows - 1) * table_step_y + rear_walk + buffet_zone + 1.4
    h = round(clamp(h, 20, 62))
    return w, h


def hall_mandap(table_count=40, seats_per_table=10, width=None, height=None, arrangement="fan"):
    arrangement = "rows" if arrangement == "rows" else "fan"
    table_count = int(clamp(table_count, 4, 100))
    seats_per_table = int(clamp(seats_per_table, 4, 12))

    auto_w, auto_h = auto_hall_dimensions(table_count, arrangement, seats_per_table)
    W = round(clamp(float(width) if width else auto_w, 24, 90), 1)
    H = round(clamp(float(height) if height else auto_h, 18, 70), 1)

    # ---- Front-Centre Stage & Mandap (NEVER at geometric centre H/2) ----
    stage_w = clamp(W * 0.34, min(10.0, W * 0.48), 19.0)
    stage_d = clamp(H * 0.145, 3.6, 5.2)
    stage_x = (W - stage_w) / 2
    stage_y = 0.7
    stage_bottom = stage_y + stage_d

    mandap_size = clamp(min(stage_d - 0.55, 4.3), 2.8, 4.5)
    mandap_x = W / 2 - mandap_size / 2
    mandap_y = stage_y + (stage_d - mandap_size) * 0.44
    mandap = {
        "x": round(mandap_x, 2),
        "y": round(mandap_y, 2),
        "w": round(mandap_size, 2),
        "h": round(mandap_size, 2),
        "cx": round(W / 2, 2),
        "cy": round(mandap_y + mandap_size / 2, 2),
    }
    stage = {
        "x": round(stage_x, 2),
        "y": round(stage_y, 2),
        "w": round(stage_w, 2),
        "h": round(stage_d, 2),
        "steps_left": {"x": round(stage_x + 0.55, 2), "y": round(stage_bottom, 2), "w": 1.5, "h": 0.55},
        "steps_right": {"x": round(stage_x + stage_w - 2.05, 2), "y": round(stage_bottom, 2), "w": 1.5, "h": 0.55},
        "ramp": {"x": round(stage_x + stage_w, 2), "y": round(stage_y + stage_d - 1.5, 2), "w": 2.6, "h": 1.5},
    }

    # ---- Food Serving Areas (rear wings) ----
    buffet_h = 2.0
    buffet_y = H - buffet_h - 0.85
    buffet_gap = min(4.2, W * 0.12)
    buffet_w = max(5.2, min(13.5, W / 2 - buffet_gap - 2.0))
    buffets = [
        {
            "id": "B1",
            "label": "Main Buffet & Chaat",
            "sub": "Hot mains · Starters · Salads",
            "x": 1.8,
            "y": round(buffet_y, 2),
            "w": round(buffet_w, 2),
            "h": buffet_h,
            "station_count": 4 if buffet_w >= 8.5 else 3,
        },
        {
            "id": "B2",
            "label": "Live Counters & Sweets",
            "sub": "Tandoor · Chai · Mithai",
            "x": round(W - 1.8 - buffet_w, 2),
            "y": round(buffet_y, 2),
            "w": round(buffet_w, 2),
            "h": buffet_h,
            "station_count": 4 if buffet_w >= 8.5 else 3,
        },
    ]

    # ---- Walkways ----
    main_aisle_w = clamp(W * 0.082, 3.0, 4.4)
    side_margin = 2.6
    top_seating_y = stage_bottom + 2.45
    bottom_seating_y = max(top_seating_y + 1.5, buffet_y - 2.45)

    # ---- Flexible N Round Dining Tables ----
    row_counts = split_tables_into_rows(table_count, arrangement)
    num_rows = len(row_counts)
    chair_outer = 1.44
    half_aisle_clear = main_aisle_w / 2 + chair_outer + 0.15
    outer_max_x = max(half_aisle_clear + 0.5, W / 2 - side_margin)

    tables_raw = []
    if arrangement == "rows":
        y_step = (bottom_seating_y - top_seating_y) / max(1, num_rows - 1) if num_rows > 1 else 0
        for r_idx, row_total in enumerate(row_counts):
            y = top_seating_y + (r_idx * y_step if num_rows > 1 else (bottom_seating_y - top_seating_y) * 0.45)
            left_n = math.ceil(row_total / 2)
            right_n = row_total - left_n
            max_wing_n = max(left_n, right_n, 1)
            span = max(0.0, outer_max_x - half_aisle_clear)
            stagger = (0.35 if r_idx % 2 == 1 and span > 4 else 0.0)

            for wing, count, direction in (("Left", left_n, -1), ("Right", right_n, 1)):
                for c in range(count):
                    if count == 1:
                        dist_x = span * 0.38 if max_wing_n > 1 else span * 0.45
                    else:
                        t = c / (count - 1)
                        dist_x = stagger + t * max(0.0, span - stagger)
                    x = clamp(W / 2 + direction * (half_aisle_clear + dist_x), side_margin, W - side_margin)
                    acc = (c == 0) and (r_idx % 2 == 0 or r_idx == 0)
                    tables_raw.append((x, y, acc, r_idx + 1, wing))
    else:
        # Smooth amphitheater fan arcs wrapping gently toward front-centre mandap
        curve_lift_max = min(2.3, max(0.0, (bottom_seating_y - top_seating_y) * 0.13))
        base_top_y = top_seating_y + curve_lift_max * 0.72
        base_bottom_y = bottom_seating_y
        y_step = (base_bottom_y - base_top_y) / max(1, num_rows - 1) if num_rows > 1 else 0
        max_span_all = max(0.0, outer_max_x - half_aisle_clear)

        for a_idx, arc_total in enumerate(row_counts):
            frac = a_idx / max(1, num_rows - 1) if num_rows > 1 else 0.5
            y_center = base_top_y + (a_idx * y_step if num_rows > 1 else (base_bottom_y - base_top_y) * 0.45)
            lift = curve_lift_max * (1 - frac * 0.25)
            wing_span = max_span_all * (0.64 + frac * 0.36) if num_rows > 1 else max_span_all
            inner_pad = min(0.85, wing_span * 0.06) if (a_idx == 2 and num_rows >= 4) else 0.0

            left_n = math.ceil(arc_total / 2)
            right_n = arc_total - left_n
            for wing, count, direction in (("Left", left_n, -1), ("Right", right_n, 1)):
                for i in range(count):
                    if count == 1:
                        t = 0.25
                    else:
                        t = i / (count - 1)
                    dist_x = inner_pad + t * max(0.0, wing_span - inner_pad)
                    x = clamp(W / 2 + direction * (half_aisle_clear + dist_x), side_margin, W - side_margin)
                    y = clamp(y_center - lift * t * t, top_seating_y, bottom_seating_y)
                    acc = (i == 0) and (a_idx % 2 == 0 or a_idx == 0)
                    tables_raw.append((x, y, acc, a_idx + 1, wing))

    # Guarantee enough accessible tables for wheelchair guests (at least ~20% or 4 tables)
    min_acc = min(len(tables_raw), max(4, round(len(tables_raw) * 0.22)))
    if sum(1 for t in tables_raw if t[2]) < min_acc:
        # Mark tables nearest to the central aisle as accessible until quota is met
        by_aisle = sorted(range(len(tables_raw)), key=lambda idx: abs(tables_raw[idx][0] - W / 2))
        mutable = [list(t) for t in tables_raw]
        for idx in by_aisle:
            if sum(1 for t in mutable if t[2]) >= min_acc:
                break
            mutable[idx][2] = True
        tables_raw = [tuple(t) for t in mutable]

    # ---- Entrance, Emergency Exits, Doors, Open Sides, Heaters ----
    main_entrance = {"id": "MAIN", "label": "Main Entrance", "x": round(W / 2, 2), "y": H, "width": 3.4, "side": "bottom"}
    exit_offset = min(4.3, H * 0.2)
    emergency_exits = [
        {"id": "E1", "label": "Exit", "x": 0, "y": round(exit_offset, 2), "side": "left"},
        {"id": "E2", "label": "Exit", "x": W, "y": round(exit_offset, 2), "side": "right"},
        {"id": "E3", "label": "Exit", "x": 0, "y": round(H - exit_offset, 2), "side": "left"},
        {"id": "E4", "label": "Exit", "x": W, "y": round(H - exit_offset, 2), "side": "right"},
    ]
    doors = [
        {"id": "D1", "label": "Bridal / VIP Door", "x": round(W * 0.16, 2), "y": 0, "side": "top"},
        {"id": "D2", "label": "Groom / VIP Door", "x": round(W * 0.84, 2), "y": 0, "side": "top"},
        {"id": "D3", "label": "Kitchen Service", "x": 1.6, "y": H, "side": "bottom", "width": 1.6},
        {"id": "D4", "label": "", "x": round(W - 1.6, 2), "y": H, "side": "bottom", "width": 1.6},
    ]

    open_pad = min(7.0, H * 0.28)
    open_sides = [
        {"id": "O1", "start": [0, round(open_pad, 2)], "end": [0, round(H - open_pad, 2)], "side": "left", "label": "open side · cool breeze"},
        {"id": "O2", "start": [W, round(open_pad, 2)], "end": [W, round(H - open_pad, 2)], "side": "right", "label": "open side · cool breeze"},
        {"id": "O3", "start": [round(W * 0.25, 2), H], "end": [round(W / 2 - 3.6, 2), H], "side": "bottom", "label": "open verandah"},
        {"id": "O4", "start": [round(W / 2 + 3.6, 2), H], "end": [round(W * 0.75, 2), H], "side": "bottom", "label": "open verandah"},
    ]

    # Place heaters thoughtfully around the front, sides, and rear entrance draft zone
    # Tuck H7/H8 cleanly in the foyer gap between buffets and the main entrance
    left_buf_end = 1.8 + buffet_w
    foyer_offset = max(2.2, min(4.2, (W / 2 - left_buf_end) / 2))
    heaters = [
        {"id": "H1", "x": 0.95, "y": 1.15},
        {"id": "H2", "x": round(W - 0.95, 2), "y": 1.15},
        {"id": "H3", "x": 0.95, "y": round(min(H - 5.0, stage_bottom + 4.0), 2)},
        {"id": "H4", "x": round(W - 0.95, 2), "y": round(min(H - 5.0, stage_bottom + 4.0), 2)},
        {"id": "H5", "x": 0.95, "y": round(max(stage_bottom + 5.0, bottom_seating_y - 1.2), 2)},
        {"id": "H6", "x": round(W - 0.95, 2), "y": round(max(stage_bottom + 5.0, bottom_seating_y - 1.2), 2)},
        {"id": "H7", "x": round(left_buf_end + max(0.75, (W / 2 - 2.0 - left_buf_end) * 0.45), 2), "y": round(H - 0.85, 2)},
        {"id": "H8", "x": round(W - (left_buf_end + max(0.75, (W / 2 - 2.0 - left_buf_end) * 0.45)), 2), "y": round(H - 0.85, 2)},
    ]

    cross_y = (stage_bottom + top_seating_y) / 2
    rear_walk_y = (bottom_seating_y + buffet_y) / 2 + 0.15
    walkways = [
        {"id": "W-main", "x": round(W / 2 - main_aisle_w / 2, 2), "y": round(stage_bottom, 2),
         "w": round(main_aisle_w, 2), "h": round(H - stage_bottom, 2), "label": "Main Walkway"},
        {"id": "W-front", "x": 0.8, "y": round(stage_bottom, 2),
         "w": round(W - 1.6, 2), "h": round(max(1.8, top_seating_y - stage_bottom - 0.45), 2), "label": "Front Promenade"},
        {"id": "W-rear", "x": 0.8, "y": round(rear_walk_y - 0.85, 2),
         "w": round(W - 1.6, 2), "h": 1.7, "label": "Food Service Walkway"},
    ]
    accessible_routes = [
        {"id": "AR-main", "d": f"M {W / 2:.2f} {H - 0.3:.2f} L {W / 2:.2f} {cross_y:.2f}"},
        {"id": "AR-front", "d": f"M 0.5 {cross_y:.2f} L {W - 0.5:.2f} {cross_y:.2f}"},
        {"id": "AR-ramp", "d": f"M {stage_x + stage_w + 2.7:.2f} {cross_y:.2f} L {stage_x + stage_w + 2.7:.2f} {stage_y + stage_d - 0.75:.2f} L {stage_x + stage_w + 0.1:.2f} {stage_y + stage_d - 0.75:.2f}"},
        {"id": "AR-rear", "d": f"M 1.2 {rear_walk_y:.2f} L {W - 1.2:.2f} {rear_walk_y:.2f}"},
        {"id": "AR-wc", "d": f"M {W - 1.6:.2f} {rear_walk_y:.2f} L {W - 1.6:.2f} {H - 0.25:.2f}"},
        {"id": "AR-kit", "d": f"M 1.6 {rear_walk_y:.2f} L 1.6 {H - 0.25:.2f}"},
    ]
    washroom = {"x": round(W - 1.6, 2), "y": round(H + 0.1, 2), "label": "Washrooms", "sub": "Accessible WC · 12 m"}

    # Scale warmth threshold gently so a healthy share of tables qualify as warm at any hall size
    return {
        "id": "M",
        "name": "Mandap Hall",
        "width": W,
        "height": H,
        "arrangement": arrangement,
        "seats_per_table": seats_per_table,
        "stage": stage,
        "mandap": mandap,
        "buffets": buffets,
        "main_entrance": main_entrance,
        "emergency_exits": emergency_exits,
        "walkways": walkways,
        "accessible_routes": accessible_routes,
        "washroom": washroom,
        "heaters": heaters,
        "doors": doors,
        "open_sides": open_sides,
        "features": [],
        "positions": [(x, y, acc) for (x, y, acc, _row, _wing) in tables_raw],
        "table_meta": [{"row": r, "wing": wg} for (_x, _y, _acc, r, wg) in tables_raw],
        "elderly_min_warmth": 72,
    }


HALLS = {"A": hall_a, "B": hall_b, "M": hall_mandap}


# ---------- Warmth ----------
def dist(p1, p2):
    return math.hypot(p1[0] - p2[0], p1[1] - p2[1])


def point_to_segment(point, start, end):
    px, py = point
    x1, y1 = start
    x2, y2 = end
    dx, dy = x2 - x1, y2 - y1
    length_sq = dx * dx + dy * dy
    if length_sq == 0:
        return dist(point, start)
    t = max(0, min(1, ((px - x1) * dx + (py - y1) * dy) / length_sq))
    return dist(point, (x1 + t * dx, y1 + t * dy))


def calculate_warmth(hall, x, y):
    p = (x, y)
    nearest_heater = min(dist(p, (h["x"], h["y"])) for h in hall["heaters"])
    all_doors = list(hall["doors"])
    if hall.get("main_entrance"):
        all_doors.append(hall["main_entrance"])
    nearest_door = min(dist(p, (d["x"], d["y"])) for d in all_doors)
    nearest_open = min(point_to_segment(p, s["start"], s["end"]) for s in hall["open_sides"]) if hall["open_sides"] else 20.0
    if hall.get("id") == "M":
        # Crisp thermal gradient from heater-adjacent corners to open-side/entrance draughts
        warmth = (
            58
            + 44 * math.exp(-nearest_heater / 6.2)
            - 20 * math.exp(-nearest_door / 4.5)
            - 16 * math.exp(-nearest_open / 5.5)
        )
    else:
        warmth = (
            65
            + 35 * math.exp(-nearest_heater / 8)
            - 25 * math.exp(-nearest_door / 4)
            - 20 * math.exp(-nearest_open / 5)
        )

    # Draft exposure (0..100): high right beside doors or open walls
    draft = 100 * (0.62 * math.exp(-nearest_door / 4.5) + 0.58 * math.exp(-nearest_open / 5.0))
    draft_exposure = round(max(0, min(100, draft)), 1)

    # Mandap visibility (0..100): best near front-centre mandap with shallow viewing angle
    if hall.get("mandap"):
        mx, my = hall["mandap"]["cx"], hall["mandap"]["cy"]
        d_m = dist(p, (mx, my))
        dx = abs(x - mx)
        dy = max(0.5, y - my)
        angle_rad = math.atan2(dx, dy) # 0 = dead ahead, ~1.2 = extreme side
        max_d = math.hypot(hall["width"] * 0.55, hall["height"])
        dist_score = max(0.0, 1.0 - d_m / max_d)
        angle_score = max(0.0, 1.0 - angle_rad / 1.45)
        vis = 42 + 38 * dist_score + 20 * angle_score
    else:
        # Classic halls A/B: approximate front-centre focal point
        d_m = dist(p, (hall["width"] / 2, 1.5))
        max_d = math.hypot(hall["width"] * 0.55, hall["height"])
        vis = 48 + 52 * max(0.0, 1.0 - d_m / max_d)
    mandap_visibility = round(max(0, min(100, vis)), 1)

    # Walking distance (m) from entrance / rear amenities
    ent = hall.get("main_entrance") or {"x": hall["width"] / 2, "y": hall["height"]}
    walking_distance = round(dist(p, (ent["x"], ent["y"])), 1)

    return {
        "warmth_score": round(max(0, min(100, warmth)), 2),
        "nearest_heater_distance": round(nearest_heater, 2),
        "nearest_door_distance": round(nearest_door, 2),
        "nearest_open_side_distance": round(nearest_open, 2),
        "mandap_visibility": mandap_visibility,
        "draft_exposure": draft_exposure,
        "walking_distance": walking_distance,
    }


def build_tables(hall):
    cap = hall.get("seats_per_table", SEATS_PER_TABLE)
    meta_list = hall.get("table_meta") or []
    rows = []
    for i, (x, y, accessible) in enumerate(hall["positions"], 1):
        entry = {
            "table_id": f"T{i:02d}",
            "x": round(x, 2),
            "y": round(y, 2),
            "capacity": cap,
            "wheelchair_accessible": bool(accessible),
            **calculate_warmth(hall, x, y),
        }
        if i - 1 < len(meta_list):
            entry["row"] = meta_list[i - 1]["row"]
            entry["wing"] = meta_list[i - 1]["wing"]
        rows.append(entry)
    return rows


# ---------- Random guests (works for ANY head-count & table capacity) ----------
def random_group_sizes(rng, total, weights, min_size):
    """Random group sizes (from `weights`) that add up to exactly `total`."""
    if total <= 0:
        return []
    max_w = max(weights)
    if total < min_size:
        return [total]
    sizes, remaining = [], total
    while remaining > 0:
        options = [s for s in weights
                   if s <= remaining and (remaining - s == 0 or remaining - s >= min_size)]
        if not options:
            sizes.append(min(remaining, max_w))
            remaining -= min(remaining, max_w)
            continue
        size = rng.choices(options, [weights[s] for s in options])[0]
        sizes.append(size)
        remaining -= size
    return sizes


def make_guests(rng, attending, cap=10):
    max_family = max(2, min(6, cap))
    max_friend = max(1, min(10, cap))
    fam_weights = {s: w for s, w in FAMILY_SIZE_WEIGHTS.items() if s <= max_family}
    fr_weights = {s: 1 for s in range(1, max_friend + 1)}

    friends_total = max(2 if attending >= 12 else 0, round(rng.uniform(*FRIEND_SHARE) * attending))
    friends_total = min(friends_total, max(0, attending - 4))
    groom_friends = friends_total // 2 if friends_total else 0
    bride_friends = friends_total - groom_friends
    if friends_total >= 2:
        groom_friends = min(max(1, round(friends_total * rng.uniform(0.4, 0.6))), friends_total - 1)
        bride_friends = friends_total - groom_friends
    family_total = attending - friends_total

    guests, families, friend_groups = [], {}, {}
    gnum = 1

    for fnum, size in enumerate(random_group_sizes(rng, family_total, fam_weights, min(2, family_total)), 1):
        fid, side = f"F{fnum:03d}", rng.choice(["groom", "bride"])
        # Mark ~15% of families as VIP (close family / hosts needing prime mandap visibility)
        is_vip = rng.random() < 0.15
        members = []
        for i in range(size):
            child = i > 0 and size >= 3 and rng.random() < 0.25
            if child:
                role = "child"
                age = rng.randint(2, 17)
            elif size == 2:
                role = "couple"
                age = rng.randint(24, 52)
            elif i < 2:
                role = "parent"
                age = rng.randint(32, 58)
            else:
                role = "relative"
                age = rng.randint(18, 66)
            members.append({
                "guest_id": f"G{gnum:03d}", "name": f"Guest_{gnum:03d}",
                "age": age,
                "family_id": fid, "side": side, "group_type": "family",
                "role": role, "vip": is_vip,
                "elderly": False, "wheelchair": False,
            })
            gnum += 1
        guests.extend(members)
        families[fid] = members

    gcount = 0
    for side, total in (("groom", groom_friends), ("bride", bride_friends)):
        for size in random_group_sizes(rng, total, fr_weights, 1):
            gcount += 1
            fid, members = f"FR{gcount:03d}", []
            for _ in range(size):
                members.append({
                    "guest_id": f"G{gnum:03d}", "name": f"{side.capitalize()}Friend_{gnum:03d}",
                    "age": rng.randint(20, 40),
                    "family_id": fid, "side": side, "group_type": "friends",
                    "role": "friend", "vip": False,
                    "elderly": False, "wheelchair": False,
                })
                gnum += 1
            guests.extend(members)
            friend_groups[fid] = members
    return guests, families, friend_groups


def pick_elderly(rng, families, attending, warm_count):
    max_feasible = max(1, min(round(0.08 * attending), warm_count * 2))
    min_target = max(1, min(max_feasible, round(0.03 * attending)))
    count = rng.randint(min_target, max_feasible)
    fids = list(families)
    rng.shuffle(fids)
    chosen = []
    for fid in fids:
        if len(chosen) >= count:
            break
        adults = [g for g in families[fid] if g["age"] >= 18]
        if not adults:
            continue
        take = min(count - len(chosen), 2 if rng.random() < 0.3 else 1, len(adults))
        for g in rng.sample(adults, take):
            g["elderly"] = True
            g["role"] = "grandparent"
            g["vip"] = True
            g["age"] = rng.randint(70, 85)
            chosen.append(g)
    return chosen


def pick_conflicts(rng, families):
    fids = [fid for fid, members in families.items()
            if any(g["age"] >= 18 and not g["elderly"] for g in members)]
    max_pairs = min(len(CONFLICT_NAMES), len(fids) // 2)
    if max_pairs <= 0:
        return []
    pairs_wanted = rng.randint(1, max_pairs)
    people = [rng.choice([m for m in families[fid] if m["age"] >= 18 and not m["elderly"]])
              for fid in rng.sample(fids, pairs_wanted * 2)]
    conflicts = []
    for i in range(pairs_wanted):
        a, b = people[2 * i], people[2 * i + 1]
        a["name"], b["name"] = CONFLICT_NAMES[i]
        a["age"], b["age"] = rng.randint(35, 65), rng.randint(35, 65)
        conflicts.append({
            "guest_a": a["guest_id"], "guest_b": b["guest_id"],
            "family_a": a["family_id"], "family_b": b["family_id"],
            "rule": "different tables",
        })
    return conflicts


def pick_wheelchair(rng, guests, families, elderly, conflicts, cap, total_seats, attending, warm_acc_count):
    # Ensure wheelchair clearance seats still fit comfortably inside the hall
    slack = max(0, total_seats - attending)
    max_by_slack = slack // SEATS_LOST_PER_WHEELCHAIR
    max_wc = min(6, warm_acc_count, max_by_slack)
    if max_wc <= 0:
        return []
    target = rng.randint(min(2, max_wc), max_wc)
    blocked = {c["guest_a"] for c in conflicts} | {c["guest_b"] for c in conflicts}
    used_families, chosen = set(), []
    for _ in range(target):
        pool_elderly = [
            g for g in elderly
            if g["family_id"] not in used_families
            and len(families[g["family_id"]]) + SEATS_LOST_PER_WHEELCHAIR <= cap
        ]
        pool_other = [
            g for g in guests
            if g["group_type"] == "family" and not g["elderly"]
            and g["guest_id"] not in blocked and g["family_id"] not in used_families
            and len(families[g["family_id"]]) + SEATS_LOST_PER_WHEELCHAIR <= cap
        ]
        pool = pool_elderly if (pool_elderly and rng.random() < 0.5) else pool_other
        if not pool:
            break
        g = rng.choice(pool)
        g["wheelchair"] = True
        used_families.add(g["family_id"])
        chosen.append(g)
    return chosen


def make_late_rsvp(rng, total_seats, cap, attending, wheelchair_count, next_guest_number):
    kind = rng.choices(["family", "friends"], [0.7, 0.3])[0]
    side = rng.choice(["groom", "bride"])
    low, high = (2, min(6, cap)) if kind == "family" else (1, min(10, cap))
    low = min(low, high)
    seats_left = max(1, total_seats - attending - SEATS_LOST_PER_WHEELCHAIR * wheelchair_count)
    size = rng.randint(low, max(low, min(high, seats_left)))
    members = []
    for i in range(size):
        n = next_guest_number + i
        members.append({
            "guest_id": f"G{n:03d}",
            "name": f"Guest_{n:03d}" if kind == "family" else f"{side.capitalize()}Friend_{n:03d}",
            "age": rng.randint(25, 60) if kind == "family" else rng.randint(20, 40),
            "family_id": "F_LATE", "side": side, "group_type": kind,
            "role": ("couple" if size == 2 else "relative") if kind == "family" else "friend",
            "vip": False,
            "elderly": False, "wheelchair": False,
        })
    if kind == "family" and rng.random() < 0.2:
        members[0]["elderly"] = True
        members[0]["role"] = "grandparent"
        members[0]["vip"] = True
        members[0]["age"] = rng.randint(70, 85)
    return {"family_id": "F_LATE", "side": side, "group_type": kind, "guests": members}


def main():
    parser = argparse.ArgumentParser(description="Generate a configurable wedding for the seating solver")
    parser.add_argument("--seed", type=int, default=None, help="reproduce an earlier wedding")
    parser.add_argument("--hall", choices=sorted(HALLS), default="M", help="hall layout: M (Mandap), A (Grand), B (Courtyard)")
    parser.add_argument("--tables", type=int, default=None, help="number of round tables for Mandap Hall (4 to 100)")
    parser.add_argument("--seats-per-table", type=int, default=None, help="chairs per table (4 to 12)")
    parser.add_argument("--width", type=float, default=None, help="hall width in meters (Mandap Hall)")
    parser.add_argument("--height", type=float, default=None, help="hall depth in meters (Mandap Hall)")
    parser.add_argument("--arrangement", choices=["fan", "rows"], default="fan", help="table arrangement for Mandap Hall")
    parser.add_argument("--attending", type=int, default=None, help="number of attending guests (any valid count)")
    parser.add_argument("--out", default=os.path.join(HERE, "data"), help="output folder")
    args = parser.parse_args()

    seed = args.seed if args.seed is not None else random.SystemRandom().randrange(1_000_000)
    rng = random.Random(seed)

    if args.hall == "M":
        t_count = args.tables if args.tables is not None else 40
        cap = args.seats_per_table if args.seats_per_table is not None else 10
        hall = hall_mandap(
            table_count=t_count,
            seats_per_table=cap,
            width=args.width,
            height=args.height,
            arrangement=args.arrangement,
        )
    else:
        hall = HALLS[args.hall]()
        cap = hall.get("seats_per_table", SEATS_PER_TABLE)

    tables = build_tables(hall)
    total_seats = sum(t["capacity"] for t in tables)

    if args.attending is not None:
        attending = int(clamp(args.attending, 8, total_seats))
    else:
        # Leave comfortable slack (~25%–45% free seats) for wheelchair clearance & late RSVPs
        lo = max(8, round(total_seats * 0.5))
        hi = max(lo, round(total_seats * 0.78))
        attending = rng.randint(lo, hi)

    threshold = hall["elderly_min_warmth"]
    warm = [t for t in tables if t["warmth_score"] >= threshold]
    # Guarantee at least a handful of warm tables even in unusual dimensions
    if len(warm) < max(2, len(tables) // 5):
        sorted_w = sorted((t["warmth_score"] for t in tables), reverse=True)
        idx = min(len(sorted_w) - 1, max(1, len(tables) // 3))
        threshold = round(sorted_w[idx] - 0.5, 1)
        warm = [t for t in tables if t["warmth_score"] >= threshold]
    warm_accessible = [t for t in warm if t["wheelchair_accessible"]]

    guests, families, friend_groups = make_guests(rng, attending, cap=cap)
    elderly = pick_elderly(rng, families, attending, len(warm))
    conflicts = pick_conflicts(rng, families)
    wheelchair = pick_wheelchair(rng, guests, families, elderly, conflicts, cap, total_seats, attending, len(warm_accessible))

    constraints = {
        "conflicts": conflicts,
        "elderly_min_warmth": threshold,
        "seats_lost_per_wheelchair": SEATS_LOST_PER_WHEELCHAIR,
        "families_stay_together": True,
    }
    late_rsvp = make_late_rsvp(rng, total_seats, cap, attending, len(wheelchair), len(guests) + 1)
    groom_friends = sum(len(m) for m in friend_groups.values() if m[0]["side"] == "groom")
    bride_friends = sum(len(m) for m in friend_groups.values() if m[0]["side"] == "bride")
    meta = {
        "seed": seed, "hall": hall["id"], "hall_name": hall["name"],
        "arrangement": hall.get("arrangement"),
        "table_count": len(tables),
        "seats_per_table": cap,
        "invited": max(attending, round(attending * 1.15)),
        "attending": attending,
        "families": len(families), "friend_groups": len(friend_groups),
        "groom_friends": groom_friends, "bride_friends": bride_friends,
        "elderly": len(elderly), "wheelchair": len(wheelchair), "conflict_pairs": len(conflicts),
        "total_seats": total_seats, "spare_seats": total_seats - attending,
        "warm_tables": len(warm), "late_rsvp_size": len(late_rsvp["guests"]),
        "late_rsvp_type": late_rsvp["group_type"],
    }

    os.makedirs(args.out, exist_ok=True)

    def write_csv(name, rows):
        with open(os.path.join(args.out, name), "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=rows[0].keys())
            w.writeheader()
            w.writerows(rows)

    def write_json(name, payload):
        with open(os.path.join(args.out, name), "w") as f:
            json.dump(payload, f, indent=2)

    # Write tables.csv cleanly with standard columns (row/wing live in floor_layout.json)
    table_csv_cols = [
        "table_id", "x", "y", "capacity", "wheelchair_accessible",
        "warmth_score", "nearest_heater_distance", "nearest_door_distance", "nearest_open_side_distance",
        "mandap_visibility", "draft_exposure", "walking_distance",
    ]
    with open(os.path.join(args.out, "tables.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=table_csv_cols, extrasaction="ignore")
        w.writeheader()
        w.writerows(tables)

    write_csv("guests.csv", guests)
    layout_payload = {
        "hall": {"id": hall["id"], "name": hall["name"], "width": hall["width"],
                 "height": hall["height"], "unit": "meters"},
        "heaters": hall["heaters"], "doors": hall["doors"], "open_sides": hall["open_sides"],
        "features": hall["features"], "tables": tables,
    }
    for opt_key in ("arrangement", "stage", "mandap", "buffets", "main_entrance",
                    "emergency_exits", "walkways", "accessible_routes", "washroom"):
        if opt_key in hall:
            layout_payload[opt_key] = hall[opt_key]
    write_json("floor_layout.json", layout_payload)
    write_json("constraints.json", constraints)
    write_json("late_rsvp.json", late_rsvp)
    write_json("meta.json", meta)

    print(f"WEDDING GENERATED (seed {seed}; hall {hall['id']}: {hall['name']})")
    print(f"Dimensions: {hall['width']}m x {hall['height']}m | Tables: {len(tables)} x {cap} = {total_seats} seats")
    print(f"Attending: {attending} | Families: {len(families)} | Friends: {len(friend_groups)} | Warm tables (>={threshold}): {len(warm)}")
    print(f"Elderly: {len(elderly)} | Wheelchair: {len(wheelchair)} | Conflicts: {len(conflicts)}")


if __name__ == "__main__":
    main()
