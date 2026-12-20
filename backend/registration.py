"""Dynamic Event Registration backend module for Wedding, Office, Concert, and Banquet.

Supports:
  - Theme-independent default categories, group builders, and custom fields
  - Full customisation: add/remove/rename categories & custom fields, 8 field types,
    mandatory/optional, default values, dropdown/radio options, category priority
  - Reusable saved registration templates
  - Automatic guest count & expected revenue calculations (non-negative, capacity warnings)
  - Guest/Family/Employee/Customer/Ticket CRUD with unique IDs & duplicate checks
  - Bulk CSV import (Excel-compatible UTF-8 CSV)
  - Explicit sync handoff into the seating optimisation engine (never assigns seats silently!)
"""
import copy
import csv
import io
import time
from typing import Any, Dict, List, Optional, Tuple

SUPPORTED_FIELD_TYPES = {
    "text", "number", "dropdown", "radio", "checkbox", "date", "phone", "email",
}


def _f(fid: str, label: str, ftype: str = "text", required: bool = False,
       default: Any = "", options: Optional[List[str]] = None) -> Dict[str, Any]:
    return {
        "id": fid,
        "label": label,
        "type": ftype,
        "required": required,
        "default": default,
        "options": options or [],
    }


def _cat(cid: str, label: str, count: int = 0, priority: int = 3,
         price: Optional[int] = None, note: str = "") -> Dict[str, Any]:
    out: Dict[str, Any] = {
        "id": cid,
        "label": label,
        "count": count,
        "priority": priority,
        "note": note,
    }
    if price is not None:
        out["price"] = price
    return out


DEFAULT_REG_CONFIGS: Dict[str, Dict[str, Any]] = {
    "wedding": {
        "event_name": "Royal Winter Wedding",
        "event_theme": "wedding",
        "event_date": "2026-12-20",
        "venue_name": "Mandap Hall",
        "venue_capacity": 400,
        "expected_guests": 200,
        "categories": [
            _cat("family", "Families", 0, 1, note="Members entered in family builder"),
            _cat("relatives", "Relatives", 24, 2),
            _cat("friends", "Friends", 30, 3),
            _cat("vip", "VIP Guests", 12, 1),
            _cat("elderly", "Elderly Guests", 14, 1),
            _cat("wheelchair", "Wheelchair Users", 4, 1),
        ],
        "groups": [
            {"id": "FAM-1", "name": "Family 1 (Bride Side)", "category_id": "family", "side": "Bride", "members": 5},
            {"id": "FAM-2", "name": "Family 2 (Groom Side)", "category_id": "family", "side": "Groom", "members": 4},
            {"id": "FAM-3", "name": "Family 3 (Bride Side)", "category_id": "family", "side": "Bride", "members": 8},
        ],
        "custom_fields": [
            _f("side", "Bride Side / Groom Side", "radio", True, "Bride", ["Bride", "Groom"]),
            _f("relationship", "Relationship", "dropdown", False, "Relative",
               ["Grandparent", "Parent", "Couple", "Child", "Uncle", "Aunt", "Cousin", "Relative", "Friend", "VIP"]),
            _f("contact", "Contact Number", "phone", False, ""),
            _f("accessibility", "Accessibility Requirements", "dropdown", False, "None",
               ["None", "Wheelchair Space", "Step-Free Access", "Elderly Warm Seating"]),
            _f("seating_pref", "Seating Preferences", "text", False, ""),
            _f("conflict_guest", "Guests Who Should Not Sit Together", "text", False, ""),
        ],
    },
    "office": {
        "event_name": "Annual Leadership Summit",
        "event_theme": "office",
        "event_date": "2026-12-20",
        "venue_name": "Corporate Auditorium",
        "venue_capacity": 350,
        "expected_guests": 180,
        "categories": [
            _cat("chairman", "Chairman", 1, 1),
            _cat("md", "Managing Directors (MD)", 1, 1),
            _cat("director", "Directors", 4, 1),
            _cat("gm", "General Managers (GM)", 6, 1),
            _cat("vip_guest", "VIP Guests", 8, 1),
            _cat("senior_mgmt", "Senior Management", 12, 2),
            _cat("important_client", "Important Customers / Clients", 14, 2),
            _cat("business_partner", "Business Partners", 10, 2),
            _cat("dept_head", "Department Heads", 8, 2),
            _cat("manager", "Managers", 18, 3),
            _cat("employee", "Employees", 60, 4),
            _cat("staff", "Staff Members", 24, 4),
            _cat("other_corporate", "Other Corporate Guests", 14, 4),
        ],
        "groups": [],
        "custom_fields": [
            _f("designation", "Designation", "text", True, ""),
            _f("department", "Department", "dropdown", False, "Engineering",
               ["Executive Office", "Engineering", "Product", "Finance", "Operations", "Sales", "HR", "Legal", "External"]),
            _f("organisation", "Organisation", "text", False, ""),
            _f("vip_status", "VIP Status", "checkbox", False, False),
            _f("customer_category", "Customer Category", "dropdown", False, "None",
               ["None", "Key Account", "Enterprise Client", "Strategic Partner", "Board Advisor"]),
            _f("contact", "Email ID", "email", False, ""),
            _f("rsvp_status", "RSVP Status", "radio", True, "Confirmed", ["Confirmed", "Late RSVP", "Pending"]),
        ],
    },
    "concert": {
        "event_name": "Winter Live Concert",
        "event_theme": "concert",
        "event_date": "2026-12-20",
        "venue_name": "Main Concert Arena",
        "venue_capacity": 178,
        "expected_guests": 140,
        "categories": [
            _cat("VIP Platinum", "VIP Platinum", 14, 1, price=6500, note="Section 1 - Front"),
            _cat("VIP Gold", "VIP Gold", 14, 1, price=5000, note="Section 1 - Front"),
            _cat("High", "High-Payment", 14, 1, price=4000, note="Section 1 - Front"),
            _cat("Premium", "Medium-Payment (Premium)", 28, 2, price=3200, note="Section 2 - Middle"),
            _cat("Medium", "Medium-Payment", 28, 2, price=2200, note="Section 2 - Middle"),
            _cat("Low", "Low-Payment", 42, 3, price=1200, note="Section 3 - Rear"),
        ],
        "groups": [],
        "custom_fields": [
            _f("ticket_id", "Ticket ID", "text", False, ""),
            _f("ticket_price", "Ticket Price (₹)", "number", True, 2200),
            _f("amount_paid", "Amount Paid (₹)", "number", True, 2200),
            _f("payment_status", "Payment Status", "dropdown", True, "Paid",
               ["Paid", "Partial", "Unpaid", "Cancelled", "Refunded"]),
            _f("booking_date", "Booking Date", "date", True, "2026-12-20"),
            _f("contact", "Contact Information", "phone", False, ""),
        ],
    },
    "banquet": {
        "event_name": "Grand Annual Banquet",
        "event_theme": "banquet",
        "event_date": "2026-12-20",
        "venue_name": "Banquet Pavilion",
        "venue_capacity": 300,
        "expected_guests": 160,
        "categories": [
            _cat("families", "Families", 0, 2, note="Members entered in group builder"),
            _cat("corporate_groups", "Corporate Groups", 0, 2, note="Members entered in group builder"),
            _cat("vip", "VIP Guests", 16, 1),
            _cat("individual", "Individual Guests", 24, 3),
            _cat("friends_relatives", "Friends & Relatives", 36, 3),
        ],
        "groups": [
            {"id": "GRP-1", "name": "Family Group 1", "category_id": "families", "side": "", "members": 6},
            {"id": "GRP-2", "name": "Corporate Table A", "category_id": "corporate_groups", "side": "", "members": 8},
        ],
        "custom_fields": [
            _f("group_name", "Group Name", "text", False, ""),
            _f("group_type", "Group Type", "dropdown", False, "Family",
               ["Family", "Corporate Group", "VIP", "Friends", "Individual"]),
            _f("contact", "Contact Information", "phone", False, ""),
            _f("dietary", "Dietary Preferences", "dropdown", False, "Vegetarian",
               ["Vegetarian", "Non-Vegetarian", "Jain Vegetarian", "Vegan"]),
            _f("accessibility", "Accessibility Requirements", "dropdown", False, "None",
               ["None", "Wheelchair Space", "High Chair", "Step-Free Access"]),
            _f("seating_pref", "Seating Preferences", "text", False, ""),
            _f("conflict_guest", "Guests Who Should Not Sit Together", "text", False, ""),
        ],
    },
}


def normalize_theme(theme: str) -> str:
    t = (theme or "wedding").strip().lower()
    if t == "corporate":
        return "office"
    if t == "festive":
        return "banquet"
    if t not in DEFAULT_REG_CONFIGS:
        raise ValueError(f"Unsupported event theme '{theme}'")
    return t


def ensure_reg_store(store_obj: Any) -> Dict[str, Any]:
    if not getattr(store_obj, "registration", None):
        store_obj.registration = {
            "configs": copy.deepcopy(DEFAULT_REG_CONFIGS),
            "guests": {k: [] for k in DEFAULT_REG_CONFIGS},
            "templates": [],
        }
    reg = store_obj.registration
    reg.setdefault("configs", {})
    reg.setdefault("guests", {})
    reg.setdefault("templates", [])
    for k, default_cfg in DEFAULT_REG_CONFIGS.items():
        reg["configs"].setdefault(k, copy.deepcopy(default_cfg))
        reg["guests"].setdefault(k, [])
    # Cleanly consolidate legacy Bride-Side / Groom-Side wedding categories into single "Families"
    w_cfg = reg["configs"].get("wedding")
    if w_cfg and isinstance(w_cfg.get("categories"), list):
        legacy_ids = {"bride_family", "groom_family"}
        if any(c.get("id") in legacy_ids for c in w_cfg["categories"]):
            has_family = any(c.get("id") == "family" for c in w_cfg["categories"])
            legacy_sum = sum(int(c.get("count", 0) or 0) for c in w_cfg["categories"] if c.get("id") in legacy_ids)
            next_cats = [c for c in w_cfg["categories"] if c.get("id") not in legacy_ids]
            if not has_family:
                next_cats.insert(0, _cat("family", "Families", legacy_sum, 1, note="Members entered in family builder"))
            w_cfg["categories"] = next_cats
            for grp in w_cfg.get("groups", []):
                if grp.get("category_id") in legacy_ids:
                    grp["category_id"] = "family"
    # Rename Office "Contact Information" field label to "Email ID" for already-saved configs
    o_cfg = reg["configs"].get("office")
    if o_cfg and isinstance(o_cfg.get("custom_fields"), list):
        for fld in o_cfg["custom_fields"]:
            if fld.get("id") == "contact" and fld.get("label") == "Contact Information":
                fld["label"] = "Email ID"
                fld["type"] = "email"
    return reg


def validate_config(cfg: Dict[str, Any], theme: str) -> Tuple[Optional[Dict[str, Any]], List[str]]:
    errors: List[str] = []
    cap = int(cfg.get("venue_capacity", 0) or 0)
    expected = int(cfg.get("expected_guests", 0) or 0)
    if cap < 0:
        errors.append("Venue capacity cannot be negative.")
    if expected < 0:
        errors.append("Expected guests cannot be negative.")

    categories = cfg.get("categories", [])
    if not categories:
        errors.append("At least one registration category is required.")
    seen_cids = set()
    clean_cats = []
    for c in categories:
        cid = str(c.get("id", "")).strip()
        lbl = str(c.get("label", "")).strip()
        cnt = int(c.get("count", 0) or 0)
        if not cid or not lbl:
            errors.append("Every category must have a label.")
            continue
        if cid in seen_cids:
            errors.append(f"Duplicate category ID '{cid}'.")
            continue
        if cnt < 0:
            errors.append(f"Quantity for category '{lbl}' cannot be negative.")
        seen_cids.add(cid)
        entry: Dict[str, Any] = {
            "id": cid,
            "label": lbl,
            "count": max(0, cnt),
            "priority": max(1, min(5, int(c.get("priority", 3) or 3))),
            "note": str(c.get("note", "")),
        }
        if theme == "concert" or c.get("price") is not None:
            price = int(c.get("price", 0) or 0)
            if price < 0:
                errors.append(f"Ticket price for '{lbl}' cannot be negative.")
            entry["price"] = max(0, price)
        clean_cats.append(entry)

    clean_groups = []
    for g in cfg.get("groups", []):
        members = int(g.get("members", 0) or 0)
        if members < 0:
            errors.append(f"Member count for group '{g.get('name', '')}' cannot be negative.")
        clean_groups.append({
            "id": str(g.get("id") or f"GRP-{len(clean_groups) + 1}"),
            "name": str(g.get("name") or f"Group {len(clean_groups) + 1}").strip(),
            "category_id": str(g.get("category_id") or (clean_cats[0]["id"] if clean_cats else "")),
            "side": str(g.get("side", "")),
            "members": max(0, members),
        })

    clean_fields = []
    seen_fids = set()
    for fld in cfg.get("custom_fields", []):
        fid = str(fld.get("id", "")).strip()
        lbl = str(fld.get("label", "")).strip()
        ft = str(fld.get("type", "text")).strip().lower()
        if not fid or not lbl:
            errors.append("Every custom field must have a label.")
            continue
        if fid in seen_fids:
            errors.append(f"Duplicate custom field '{fid}'.")
            continue
        if ft not in SUPPORTED_FIELD_TYPES:
            errors.append(f"Unsupported field type '{ft}' for '{lbl}'.")
            continue
        seen_fids.add(fid)
        opts = [str(o).strip() for o in (fld.get("options") or []) if str(o).strip()]
        clean_fields.append({
            "id": fid,
            "label": lbl,
            "type": ft,
            "required": bool(fld.get("required", False)),
            "default": fld.get("default", ""),
            "options": opts,
        })

    if errors:
        return None, errors
    return {
        "event_name": str(cfg.get("event_name") or DEFAULT_REG_CONFIGS[theme]["event_name"]).strip(),
        "event_theme": theme,
        "event_date": str(cfg.get("event_date") or "2026-12-20").strip(),
        "venue_name": str(cfg.get("venue_name") or DEFAULT_REG_CONFIGS[theme]["venue_name"]).strip(),
        "venue_capacity": cap,
        "expected_guests": expected,
        "categories": clean_cats,
        "groups": clean_groups,
        "custom_fields": clean_fields,
    }, []


def compute_registration_summary(
    cfg: Dict[str, Any],
    guests: List[Dict[str, Any]],
    theme: str,
) -> Dict[str, Any]:
    cat_counts: Dict[str, int] = {c["id"]: 0 for c in cfg["categories"]}
    # Planned totals from Step 3 (category quantities + group member counts)
    planned_cat_counts: Dict[str, int] = {c["id"]: int(c.get("count", 0)) for c in cfg["categories"]}
    group_total = 0
    for g in cfg.get("groups", []):
        m = int(g.get("members", 0))
        group_total += m
        cid = g.get("category_id")
        if cid in planned_cat_counts:
            planned_cat_counts[cid] += m

    planned_total = sum(planned_cat_counts.values())
    expected_revenue = 0
    if theme == "concert":
        for c in cfg["categories"]:
            expected_revenue += planned_cat_counts.get(c["id"], 0) * int(c.get("price", 0) or 0)

    # Actual registered guests
    registered_total = 0
    pending_count = 0
    registered_revenue = 0
    for gst in guests:
        sz = max(1, int(gst.get("members", 1) or 1))
        registered_total += sz
        cid = gst.get("category_id")
        cat_counts[cid] = cat_counts.get(cid, 0) + sz
        cv = gst.get("custom_values") or {}
        if str(gst.get("rsvp_status", "")).lower() == "pending" or str(cv.get("payment_status", "")).lower() in ("unpaid", "partial"):
            pending_count += 1
        if theme == "concert":
            if str(cv.get("payment_status", "")).lower() == "paid":
                registered_revenue += int(cv.get("amount_paid", 0) or 0)

    cap = int(cfg.get("venue_capacity", 0) or 0)
    expected = max(int(cfg.get("expected_guests", 0) or 0), planned_total)
    remaining = cap - max(registered_total, 0)
    over_capacity = (planned_total > cap > 0) or (registered_total > cap > 0)

    return {
        "total_expected": expected,
        "planned_total": planned_total,
        "group_total": group_total,
        "total_registered": registered_total,
        "venue_capacity": cap,
        "remaining_capacity": remaining,
        "pending_count": pending_count,
        "over_capacity": over_capacity,
        "planned_category_counts": planned_cat_counts,
        "registered_category_counts": cat_counts,
        "expected_revenue": expected_revenue,
        "registered_revenue": registered_revenue,
    }


def make_guest_id(theme: str, guests: List[Dict[str, Any]]) -> str:
    prefix = {"wedding": "WR", "office": "OR", "concert": "CR", "banquet": "BR"}[theme]
    nums = []
    for g in guests:
        gid = str(g.get("guest_id", ""))
        if gid.startswith(prefix) and gid[len(prefix):].isdigit():
            nums.append(int(gid[len(prefix):]))
    return f"{prefix}{(max(nums) + 1) if nums else 1:04d}"


def validate_guest_entry(
    cfg: Dict[str, Any],
    payload: Dict[str, Any],
    existing: List[Dict[str, Any]],
    theme: str,
    editing_id: Optional[str] = None,
) -> Tuple[Optional[Dict[str, Any]], List[str]]:
    errors: List[str] = []
    name = str(payload.get("name", "")).strip()
    if not name:
        errors.append("Guest / Group name is required.")
    members = int(payload.get("members", 1) or 1)
    if members < 1:
        errors.append("Member count must be at least 1.")

    valid_cats = {c["id"]: c for c in cfg["categories"]}
    cid = str(payload.get("category_id") or "").strip()
    if cid not in valid_cats:
        errors.append("Please select a valid registration category.")

    # Duplicate check (same name + category + group_name)
    grp_name = str(payload.get("group_name", "")).strip()
    for g in existing:
        if editing_id and g.get("guest_id") == editing_id:
            continue
        if (
            g.get("name", "").strip().lower() == name.lower()
            and g.get("category_id") == cid
            and g.get("group_name", "").strip().lower() == grp_name.lower()
        ):
            errors.append(f"Duplicate registration detected for '{name}' in {valid_cats.get(cid, {}).get('label', cid)}.")
            break

    cv = dict(payload.get("custom_values") or {})
    for fld in cfg["custom_fields"]:
        fid = fld["id"]
        val = cv.get(fid)
        if (val is None or val == "") and fld.get("default") not in (None, ""):
            val = fld["default"]
            cv[fid] = val
        if fld.get("required") and (val is None or str(val).strip() == ""):
            errors.append(f"Required field '{fld['label']}' is missing.")
        if fld["type"] == "number" and val not in (None, ""):
            try:
                if float(val) < 0:
                    errors.append(f"'{fld['label']}' cannot be negative.")
            except (TypeError, ValueError):
                errors.append(f"'{fld['label']}' must be a valid number.")

    if theme == "concert":
        # Strict payment integrity check
        price = int(cv.get("ticket_price", valid_cats.get(cid, {}).get("price", 0)) or 0)
        paid = int(cv.get("amount_paid", 0) or 0)
        status = str(cv.get("payment_status") or "Unpaid")
        if status == "Paid" and paid < price:
            status = "Partial" if paid > 0 else "Unpaid"
        elif status == "Unpaid":
            paid = 0
        cv["ticket_price"] = price
        cv["amount_paid"] = paid
        cv["payment_status"] = status

    if errors:
        return None, errors

    return {
        "guest_id": editing_id or make_guest_id(theme, existing),
        "name": name,
        "category_id": cid,
        "category_label": valid_cats[cid]["label"],
        "group_name": grp_name,
        "members": members,
        "rsvp_status": str(payload.get("rsvp_status") or cv.get("rsvp_status") or "Confirmed"),
        "custom_values": cv,
        "seat_assigned": None,  # NEVER assign seats silently during registration!
        "created": time.strftime("%Y-%m-%dT%H:%M:%S"),
    }, []


def parse_bulk_csv(
    csv_text: str,
    cfg: Dict[str, Any],
    existing: List[Dict[str, Any]],
    theme: str,
) -> Dict[str, Any]:
    reader = csv.DictReader(io.StringIO(csv_text.strip()))
    if not reader.fieldnames:
        return {"imported": 0, "skipped": 0, "errors": ["CSV file is empty or missing header row."], "added": []}

    label_to_id = {c["label"].lower(): c["id"] for c in cfg["categories"]}
    label_to_id.update({c["id"].lower(): c["id"] for c in cfg["categories"]})
    default_cid = cfg["categories"][0]["id"] if cfg["categories"] else ""
    working = list(existing)
    added: List[Dict[str, Any]] = []
    errors: List[str] = []

    for row_num, raw in enumerate(reader, start=2):
        # Normalise common header names
        row = {str(k).strip().lower(): (v or "").strip() for k, v in raw.items() if k}
        name = row.get("name") or row.get("guest name") or row.get("employee name") or row.get("guest_name") or ""
        raw_cat = row.get("category") or row.get("ticket category") or row.get("designation") or row.get("category_id") or ""
        cid = label_to_id.get(raw_cat.lower(), default_cid)
        try:
            members = int(row.get("members") or row.get("size") or row.get("count") or 1)
        except ValueError:
            errors.append(f"Row {row_num}: invalid member count.")
            continue
        grp = row.get("group") or row.get("group name") or row.get("family name") or row.get("family_name") or ""
        rsvp = row.get("rsvp status") or row.get("rsvp_status") or "Confirmed"

        cv: Dict[str, Any] = {}
        for fld in cfg["custom_fields"]:
            val = row.get(fld["id"].lower()) or row.get(fld["label"].lower())
            if val is not None and val != "":
                cv[fld["id"]] = val
        if theme == "concert":
            if row.get("ticket price") or row.get("amount paid") or row.get("payment status"):
                cv.setdefault("ticket_price", row.get("ticket price") or row.get("amount paid") or 0)
                cv.setdefault("amount_paid", row.get("amount paid") or 0)
                cv.setdefault("payment_status", row.get("payment status") or "Unpaid")

        entry, errs = validate_guest_entry(
            cfg,
            {"name": name, "category_id": cid, "group_name": grp, "members": members, "rsvp_status": rsvp, "custom_values": cv},
            working,
            theme,
        )
        if errs:
            errors.append(f"Row {row_num}: {'; '.join(errs)}")
            continue
        working.append(entry)
        added.append(entry)

    return {"imported": len(added), "skipped": len(errors), "errors": errors, "added": added}
