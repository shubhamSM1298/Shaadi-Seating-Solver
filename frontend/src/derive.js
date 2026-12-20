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

// Compute the 3 strict Concert payment-tier sections (front -> back), matching backend solve_concert().
export function getConcertTableTiers(tables, serverTiers) {
  if (serverTiers && Object.keys(serverTiers).length > 0) return serverTiers;
  if (!tables?.length) return {};
  const midX = tables.reduce((s, t) => s + t.x, 0) / tables.length;
  const ranked = [...tables].sort((a, b) => {
    const dy = Math.round(a.y * 10) - Math.round(b.y * 10);
    if (dy !== 0) return dy;
    return Math.abs(a.x - midX) - Math.abs(b.x - midX);
  });
  const n = ranked.length;
  const cut1 = Math.max(1, Math.round(n * 0.28));
  const cut2 = Math.max(cut1 + 1, Math.round(n * 0.66));
  const out = {};
  ranked.forEach((t, i) => {
    out[t.id] = i < cut1 ? "high" : i < cut2 ? "medium" : "low";
  });
  return out;
}

export const CONCERT_TIER_STYLE = {
  high: { label: "High / VIP", section: "Section 1 · Front", bg: "#6d2d6e", fg: "#fffbf5", band: "rgba(109, 45, 110, 0.09)", border: "#c99628" },
  medium: { label: "Medium / Premium", section: "Section 2 · Middle", bg: "#b8557c", fg: "#fffbf5", band: "rgba(184, 85, 124, 0.07)", border: "#b8557c" },
  low: { label: "Low", section: "Section 3 · Rear", bg: "#4f6b99", fg: "#fffbf5", band: "rgba(79, 107, 153, 0.07)", border: "#4f6b99" },
};

export const CONCERT_TICKET_CATEGORIES = [
  { id: "VIP Platinum", section: "high", sectionLabel: "Section 1 - Front (High)", price: 6500, color: "#521a66", fg: "#fff7e0", badge: "PLATINUM" },
  { id: "VIP Gold",     section: "high", sectionLabel: "Section 1 - Front (High)", price: 5000, color: "#9c6d12", fg: "#fffdf6", badge: "GOLD" },
  { id: "High",         section: "high", sectionLabel: "Section 1 - Front (High)", price: 4000, color: "#6d2d6e", fg: "#fffbf5", badge: "HIGH" },
  { id: "Premium",      section: "medium", sectionLabel: "Section 2 - Middle (Medium)", price: 3200, color: "#a33c6f", fg: "#fffbf5", badge: "PREMIUM" },
  { id: "Medium",       section: "medium", sectionLabel: "Section 2 - Middle (Medium)", price: 2200, color: "#c9678e", fg: "#fffbf5", badge: "MEDIUM" },
  { id: "Low",          section: "low", sectionLabel: "Section 3 - Rear (Low)", price: 1200, color: "#4f6b99", fg: "#f7faff", badge: "LOW" },
];

export const CONCERT_CAT_MAP = Object.fromEntries(CONCERT_TICKET_CATEGORIES.map((c) => [c.id, c]));

export const CONCERT_PAYMENT_STATUS = ["Paid", "Partial", "Unpaid", "Cancelled", "Refunded"];

export const OFFICE_CATEGORIES = [
  { id: "chairman", label: "Chairman", short: "CHAIRMAN", section: "Front Row", rank: 5, isVip: true },
  { id: "md", label: "Managing Director (MD)", short: "MD", section: "Front Row", rank: 5, isVip: true },
  { id: "director", label: "Directors", short: "DIRECTOR", section: "Front Row", rank: 4, isVip: true },
  { id: "gm", label: "General Managers (GM)", short: "GM", section: "Front Row", rank: 4, isVip: true },
  { id: "vip_guest", label: "VIP Guests", short: "VIP", section: "Front Row", rank: 4, isVip: true },
  { id: "senior_mgmt", label: "Senior Management", short: "SR MGMT", section: "Second Row", rank: 3, isVip: true },
  { id: "important_client", label: "Important Customers / Clients", short: "CLIENT", section: "Second Row", rank: 3, isVip: true },
  { id: "business_partner", label: "Business Partners", short: "PARTNER", section: "Second Row", rank: 3, isVip: true },
  { id: "dept_head", label: "Department Heads", short: "DEPT HEAD", section: "Second Row", rank: 3, isVip: true },
  { id: "manager", label: "Managers", short: "MANAGER", section: "Middle Section", rank: 2, isVip: false },
  { id: "employer", label: "Employers", short: "EMPLOYER", section: "Middle Section", rank: 2, isVip: false },
  { id: "employee", label: "Employees", short: "EMPLOYEE", section: "Rear Section", rank: 1, isVip: false },
  { id: "staff", label: "Staff Members", short: "STAFF", section: "Rear Section", rank: 1, isVip: false },
  { id: "other_corporate", label: "Other Corporate Guests", short: "CORP GUEST", section: "Rear Section", rank: 0, isVip: false },
];

export const OFFICE_CAT_MAP = Object.fromEntries(OFFICE_CATEGORIES.map((c) => [c.id, c]));

export const OFFICE_SECTION_META = {
  "Front Row": { label: "Front Row", desc: "Chairman, MD, Directors, GM, VIP Guests", bg: "#1b436e", fg: "#f8fbff", band: "rgba(27, 67, 110, 0.08)", border: "#d4961d" },
  "Second Row": { label: "Second Row", desc: "Senior Management, Important Clients, Business Partners, Dept Heads", bg: "#2d6596", fg: "#f8fbff", band: "rgba(45, 101, 150, 0.065)", border: "#2d6596" },
  "Middle Section": { label: "Middle Section", desc: "Managers, Employers, Corporate Representatives", bg: "#5d8eb8", fg: "#f8fbff", band: "rgba(93, 142, 184, 0.06)", border: "#5d8eb8" },
  "Rear Section": { label: "Rear Section", desc: "Employees, Staff Members, Other Corporate Guests", bg: "#9ab3c9", fg: "#162638", band: "rgba(154, 179, 201, 0.07)", border: "#8ca4b8" },
};

export function getOfficeSectionMap(tables, serverSections) {
  if (serverSections && Object.keys(serverSections).length > 0) return serverSections;
  if (!tables?.length) return {};
  const prest = getOfficePrestigeMap(tables);
  const ranked = [...tables].sort((a, b) => (prest[b.id] ?? 0) - (prest[a.id] ?? 0) || a.y - b.y);
  const n = ranked.length;
  const c1 = max1(Math.round(n * 0.16));
  const c2 = Math.max(c1 + 1, Math.round(n * 0.36));
  const c3 = Math.max(c2 + 1, Math.round(n * 0.64));
  const out = {};
  ranked.forEach((t, i) => {
    out[t.id] = i < c1 ? "Front Row" : i < c2 ? "Second Row" : i < c3 ? "Middle Section" : "Rear Section";
  });
  return out;
}

function max1(v) {
  return Math.max(1, v);
}

export function officeRoleLabel(unit, officeRoles, officeCategories) {
  const key = officeCategories?.[unit.id] || officeRoles?.[unit.id]?.title || unit.office_category;
  if (key && OFFICE_CAT_MAP[key]) return OFFICE_CAT_MAP[key].label;
  if (officeRoles?.[unit.id]?.label) return officeRoles[unit.id].label;
  return unit.vip ? "VIP Guests" : "Corporate Group";
}

export function describeCorporateUnit(unit, officeRoles, officeCategories) {
  const lbl = officeRoleLabel(unit, officeRoles, officeCategories);
  return `${lbl} (${unit.size})`;
}

// Compute table prestige (0..100) for Office mode from front-centre stage visibility (NO warmth).
export function getOfficePrestigeMap(tables, serverPrestige) {
  if (serverPrestige && Object.keys(serverPrestige).length > 0) return serverPrestige;
  if (!tables?.length) return {};
  const midX = tables.reduce((s, t) => s + t.x, 0) / tables.length;
  const minY = Math.min(...tables.map((t) => t.y));
  const maxY = Math.max(...tables.map((t) => t.y));
  const span = Math.max(1, maxY - minY);
  const out = {};
  for (const t of tables) {
    const vis = t.mandap_visibility ?? 70;
    const front = 100 * Math.max(0, 1 - (t.y - minY) / span);
    const center = 100 * Math.max(0, 1 - (Math.abs(t.x - midX) / Math.max(1, midX)) * 0.75);
    out[t.id] = Math.round((0.45 * vis + 0.35 * front + 0.2 * center) * 10) / 10;
  }
  return out;
}

export function officePrestigeColor(p) {
  if (p >= 86) return "#1b436e";
  if (p >= 74) return "#2d6596";
  if (p >= 62) return "#5d8eb8";
  if (p >= 50) return "#96b5cf";
  return "#cad8e5";
}

export function officePrestigeText(p) {
  return p >= 62 ? "#f8fbff" : "#18283a";
}
