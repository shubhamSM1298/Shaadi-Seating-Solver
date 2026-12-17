"""Garam Baithak data generator: a different random wedding on every run.

Two fixed halls with different structures:
  A  Grand Hall      one big grid of 10 x 5 tables, heaters in the four corners,
                     doors top and right, open sides along the left and bottom
  B  Courtyard Hall  two table blocks either side of a central dance floor,
                     heaters on the left wall and beside the dance floor,
                     open courtyard along the top and right wall (cold side)

Everything about the guests is random: head-count, number of families, family
sizes (2 to 6), friend groups (1 to 10 people, groom side and bride side),
elderly guests, wheelchair users, conflict pairs and the late RSVP.

  python generate_data.py                   random wedding in a random hall (seed printed)
  python generate_data.py --seed 42         reproduce an earlier wedding exactly
  python generate_data.py --hall B          force a hall
  python generate_data.py --attending 400   force the head-count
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
INVITED = 400                             # invitations sent (turn-out can differ: plus-ones, no-shows)
MIN_ATTENDING = 250                       # certain to come
MAX_ATTENDING = 492                       # worst-case turn-out
FAMILY_SIZE_WEIGHTS = {2: 20, 3: 25, 4: 25, 5: 18, 6: 12}
FRIEND_SIZE_WEIGHTS = {s: 1 for s in range(1, 11)}      # friend groups: 1 to 10 people
FRIEND_SHARE = (0.12, 0.25)               # friends are 12% to 25% of the head-count
CONFLICT_NAMES = [("Uncle_A", "Uncle_B"), ("Aunt_C", "Aunt_D"), ("Cousin_E", "Cousin_F")]


# ---------- Halls ----------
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
    }


HALLS = {"A": hall_a, "B": hall_b}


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
    nearest_door = min(dist(p, (d["x"], d["y"])) for d in hall["doors"])
    nearest_open = min(point_to_segment(p, s["start"], s["end"]) for s in hall["open_sides"])
    warmth = (
        65
        + 35 * math.exp(-nearest_heater / 8)
        - 25 * math.exp(-nearest_door / 4)
        - 20 * math.exp(-nearest_open / 5)
    )
    return {
        "warmth_score": round(max(0, min(100, warmth)), 2),
        "nearest_heater_distance": round(nearest_heater, 2),
        "nearest_door_distance": round(nearest_door, 2),
        "nearest_open_side_distance": round(nearest_open, 2),
    }


def build_tables(hall):
    assert len(hall["positions"]) * SEATS_PER_TABLE == TOTAL_SEATS
    return [{
        "table_id": f"T{i:02d}",
        "x": round(x, 2),
        "y": round(y, 2),
        "capacity": SEATS_PER_TABLE,
        "wheelchair_accessible": accessible,
        **calculate_warmth(hall, x, y),
    } for i, (x, y, accessible) in enumerate(hall["positions"], 1)]


# ---------- Random guests ----------
def random_group_sizes(rng, total, weights, min_size):
    """Random group sizes (from `weights`) that add up to exactly `total`."""
    sizes, remaining = [], total
    while remaining > 0:
        options = [s for s in weights
                   if s <= remaining and (remaining - s == 0 or remaining - s >= min_size)]
        size = rng.choices(options, [weights[s] for s in options])[0]
        sizes.append(size)
        remaining -= size
    return sizes


def make_guests(rng, attending):
    """Families (2 to 6 people) plus friend groups (1 to 10 people) per side."""
    friends_total = max(2, round(rng.uniform(*FRIEND_SHARE) * attending))
    groom_friends = min(max(1, round(friends_total * rng.uniform(0.4, 0.6))), friends_total - 1)
    bride_friends = friends_total - groom_friends
    family_total = attending - friends_total

    guests, families, friend_groups = [], {}, {}
    gnum = 1

    for fnum, size in enumerate(random_group_sizes(rng, family_total, FAMILY_SIZE_WEIGHTS, 2), 1):
        fid, side = f"F{fnum:03d}", rng.choice(["groom", "bride"])
        members = []
        for i in range(size):
            child = i > 0 and size >= 3 and rng.random() < 0.25
            members.append({
                "guest_id": f"G{gnum:03d}", "name": f"Guest_{gnum:03d}",
                "age": rng.randint(2, 17) if child else rng.randint(18, 69),
                "family_id": fid, "side": side, "group_type": "family",
                "elderly": False, "wheelchair": False,
            })
            gnum += 1
        guests.extend(members)
        families[fid] = members

    gcount = 0
    for side, total in (("groom", groom_friends), ("bride", bride_friends)):
        for size in random_group_sizes(rng, total, FRIEND_SIZE_WEIGHTS, 1):
            gcount += 1
            fid, members = f"FR{gcount:03d}", []
            for _ in range(size):
                members.append({
                    "guest_id": f"G{gnum:03d}", "name": f"{side.capitalize()}Friend_{gnum:03d}",
                    "age": rng.randint(20, 40),
                    "family_id": fid, "side": side, "group_type": "friends",
                    "elderly": False, "wheelchair": False,
                })
                gnum += 1
            guests.extend(members)
            friend_groups[fid] = members
    return guests, families, friend_groups


def pick_elderly(rng, families, attending):
    count = rng.randint(max(4, round(0.03 * attending)), max(6, round(0.08 * attending)))
    fids = list(families)
    rng.shuffle(fids)
    chosen = []
    for fid in fids:
        if len(chosen) >= count:
            break
        adults = [g for g in families[fid] if g["age"] >= 18]
        take = min(count - len(chosen), 2 if rng.random() < 0.3 else 1, len(adults))
        for g in rng.sample(adults, take):
            g["elderly"] = True
            g["age"] = rng.randint(70, 85)
            chosen.append(g)
    return chosen


def pick_conflicts(rng, families):
    pairs_wanted = rng.randint(1, len(CONFLICT_NAMES))
    fids = [fid for fid, members in families.items()
            if any(g["age"] >= 18 and not g["elderly"] for g in members)]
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


def pick_wheelchair(rng, guests, elderly, conflicts):
    blocked = {c["guest_a"] for c in conflicts} | {c["guest_b"] for c in conflicts}
    used_families, chosen = set(), []
    for _ in range(rng.randint(2, 6)):
        pool_elderly = [g for g in elderly if g["family_id"] not in used_families]
        pool_other = [g for g in guests if g["group_type"] == "family" and not g["elderly"]
                      and g["guest_id"] not in blocked and g["family_id"] not in used_families]
        pool = pool_elderly if (pool_elderly and rng.random() < 0.5) else pool_other
        if not pool:
            break
        g = rng.choice(pool)
        g["wheelchair"] = True
        used_families.add(g["family_id"])
        chosen.append(g)
    return chosen


def make_late_rsvp(rng, attending, wheelchair_count, next_guest_number):
    """A last-minute family (2 to 6) or friend group (1 to 10)."""
    kind = rng.choices(["family", "friends"], [0.7, 0.3])[0]
    side = rng.choice(["groom", "bride"])
    low, high = (2, 6) if kind == "family" else (1, 10)
    seats_left = TOTAL_SEATS - attending - SEATS_LOST_PER_WHEELCHAIR * wheelchair_count
    size = rng.randint(low, min(high, max(low, seats_left)))
    members = []
    for i in range(size):
        n = next_guest_number + i
        members.append({
            "guest_id": f"G{n:03d}",
            "name": f"Guest_{n:03d}" if kind == "family" else f"{side.capitalize()}Friend_{n:03d}",
            "age": rng.randint(25, 60) if kind == "family" else rng.randint(20, 40),
            "family_id": "F_LATE", "side": side, "group_type": kind,
            "elderly": False, "wheelchair": False,
        })
    if kind == "family" and rng.random() < 0.2:
        members[0]["elderly"] = True
        members[0]["age"] = rng.randint(70, 85)
    return {"family_id": "F_LATE", "side": side, "group_type": kind, "guests": members}


def main():
    parser = argparse.ArgumentParser(description="Generate a random wedding for the seating solver")
    parser.add_argument("--seed", type=int, default=None, help="reproduce an earlier wedding")
    parser.add_argument("--hall", choices=sorted(HALLS), default=None, help="force a hall (default: random)")
    parser.add_argument("--attending", type=int, default=None,
                        help=f"force the head-count (default: random {MIN_ATTENDING} to {MAX_ATTENDING})")
    parser.add_argument("--out", default=os.path.join(HERE, "data"), help="output folder")
    args = parser.parse_args()

    seed = args.seed if args.seed is not None else random.SystemRandom().randrange(1_000_000)
    rng = random.Random(seed)
    drawn_hall = rng.choice(sorted(HALLS))          # always drawn, so a seed gives the same guests in any hall
    hall = HALLS[args.hall or drawn_hall]()
    attending = args.attending if args.attending is not None else rng.randint(MIN_ATTENDING, MAX_ATTENDING)
    assert 100 <= attending <= TOTAL_SEATS, "attending must be between 100 and 500"

    guests, families, friend_groups = make_guests(rng, attending)
    elderly = pick_elderly(rng, families, attending)
    conflicts = pick_conflicts(rng, families)
    wheelchair = pick_wheelchair(rng, guests, elderly, conflicts)
    tables = build_tables(hall)

    threshold = hall["elderly_min_warmth"]
    warm = [t for t in tables if t["warmth_score"] >= threshold]
    warm_accessible = [t for t in warm if t["wheelchair_accessible"]]
    assert len(warm) >= 15 and len(warm_accessible) >= 6, "hall has too few warm tables"

    constraints = {
        "conflicts": conflicts,
        "elderly_min_warmth": threshold,
        "seats_lost_per_wheelchair": SEATS_LOST_PER_WHEELCHAIR,
        "families_stay_together": True,
    }
    late_rsvp = make_late_rsvp(rng, attending, len(wheelchair), len(guests) + 1)
    groom_friends = sum(len(m) for m in friend_groups.values() if m[0]["side"] == "groom")
    bride_friends = sum(len(m) for m in friend_groups.values() if m[0]["side"] == "bride")
    meta = {
        "seed": seed, "hall": hall["id"], "hall_name": hall["name"],
        "invited": INVITED, "attending": attending,
        "families": len(families), "friend_groups": len(friend_groups),
        "groom_friends": groom_friends, "bride_friends": bride_friends,
        "elderly": len(elderly), "wheelchair": len(wheelchair), "conflict_pairs": len(conflicts),
        "total_seats": TOTAL_SEATS, "spare_seats": TOTAL_SEATS - attending,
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

    write_csv("guests.csv", guests)
    write_csv("tables.csv", tables)
    write_json("floor_layout.json", {
        "hall": {"id": hall["id"], "name": hall["name"], "width": hall["width"],
                 "height": hall["height"], "unit": "meters"},
        "heaters": hall["heaters"], "doors": hall["doors"], "open_sides": hall["open_sides"],
        "features": hall["features"], "tables": tables,
    })
    write_json("constraints.json", constraints)
    write_json("late_rsvp.json", late_rsvp)
    write_json("meta.json", meta)

    fam_sizes = sorted({len(m) for m in families.values()})
    friend_sizes = sorted({len(m) for m in friend_groups.values()})
    print(f"RANDOM WEDDING GENERATED (seed {seed}; rerun with --seed {seed} to reproduce)")
    print(f"Hall {hall['id']}: {hall['name']} | warm tables (>= {threshold}): {len(warm)} of {len(tables)}")
    print(f"Invited {INVITED} | attending {attending} | seats {TOTAL_SEATS} (spare {TOTAL_SEATS - attending})")
    print(f"Families {len(families)} (sizes {fam_sizes[0]} to {fam_sizes[-1]}) | "
          f"friend groups {len(friend_groups)} (sizes {friend_sizes[0]} to {friend_sizes[-1]}; "
          f"groom side {groom_friends} friends, bride side {bride_friends})")
    print(f"Elderly {len(elderly)} | wheelchair {len(wheelchair)} | conflict pairs: "
          + ", ".join(f"{c['guest_a']}/{c['guest_b']}" for c in conflicts))
    print(f"Late RSVP: {late_rsvp['group_type']} of {len(late_rsvp['guests'])} ({late_rsvp['side']} side)")
    print(f"Files written to {args.out}")


if __name__ == "__main__":
    main()
