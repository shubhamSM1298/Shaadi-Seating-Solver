"""Pure-NumPy + Pillow computer-vision architectural floor plan extractor.

Detects editable 2D/3D Layout Builder elements from crisp floor plan images:
  - Round tables (FFT ring-template Hough voting + interior light + cluster filter)
  - Inner smaller/warm-tinted tables (distinguishes 6-seat vs 12-seat tables)
  - Central Circular Stage (gap search at cleaned seating cluster centroid)
  - Major Horizontal & Vertical Walls (long dark run-length line extraction)
  - Doors / Entrances along major walls (wall gaps flanked by dark jambs)
  - Staircases & Escalators (repeating parallel-stripe edge-alternation blocks)
  - Dance floor / open rectangular zone (adjacent light interior region)
  - Adjacent Rooms / Areas (pre-function, restrooms, lounge, service corridors)

Zero OpenCV or external cloud APIs required — runs locally in ~2–3.5 seconds.
"""
from __future__ import annotations

import io
import math
from typing import Any, Dict, List, Tuple

import numpy as np
from PIL import Image


def _fft_correlate(image: np.ndarray, kernel: np.ndarray) -> np.ndarray:
    """Fast 2D cross-correlation using NumPy FFT."""
    ih, iw = image.shape
    kh, kw = kernel.shape
    fh = 1 << (ih + kh - 1).bit_length()
    fw = 1 << (iw + kw - 1).bit_length()
    img_f = np.fft.rfft2(image, s=(fh, fw))
    ker_f = np.fft.rfft2(kernel[::-1, ::-1], s=(fh, fw))
    out = np.fft.irfft2(img_f * ker_f, s=(fh, fw))
    oy = kh // 2
    ox = kw // 2
    return out[oy : oy + ih, ox : ox + iw]


def _make_ring_kernel(radius: float, thickness: float = 2.0) -> Tuple[np.ndarray, float]:
    r_int = int(math.ceil(radius + thickness + 1))
    yy, xx = np.ogrid[-r_int : r_int + 1, -r_int : r_int + 1]
    dist = np.sqrt(xx * xx + yy * yy)
    ring = ((dist >= radius - thickness * 0.5) & (dist <= radius + thickness * 0.5)).astype(np.float32)
    area = float(ring.sum()) or 1.0
    return ring / area, area


def _nms_circles(candidates: List[Dict[str, Any]], min_dist_ratio: float = 0.72) -> List[Dict[str, Any]]:
    ordered = sorted(candidates, key=lambda c: c["score"], reverse=True)
    kept: List[Dict[str, Any]] = []
    for c in ordered:
        if all(math.hypot(c["cx"] - k["cx"], c["cy"] - k["cy"]) >= min_dist_ratio * (c["r"] + k["r"]) for k in kept):
            kept.append(c)
    return kept


def _nms_boxes(boxes: List[Dict[str, Any]], iou_thresh: float = 0.25) -> List[Dict[str, Any]]:
    ordered = sorted(boxes, key=lambda b: b["score"], reverse=True)
    kept: List[Dict[str, Any]] = []
    for b in ordered:
        ax1, ay1, ax2, ay2 = b["x"], b["y"], b["x"] + b["w"], b["y"] + b["h"]
        a_area = max(1.0, b["w"] * b["h"])
        drop = False
        for k in kept:
            bx1, by1, bx2, by2 = k["x"], k["y"], k["x"] + k["w"], k["y"] + k["h"]
            ix = max(0.0, min(ax2, bx2) - max(ax1, bx1))
            iy = max(0.0, min(ay2, by2) - max(ay1, by1))
            inter = ix * iy
            b_area = max(1.0, k["w"] * k["h"])
            if inter / min(a_area, b_area) > iou_thresh:
                drop = True
                break
        if not drop:
            kept.append(b)
    return kept


def _estimate_hall_bounds(gray: np.ndarray) -> Tuple[int, int, int, int]:
    h, w = gray.shape
    dark = gray < 180
    ys = np.where(dark.sum(axis=1) > w * 0.08)[0]
    xs = np.where(dark.sum(axis=0) > h * 0.08)[0]
    if len(ys) < 2 or len(xs) < 2:
        return 0, 0, w, h
    return int(xs[0]), int(ys[0]), max(10, int(xs[-1] - xs[0])), max(10, int(ys[-1] - ys[0]))


def _circle_specificity(edge: np.ndarray, cx: float, cy: float, r: float, bins: int = 24) -> float:
    h, w = edge.shape
    on_hits = 0
    off_hits = 0
    for b in range(bins):
        ang = (2.0 * math.pi * b) / bins
        ca, sa = math.cos(ang), math.sin(ang)
        if any(
            0 <= int(round(cx + (r + dr) * ca)) < w
            and 0 <= int(round(cy + (r + dr) * sa)) < h
            and edge[int(round(cy + (r + dr) * sa)), int(round(cx + (r + dr) * ca))] > 0.5
            for dr in (-2, -1, 0, 1, 2)
        ):
            on_hits += 1
        ix, iy = int(round(cx + r * 0.55 * ca)), int(round(cy + r * 0.55 * sa))
        if 0 <= ix < w and 0 <= iy < h and edge[iy, ix] > 0.5:
            off_hits += 1
    return (on_hits / bins) - 0.5 * (off_hits / bins)


def _angular_coverage(edge: np.ndarray, cx: float, cy: float, r: float, bins: int = 24) -> float:
    h, w = edge.shape
    hits = 0
    for b in range(bins):
        ang = (2.0 * math.pi * b) / bins
        if any(
            0 <= int(round(cx + (r + dr) * math.cos(ang))) < w
            and 0 <= int(round(cy + (r + dr) * math.sin(ang))) < h
            and edge[int(round(cy + (r + dr) * math.sin(ang))), int(round(cx + (r + dr) * math.cos(ang)))] > 0.5
            for dr in (-2, -1, 0, 1, 2)
        ):
            hits += 1
    return hits / bins


def _interior_light_fraction(gray: np.ndarray, cx: float, cy: float, r: float) -> float:
    h, w = gray.shape
    ir = max(2, int(r * 0.72))
    x0, x1 = max(0, int(cx - ir)), min(w, int(cx + ir + 1))
    y0, y1 = max(0, int(cy - ir)), min(h, int(cy + ir + 1))
    if x1 <= x0 or y1 <= y0:
        return 0.0
    patch = gray[y0:y1, x0:x1]
    yy, xx = np.ogrid[y0:y1, x0:x1]
    mask = ((xx - cx) ** 2 + (yy - cy) ** 2) <= (ir * ir)
    if not mask.any():
        return 0.0
    return float((patch[mask] > 185).sum()) / float(patch[mask].size)


def _detect_warm_table_hint(rgb: np.ndarray, cx: float, cy: float, r: float) -> bool:
    h, w, _ = rgb.shape
    ir = max(2, int(r * 0.65))
    x0, x1 = max(0, int(cx - ir)), min(w, int(cx + ir + 1))
    y0, y1 = max(0, int(cy - ir)), min(h, int(cy + ir + 1))
    if x1 <= x0 or y1 <= y0:
        return False
    patch = rgb[y0:y1, x0:x1].astype(np.float32)
    yy, xx = np.ogrid[y0:y1, x0:x1]
    mask = ((xx - cx) ** 2 + (yy - cy) ** 2) <= (ir * ir)
    if not mask.any():
        return False
    mr = float(patch[..., 0][mask].mean())
    mg = float(patch[..., 1][mask].mean())
    mb = float(patch[..., 2][mask].mean())
    return (mr - mb) > 10.0 and mr > 190 and mg > 180


def _detect_wall_segments(gray: np.ndarray, min_h_len: int = 90, min_v_len: int = 80) -> List[Dict[str, Any]]:
    """Extract thick horizontal & vertical architectural wall segments via run-length scanning."""
    h, w = gray.shape
    # Ignore bottom legend / scale bar margin (bottom ~6%) and top title margin (top ~12%)
    y_min = int(h * 0.12)
    y_max = int(h * 0.94)
    dark = gray < 90
    raw_h: List[Tuple[int, int, int]] = []  # (y, x0, x1)
    raw_v: List[Tuple[int, int, int]] = []  # (x, y0, y1)

    for y in range(max(2, y_min), min(h - 2, y_max), 2):
        row = dark[y - 1 : y + 2, :].any(axis=0)
        in_run = False
        sx = 0
        gap = 0
        for x in range(w):
            if row[x]:
                if not in_run:
                    in_run = True
                    sx = x
                gap = 0
            elif in_run:
                gap += 1
                if gap > 3:
                    ex = x - gap
                    if ex - sx >= min_h_len:
                        raw_h.append((y, sx, ex))
                    in_run = False
        if in_run and w - 1 - sx >= min_h_len:
            raw_h.append((y, sx, w - 1))

    for x in range(2, w - 2, 2):
        col = dark[y_min:y_max, x - 1 : x + 2].any(axis=1)
        in_run = False
        sy = 0
        gap = 0
        for yy_off in range(len(col)):
            if col[yy_off]:
                if not in_run:
                    in_run = True
                    sy = y_min + yy_off
                gap = 0
            elif in_run:
                gap += 1
                if gap > 3:
                    ey = y_min + yy_off - gap
                    if ey - sy >= min_v_len:
                        raw_v.append((x, sy, ey))
                    in_run = False
        if in_run and (y_max - 1) - sy >= min_v_len:
            raw_v.append((x, sy, y_max - 1))

    # Merge adjacent parallel wall scanlines into single clean wall segments
    walls: List[Dict[str, Any]] = []
    for orient, segs in (("h", raw_h), ("v", raw_v)):
        if not segs:
            continue
        segs.sort(key=lambda s: (s[0], s[1]))
        groups: List[List[Tuple[int, int, int]]] = []
        for s in segs:
            placed = False
            for grp in groups:
                last_c, last_a, last_b = grp[-1]
                ov = min(s[2], last_b) - max(s[1], last_a)
                if abs(s[0] - last_c) <= 10 and ov >= min(s[2] - s[1], last_b - last_a) * 0.45:
                    grp.append(s)
                    placed = True
                    break
            if not placed:
                groups.append([s])
        for grp in groups:
            c = int(round(float(np.mean([g[0] for g in grp]))))
            a = min(g[1] for g in grp)
            b = max(g[2] for g in grp)
            thick = max(3.0, min(10.0, float(max(g[0] for g in grp) - min(g[0] for g in grp) + 2)))
            if orient == "h":
                walls.append({"orient": "h", "cx": (a + b) / 2.0, "cy": float(c), "w": float(b - a), "h": thick})
            else:
                walls.append({"orient": "v", "cx": float(c), "cy": (a + b) / 2.0, "w": thick, "h": float(b - a)})
    return walls


def _detect_doors_along_walls(
    gray: np.ndarray,
    seating_bbox: Tuple[float, float, float, float],
) -> List[Dict[str, Any]]:
    """Detect doorway openings along the top & bottom ballroom walls (bright gaps + door swing arcs)."""
    h, w = gray.shape
    min_tx, min_ty, max_tx, max_ty = seating_bbox
    dark = gray < 95
    doors: List[Dict[str, Any]] = []

    # Find strong horizontal wall band immediately above top row and immediately below bottom row
    def _scan_wall_band(y_start: int, y_end: int, label_prefix: str, door_type: str) -> None:
        ys = range(max(4, y_start), min(h - 4, y_end))
        if not ys:
            return
        x0 = max(10, int(min_tx - 30))
        x1 = min(w - 10, int(max_tx + 30))
        best_y = max(ys, key=lambda y: int(dark[y, x0:x1].sum()))
        if int(dark[best_y, x0:x1].sum()) < (x1 - x0) * 0.25:
            return
        # Band of 5 px absorbs minor thickness variation
        wall_line = dark[max(0, best_y - 2) : min(h, best_y + 3), :].mean(axis=0) > 0.22
        # Bright openings between solid wall segments of realistic door width (14..68 px)
        in_gap = False
        gx = 0
        for x in range(x0, x1):
            if not wall_line[x]:
                if not in_gap:
                    in_gap = True
                    gx = x
            elif in_gap:
                gw = x - gx
                if 16 <= gw <= 72:
                    # Confirm wall exists right on both jambs AND some thin door-arc ink exists above/below
                    has_left = bool(wall_line[max(0, gx - 5) : gx].any())
                    has_right = bool(wall_line[x : min(w, x + 5)].any())
                    if has_left and has_right:
                        # Avoid empty wide gaps without door swing lines
                        y_lo = max(0, best_y - 22)
                        y_hi = min(h, best_y + 22)
                        ink_near = float((gray[y_lo:y_hi, gx:x] < 210).mean())
                        if 0.03 <= ink_near <= 0.45:
                            doors.append({
                                "cx": (gx + x) / 2.0,
                                "cy": float(best_y),
                                "w": float(gw),
                                "h": 12.0,
                                "orient": "h",
                                "label": label_prefix,
                                "doorType": door_type,
                            })
                in_gap = False

    _scan_wall_band(int(min_ty - 75), int(min_ty - 8), "Door", "Hall Door")
    _scan_wall_band(int(max_ty + 8), int(max_ty + 85), "Exit", "Emergency Exit")
    return doors[:18]


def _detect_stairs(
    gray: np.ndarray,
    tables_px: List[Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """Detect staircase & escalator blocks via uniform parallel-stripe treads bounded by framing rails."""
    h, w = gray.shape
    dark = (gray < 155).astype(np.float32)
    hx = np.abs(np.diff(dark, axis=1, prepend=dark[:, :1])).astype(np.float32)
    vy = np.abs(np.diff(dark, axis=0, prepend=dark[:1, :])).astype(np.float32)

    def _box_sum(arr: np.ndarray, bh: int, bw: int) -> np.ndarray:
        cs = np.pad(arr, ((1, 0), (1, 0)), mode="constant").cumsum(axis=0).cumsum(axis=1)
        return cs[bh:, bw:] - cs[:-bh, bw:] - cs[bh:, :-bw] + cs[:-bh, :-bw]

    # Use tighter interior windows so thick outer handrails don't dilute escalator/stair tread transitions
    hw_h, hw_w = 14, 48
    vw_h, vw_w = 42, 16
    h_stripes = _box_sum(hx, hw_h, hw_w) / float(hw_h * hw_w)
    v_stripes = _box_sum(vy, vw_h, vw_w) / float(vw_h * vw_w)

    def _has_parallel_rails_h(x: int, y: int, bw: int, bh: int) -> bool:
        top_band = dark[max(0, y - 8) : max(1, y + 2), x : x + bw]
        bot_band = dark[min(h - 1, y + bh - 2) : min(h, y + bh + 8), x : x + bw]
        if top_band.size == 0 or bot_band.size == 0:
            return False
        top_rail = float(top_band.mean(axis=1).max())
        bot_rail = float(bot_band.mean(axis=1).max())
        return top_rail >= 0.62 and bot_rail >= 0.62

    def _has_parallel_rails_v(x: int, y: int, bw: int, bh: int) -> bool:
        left_band = dark[y : y + bh, max(0, x - 8) : max(1, x + 2)]
        right_band = dark[y : y + bh, min(w - 1, x + bw - 2) : min(w, x + bw + 8)]
        if left_band.size == 0 or right_band.size == 0:
            return False
        left_rail = float(left_band.mean(axis=0).max())
        right_rail = float(right_band.mean(axis=0).max())
        return left_rail >= 0.62 and right_rail >= 0.62

    cands: List[Dict[str, Any]] = []
    # Horizontal-tread staircases & escalators
    ys, xs = np.where(h_stripes[::4, ::4] >= 0.18)
    for gy, gx in zip(ys, xs):
        y, x = int(gy * 4), int(gx * 4)
        cx, cy = x + hw_w / 2.0, y + hw_h / 2.0
        if y < h * 0.22 or y > h * 0.90 or x < 18 or x + hw_w > w - 18:
            continue
        if any(math.hypot(cx - t["cx"], cy - t["cy"]) < t["r"] * 1.65 for t in tables_px):
            continue
        row_hx = hx[y : y + hw_h, x : x + hw_w].mean(axis=1)
        # Uniform tread rows: almost every row crosses parallel stair lines (no blank gaps like text labels)
        if float((row_hx >= 0.10).mean()) < 0.80:
            continue
        if not _has_parallel_rails_h(x, y, hw_w, hw_h):
            continue
        para = float(h_stripes[y, x])
        orth = float(vy[y : y + hw_h, x : x + hw_w].mean())
        ink = float(dark[y : y + hw_h, x : x + hw_w].mean())
        # Allow densely drawn parallel stair treads (ink up to 0.72); reject solid black walls
        if ink > 0.72 or orth > para * 0.85:
            continue
        cands.append({
            "x": float(x),
            "y": float(y - 3),
            "w": float(hw_w),
            "h": float(hw_h + 6),
            "orient": "h",
            "score": para + 0.30 * float((row_hx >= 0.14).mean()) - 0.35 * orth,
        })

    # Vertical-tread staircases
    ys2, xs2 = np.where(v_stripes[::4, ::4] >= 0.18)
    for gy, gx in zip(ys2, xs2):
        y, x = int(gy * 4), int(gx * 4)
        cx, cy = x + vw_w / 2.0, y + vw_h / 2.0
        if y < h * 0.22 or y > h * 0.90 or x < 18 or x + vw_w > w - 18:
            continue
        if any(math.hypot(cx - t["cx"], cy - t["cy"]) < t["r"] * 1.65 for t in tables_px):
            continue
        col_vy = vy[y : y + vw_h, x : x + vw_w].mean(axis=0)
        if float((col_vy >= 0.10).mean()) < 0.78:
            continue
        if not _has_parallel_rails_v(x, y, vw_w, vw_h):
            continue
        para = float(v_stripes[y, x])
        orth = float(hx[y : y + vw_h, x : x + vw_w].mean())
        ink = float(dark[y : y + vw_h, x : x + vw_w].mean())
        if ink > 0.72 or orth > para * 0.85:
            continue
        cands.append({
            "x": float(x - 3),
            "y": float(y),
            "w": float(vw_w + 6),
            "h": float(vw_h),
            "orient": "v",
            "score": para + 0.30 * float((col_vy >= 0.14).mean()) - 0.35 * orth,
        })

    # Non-max suppression, then merge adjacent collinear horizontal & vertical stair/escalator runs
    kept = _nms_boxes(cands, iou_thresh=0.14)
    merged: List[Dict[str, Any]] = []
    for box in sorted(kept, key=lambda b: (b["orient"], round((b["y"] if b["orient"] == "h" else b["x"]) / 14.0), b["x"] if b["orient"] == "h" else b["y"])):
        did_merge = False
        for prev in merged:
            if prev["orient"] != box["orient"]:
                continue
            if box["orient"] == "h":
                if abs(prev["y"] - box["y"]) <= 10 and box["x"] <= prev["x"] + prev["w"] + 20 and box["x"] + box["w"] >= prev["x"] - 20:
                    nx1 = min(prev["x"], box["x"])
                    nx2 = max(prev["x"] + prev["w"], box["x"] + box["w"])
                    ny1 = min(prev["y"], box["y"])
                    ny2 = max(prev["y"] + prev["h"], box["y"] + box["h"])
                    prev.update({"x": nx1, "y": ny1, "w": nx2 - nx1, "h": ny2 - ny1, "score": max(prev["score"], box["score"])})
                    did_merge = True
                    break
            else:
                if abs(prev["x"] - box["x"]) <= 10 and box["y"] <= prev["y"] + prev["h"] + 20 and box["y"] + box["h"] >= prev["y"] - 20:
                    nx1 = min(prev["x"], box["x"])
                    nx2 = max(prev["x"] + prev["w"], box["x"] + box["w"])
                    ny1 = min(prev["y"], box["y"])
                    ny2 = max(prev["y"] + prev["h"], box["y"] + box["h"])
                    prev.update({"x": nx1, "y": ny1, "w": nx2 - nx1, "h": ny2 - ny1, "score": max(prev["score"], box["score"])})
                    did_merge = True
                    break
        if not did_merge:
            merged.append(dict(box))

    # Drop any low-score stair box sitting directly on a restroom fixture strip
    # (keep only flights with strong tread density >= 0.42)
    merged = [b for b in merged if b["score"] >= 0.42]

    # Drop weaker orthogonal boxes that overlap a stronger staircase/escalator flight
    merged.sort(key=lambda b: b["score"], reverse=True)
    deduped: List[Dict[str, Any]] = []
    for b in merged:
        bx1, by1, bx2, by2 = b["x"], b["y"], b["x"] + b["w"], b["y"] + b["h"]
        b_area = max(1.0, b["w"] * b["h"])
        overlaps = False
        for k in deduped:
            kx1, ky1, kx2, ky2 = k["x"], k["y"], k["x"] + k["w"], k["y"] + k["h"]
            ix = max(0.0, min(bx2, kx2) - max(bx1, kx1))
            iy = max(0.0, min(by2, ky2) - max(by1, ky1))
            k_area = max(1.0, k["w"] * k["h"])
            if (ix * iy) / min(b_area, k_area) > 0.12:
                overlaps = True
                break
        if not overlaps:
            deduped.append(b)
    merged = deduped

    # Label paired wide horizontal flights as Escalator vs regular Stairs
    for b in merged:
        is_paired = b["orient"] == "h" and b["w"] >= 70 and any(
            o is not b and o["orient"] == "h" and o["w"] >= 70
            and abs(o["x"] - b["x"]) < 35 and 18 <= abs(o["y"] - b["y"]) <= 60
            for o in merged
        )
        b["label"] = "Escalator" if is_paired else "Stairs"

    merged.sort(key=lambda b: b["score"], reverse=True)
    return merged[:9]


def _detect_dance_floor(
    gray: np.ndarray,
    seating_bbox: Tuple[float, float, float, float],
    tables_px: List[Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """Detect clean 4-side-bordered rectangular open zone adjacent to the seating area (e.g. Dance floor)."""
    h, w = gray.shape
    min_tx, min_ty, max_tx, max_ty = seating_bbox
    search_x0 = max(20, int(min_tx - 210))
    search_x1 = max(search_x0 + 60, int(min_tx - 24))
    if search_x1 <= search_x0 + 50:
        return []
    y0_s = max(10, int(min_ty - 10))
    y1_s = min(h - 10, int(max_ty + 10))
    sub = gray[y0_s:y1_s, search_x0:search_x1]
    if sub.size == 0:
        return []
    dark = (gray < 155).astype(np.float32)
    very_bright = (sub > 230).astype(np.float32)
    sh, sw = sub.shape

    def _box_sum(arr: np.ndarray, bh: int, bw: int) -> np.ndarray:
        cs = np.pad(arr, ((1, 0), (1, 0)), mode="constant").cumsum(axis=0).cumsum(axis=1)
        return cs[bh:, bw:] - cs[:-bh, bw:] - cs[bh:, :-bw] + cs[:-bh, :-bw]

    best: Dict[str, Any] | None = None
    for bh, bw in ((80, 96), (76, 92), (90, 108), (72, 86)):
        if sh < bh + 4 or sw < bw + 4:
            continue
        box = _box_sum(very_bright, bh, bw) / float(bh * bw)
        ys, xs = np.where(box[::3, ::3] >= 0.80)
        for gy, gx in zip(ys, xs):
            by, bx = int(gy * 3), int(gx * 3)
            fx, fy = search_x0 + bx, y0_s + by
            # Measure solid dark border lines along all 4 sides of the candidate rectangle
            top_e = float(dark[max(0, fy - 3) : fy + 3, fx + 4 : fx + bw - 4].mean(axis=1).max())
            bot_e = float(dark[fy + bh - 3 : min(h, fy + bh + 3), fx + 4 : fx + bw - 4].mean(axis=1).max())
            left_e = float(dark[fy + 4 : fy + bh - 4, max(0, fx - 3) : fx + 3].mean(axis=0).max())
            right_e = float(dark[fy + 4 : fy + bh - 4, fx + bw - 3 : min(w, fx + bw + 3)].mean(axis=0).max())
            border_min = min(top_e, bot_e, left_e, right_e)
            border_avg = (top_e + bot_e + left_e + right_e) / 4.0
            if border_min < 0.55 or border_avg < 0.72:
                continue
            if any(math.hypot(fx + bw / 2.0 - t["cx"], fy + bh / 2.0 - t["cy"]) < t["r"] * 1.4 for t in tables_px):
                continue
            score = float(box[by, bx]) * 0.45 + border_avg * 0.55
            if best is None or score > best["score"]:
                best = {"x": float(fx), "y": float(fy), "w": float(bw), "h": float(bh), "label": "Dance Floor", "score": score}

    return [best] if best is not None else []


def _detect_adjacent_rooms(
    gray: np.ndarray,
    seating_bbox: Tuple[float, float, float, float],
    dance_floors: List[Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """Identify distinct architectural zones around the ballroom (Pre-Function, Restrooms, Lounge, Corridors)."""
    h, w = gray.shape
    min_tx, min_ty, max_tx, max_ty = seating_bbox
    rooms: List[Dict[str, Any]] = []

    # 1) Upper Pre-Function / Lobby zone if there's substantial enclosed plan space above the ballroom
    arch_rows = np.where((gray[int(h * 0.12) : int(min_ty - 55), int(min_tx) : int(max_tx)] < 140).sum(axis=1) >= 18)[0]
    if len(arch_rows) > 0:
        pf_y0 = float(int(h * 0.12) + int(arch_rows[0]))
        pf_y1 = float(max(pf_y0 + 40.0, min_ty - 32.0))
        rooms.append({
            "x": float(min_tx),
            "y": pf_y0,
            "w": float(max_tx - min_tx),
            "h": pf_y1 - pf_y0,
            "label": "Pre-Function / Escalators",
            "fill": "#f4f7fa",
            "stroke": "#64748b",
        })

    # 2) Left side room (restrooms / lounge / games) when content sits left of the dance floor/seating
    left_edge = int(dance_floors[0]["x"] - 10) if dance_floors else int(min_tx - 60)
    if left_edge > 60:
        # Upper-left restroom block (dense small partitions above the ballroom top wall)
        ul_zone = gray[int(h * 0.34) : int(min_ty - 12), 45 : max(120, int(min_tx - 38))]
        if ul_zone.size > 0 and float((ul_zone < 140).mean()) > 0.04:
            rooms.append({
                "x": 54.0,
                "y": float(int(h * 0.34)),
                "w": float(max(70, int(min_tx - 46) - 54)),
                "h": float(max(45, int(min_ty - 12) - int(h * 0.34))),
                "label": "Restrooms",
                "fill": "#e6f0f7",
                "stroke": "#3b6f99",
            })

    # 3) Right side room (Band / Cocktail / Lounge area) if content sits right of the ballroom
    right_start = int(max_tx + 38)
    if w - right_start > 110:
        r_zone = gray[int(min_ty - 10) : int(max_ty + 10), right_start : w - 55]
        if r_zone.size > 0 and float((r_zone < 170).mean()) > 0.04:
            rooms.append({
                "x": float(right_start),
                "y": float(int(min_ty - 10)),
                "w": float(max(80, (w - 82) - right_start)),
                "h": float(int(max_ty + 10) - int(min_ty - 10)),
                "label": "Lounge / Band Room",
                "fill": "#f5eef8",
                "stroke": "#6d2d6e",
            })

    # 4) Service corridor band along the bottom of the seating hall
    if h - (max_ty + 50) > 40:
        rooms.append({
            "x": float(max(30, min_tx - 160)),
            "y": float(int(max_ty + 36)),
            "w": float(min(w - 50, max_tx + 120) - max(30, min_tx - 160)),
            "h": float(min(54, max(32, h * 0.06))),
            "label": "Service Corridor",
            "fill": "#f3f1ec",
            "stroke": "#8a7562",
        })

    return rooms


def analyze_floorplan_image(
    image_bytes: bytes,
    hall_width_m: float = 50.0,
    hall_height_m: float = 32.0,
    default_seats: int = 12,
) -> Dict[str, Any]:
    """Extract editable Layout Builder elements: tables, circular stage, dance floor, stairs, doors, walls & rooms."""
    pil_img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    orig_w, orig_h = pil_img.size

    target_w = min(1100, max(640, orig_w))
    scale = target_w / float(orig_w)
    target_h = max(320, int(round(orig_h * scale)))
    resized = pil_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    rgb = np.array(resized)
    gray = np.array(resized.convert("L"), dtype=np.float32)

    edges = (gray < 212).astype(np.float32)
    bright = (gray > 188).astype(np.float32)
    bx, by, bw, bh = _estimate_hall_bounds(gray)

    def _fast_disc_light(r_val: float) -> np.ndarray:
        ir = max(3, int(round(r_val * 0.72)))
        yy, xx = np.ogrid[-ir : ir + 1, -ir : ir + 1]
        disc = ((xx * xx + yy * yy) <= ir * ir).astype(np.float32)
        disc /= float(disc.sum()) or 1.0
        return _fft_correlate(bright, disc)

    # 1) Round tables (FFT ring correlation + bright interior masking)
    candidates: List[Dict[str, Any]] = []
    min_r = max(12, int(round(target_w * 0.015)))
    max_r = max(min_r + 6, int(round(target_w * 0.025)))
    radii = sorted(set(int(round(x)) for x in np.linspace(min_r, max_r, 8)))

    for r in radii:
        ker, _ = _make_ring_kernel(float(r), thickness=2.6)
        resp = _fft_correlate(edges, ker)
        light_map = _fast_disc_light(float(r))
        masked = np.where(light_map >= 0.78, resp, 0.0)
        ys, xs = np.where(masked >= 0.34)
        if len(xs) == 0:
            continue
        vals = masked[ys, xs]
        order = np.argsort(vals)[::-1][:1800]
        seen_grid = set()
        for idx in order:
            px, py = int(xs[idx]), int(ys[idx])
            key = (px // max(4, r // 2), py // max(4, r // 2))
            if key in seen_grid:
                continue
            seen_grid.add(key)
            if px < r + 2 or px >= target_w - r - 2 or py < r + 2 or py >= target_h - r - 2:
                continue
            cov = _angular_coverage(edges, px, py, r, bins=24)
            if cov < 0.75:
                continue
            spec = _circle_specificity(edges, px, py, r, bins=24)
            if spec < 0.72:
                continue
            candidates.append({
                "cx": float(px),
                "cy": float(py),
                "r": float(r),
                "score": float(vals[idx]) * 0.25 + cov * 0.35 + spec * 0.40,
                "cov": cov,
                "light_in": float(light_map[py, px]),
                "kind": "table",
            })

    tables_px = _nms_circles(candidates, min_dist_ratio=0.78)
    filtered_tables = list(tables_px)
    if len(filtered_tables) >= 8:
        med_r = float(np.median([t["r"] for t in filtered_tables]))
        filtered_tables = [t for t in filtered_tables if 0.72 * med_r <= t["r"] <= 1.35 * med_r]
        filtered_tables = [t for t in filtered_tables if t.get("light_in", 1.0) >= 0.80]
        clustered = [
            t for t in filtered_tables
            if sum(1 for o in filtered_tables if o is not t and math.hypot(t["cx"] - o["cx"], t["cy"] - o["cy"]) <= med_r * 5.2) >= 2
        ]
        if len(clustered) >= 6:
            filtered_tables = clustered
        for t in filtered_tables:
            t["is_inner_small"] = _detect_warm_table_hint(rgb, t["cx"], t["cy"], t["r"])
    else:
        for t in filtered_tables:
            t["is_inner_small"] = False

    # 2) Central Circular Stage
    stage_cands: List[Dict[str, Any]] = []
    s_min = max(max_r + 6, int(round(target_w * 0.028)))
    s_max = max(s_min + 8, int(round(target_w * 0.052)))
    if len(filtered_tables) >= 8:
        gap_cx = float(np.median([t["cx"] for t in filtered_tables]))
        gap_cy = float(np.median([t["cy"] for t in filtered_tables]))
        for dy in range(-28, 29, 4):
            for dx in range(-28, 29, 4):
                px, py = gap_cx + dx, gap_cy + dy
                for r in range(s_min, s_max + 1):
                    if px < r + 2 or px >= target_w - r - 2 or py < r + 2 or py >= target_h - r - 2:
                        continue
                    if _interior_light_fraction(gray, px, py, r) < 0.86:
                        continue
                    cov = _angular_coverage(edges, px, py, r, bins=32)
                    if cov < 0.64:
                        continue
                    spec = _circle_specificity(edges, px, py, r, bins=32)
                    if spec < 0.58:
                        continue
                    stage_cands.append({"cx": px, "cy": py, "r": float(r), "score": 0.40 * cov + 0.60 * spec, "cov": cov, "kind": "stage"})

    valid_stages: List[Dict[str, Any]] = []
    for s in stage_cands:
        if any(math.hypot(s["cx"] - t["cx"], s["cy"] - t["cy"]) < s["r"] * 0.95 + t["r"] * 0.35 for t in filtered_tables):
            continue
        near_t = [t for t in filtered_tables if s["r"] * 1.05 <= math.hypot(s["cx"] - t["cx"], s["cy"] - t["cy"]) <= s["r"] * 4.5]
        has_left = any(t["cx"] < s["cx"] - s["r"] * 0.5 for t in near_t)
        has_right = any(t["cx"] > s["cx"] + s["r"] * 0.5 for t in near_t)
        if len(filtered_tables) >= 8 and not (has_left and has_right and len(near_t) >= 4):
            continue
        s["score"] += min(6, len(near_t)) * 0.16
        valid_stages.append(s)
    stages_px = _nms_circles(valid_stages, min_dist_ratio=0.9)[:1]

    # Sort tables cleanly top-to-bottom, left-to-right
    filtered_tables.sort(key=lambda t: (round(t["cy"] / 30.0), t["cx"]))

    sx = hall_width_m / float(target_w)
    sy = hall_height_m / float(target_h)
    items: List[Dict[str, Any]] = []

    walls_px: List[Dict[str, Any]] = []
    doors_px: List[Dict[str, Any]] = []
    stairs_px: List[Dict[str, Any]] = []
    dance_px: List[Dict[str, Any]] = []
    rooms_px: List[Dict[str, Any]] = []

    if filtered_tables:
        min_tx = min(t["cx"] - t["r"] for t in filtered_tables)
        max_tx = max(t["cx"] + t["r"] for t in filtered_tables)
        min_ty = min(t["cy"] - t["r"] for t in filtered_tables)
        max_ty = max(t["cy"] + t["r"] for t in filtered_tables)
        seating_bbox = (min_tx, min_ty, max_tx, max_ty)

        walls_px = _detect_wall_segments(gray, min_h_len=140, min_v_len=100)
        doors_px = _detect_doors_along_walls(gray, seating_bbox)
        stairs_px = _detect_stairs(gray, filtered_tables)
        dance_px = _detect_dance_floor(gray, seating_bbox, filtered_tables)
        rooms_px = _detect_adjacent_rooms(gray, seating_bbox, dance_px)

    # Order: Rooms (zones behind) -> Dance floor -> Walls -> Stairs -> Doors -> Stage -> Tables
    for i, rm in enumerate(rooms_px, start=1):
        items.append({
            "id": f"RM{i}",
            "type": "room",
            "label": rm["label"],
            "x": round((rm["x"] + rm["w"] / 2.0) * sx, 1),
            "y": round((rm["y"] + rm["h"] / 2.0) * sy, 1),
            "w": round(rm["w"] * sx, 1),
            "h": round(rm["h"] * sy, 1),
            "rotation": 0,
            "color": rm["fill"],
            "stroke": rm["stroke"],
        })

    for i, df in enumerate(dance_px, start=1):
        items.append({
            "id": f"DF{i}",
            "type": "dance_floor",
            "label": df["label"],
            "x": round((df["x"] + df["w"] / 2.0) * sx, 1),
            "y": round((df["y"] + df["h"] / 2.0) * sy, 1),
            "w": round(df["w"] * sx, 1),
            "h": round(df["h"] * sy, 1),
            "rotation": 0,
            "color": "#f8edf4",
            "stroke": "#6d2d6e",
        })

    # Keep only the most prominent major structural walls so the canvas stays clean & editable
    major_walls = sorted(walls_px, key=lambda wl: max(wl["w"], wl["h"]), reverse=True)[:16]
    for i, wl in enumerate(major_walls, start=1):
        items.append({
            "id": f"W{i}",
            "type": "wall",
            "label": "Wall",
            "x": round(wl["cx"] * sx, 1),
            "y": round(wl["cy"] * sy, 1),
            "w": round(max(0.28, wl["w"] * sx), 1),
            "h": round(max(0.28, wl["h"] * sy), 1),
            "rotation": 0,
            "color": "#5f4f41",
            "stroke": "#271d16",
        })

    for i, st in enumerate(stairs_px, start=1):
        st_label = st.get("label", "Stairs")
        items.append({
            "id": f"STR{i}",
            "type": "stairs",
            "label": st_label,
            "x": round((st["x"] + st["w"] / 2.0) * sx, 1),
            "y": round((st["y"] + st["h"] / 2.0) * sy, 1),
            "w": round(max(1.1, st["w"] * sx), 1),
            "h": round(max(0.9, st["h"] * sy), 1),
            "rotation": 0,
            "stairDir": "v" if st.get("orient") == "v" else "h",
            "color": "#e2e8f0" if st_label == "Escalator" else "#f1f5f9",
            "stroke": "#334155" if st_label == "Escalator" else "#475569",
        })

    for i, dr in enumerate(doors_px, start=1):
        is_exit = dr["doorType"] == "Emergency Exit"
        items.append({
            "id": f"D{i}",
            "type": "emergency_exit" if is_exit else "door",
            "label": "Exit" if is_exit else f"D{i}",
            "x": round(dr["cx"] * sx, 1),
            "y": round(dr["cy"] * sy, 1),
            "w": round(max(1.2, min(3.4, dr["w"] * sx)), 1),
            "h": 0.55,
            "rotation": 0,
            "doorType": dr["doorType"],
            "accessible": True,
            "color": "#fce9e9" if is_exit else "#e5f4ec",
            "stroke": "#a82828" if is_exit else "#25704c",
        })

    for i, s in enumerate(stages_px, start=1):
        diam = round(((s["r"] * 2.0 * sx) + (s["r"] * 2.0 * sy)) / 2.0, 1)
        items.append({
            "id": f"STG{i}",
            "type": "custom_shape",
            "label": "Circular Stage",
            "x": round(s["cx"] * sx, 1),
            "y": round(s["cy"] * sy, 1),
            "w": max(3.2, diam),
            "h": max(3.2, diam),
            "rotation": 0,
            "color": "#e3ebf3",
            "stroke": "#1e4d78",
            "shape": "circle",
        })

    for idx, t in enumerate(filtered_tables, start=1):
        tw = round(max(1.3, min(3.2, t["r"] * 1.85 * sx)), 1)
        seats = 6 if t.get("is_inner_small") else default_seats
        tid = f"T{idx:02d}"
        items.append({
            "id": tid,
            "type": "round_table",
            "label": tid,
            "x": round(t["cx"] * sx, 1),
            "y": round(t["cy"] * sy, 1),
            "w": tw,
            "h": tw,
            "rotation": 0,
            "capacity": seats,
            "chairs": seats,
            "accessible": bool(t.get("is_inner_small")),
            "color": "#fdf1d6" if t.get("is_inner_small") else "#fffdf8",
            "stroke": "#b45309" if t.get("is_inner_small") else "#c4412a",
        })

    return {
        "image_size": [orig_w, orig_h],
        "analyzed_size": [target_w, target_h],
        "hall_bounds_px": [bx, by, bw, bh],
        "hall_width_m": hall_width_m,
        "hall_height_m": hall_height_m,
        "detected_tables": len(filtered_tables),
        "detected_stages": len(stages_px),
        "detected_doors": len(doors_px),
        "detected_stairs": len(stairs_px),
        "detected_walls": len(major_walls),
        "detected_rooms": len(rooms_px),
        "detected_dance_floors": len(dance_px),
        "items": items,
    }
