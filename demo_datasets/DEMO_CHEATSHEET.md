# AWS Hackathon 3-Minute Demo Dataset Cheatsheet

Every CSV in `demo_datasets/` is pre-validated to import with **0 skipped rows** and **0 errors** in **Event Registration Studio → Import Data → Send to Seating Engine**.

---

## 1. Wedding (`01_wedding_demo_50_guests.csv`)
- **Total:** **50 guests** across **14 units** (25 Bride Side + 25 Groom Side)
- **What to highlight on camera:**
  - **2 VIP couples (4 guests):** `Dr. Ananya & Vikram Nair`, `Justice Rajeshwari Rao` → Front Mandap view
  - **2 Wheelchair families (5 guests):** `Meenakshi Kulkarni` (2), `Harishankar Joshi` (3) → Accessible tables & clear step-free routes
  - **1 Keep-Apart conflict pair:** `Prakash Uncle` (4) ↔ `Mahesh Uncle` (4) → Separated into different tables (toggle **Keep Apart** lens to show red line)
  - **Priority 2 Mandap View:** Toggle **2D → 3D** to show tables oriented toward the front-centre Mandap

---

## 2. Office (`02_office_demo_30_attendees.csv`)
- **Total:** **30 corporate attendees** (1 MD, 2 Directors, 2 GMs, 2 VIPs, 3 Important Clients, 2 Partners, 3 Dept Heads, 4 Managers, 7 Employees, 4 Staff)
- **Deliberately has 0 Chairman** so you can perform the live **Late RSVP Chairman** demo:
  1. Import CSV → **Send to Seating Engine** → **Run Optimisation**
  2. Go to **Late RSVP / Reallocation**
  3. Add: **Name:** `Rajesh Kapoor` · **Category:** `Chairman (Front Row)` · **VIP:** Checked
  4. Click **Preview Reallocation** → shows `Not Assigned → Front Row` with minimal moves → click **Confirm Reallocation**

---

## 3. Concert (`03_concert_demo_30_tickets.csv`)
- **Total:** **30 tickets** across 3 sections (**10 Front**, **10 Middle**, **10 Rear**)
- **Payment Breakdown:**
  - **26 Paid** (confirmed seats automatically allocated to exact paid section)
  - **2 Partial** (`DEMO-C006 Tanvi Joshi`, `DEMO-C014 Devika Rao`) + **2 Unpaid** (`DEMO-C010 Riya Deshmukh`, `DEMO-C030 Simran Kaur`) = **4 Pending/Unpaid** (zero confirmed seats!)
- **What to highlight on camera:**
  - Go to **Seat Allocation** → click **2–4 open Front/Middle seats** to show live multi-seat booking & best-view guidance

---

## 4. Banquet (`04_banquet_demo_40_guests.csv`)
- **Total:** **40 guests** across **10 dining groups** (2 VIP couples, 3 Families incl. 1 Wheelchair Space, 2 Corporate Groups, 2 Friend Groups, 1 Individual pair)
- **What to highlight on camera:**
  - Packs compactly into **5 tables of 8** (**100% table packing**, **0 scattered empty seats**, **0 violations**)

---

## 5. AI Layout Builder Prompt (Scene 5)
Paste this exact prompt into **Layout Builder → AI Generate Layout**:
```text
0 tables, 250 chairs, 1 stage, 2 emergency exits
```
- Expected result: **Quality 100/100 (Excellent)**, **250 seats**, **0 overlaps**, **0 blocked exits** → click **Confirm Proposal** → toggle **2D → 3D**.
