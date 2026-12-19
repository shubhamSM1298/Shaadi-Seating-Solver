// Turns the API payload into structured lookups the seating desk needs.
export function buildDerived(wedding) {
  const plan = wedding?.current?.plan ?? null;
  const units = wedding?.units ?? [];
  const tables = wedding?.tables ?? [];
  const unitsById = new Map(units.map((u) => [u.id, u]));
  const tableUnits = new Map(tables.map((t) => [t.id, []]));

  if (plan) {
    for (const [unitId, tableId] of Object.entries(plan)) {
      const unit = unitsById.get(unitId);
      if (unit) tableUnits.get(tableId)?.push(unit);
    }
    for (const list of tableUnits.values()) {
      list.sort((a, b) => a.id.localeCompare(b.id));
    }
  }

  // Conflict pairs (guests who must not share a table)
  const conflictInfo = new Map();
  const conflictPairs = [];
  for (const c of wedding?.constraints?.conflicts ?? []) {
    const ua = unitsById.get(c.family_a);
    const ub = unitsById.get(c.family_b);
    const na = ua?.members.find((m) => m.guest_id === c.guest_a)?.name ?? c.guest_a;
    const nb = ub?.members.find((m) => m.guest_id === c.guest_b)?.name ?? c.guest_b;
    const ta = plan?.[c.family_a] ?? null;
    const tb = plan?.[c.family_b] ?? null;
    const broken = Boolean(ta && tb && ta === tb);

    const entryA = { self: na, other: nb, otherUnit: c.family_b, otherTable: tb, broken };
    const entryB = { self: nb, other: na, otherUnit: c.family_a, otherTable: ta, broken };
    conflictInfo.set(c.family_a, [...(conflictInfo.get(c.family_a) ?? []), entryA]);
    conflictInfo.set(c.family_b, [...(conflictInfo.get(c.family_b) ?? []), entryB]);

    conflictPairs.push({
      id: `${c.guest_a}-${c.guest_b}`,
      guestA: na,
      guestB: nb,
      unitA: c.family_a,
      unitB: c.family_b,
      tableA: ta,
      tableB: tb,
      broken,
    });
  }

  const conflictTables = new Set();
  const brokenTables = new Set();
  for (const p of conflictPairs) {
    if (p.tableA) conflictTables.add(p.tableA);
    if (p.tableB) conflictTables.add(p.tableB);
    if (p.broken && p.tableA) brokenTables.add(p.tableA);
  }

  // Quick table metadata (used seats, side mix, flags)
  const lost = wedding?.constraints?.seats_lost_per_wheelchair ?? 2;
  const tableStats = new Map();
  for (const t of tables) {
    const list = tableUnits.get(t.id) ?? [];
    let guests = 0;
    let used = 0;
    let elderly = 0;
    let wheelchair = 0;
    let groom = 0;
    let bride = 0;
    for (const u of list) {
      guests += u.size;
      used += u.size + u.wheelchair * lost;
      elderly += u.elderly;
      wheelchair += u.wheelchair;
      if (u.side === "groom") groom += u.size;
      else bride += u.size;
    }
    tableStats.set(t.id, {
      guests,
      used,
      free: Math.max(0, t.capacity - used),
      elderly,
      wheelchair,
      groom,
      bride,
      unitCount: list.length,
    });
  }

  return {
    plan,
    unitsById,
    tableUnits,
    tableStats,
    conflictInfo,
    conflictPairs,
    conflictTables,
    brokenTables,
  };
}

export function tableLabel(tableId) {
  return tableId ? `Table ${Number(tableId.slice(1))}` : "unseated";
}

export function tableNum(tableId) {
  return tableId ? Number(tableId.slice(1)) : "";
}

export function describeUnit(u, t) {
  if (u.type === "friends") {
    if (u.size === 1) return t ? t("oneFriend") : "1 friend";
    return t ? t("friendsCount", { n: u.size }) : `${u.size} friends`;
  }
  return t ? t("familyOf", { n: u.size }) : `Family of ${u.size}`;
}

export function explainPlacement(unit, table, conflictInfo, constraints, t) {
  const reasons = [];
  const min = constraints?.elderly_min_warmth ?? 70;
  const w = Math.round(table.warmth);
  if (unit.elderly > 0) {
    reasons.push(
      t
        ? t("reasonWarmElderly", { w, min })
        : `Warmth ${w} meets the ${min}+ elderly threshold, away from draughts.`
    );
  }
  if (unit.wheelchair > 0) {
    const lost = constraints?.seats_lost_per_wheelchair ?? 2;
    reasons.push(
      t
        ? t("reasonWheelchair", { lost })
        : `Accessible table with ${lost} clearance seats reserved beside the wheelchair.`
    );
  }
  const conflicts = conflictInfo.get(unit.id) ?? [];
  for (const c of conflicts) {
    if (c.broken) {
      reasons.push(
        t
          ? t("reasonBroken", { self: c.self, other: c.other })
          : `Rule broken: ${c.self} shares this table with ${c.other}.`
      );
    } else if (c.otherTable) {
      const tbl = t ? t("tableLabel", { n: tableNum(c.otherTable) }) : tableLabel(c.otherTable);
      reasons.push(
        t
          ? t("reasonApart", { self: c.self, other: c.other, table: tbl })
          : `Kept apart: ${c.self} sits away from ${c.other} (${tbl}).`
      );
    } else {
      reasons.push(
        t ? t("reasonMustApart", { other: c.other }) : `Must sit away from ${c.other}.`
      );
    }
  }
  if (!reasons.length && table.warmth >= min) {
    reasons.push(
      t ? t("reasonWarm", { w }) : `Comfortable warm spot (${w}) near the heaters.`
    );
  }
  return reasons;
}

export function findMatches(query, wedding, plan) {
  const q = query.trim().toLowerCase();
  if (!q || !wedding) return [];
  const matches = new Set();

  // Table number like "12" or "t12"
  const numMatch = q.match(/^t?0*(\d+)$/);
  if (numMatch) {
    const target = Number(numMatch[1]);
    for (const t of wedding.tables) {
      if (Number(t.id.slice(1)) === target) matches.add(t.id);
    }
  }

  if (plan) {
    for (const u of wedding.units) {
      const tid = plan[u.id];
      if (!tid) continue;
      if (u.id.toLowerCase().includes(q)) {
        matches.add(tid);
        continue;
      }
      if (u.members.some((m) => m.name.toLowerCase().includes(q) || m.guest_id.toLowerCase().includes(q))) {
        matches.add(tid);
      }
    }
  }
  return Array.from(matches);
}
