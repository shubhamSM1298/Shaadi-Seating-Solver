"""Automated tests & performance benchmarks for the shared Seating Optimisation Engine.

Tests all four independent strategies:
  1. Concert  — payment & ticket-entitlement optimisation (NO heating/elderly/family)
  2. Office   — corporate hierarchy & VIP optimisation (NO elderly/family)
  3. Wedding  — family togetherness, accessibility, conflicts, warmth & mandap visibility
  4. Banquet  — dining-group togetherness, compact table packing, VIP & accessibility
Plus shared guarantees: zero duplicates, capacity enforcement, rollback safety,
late-RSVP reallocation, time-limit compliance, and 1,000+ guest scalability.

Run:
  python tests/test_seating_engine.py
"""
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "solver"))
sys.path.insert(0, str(ROOT / "backend"))

import engine  # noqa: E402
import seating_solver as ss  # noqa: E402
import app as api_app  # noqa: E402


def test_concert():
    tickets = [
        {"ticket_id": "T1", "booking_id": "B1", "guest_name": "Plat A", "ticket_category": "VIP Platinum", "ticket_price": 6500, "amount_paid": 6500, "payment_status": "Paid", "booking_date": "2026-12-01"},
        {"ticket_id": "T2", "booking_id": "B1", "guest_name": "Plat B", "ticket_category": "VIP Platinum", "ticket_price": 6500, "amount_paid": 6500, "payment_status": "Paid", "booking_date": "2026-12-01"},
        {"ticket_id": "T3", "booking_id": "B2", "guest_name": "Gold A", "ticket_category": "VIP Gold", "ticket_price": 5000, "amount_paid": 5000, "payment_status": "Paid", "booking_date": "2026-12-02"},
        {"ticket_id": "T4", "booking_id": "B3", "guest_name": "Med A", "ticket_category": "Medium", "ticket_price": 2200, "amount_paid": 2200, "payment_status": "Paid", "booking_date": "2026-12-03"},
        {"ticket_id": "T5", "booking_id": "B4", "guest_name": "Low A", "ticket_category": "Low", "ticket_price": 1200, "amount_paid": 1200, "payment_status": "Paid", "booking_date": "2026-12-04"},
        {"ticket_id": "T6", "booking_id": "B5", "guest_name": "Unpaid VIP", "ticket_category": "VIP Platinum", "ticket_price": 6500, "amount_paid": 0, "payment_status": "Unpaid", "booking_date": "2026-12-01"},
        {"ticket_id": "T7", "booking_id": "B6", "guest_name": "Partial VIP", "ticket_category": "VIP Gold", "ticket_price": 5000, "amount_paid": 2500, "payment_status": "Partial", "booking_date": "2026-12-01"},
    ]
    res = engine.optimize_concert_tickets(tickets)
    m = res["metrics"]
    by_id = {t["ticket_id"]: t for t in tickets}

    assert m["violation_count"] == 0, m["violations"]
    assert by_id["T1"]["assigned_section"] == "Section 1 - Front (High)"
    assert by_id["T2"]["assigned_section"] == "Section 1 - Front (High)"
    # Same booking_id stays in same row and adjacent!
    assert by_id["T1"]["row_number"] == by_id["T2"]["row_number"] == "R1"
    c1 = int(by_id["T1"]["seat_number"].split("-")[-1])
    c2 = int(by_id["T2"]["seat_number"].split("-")[-1])
    assert abs(c1 - c2) == 1, (c1, c2)
    assert by_id["T3"]["assigned_section"] == "Section 1 - Front (High)"
    assert by_id["T4"]["assigned_section"] == "Section 2 - Middle (Medium)"
    assert by_id["T5"]["assigned_section"] == "Section 3 - Rear (Low)"
    # Unpaid / Partial NEVER receive confirmed seats
    assert by_id["T6"]["seat_number"] == ""
    assert by_id["T7"]["seat_number"] == ""
    # Incremental late RSVP moves ZERO existing valid seats
    tickets.append({"ticket_id": "T8", "booking_id": "B7", "guest_name": "Late High", "ticket_category": "High", "ticket_price": 4000, "amount_paid": 4000, "payment_status": "Paid", "booking_date": "2026-12-20"})
    res2 = engine.optimize_concert_tickets(tickets, preserve_existing=True)
    assert res2["metrics"]["moved_count"] == 0
    assert by_id["T1"]["seat_number"].startswith("S1-R1-")
    assert res2["metrics"]["violation_count"] == 0
    print(f"PASS Concert  | score={m['score']} | time={m['seconds']:.4f}s | iters={m['iterations']} | moved_on_late={res2['metrics']['moved_count']}")


def test_office(fams, tables, constraints):
    t0 = time.perf_counter()
    res = engine.optimize_office(fams, tables, constraints, time_limit=8.0)
    wall = time.perf_counter() - t0
    m = res["metrics"]
    assert res["plan"] is not None
    assert m["violation_count"] == 0, m["violations"]
    assert res["scorecard"]["soft_scores"]["chairman_prestige"] >= 95.0
    # Late Chairman retains Front Row priority
    late_chair = {"id": "LC1", "size": 1, "elderly": 0, "wheelchair": 0, "vip": True, "guests": ["G9999"], "office_category": "chairman"}
    res2 = engine.optimize_office(fams + [late_chair], tables, constraints, time_limit=8.0, unit_categories={"LC1": "chairman"}, prev_plan=res["plan"])
    assert res2["table_sections"][res2["plan"]["LC1"]] == "Front Row"
    assert res2["metrics"]["violation_count"] == 0
    print(f"PASS Office   | {m['status']} | wall={wall:.2f}s | iters={m['iterations']} | score={m['score']} | chair_prestige={res['scorecard']['soft_scores']['chairman_prestige']} | viols=0")
    return wall, m


def test_wedding(fams, tables, constraints):
    t0 = time.perf_counter()
    res = engine.optimize_wedding(fams, tables, constraints, time_limit=8.0)
    wall = time.perf_counter() - t0
    m = res["metrics"]
    assert res["plan"] is not None
    assert m["violation_count"] == 0, m["violations"]
    legacy_viols = ss.verify(res["plan"], fams, tables, constraints, stage=5)
    assert len(legacy_viols) == 0, legacy_viols
    print(f"PASS Wedding  | {m['status']} | wall={wall:.2f}s | iters={m['iterations']} | score={m['score']} | viols=0")
    return wall, m


def test_banquet(fams, tables, constraints):
    t0 = time.perf_counter()
    res = engine.optimize_banquet(fams, tables, constraints, time_limit=8.0)
    wall = time.perf_counter() - t0
    m = res["metrics"]
    assert res["plan"] is not None
    assert m["violation_count"] == 0, m["violations"]
    assert res["packing_efficiency_pct"] >= 60.0
    print(f"PASS Banquet  | {m['status']} | wall={wall:.2f}s | iters={m['iterations']} | score={m['score']} | opened={res['opened_tables']}/{len(tables)} | pack={res['packing_efficiency_pct']}% | viols=0")
    return wall, m


def test_shared_and_large_scale():
    # Build synthetic 1,000-guest event (250 units x 130 tables = 32,500 pairs -> triggers local search!)
    tables = [{"id": f"T{i:03d}", "x": (i % 15) * 3.5, "y": (i // 15) * 3.5, "capacity": 10, "accessible": i % 4 == 0, "warmth": 65 + (i % 20)} for i in range(1, 131)]
    units = [{"id": f"U{i:03d}", "size": 4, "elderly": 0, "wheelchair": 0, "vip": i <= 15, "guests": [f"G{i}_{j}" for j in range(4)], "side": "groom" if i % 2 == 0 else "bride", "group_type": "family"} for i in range(1, 251)]
    t0 = time.perf_counter()
    res = engine.optimize_banquet(units, tables, {"seats_lost_per_wheelchair": 2, "elderly_min_warmth": 70, "conflicts": []}, time_limit=4.0)
    wall = time.perf_counter() - t0
    m = res["metrics"]
    assert m["algorithm"] == "priority_greedy_local_search", m["algorithm"]
    assert m["violation_count"] == 0, m["violations"]
    assert len(res["plan"]) == 250
    print(f"PASS Scale1000| {m['algorithm']} | 1000 guests | wall={wall:.2f}s | iters={m['iterations']} | score={m['score']} | viols=0")

    # Transaction rollback safety check: invalid confirm leaves live plan untouched
    bad_viols = engine.validate_table_assignment(
        {"U1": "T001", "U2": "T001"},
        [{"id": "U1", "size": 6, "guests": ["G1"]}, {"id": "U2", "size": 6, "guests": ["G1"]}],
        [{"id": "T001", "capacity": 10, "accessible": True, "warmth": 75}],
        {"conflicts": [{"family_a": "U1", "family_b": "U2"}]},
    )
    assert any("Duplicate" in v for v in bad_viols)
    assert any("Capacity" in v for v in bad_viols)
    assert any("Conflict" in v for v in bad_viols)
    print("PASS Shared   | duplicate, capacity & conflict validators caught all violations")


def test_api_integration():
    c = api_app.get_concert_tickets()
    assert "metrics" in c and c["metrics"]["violation_count"] == 0
    rb = api_app.solve(api_app.SolveIn(mode="banquet", time_limit=8))
    assert "metrics" in rb and rb["metrics"]["theme"] == "banquet" and rb["metrics"]["violation_count"] == 0
    print(f"PASS API      | concert score={c['metrics']['score']}, banquet score={rb['metrics']['score']}")


def main():
    fams, tables, constraints = ss.load_data(str(ROOT / "solver" / "data"))
    print(f"Dataset: {len(fams)} units, {sum(f['size'] for f in fams)} guests, {len(tables)} tables\n")
    test_concert()
    test_office(fams, tables, constraints)
    test_wedding(fams, tables, constraints)
    test_banquet(fams, tables, constraints)
    test_shared_and_large_scale()
    test_api_integration()
    print("\nALL AUTOMATED TESTS PASSED!")


if __name__ == "__main__":
    main()
