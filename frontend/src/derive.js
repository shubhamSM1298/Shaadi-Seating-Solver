// Turns the API payload into the lookups the screen needs.
export function buildDerived(wedding) {
  const plan = wedding?.current?.plan ?? null;
  const unitsById = new Map((wedding?.units ?? []).map((u) => [u.id, u]));
  const tableUnits = new Map((wedding?.tables ?? []).map((t) => [t.id, []]));
  if (plan) {
    for (const [unitId, tableId] of Object.entries(plan)) {
      const unit = unitsById.get(unitId);
      if (unit) tableUnits.get(tableId)?.push(unit);
    }
    for (const list of tableUnits.values()) list.sort((a, b) => a.id.localeCompare(b.id));
  }

  // Guests who must be kept apart, looked up by their group.
  const conflictInfo = new Map();
  for (const c of wedding?.constraints?.conflicts ?? []) {
    const ua = unitsById.get(c.family_a);
    const ub = unitsById.get(c.family_b);
    const na = ua?.members.find((m) => m.guest_id === c.guest_a)?.name ?? c.guest_a;
    const nb = ub?.members.find((m) => m.guest_id === c.guest_b)?.name ?? c.guest_b;
    conflictInfo.set(c.family_a, { self: na, other: nb });
    conflictInfo.set(c.family_b, { self: nb, other: na });
  }
  const conflictTables = new Set();
  if (plan) for (const unitId of conflictInfo.keys()) if (plan[unitId]) conflictTables.add(plan[unitId]);

  return { plan, unitsById, tableUnits, conflictInfo, conflictTables };
}

export function describeUnit(u) {
  if (u.type === "friends") return u.size === 1 ? "single friend" : `group of ${u.size} friends`;
  return `family of ${u.size}`;
}

// Plain-language reasons a group sits where it does.
export function explainPlacement(unit, table, conflictInfo, constraints) {
  const reasons = [];
  const min = constraints?.elderly_min_warmth ?? 70;
  if (unit.elderly > 0) reasons.push(`Warm table (${Math.round(table.warmth)}), away from draughts`);
  if (unit.wheelchair > 0) reasons.push("Accessible table with room for the wheelchair");
  const c = conflictInfo.get(unit.id);
  if (c) reasons.push(`${c.self} is seated away from ${c.other}`);
  if (!reasons.length && table.warmth >= min) reasons.push(`Warm table (${Math.round(table.warmth)})`);
  return reasons;
}
