# Event Seating Datasets

Four independent, reproducible, validated Indian sample datasets generated for **Event Seating Studio** (`Wedding`, `Office`, `Concert`, `Banquet`), plus a consolidated `seating_assignments.csv` file. Each event uses its own separate allocation logic and schema—rules are never mixed across events.

## Files Overview

| File | Rows | Columns | Allocation Logic | Special Exclusions |
| :--- | ---: | ---: | :--- | :--- |
| `wedding_guests.csv` | 200 | 12 | Family-based grouping, front-centre mandap facing, conflict separation, wheelchair accessibility | — |
| `office_guests.csv` | 160 | 9 | Organisational hierarchy & VIP priority (`Chairman` → `MD` → `Directors` / `External VIPs` → `GMs` → `Senior Managers` → `Employees`) | No elderly/age-based prioritisation |
| `concert_tickets.csv` | 240 | 8 | Strict 3-section ticket payment-tier allocation (`High` / `Medium` / `Low`) | No elderly prioritisation; no heating, warmth, or temperature logic |
| `banquet_guests.csv` | 180 | 10 | Guest-category (`Chief Guest` / `VIP` / `Family` / `Corporate` / `Friend` / `General`), group cohesion, & meal preferences | — |
| `seating_assignments.csv` | 780 | 8 | Consolidated cross-event view (`200 + 160 + 240 + 180`) | — |
| `generate_datasets.py` | — | — | Deterministic generator script (`SEED = 2026`) with built-in assertions | — |

## Reproduction

```bash
python datasets/generate_datasets.py
```

### Quick Load with Pandas

```python
import pandas as pd

wedding = pd.read_csv("datasets/wedding_guests.csv")
office = pd.read_csv("datasets/office_guests.csv")
concert = pd.read_csv("datasets/concert_tickets.csv")
banquet = pd.read_csv("datasets/banquet_guests.csv")
consolidated = pd.read_csv("datasets/seating_assignments.csv")
```

---

## 1. Wedding Dataset (`wedding_guests.csv`)

- **Rows:** 200 unique guests across 47 families/friend/colleague groups (`Bride`: 102, `Groom`: 98)
- **Tables used:** 24 round tables (`T01`–`T24`, capacity 10; 2 wheelchair clearance seats deducted per wheelchair user; max effective load = `10`)
- **VIPs:** 30 · **Wheelchair users:** 4 (placed on accessible front tables `T01`–`T04`, `T07`–`T08`, `T11`–`T12`)
- **Conflict pairs (all strictly separated across different tables):**
  - `CF-1`: `W025` Parth Rao (`T06`) vs `W030` Sanjay Reddy (`T10`)
  - `CF-2`: `W035` Abhishek Sharma (`T05`) vs `W040` Omkar Verma (`T09`)
  - `CF-3`: `W053` Nikhil Patel (`T06`) vs `W057` Vijay Gupta (`T05`)
- **Optional/blank values:** `Conflict Group` is blank for the 194 guests with no conflict.

### Fields

| Column | Description |
| :--- | :--- |
| `Guest ID` | Unique identifier (`W001`–`W200`) |
| `Guest Name` | Unique realistic Indian full name |
| `Family ID` | Family/group identifier (e.g., `FAM-B01`, `GRP-GF1`) |
| `Family Name` | Family surname or group label |
| `Relationship` | `Grandfather`, `Grandmother`, `Parent`, `Couple`, `Child`, `Uncle`, `Aunt`, `Cousin`, `Relative`, `Friend`, `Colleague`, or `VIP Guest` |
| `Bride/Groom Side` | `Bride` or `Groom` |
| `Age` | Guest age in years |
| `VIP Status` | `Yes` or `No` |
| `Wheelchair Requirement` | `Yes` or `No` |
| `Conflict Group` | `CF-1`, `CF-2`, `CF-3`, or blank if none |
| `Assigned Table` | Assigned round table (`T01`–`T24`, Bride even wing / Groom odd wing facing front-centre mandap) |
| `Seating Priority` | `1 - Highest`, `2 - High`, `3 - Standard`, or `4 - General` |

### Sample Records

| Guest ID | Guest Name | Family ID | Family Name | Relationship | Bride/Groom Side | Age | VIP Status | Wheelchair Requirement | Conflict Group | Assigned Table | Seating Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | ---: | :--- | :--- | :--- | :--- | :--- |
| W001 | Arvind Iyer | FAM-B01 | Iyer | Grandfather | Bride | 69 | Yes | Yes | | T02 | 1 - Highest |
| W002 | Aditi Iyer | FAM-B01 | Iyer | Grandmother | Bride | 73 | Yes | No | | T02 | 1 - Highest |
| W003 | Zoya Iyer | FAM-B01 | Iyer | Aunt | Bride | 59 | Yes | No | | T02 | 1 - Highest |
| W004 | Pallavi Iyer | FAM-B01 | Iyer | Relative | Bride | 58 | Yes | No | | T02 | 1 - Highest |

### Seating Rules

1. Keep every family/group together on the same table (`0` split families).
2. Place the mandap at the front-centre of the hall; orient Bride wing (even tables) and Groom wing (odd tables) to face it.
3. Strictly separate guests sharing a `Conflict Group`.
4. Place wheelchair users on accessible tables while keeping capacity ≤ 10 including wheelchair clearance.

---

## 2. Office Dataset (`office_guests.csv`)

- **Rows:** 160 unique attendees seated in rows `A`–`H` (20 unique seats per row, `A01`–`H20`)
- **VIPs:** 20 (`Chairman`, `Managing Director`, 4 `Directors`, 8 `External VIPs`, 6 `General Managers`)
- **Sections:**
  - `Executive Front Row`: 12 seats (`Chairman` at `A10`, `MD` at `A11`, 4 `Directors` at `A08`/`A09`/`A12`/`A13`, 6 `GMs`)
  - `VIP Reserved`: 8 seats (external VIP guests in Row `A`)
  - `Management Block`: 18 seats (`Senior Managers`)
  - `Department Seating`: 122 seats (`Engineering`, `Product`, `Finance`, `Operations`, `Sales`, `HR`, `Legal`, `Design`)
- **Zero elderly bias:** No age, elderly, wheelchair, or heating fields are included.

### Fields

| Column | Description |
| :--- | :--- |
| `Employee ID` | Unique identifier (`EMP001`–`EMP160`) |
| `Employee Name` | Unique realistic Indian full name |
| `Designation` | Corporate title (`Chairman`, `Managing Director`, `Director`, `General Manager`, `Senior Manager`, `VIP Guest`, or department role) |
| `Department` | Organisational department (`Executive Office`, `External`, `Engineering`, `Product`, `Finance`, `Operations`, `Sales`, `HR`, `Legal`, `Design`) |
| `VIP Status` | `Yes` or `No` |
| `Priority Level` | Numeric hierarchy rank (`1` = Chairman highest through `6` = Employee) |
| `Guest Category` | `Executive Leadership`, `Senior Management`, `External VIP`, `Management`, or `Employee` |
| `Assigned Seat` | Unique seat code (`A01`–`H20`) |
| `Seating Section` | `Executive Front Row`, `VIP Reserved`, `Management Block`, or `Department Seating` |

### Sample Records

| Employee ID | Employee Name | Designation | Department | VIP Status | Priority Level | Guest Category | Assigned Seat | Seating Section |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| EMP001 | Girish Verma | Chairman | Executive Office | Yes | 1 | Executive Leadership | A10 | Executive Front Row |
| EMP002 | Zoya Gupta | Managing Director | Executive Office | Yes | 2 | Executive Leadership | A11 | Executive Front Row |
| EMP003 | Chetan Soni | Director | Engineering | Yes | 3 | Senior Management | A09 | Executive Front Row |
| EMP004 | Parth Singh | Director | Product | Yes | 3 | Senior Management | A12 | Executive Front Row |

### Seating Rules

1. `Chairman` receives the single highest-priority centre front-row seat (`A10`), followed by `Managing Director` (`A11`).
2. `Directors`, `External VIPs`, and `General Managers` occupy the remaining front-row/VIP-reserved seats (`Row A`).
3. `Senior Managers` sit in `Management Block`; remaining employees are grouped in `Department Seating`.
4. Strictly one unique seat per person; zero elderly-based prioritisation.

---

## 3. Concert Dataset (`concert_tickets.csv`)

- **Rows:** 240 unique paid ticket holders (`Payment Status = Paid` for all rows)
- **Sections (exactly 3, strictly payment-tier matched):**

| Assigned Section | Ticket Category | Tickets | Price Range (₹) | Total Revenue (₹) | Seats |
| :--- | :--- | ---: | :---: | ---: | :--- |
| `Section 1 - High Payment` | `High Payment` | 60 | 4,500 – 6,000 | 312,000 | `S1-001`–`S1-060` |
| `Section 2 - Medium Payment` | `Medium Payment` | 90 | 2,200 – 3,200 | 232,700 | `S2-001`–`S2-090` |
| `Section 3 - Low Payment` | `Low Payment` | 90 | 900 – 1,400 | 108,050 | `S3-001`–`S3-090` |

- **Exclusions verified:** Zero heating, warmth, temperature, age, elderly, wheelchair, or comfort columns or values appear anywhere in headers or records.

### Fields

| Column | Description |
| :--- | :--- |
| `Ticket ID` | Unique identifier (`TKT0001`–`TKT0240`) |
| `Guest Name` | Unique realistic Indian full name |
| `Ticket Category` | `High Payment`, `Medium Payment`, or `Low Payment` |
| `Amount Paid` | Paid ticket price in INR (`₹`) |
| `Payment Status` | `Paid` |
| `Booking Date` | ISO booking date (`2026-10-15` to `2026-12-16`) |
| `Seat Number` | Unique seat code (`S1-001`–`S1-060`, `S2-001`–`S2-090`, `S3-001`–`S3-090`) |
| `Assigned Section` | `Section 1 - High Payment`, `Section 2 - Medium Payment`, or `Section 3 - Low Payment` |

### Sample Records

| Ticket ID | Guest Name | Ticket Category | Amount Paid | Payment Status | Booking Date | Seat Number | Assigned Section |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| TKT0001 | Mohit Iyer | High Payment | 4500 | Paid | 2026-10-22 | S1-001 | Section 1 - High Payment |
| TKT0002 | Sandeep Deshmukh | High Payment | 6000 | Paid | 2026-11-22 | S1-002 | Section 1 - High Payment |
| TKT0061 | Ashok Goyal | Medium Payment | 2200 | Paid | 2026-10-16 | S2-001 | Section 2 - Medium Payment |
| TKT0151 | Pankaj Chatterjee | Low Payment | 1100 | Paid | 2026-11-02 | S3-001 | Section 3 - Low Payment |

### Seating Rules

1. Seating depends exclusively on `Amount Paid` and `Ticket Category`.
2. Higher-paying tiers are strictly placed closer to the stage (`Section 1` closest, `Section 2` middle, `Section 3` farthest).
3. Ticket categories are never mixed across sections; no elderly or heating/warmth logic is used.

---

## 4. Banquet Dataset (`banquet_guests.csv`)

- **Rows:** 180 unique guests across 34 groups (`Chief Guest`: 4, `VIP Guest`: 14, `Family Member`: 35, `Corporate Guest`: 28, `Friend`: 31, `General Guest`: 68)
- **Tables used:** 25 round tables (`BT01`–`BT25`, capacity 10, max load = `10`)
- **Reserved VIP/Chief Guest front tables:**
  - `BT01`: 9 guests (`Chief Guest` + `VIP Guest`, Vegetarian)
  - `BT02`: 5 guests (`VIP Guest`, Non-Vegetarian)
  - `BT03`: 4 guests (`VIP Guest`, Jain Vegetarian)
- **Meal preferences:** `Vegetarian` (85), `Non-Vegetarian` (82), `Jain Vegetarian` (8), `Vegan` (5) — **24 of 25 tables** are 100% single-meal pure.
- **Optional/blank values:** `Family ID` is blank for non-family guests (132 rows); `Special Requirements` is populated on 8 representative rows (`Front table near stage`, `No onion/garlic`, `Wheelchair access`, `High chair`, `Diabetic-friendly meal`, `Nut allergy`, `Dairy-free`).

### Fields

| Column | Description |
| :--- | :--- |
| `Guest ID` | Unique identifier (`BQ001`–`BQ180`) |
| `Guest Name` | Unique realistic Indian full name |
| `Group ID` | Group identifier (`BQ-CG1`, `BQ-VIP1`–`3`, `BQ-FAM1`–`7`, `BQ-CORP1`–`5`, `BQ-FR1`–`6`, `BQ-GEN1`–`12`) |
| `Family ID` | Family ID (`FB-001`–`FB-010`) where applicable; blank otherwise |
| `Guest Category` | `Chief Guest`, `VIP Guest`, `Family Member`, `Corporate Guest`, `Friend`, or `General Guest` |
| `VIP Status` | `Yes` or `No` |
| `Meal Preference` | `Vegetarian`, `Non-Vegetarian`, `Jain Vegetarian`, or `Vegan` |
| `Table Number` | Assigned table (`BT01`–`BT25`) |
| `Seating Priority` | `1 - Highest`, `2 - High`, `3 - Standard`, or `4 - General` |
| `Special Requirements` | Optional dietary or accessibility notes |

### Sample Records

| Guest ID | Guest Name | Group ID | Family ID | Guest Category | VIP Status | Meal Preference | Table Number | Seating Priority | Special Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BQ001 | Sunita Mukherjee | BQ-CG1 | FB-001 | Chief Guest | Yes | Vegetarian | BT01 | 1 - Highest | Front table near stage |
| BQ002 | Dhruv Mukherjee | BQ-CG1 | FB-001 | Chief Guest | Yes | Vegetarian | BT01 | 1 - Highest | |
| BQ003 | Priya Mukherjee | BQ-CG1 | FB-001 | Chief Guest | Yes | Vegetarian | BT01 | 1 - Highest | |
| BQ004 | Smita Mukherjee | BQ-CG1 | FB-001 | Chief Guest | Yes | Vegetarian | BT01 | 1 - Highest | |

### Seating Rules

1. Reserve front tables (`BT01`–`BT03`) exclusively for `Chief Guest` and `VIP Guest` groups.
2. Keep every family and group intact on the same table (`0` split groups).
3. Group tables by matching `Meal Preference` to simplify buffet/service flow while avoiding overcrowding (≤ 10 per table).

---

## 5. Consolidated Output (`seating_assignments.csv`)

Combines all four event allocations into a single 780-row table with unified columns: `Event Type`, `Record ID`, `Name`, `Group / Dept / Category`, `Priority / Tier`, `Assigned Location`, `Section / Zone`, `Constraint Notes`.

### Sample Records (1 per event)

| Event Type | Record ID | Name | Group / Dept / Category | Priority / Tier | Assigned Location | Section / Zone | Constraint Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Wedding | W001 | Arvind Iyer | FAM-B01 (Bride) | 1 - Highest | T02 | Bride Wing (Mandap-facing) | VIP; Wheelchair |
| Office | EMP001 | Girish Verma | Executive Office · Chairman | Priority 1 | A10 | Executive Front Row | VIP reserved |
| Concert | TKT0001 | Mohit Iyer | High Payment (Rs 4500) | High Payment | S1-001 | Section 1 - High Payment | Strict payment-tier match |
| Banquet | BQ001 | Sunita Mukherjee | Chief Guest · BQ-CG1 | 1 - Highest | BT01 | Vegetarian | Front table near stage |

---

## Validation Summary

All checks passed on the generated files:

- Unique IDs, unique names, and unique seat assignments across every dataset (`0` duplicates).
- `seating_assignments.csv` contains exactly `780` unique `(Event Type, Record ID)` rows.
- Wedding: `0` split families, all 3 conflict groups (`CF-1`, `CF-2`, `CF-3`) strictly separated, all 4 wheelchair users on accessible tables, max effective table load `10/10`.
- Office: `Chairman` at `A10`, `MD` at `A11`, all 20 executives/VIPs in Row `A`, `0` age/elderly/heating fields.
- Concert: exactly 3 sections, `100%` payment-category ↔ section match, `100%` `Paid`, `0` heating/warmth/temperature/elderly tokens.
- Banquet: `0` split groups, `BT01`–`BT03` strictly Chief Guest & VIP, `24/25` single-meal pure tables, max table load `10/10`.
