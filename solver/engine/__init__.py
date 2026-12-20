"""Unified Seating Optimisation Engine — 1 shared core + 4 independent theme strategies.

Strategies:
  - concert : Payment & ticket-entitlement optimisation (3 sections, NO heating/elderly/family)
  - office  : Corporate hierarchy & VIP optimisation (14 categories, 4 sections, NO elderly/family)
  - wedding : Family togetherness, mandap visibility, accessibility, warmth & conflict separation
  - banquet : Dining-group togetherness, table utilisation (compact packing), VIP & accessibility
"""
from typing import Any, Dict, List, Optional

from .banquet import BANQUET_WEIGHTS, optimize_banquet
from .base import (
    ScoreWeights,
    SeatingMetrics,
    compute_total_score,
    precompute_table_metrics,
    validate_table_assignment,
)
from .concert import (
    CONCERT_CATEGORIES,
    CONCERT_WEIGHTS,
    DEFAULT_SECTION_LAYOUT,
    optimize_concert_tickets,
    precompute_concert_seat_pools,
)
from .office import (
    OFFICE_RANKS,
    OFFICE_WEIGHTS,
    assign_office_hierarchy,
    office_table_sections,
    optimize_office,
)
from .wedding import WEDDING_WEIGHTS, optimize_wedding

STRATEGY_REGISTRY = {
    "concert": {"weights": CONCERT_WEIGHTS, "fn": optimize_concert_tickets},
    "office":  {"weights": OFFICE_WEIGHTS,  "fn": optimize_office},
    "wedding": {"weights": WEDDING_WEIGHTS, "fn": optimize_wedding},
    "banquet": {"weights": BANQUET_WEIGHTS, "fn": optimize_banquet},
}


def get_strategy(theme: str) -> Dict[str, Any]:
    key = (theme or "wedding").lower()
    if key == "corporate":
        key = "office"
    elif key == "festive":
        key = "banquet"
    if key not in STRATEGY_REGISTRY:
        raise ValueError(f"Unknown seating strategy '{theme}'")
    return STRATEGY_REGISTRY[key]


def optimize_table_event(
    theme: str,
    units: List[Dict[str, Any]],
    tables: List[Dict[str, Any]],
    constraints: Dict[str, Any],
    *,
    time_limit: float = 8.0,
    prev_plan: Optional[Dict[str, str]] = None,
    unit_categories: Optional[Dict[str, str]] = None,
) -> Dict[str, Any]:
    """Dispatch table-based optimisation strictly to the requested theme's independent strategy."""
    key = (theme or "wedding").lower()
    if key == "corporate":
        key = "office"
    elif key == "festive":
        key = "banquet"
    if key == "office":
        return optimize_office(
            units, tables, constraints,
            time_limit=time_limit, unit_categories=unit_categories, prev_plan=prev_plan,
        )
    if key == "banquet":
        return optimize_banquet(
            units, tables, constraints,
            time_limit=time_limit, prev_plan=prev_plan,
        )
    return optimize_wedding(
        units, tables, constraints,
        time_limit=time_limit, prev_plan=prev_plan,
    )


__all__ = [
    "BANQUET_WEIGHTS",
    "CONCERT_CATEGORIES",
    "CONCERT_WEIGHTS",
    "DEFAULT_SECTION_LAYOUT",
    "OFFICE_RANKS",
    "OFFICE_WEIGHTS",
    "STRATEGY_REGISTRY",
    "ScoreWeights",
    "SeatingMetrics",
    "WEDDING_WEIGHTS",
    "assign_office_hierarchy",
    "compute_total_score",
    "get_strategy",
    "office_table_sections",
    "optimize_banquet",
    "optimize_concert_tickets",
    "optimize_office",
    "optimize_table_event",
    "optimize_wedding",
    "precompute_concert_seat_pools",
    "precompute_table_metrics",
    "validate_table_assignment",
]
