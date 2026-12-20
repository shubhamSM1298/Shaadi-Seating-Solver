"""Generate four independent, realistic, validated Indian event seating datasets.

Outputs (written into ./datasets):
  1. wedding_guests.csv       (200 guests, family-based + mandap + conflicts + wheelchair)
  2. office_guests.csv        (160 attendees, strict hierarchy & VIP priority, NO elderly bias)
  3. concert_tickets.csv      (240 ticket holders, strict 3 payment-tier sections, NO heating/elderly)
  4. banquet_guests.csv       (180 guests, guest-category & group-based + meal preferences)
  5. seating_assignments.csv  (780 consolidated allocation rows across all 4 events)

Run:
  python datasets/generate_datasets.py
"""
import csv
import datetime
import os
import random

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
SEED = 2026

# Authentic diverse Indian names
FIRST_NAMES_MALE = [
    "Aarav", "Vivaan", "Aditya", "Rohan", "Arjun", "Siddharth", "Karan", "Vikram",
    "Rajesh", "Suresh", "Ramesh", "Mahesh", "Harish", "Girish", "Anil", "Sunil",
    "Prakash", "Deepak", "Manoj", "Sanjay", "Nikhil", "Varun", "Kunal", "Tarun",
    "Rakesh", "Ashok", "Mohan", "Dinesh", "Naveen", "Praveen", "Karthik", "Venu",
    "Raghu", "Srinivas", "Subhash", "Alok", "Gaurav", "Abhishek", "Pranav", "Dev",
    "Arvind", "Raghav", "Hemant", "Nitin", "Sachin", "Akash", "Pankaj", "Vivek",
    "Ajay", "Vijay", "Sandeep", "Yash", "Dhruv", "Ishaan", "Kabir", "Reyansh",
    "Shubham", "Harsh", "Mayank", "Ankur", "Parth", "Mihir", "Tejas", "Omkar",
    "Balaji", "Venkat", "Surya", "Ganesh", "Kishore", "Mohit", "Chetan", "Lalit",
]

FIRST_NAMES_FEMALE = [
    "Ananya", "Diya", "Isha", "Kavya", "Meera", "Neha", "Pooja", "Priya",
    "Riya", "Sneha", "Swati", "Tanvi", "Aarti", "Aditi", "Akshara", "Bhavna",
    "Chitra", "Deepika", "Divya", "Ekta", "Gauri", "Heena", "Indira", "Jaya",
    "Kiran", "Lakshmi", "Madhu", "Mala", "Nandini", "Nidhi", "Pallavi", "Radha",
    "Rashmi", "Rekha", "Ritu", "Sadhana", "Sakshi", "Sangeeta", "Sarika", "Seema",
    "Shalini", "Shruti", "Simran", "Smita", "Sonal", "Sudha", "Sunita", "Sushma",
    "Uma", "Usha", "Vaishali", "Vandana", "Vidya", "Zoya", "Aishwarya", "Archana",
    "Shreya", "Trisha", "Keerthi", "Harini", "Sowmya", "Anjali", "Gayatri", "Meenakshi",
]

SURNAMES = [
    "Sharma", "Verma", "Gupta", "Reddy", "Nair", "Iyer", "Patel", "Deshmukh",
    "Joshi", "Kulkarni", "Rao", "Kapoor", "Malhotra", "Mehta", "Menon", "Choudhary",
    "Agarwal", "Bansal", "Mukherjee", "Chatterjee", "Banerjee", "Singh", "Bhatia", "Sethi",
    "Khanna", "Chopra", "Sinha", "Mishra", "Tiwari", "Pandey", "Trivedi", "Jain",
    "Soni", "Shah", "Goyal", "Saxena", "Bhat", "Hegde", "Shetty", "Pillai",
]


def pick_name(rng, used, surname=None, gender=None):
    for _ in range(500):
        g = gender or rng.choice(["M", "F"])
        first = rng.choice(FIRST_NAMES_MALE if g == "M" else FIRST_NAMES_FEMALE)
        last = surname or rng.choice(SURNAMES)
        full = f"{first} {last}"
        if full not in used:
            used.add(full)
            return full, g
    raise RuntimeError("Ran out of unique names")


def write_csv(filename, fieldnames, rows):
    path = os.path.join(OUT_DIR, filename)
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(rows)
    return path


# ==============================================================================
# 1. WEDDING DATASET (Family-based, Mandap front-centre, conflicts, wheelchair)
# ==============================================================================
def build_wedding(rng):
    used_names = set()
    rows = []
    gid = 1
    TABLE_CAP = 10
    SEATS_LOST_WC = 2
    TOTAL_TABLES = 26
    tables = [f"T{i:02d}" for i in range(1, TOTAL_TABLES + 1)]
    accessible_tables = {"T01", "T02", "T03", "T04", "T07", "T08", "T11", "T12"}
    table_load = {t: 0 for t in tables}

    # Define rich wedding groups: exact headcount sums to 200
    family_specs = [
        # (family_id, family_name, side, size, vip, wc_count, conflict_group, is_friends)
        ("FAM-B01", "Iyer", "Bride", 6, True, 1, "", False),
        ("FAM-G01", "Malhotra", "Groom", 6, True, 1, "", False),
        ("FAM-B02", "Nair", "Bride", 5, True, 0, "", False),
        ("FAM-G02", "Kapoor", "Groom", 5, True, 0, "", False),
        ("FAM-B03", "Rao", "Bride", 5, False, 0, "CF-1", False),
        ("FAM-B04", "Reddy", "Bride", 5, False, 0, "CF-1", False),
        ("FAM-G03", "Sharma", "Groom", 5, False, 0, "CF-2", False),
        ("FAM-G04", "Verma", "Groom", 5, False, 0, "CF-2", False),
        ("FAM-B05", "Menon", "Bride", 4, False, 1, "", False),
        ("FAM-G05", "Khanna", "Groom", 4, False, 1, "", False),
        ("FAM-B06", "Patel", "Bride", 4, False, 0, "CF-3", False),
        ("FAM-G06", "Gupta", "Groom", 4, False, 0, "CF-3", False),
        ("FAM-B07", "Deshmukh", "Bride", 5, False, 0, "", False),
        ("FAM-G07", "Joshi", "Groom", 5, False, 0, "", False),
        ("FAM-B08", "Kulkarni", "Bride", 4, False, 0, "", False),
        ("FAM-G08", "Agarwal", "Groom", 4, False, 0, "", False),
        ("FAM-B09", "Mukherjee", "Bride", 5, False, 0, "", False),
        ("FAM-G09", "Bansal", "Groom", 5, False, 0, "", False),
        ("FAM-B10", "Chatterjee", "Bride", 4, False, 0, "", False),
        ("FAM-G10", "Choudhary", "Groom", 4, False, 0, "", False),
        ("FAM-B11", "Pillai", "Bride", 4, False, 0, "", False),
        ("FAM-G11", "Sethi", "Groom", 4, False, 0, "", False),
        ("FAM-B12", "Shetty", "Bride", 4, False, 0, "", False),
        ("FAM-G12", "Bhatia", "Groom", 4, False, 0, "", False),
        ("FAM-B13", "Hegde", "Bride", 4, False, 0, "", False),
        ("FAM-G13", "Chopra", "Groom", 4, False, 0, "", False),
        ("FAM-B14", "Bhat", "Bride", 3, False, 0, "", False),
        ("FAM-G14", "Sinha", "Groom", 3, False, 0, "", False),
        ("FAM-B15", "Trivedi", "Bride", 3, False, 0, "", False),
        ("FAM-G15", "Mishra", "Groom", 3, False, 0, "", False),
        ("FAM-B16", "Jain", "Bride", 3, False, 0, "", False),
        ("FAM-G16", "Saxena", "Groom", 3, False, 0, "", False),
        ("FAM-B17", "Shah", "Bride", 2, False, 0, "", False),
        ("FAM-G17", "Goyal", "Groom", 2, False, 0, "", False),
        ("FAM-B18", "Soni", "Bride", 2, False, 0, "", False),
        ("FAM-G18", "Pandey", "Groom", 2, False, 0, "", False),
        ("GRP-BF1", "Bride College Friends", "Bride", 6, False, 0, "", True),
        ("GRP-BF2", "Bride School Friends", "Bride", 5, False, 0, "", True),
        ("GRP-GF1", "Groom College Friends", "Groom", 6, False, 0, "", True),
        ("GRP-GF2", "Groom Office Colleagues", "Groom", 6, False, 0, "", True),
        ("GRP-BC1", "Bride Office Colleagues", "Bride", 5, False, 0, "", True),
        ("GRP-VIP1", "VIP Family Friends", "Groom", 4, True, 0, "", True),
        ("GRP-VIP2", "VIP Family Friends", "Bride", 4, True, 0, "", True),
        ("FAM-B19", "Tiwari", "Bride", 5, False, 0, "", False),
        ("FAM-G19", "Singh", "Groom", 5, False, 0, "", False),
        ("FAM-B20", "Nair Extended", "Bride", 5, False, 0, "", False),
        ("FAM-G20", "Malhotra Extended", "Groom", 5, False, 0, "", False),
    ]
    assert sum(s[3] for s in family_specs) == 200, sum(s[3] for s in family_specs)

    # Sort families: VIP & wheelchair families first so they get prime accessible front tables
    conflict_tables = {}
    ordered = sorted(family_specs, key=lambda s: (0 if s[4] else 1, 0 if s[5] else 1, 0 if s[6] else 1, 0 if not s[7] else 1))
    table_assign = {}

    for fid, fname, side, size, vip, wc, cf, is_fr in ordered:
        eff_size = size + wc * SEATS_LOST_WC
        candidates = [
            t for t in tables
            if table_load[t] + eff_size <= TABLE_CAP
            and (not wc or t in accessible_tables)
            and (not cf or t not in conflict_tables.get(cf, set()))
        ]
        # Prefer front tables for VIP/accessible, and keep same-side relatives grouped
        if side == "Bride":
            candidates.sort(key=lambda t: (int(t[1:]) % 2 == 1, int(t[1:])))
        else:
            candidates.sort(key=lambda t: (int(t[1:]) % 2 == 0, int(t[1:])))
        chosen = candidates[0]
        table_assign[fid] = chosen
        table_load[chosen] += eff_size
        if cf:
            conflict_tables.setdefault(cf, set()).add(chosen)

    rel_pool_fam = ["Grandfather", "Grandmother", "Parent", "Parent", "Spouse", "Child", "Uncle", "Aunt", "Cousin"]
    for fid, fname, side, size, vip, wc, cf, is_fr in family_specs:
        surname = None if is_fr else fname.split()[0]
        tbl = table_assign[fid]
        for idx in range(size):
            if is_fr:
                rel = "Colleague" if "Colleague" in fname else ("VIP Guest" if vip else "Friend")
                age = rng.randint(23, 42)
                gender = None
            elif idx == 0 and (vip or wc or size >= 5):
                rel = "Grandfather"
                age = rng.randint(68, 82)
                gender = "M"
            elif idx == 1 and size >= 5:
                rel = "Grandmother"
                age = rng.randint(65, 79)
                gender = "F"
            elif idx == size - 1 and size >= 4:
                rel = "Child"
                age = rng.randint(5, 16)
                gender = None
            elif idx in (0, 1):
                rel = "Parent" if size >= 3 else "Couple"
                age = rng.randint(32, 56)
                gender = "M" if idx == 0 else "F"
            else:
                rel = rng.choice(["Uncle", "Aunt", "Cousin", "Relative"])
                age = rng.randint(21, 60)
                gender = "M" if rel == "Uncle" else ("F" if rel == "Aunt" else None)

            name, _ = pick_name(rng, used_names, surname=surname, gender=gender)
            is_wc = idx == 0 and wc > 0
            # Assign conflict label only to the 1 key conflicting adult per family
            cf_tag = cf if (cf and idx == (2 if size >= 3 else 0)) else ""
            prio = "1 - Highest" if (vip or rel in ("Grandfather", "Grandmother")) else ("2 - High" if is_wc else ("3 - Standard" if not is_fr else "4 - General"))

            rows.append({
                "Guest ID": f"W{gid:03d}",
                "Guest Name": name,
                "Family ID": fid,
                "Family Name": fname,
                "Relationship": rel,
                "Bride/Groom Side": side,
                "Age": age,
                "VIP Status": "Yes" if vip else "No",
                "Wheelchair Requirement": "Yes" if is_wc else "No",
                "Conflict Group": cf_tag,
                "Assigned Table": tbl,
                "Seating Priority": prio,
            })
            gid += 1

    # Strict validations
    assert len({r["Guest ID"] for r in rows}) == len(rows)
    assert max(table_load.values()) <= TABLE_CAP
    # Confirm every conflict group spans strictly distinct tables
    for cf in ("CF-1", "CF-2", "CF-3"):
        cf_tbls = [r["Assigned Table"] for r in rows if r["Conflict Group"] == cf]
        assert len(cf_tbls) == len(set(cf_tbls)), f"Conflict {cf} violated: {cf_tbls}"

    fields = [
        "Guest ID", "Guest Name", "Family ID", "Family Name", "Relationship",
        "Bride/Groom Side", "Age", "VIP Status", "Wheelchair Requirement",
        "Conflict Group", "Assigned Table", "Seating Priority",
    ]
    write_csv("wedding_guests.csv", fields, rows)
    return rows


# ==============================================================================
# 2. OFFICE DATASET (Hierarchy & VIP-based ONLY, ZERO elderly prioritization!)
# ==============================================================================
def build_office(rng):
    used_names = set()
    rows = []

    departments = ["Engineering", "Product", "Finance", "Operations", "Sales", "HR", "Legal", "Design"]
    specs = (
        [("Chairman", "Executive Office", "Yes", 1, "Executive Leadership")] * 1
        + [("Managing Director", "Executive Office", "Yes", 2, "Executive Leadership")] * 1
        + [("Director", d, "Yes", 3, "Senior Management") for d in ["Engineering", "Product", "Finance", "Operations"]]
        + [("VIP Guest", "External", "Yes", 3, "External VIP")] * 8
        + [("General Manager", d, "Yes", 4, "Senior Management") for d in ["Engineering", "Sales", "Operations", "Finance", "HR", "Design"]]
        + [("Senior Manager", departments[i % len(departments)], "No", 5, "Management") for i in range(18)]
        + [("Staff Engineer", "Engineering", "No", 6, "Employee") for _ in range(18)]
        + [("Software Engineer", "Engineering", "No", 6, "Employee") for _ in range(22)]
        + [("Product Manager", "Product", "No", 6, "Employee") for _ in range(14)]
        + [("Financial Analyst", "Finance", "No", 6, "Employee") for _ in range(14)]
        + [("Operations Lead", "Operations", "No", 6, "Employee") for _ in range(14)]
        + [("Account Executive", "Sales", "No", 6, "Employee") for _ in range(14)]
        + [("HR Specialist", "HR", "No", 6, "Employee") for _ in range(10)]
        + [("Legal Counsel", "Legal", "No", 6, "Employee") for _ in range(6)]
        + [("Product Designer", "Design", "No", 6, "Employee") for _ in range(10)]
    )
    assert len(specs) == 160, len(specs)

    # Sort strictly by priority, then department for neat seating blocks
    # Keep Chairman -> Row A center seat!
    seats_per_row = 20
    row_letters = "ABCDEFGH"

    # Build seat list in priority order (Row A center outward, then B..H)
    ordered_seats = []
    for r_idx, rl in enumerate(row_letters):
        if r_idx == 0:
            # Front row: center outward for maximum prestige
            seat_nums = sorted(range(1, seats_per_row + 1), key=lambda s: abs(s - 10.5))
            section = "Executive Front Row"
        elif r_idx == 1:
            seat_nums = sorted(range(1, seats_per_row + 1), key=lambda s: abs(s - 10.5))
            section = "Leadership & VIP Reserved"
        elif r_idx == 2:
            seat_nums = list(range(1, seats_per_row + 1))
            section = "Management Block"
        else:
            seat_nums = list(range(1, seats_per_row + 1))
            section = "Department Seating"
        for sn in seat_nums:
            ordered_seats.append((f"{rl}{sn:02d}", section))

    for i, (desig, dept, vip, prio, cat) in enumerate(specs):
        name, _ = pick_name(rng, used_names)
        seat, _ = ordered_seats[i]
        # Assign seating section strictly by role/hierarchy tier
        if cat == "External VIP":
            section = "VIP Reserved"
        elif prio in (1, 2, 3, 4):
            section = "Executive Front Row"
        elif prio == 5:
            section = "Management Block"
        else:
            section = "Department Seating"
        rows.append({
            "Employee ID": f"EMP{i + 1:03d}",
            "Employee Name": name,
            "Designation": desig,
            "Department": dept,
            "VIP Status": vip,
            "Priority Level": prio,
            "Guest Category": cat,
            "Assigned Seat": seat,
            "Seating Section": section,
        })

    assert len({r["Employee ID"] for r in rows}) == len(rows)
    assert len({r["Assigned Seat"] for r in rows}) == len(rows)
    assert rows[0]["Designation"] == "Chairman" and rows[0]["Assigned Seat"] in ("A10", "A11")

    fields = [
        "Employee ID", "Employee Name", "Designation", "Department",
        "VIP Status", "Priority Level", "Guest Category", "Assigned Seat", "Seating Section",
    ]
    write_csv("office_guests.csv", fields, rows)
    return rows


# ==============================================================================
# 3. CONCERT DATASET (Strict Payment-Tier ONLY, NO elderly, NO heating/warmth!)
# ==============================================================================
def build_concert(rng):
    used_names = set()
    rows = []

    sections = [
        ("High Payment", "Section 1 - High Payment", "S1", 60, [4500, 5000, 5500, 6000]),
        ("Medium Payment", "Section 2 - Medium Payment", "S2", 90, [2200, 2500, 2800, 3200]),
        ("Low Payment", "Section 3 - Low Payment", "S3", 90, [900, 1100, 1250, 1400]),
    ]

    start_date = datetime.date(2026, 10, 15)
    tid = 1
    for cat, sec_name, prefix, count, prices in sections:
        for s_num in range(1, count + 1):
            name, _ = pick_name(rng, used_names)
            amount = rng.choice(prices)
            booking = (start_date + datetime.timedelta(days=rng.randint(0, 62))).isoformat()
            rows.append({
                "Ticket ID": f"TKT{tid:04d}",
                "Guest Name": name,
                "Ticket Category": cat,
                "Amount Paid": amount,
                "Payment Status": "Paid",
                "Booking Date": booking,
                "Seat Number": f"{prefix}-{s_num:03d}",
                "Assigned Section": sec_name,
            })
            tid += 1

    # Strict validation: exactly 3 sections, 100% matching payment category, no duplicate seats
    assert len({r["Ticket ID"] for r in rows}) == 240
    assert len({r["Seat Number"] for r in rows}) == 240
    assert len({r["Assigned Section"] for r in rows}) == 3
    for r in rows:
        if r["Ticket Category"] == "High Payment":
            assert r["Assigned Section"] == "Section 1 - High Payment" and r["Amount Paid"] >= 4500
        elif r["Ticket Category"] == "Medium Payment":
            assert r["Assigned Section"] == "Section 2 - Medium Payment" and 2200 <= r["Amount Paid"] <= 3200
        else:
            assert r["Assigned Section"] == "Section 3 - Low Payment" and r["Amount Paid"] <= 1400

    fields = [
        "Ticket ID", "Guest Name", "Ticket Category", "Amount Paid",
        "Payment Status", "Booking Date", "Seat Number", "Assigned Section",
    ]
    write_csv("concert_tickets.csv", fields, rows)
    return rows


# ==============================================================================
# 4. BANQUET DATASET (Guest-category & group-based + meal preferences)
# ==============================================================================
def build_banquet(rng):
    used_names = set()
    rows = []

    TABLE_CAP = 10
    group_specs = [
        # (group_id, family_id, category, vip, size, meal_pref, priority, special_note)
        ("BQ-CG1", "FB-001", "Chief Guest", "Yes", 4, "Vegetarian", "1 - Highest", "Front table near stage"),
        ("BQ-VIP1", "FB-002", "VIP Guest", "Yes", 5, "Non-Vegetarian", "1 - Highest", ""),
        ("BQ-VIP2", "FB-003", "VIP Guest", "Yes", 4, "Jain Vegetarian", "1 - Highest", "No onion/garlic"),
        ("BQ-VIP3", "", "VIP Guest", "Yes", 5, "Vegetarian", "1 - Highest", ""),
        ("BQ-FAM1", "FB-004", "Family Member", "No", 6, "Vegetarian", "2 - High", "Wheelchair access"),
        ("BQ-FAM2", "FB-005", "Family Member", "No", 5, "Vegetarian", "2 - High", "High chair"),
        ("BQ-FAM3", "FB-006", "Family Member", "No", 5, "Non-Vegetarian", "2 - High", ""),
        ("BQ-FAM4", "FB-007", "Family Member", "No", 6, "Non-Vegetarian", "2 - High", ""),
        ("BQ-FAM5", "FB-008", "Family Member", "No", 4, "Jain Vegetarian", "2 - High", "No onion/garlic"),
        ("BQ-FAM6", "FB-009", "Family Member", "No", 5, "Vegetarian", "2 - High", "Diabetic-friendly meal"),
        ("BQ-FAM7", "FB-010", "Family Member", "No", 4, "Non-Vegetarian", "2 - High", ""),
        ("BQ-CORP1", "", "Corporate Guest", "Yes", 6, "Vegetarian", "2 - High", ""),
        ("BQ-CORP2", "", "Corporate Guest", "No", 6, "Non-Vegetarian", "3 - Standard", ""),
        ("BQ-CORP3", "", "Corporate Guest", "No", 6, "Vegetarian", "3 - Standard", "Nut allergy"),
        ("BQ-CORP4", "", "Corporate Guest", "No", 5, "Non-Vegetarian", "3 - Standard", ""),
        ("BQ-CORP5", "", "Corporate Guest", "No", 5, "Vegan", "3 - Standard", "Dairy-free"),
        ("BQ-FR1", "", "Friend", "No", 6, "Non-Vegetarian", "3 - Standard", ""),
        ("BQ-FR2", "", "Friend", "No", 5, "Vegetarian", "3 - Standard", ""),
        ("BQ-FR3", "", "Friend", "No", 6, "Non-Vegetarian", "3 - Standard", ""),
        ("BQ-FR4", "", "Friend", "No", 5, "Vegetarian", "3 - Standard", ""),
        ("BQ-FR5", "", "Friend", "No", 4, "Vegetarian", "3 - Standard", ""),
        ("BQ-FR6", "", "Friend", "No", 5, "Non-Vegetarian", "3 - Standard", ""),
        ("BQ-GEN1", "", "General Guest", "No", 6, "Vegetarian", "4 - General", ""),
        ("BQ-GEN2", "", "General Guest", "No", 6, "Non-Vegetarian", "4 - General", ""),
        ("BQ-GEN3", "", "General Guest", "No", 5, "Vegetarian", "4 - General", ""),
        ("BQ-GEN4", "", "General Guest", "No", 6, "Non-Vegetarian", "4 - General", ""),
        ("BQ-GEN5", "", "General Guest", "No", 5, "Vegetarian", "4 - General", ""),
        ("BQ-GEN6", "", "General Guest", "No", 5, "Non-Vegetarian", "4 - General", ""),
        ("BQ-GEN7", "", "General Guest", "No", 6, "Vegetarian", "4 - General", ""),
        ("BQ-GEN8", "", "General Guest", "No", 5, "Non-Vegetarian", "4 - General", ""),
        ("BQ-GEN9", "", "General Guest", "No", 6, "Vegetarian", "4 - General", ""),
        ("BQ-GEN10", "", "General Guest", "No", 6, "Non-Vegetarian", "4 - General", ""),
        ("BQ-GEN11", "", "General Guest", "No", 6, "Vegetarian", "4 - General", ""),
        ("BQ-GEN12", "", "General Guest", "No", 6, "Non-Vegetarian", "4 - General", ""),
    ]
    assert sum(g[4] for g in group_specs) == 180, sum(g[4] for g in group_specs)

    # Reserve BT01..BT03 strictly for Chief Guest / VIP groups; BT04..BT25 for everyone else
    vip_tables = [f"BT{i:02d}" for i in range(1, 4)]
    regular_tables = [f"BT{i:02d}" for i in range(4, 26)]
    tables = vip_tables + regular_tables
    t_load = {t: 0 for t in tables}
    t_meal = {}

    gid = 1
    for grp_id, fam_id, cat, vip, size, meal, prio, note in group_specs:
        pool = vip_tables if cat in ("Chief Guest", "VIP Guest") else regular_tables
        # Prefer table with matching meal preference and enough room
        candidates = [t for t in pool if t_load[t] + size <= TABLE_CAP]
        candidates.sort(key=lambda t: (0 if t_meal.get(t) == meal else (1 if t not in t_meal else 2), int(t[2:])))
        chosen = candidates[0]
        t_load[chosen] += size
        t_meal.setdefault(chosen, meal)

        surname = None
        for idx in range(size):
            name, _ = pick_name(rng, used_names, surname=surname)
            if fam_id and idx == 0:
                surname = name.split()[-1]
            # Apply special requirement realistically to 1 guest in the group
            req = note if (note and idx == 0) else ""
            rows.append({
                "Guest ID": f"BQ{gid:03d}",
                "Guest Name": name,
                "Group ID": grp_id,
                "Family ID": fam_id,
                "Guest Category": cat,
                "VIP Status": vip,
                "Meal Preference": meal,
                "Table Number": chosen,
                "Seating Priority": prio,
                "Special Requirements": req,
            })
            gid += 1

    assert len({r["Guest ID"] for r in rows}) == 180
    assert max(t_load.values()) <= TABLE_CAP

    fields = [
        "Guest ID", "Guest Name", "Group ID", "Family ID", "Guest Category",
        "VIP Status", "Meal Preference", "Table Number", "Seating Priority", "Special Requirements",
    ]
    write_csv("banquet_guests.csv", fields, rows)
    return rows


# ==============================================================================
# 5. CONSOLIDATED SEATING ASSIGNMENTS
# ==============================================================================
def build_consolidated(wedding, office, concert, banquet):
    rows = []
    for r in wedding:
        rows.append({
            "Event Type": "Wedding",
            "Record ID": r["Guest ID"],
            "Name": r["Guest Name"],
            "Group / Dept / Category": f"{r['Family ID']} ({r['Bride/Groom Side']})",
            "Priority / Tier": r["Seating Priority"],
            "Assigned Location": r["Assigned Table"],
            "Section / Zone": f"{r['Bride/Groom Side']} Wing (Mandap-facing)",
            "Constraint Notes": "; ".join(x for x in [
                "VIP" if r["VIP Status"] == "Yes" else "",
                "Wheelchair" if r["Wheelchair Requirement"] == "Yes" else "",
                f"Conflict {r['Conflict Group']}" if r["Conflict Group"] else "",
            ] if x) or "Family grouped",
        })
    for r in office:
        rows.append({
            "Event Type": "Office",
            "Record ID": r["Employee ID"],
            "Name": r["Employee Name"],
            "Group / Dept / Category": f"{r['Department']} · {r['Designation']}",
            "Priority / Tier": f"Priority {r['Priority Level']}",
            "Assigned Location": r["Assigned Seat"],
            "Section / Zone": r["Seating Section"],
            "Constraint Notes": "VIP reserved" if r["VIP Status"] == "Yes" else "Hierarchy & department",
        })
    for r in concert:
        rows.append({
            "Event Type": "Concert",
            "Record ID": r["Ticket ID"],
            "Name": r["Guest Name"],
            "Group / Dept / Category": f"{r['Ticket Category']} (Rs {r['Amount Paid']})",
            "Priority / Tier": r["Ticket Category"],
            "Assigned Location": r["Seat Number"],
            "Section / Zone": r["Assigned Section"],
            "Constraint Notes": "Strict payment-tier match",
        })
    for r in banquet:
        rows.append({
            "Event Type": "Banquet",
            "Record ID": r["Guest ID"],
            "Name": r["Guest Name"],
            "Group / Dept / Category": f"{r['Guest Category']} · {r['Group ID']}",
            "Priority / Tier": r["Seating Priority"],
            "Assigned Location": r["Table Number"],
            "Section / Zone": r["Meal Preference"],
            "Constraint Notes": r["Special Requirements"] or "Group & meal matched",
        })

    fields = [
        "Event Type", "Record ID", "Name", "Group / Dept / Category",
        "Priority / Tier", "Assigned Location", "Section / Zone", "Constraint Notes",
    ]
    write_csv("seating_assignments.csv", fields, rows)
    return rows


def main():
    rng = random.Random(SEED)
    w = build_wedding(rng)
    o = build_office(rng)
    c = build_concert(rng)
    b = build_banquet(rng)
    all_rows = build_consolidated(w, o, c, b)
    print(f"Generated datasets in {OUT_DIR}:")
    print(f"  wedding_guests.csv      : {len(w)} rows (unique IDs, conflicts apart, wheelchair ok)")
    print(f"  office_guests.csv       : {len(o)} rows (unique seats, Chairman A10/A11, NO elderly bias)")
    print(f"  concert_tickets.csv     : {len(c)} rows (3 strict payment sections, NO heating/elderly)")
    print(f"  banquet_guests.csv      : {len(b)} rows (meal-matched groups, VIP front tables)")
    print(f"  seating_assignments.csv : {len(all_rows)} rows (consolidated)")


if __name__ == "__main__":
    main()
