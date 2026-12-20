import { useEffect, useMemo, useRef, useState } from "react";
import { warmthColor, textOn, warmthLabel, GRADIENT } from "./color.js";
import {
  tableNum,
  getConcertTableTiers,
  CONCERT_TIER_STYLE,
  getOfficePrestigeMap,
  getOfficeSectionMap,
  OFFICE_SECTION_META,
  officePrestigeColor,
  officePrestigeText,
} from "./derive.js";
import { useI18n } from "./i18n.jsx";
import { useTheme } from "./themes.jsx";

const SEAT_RING = 1.2;
const TABLE_R = 0.84;

// Place each chair/seat slot. In Mandap Hall, seats orient along a crescent
// facing the front-centre mandap so no guest sits with their back to the ceremony.
function seatSlots(units, capacity, table, mandap, reserveClearance = true) {
  const slots = [];
  for (const u of units) {
    for (const m of u.members) {
      slots.push({
        kind: "guest",
        side: u.side,
        elderly: m.elderly,
        wheelchair: m.wheelchair,
        name: m.name,
      });
      if (reserveClearance && m.wheelchair) {
        slots.push({ kind: "clear" }, { kind: "clear" });
      }
    }
  }
  while (slots.length < capacity) slots.push({ kind: "empty" });
  const capped = slots.slice(0, capacity);

  if (!mandap) {
    return capped.map((s, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / capacity;
      return { ...s, angle: a, cx: table.x + 1.15 * Math.cos(a), cy: table.y + 1.15 * Math.sin(a) };
    });
  }

  const angleToMandap = Math.atan2(mandap.cy - table.y, mandap.cx - table.x);
  const openGap = capacity <= 6 ? 1.85 : capacity <= 8 ? 1.55 : 1.26;
  const span = Math.PI * 2 - openGap;
  const start = angleToMandap + openGap / 2;
  return capped.map((s, i) => {
    const t = capacity === 1 ? 0.5 : i / (capacity - 1);
    const a = start + t * span;
    return {
      ...s,
      angle: a,
      cx: table.x + SEAT_RING * Math.cos(a),
      cy: table.y + SEAT_RING * Math.sin(a),
      facingDeg: ((a * 180) / Math.PI) - 90,
    };
  });
}

function locWarmth(w, t) {
  const lbl = warmthLabel(w);
  if (lbl === "Toasty") return t("warmToasty");
  if (lbl === "Warm") return t("warmWarm");
  if (lbl === "Mild") return t("warmMild");
  return t("warmCool");
}

function locDoorLabel(raw, t, theme) {
  if (!raw) return "";
  const low = raw.toLowerCase();
  if (low.includes("bridal")) return theme?.isWedding === false ? "Speaker / VIP Door" : t("doorBridal");
  if (low.includes("groom")) return theme?.isWedding === false ? "Staff / VIP Door" : t("doorGroom");
  if (low.includes("kitchen")) return t("doorKitchen");
  return raw;
}

// Architectural double-door / main entrance / emergency exit renderer
function ArchDoor({ d, W, H, kind = "door", t, theme }) {
  const x = d.x;
  const y = d.y;
  const width = d.width || (kind === "entrance" ? 3.4 : kind === "exit" ? 1.7 : 1.6);
  const half = width / 2;
  const r = Math.min(half, 0.92);

  const side =
    d.side ||
    (y === 0 ? "top" : y === H ? "bottom" : x === 0 ? "left" : x === W ? "right" : "bottom");

  const isHorizontal = side === "top" || side === "bottom";
  const swingDir =
    kind === "exit"
      ? side === "left" || side === "top" ? -1 : 1
      : side === "left" || side === "top" ? 1 : -1;

  if (isHorizontal) {
    const leafClass =
      kind === "exit" ? "mp-door-leaf exit" : kind === "entrance" ? "mp-door-leaf entrance" : "mp-door-leaf";
    const arcClass = kind === "exit" ? "mp-door-arc exit" : "mp-door-arc";
    return (
      <g className={`mp-door ${kind}`}>
        <line x1={x - half} y1={y} x2={x + half} y2={y} className={kind === "entrance" ? "mp-door-gap entrance" : "mp-door-gap"} />
        <line x1={x - half} y1={y} x2={x - half} y2={y + swingDir * r} className={leafClass} />
        <line x1={x + half} y1={y} x2={x + half} y2={y + swingDir * r} className={leafClass} />
        <path
          d={`M ${x - half} ${y + swingDir * r} A ${r} ${r} 0 0 ${swingDir > 0 ? 0 : 1} ${x - half + r} ${y}`}
          className={arcClass}
        />
        <path
          d={`M ${x + half} ${y + swingDir * r} A ${r} ${r} 0 0 ${swingDir > 0 ? 1 : 0} ${x + half - r} ${y}`}
          className={arcClass}
        />
        {kind === "entrance" && (
          <g>
            <path d={`M ${x - 0.36} ${y + 0.68} L ${x} ${y + 0.24} L ${x + 0.36} ${y + 0.68}`} className="mp-entrance-chevron" />
            <rect x={x - 2.6} y={y + 0.9} width="5.2" height="0.86" rx="0.43" className="mp-entrance-pill" />
            <text x={x} y={y + 1.34} className="mp-entrance-text" textAnchor="middle" dominantBaseline="central">
              {t("mainEntrance")}
            </text>
          </g>
        )}
        {kind === "door" && d.label !== "" && (
          <text x={x} y={side === "top" ? -0.68 : y + 1.25} className="mp-arch-label" textAnchor="middle" dominantBaseline="central">
            {locDoorLabel(d.label, t, theme) || "door"}
          </text>
        )}
      </g>
    );
  }

  const labelX = side === "left" ? -1.16 : W + 1.16;
  return (
    <g className={`mp-door ${kind}`}>
      <line x1={x} y1={y - half} x2={x} y2={y + half} className="mp-door-gap" />
      <line x1={x} y1={y - half} x2={x + swingDir * r} y2={y - half} className="mp-door-leaf exit" />
      <line x1={x} y1={y + half} x2={x + swingDir * r} y2={y + half} className="mp-door-leaf exit" />
      <path
        d={`M ${x + swingDir * r} ${y - half} A ${r} ${r} 0 0 ${swingDir > 0 ? 1 : 0} ${x} ${y - half + r}`}
        className="mp-door-arc exit"
      />
      <path
        d={`M ${x + swingDir * r} ${y + half} A ${r} ${r} 0 0 ${swingDir > 0 ? 0 : 1} ${x} ${y + half - r}`}
        className="mp-door-arc exit"
      />
      {kind === "exit" ? (() => {
        const txt = t("exit");
        const bw = Math.max(1.56, Math.min(2.75, txt.length * 0.26 + 0.5));
        const shift = side === "left" ? -bw / 2 - 0.38 : W + bw / 2 + 0.38;
        return (
          <>
            <rect x={shift - bw / 2} y={y - 0.38} width={bw} height="0.76" rx="0.18" className="mp-exit-badge" />
            <text
              x={shift}
              y={y + 0.01}
              className="mp-exit-text"
              style={txt.length > 5 ? { fontSize: "0.33px" } : undefined}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {txt}
            </text>
          </>
        );
      })() : (
        <text
          x={side === "left" ? -0.72 : W + 0.72}
          y={y}
          className="arch-label"
          textAnchor="middle"
          dominantBaseline="central"
          transform={`rotate(${side === "left" ? -90 : 90} ${side === "left" ? -0.72 : W + 0.72} ${y})`}
        >
          door
        </text>
      )}
    </g>
  );
}

// Open-air colonnade/breeze wall with directional inward chevrons
function OpenSide({ s, W, H, t }) {
  const [x1, y1] = s.start;
  const [x2, y2] = s.end;
  const horizontal = Math.abs(y2 - y1) < 0.01;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const text = (s.label || "").toLowerCase().includes("verandah")
    ? t("openVerandah")
    : t("openSide");

  if (horizontal) {
    const isTop = y1 === 0;
    const labelY = isTop ? -0.68 : H + 0.85;
    const inDir = isTop ? 1 : -1;
    const span = Math.abs(x2 - x1);
    const count = Math.max(2, Math.floor(span / 8));
    const ticks = Array.from({ length: count }, (_, i) => Math.min(x1, x2) + (span * (i + 1)) / (count + 1));
    return (
      <g className="open-group">
        <line x1={x1} y1={y1} x2={x2} y2={y2} className="open-side-bg" />
        <line x1={x1} y1={y1} x2={x2} y2={y2} className="open-side" />
        {ticks.map((tx) => (
          <path
            key={tx}
            d={`M ${tx - 0.24} ${y1 + inDir * 0.22} L ${tx} ${y1 + inDir * 0.52} L ${tx + 0.24} ${y1 + inDir * 0.22}`}
            className="breeze-arrow"
          />
        ))}
        <text x={mx} y={labelY} className="arch-label breeze" textAnchor="middle" dominantBaseline="central">
          {text}
        </text>
      </g>
    );
  }

  const isLeft = x1 === 0;
  const labelX = isLeft ? -0.88 : W + 0.88;
  const inDir = isLeft ? 1 : -1;
  const rot = isLeft ? -90 : 90;
  const span = Math.abs(y2 - y1);
  const count = Math.max(2, Math.floor(span / 6.5));
  const ticks = Array.from({ length: count }, (_, i) => Math.min(y1, y2) + (span * (i + 1)) / (count + 1));
  return (
    <g className="open-group">
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="open-side-bg" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="open-side" />
      {ticks.map((ty) => (
        <path
          key={ty}
          d={`M ${x1 + inDir * 0.22} ${ty - 0.24} L ${x1 + inDir * 0.52} ${ty} L ${x1 + inDir * 0.22} ${ty + 0.24}`}
          className="breeze-arrow"
        />
      ))}
      <text
        x={labelX}
        y={my}
        className="arch-label breeze"
        textAnchor="middle"
        dominantBaseline="central"
        transform={`rotate(${rot} ${labelX} ${my})`}
      >
        {text}
      </text>
    </g>
  );
}

// Push heater emblem cleanly into outer corner/aisle if it overlaps a table (Hall A corners)
function heaterEmblemPos(h, tables, W, H, hasMandap) {
  if (hasMandap) {
    return { x: h.x, y: h.y, moved: false, labelDy: -0.62 };
  }
  let nearest = null;
  let minDist = Infinity;
  for (const t of tables) {
    const d = Math.hypot(h.x - t.x, h.y - t.y);
    if (d < minDist) {
      minDist = d;
      nearest = t;
    }
  }
  if (!nearest || minDist >= 1.75) {
    return { x: h.x, y: h.y, moved: false, labelDy: -0.62 };
  }
  const nearLeft = h.x < W * 0.25;
  const nearRight = h.x > W * 0.75;
  const nearTop = h.y < H * 0.25;
  const nearBottom = h.y > H * 0.75;
  if ((nearLeft || nearRight) && (nearTop || nearBottom)) {
    return {
      x: nearLeft ? 0.68 : W - 0.68,
      y: nearTop ? 0.68 : H - 0.68,
      moved: true,
      corner: true,
      labelDx: nearLeft ? 0.05 : -0.05,
      labelDy: nearTop ? -0.98 : 1.08,
    };
  }
  return { x: h.x, y: h.y, moved: false, labelDy: -0.62 };
}

function curvedPath(a, b, padStart = 1.25, padEnd = padStart, bow = 0.14) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const x1 = a.x + (dx / len) * padStart;
  const y1 = a.y + (dy / len) * padStart;
  const x2 = b.x - (dx / len) * padEnd;
  const y2 = b.y - (dy / len) * padEnd;
  const cx = (a.x + b.x) / 2 + nx * Math.min(3.2, len * bow);
  const cy = (a.y + b.y) / 2 + ny * Math.min(3.2, len * bow);
  return {
    d: `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`,
    mx: (x1 + 2 * cx + x2) / 4,
    my: (y1 + 2 * cy + y2) / 4,
  };
}

export default function FloorPlan({
  wedding,
  tableUnits,
  tableStats,
  conflictPairs,
  conflictTables,
  brokenTables,
  selected,
  onSelect,
  diff,
  lens,
  searchMatches,
  focusPairId,
  showRoutes = true,
  showSightlines = false,
  editMode = false,
  draftTables = null,
  draftDims = null,
  onMoveTable = null,
}) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [hoveredId, setHoveredId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragTableId, setDragTableId] = useState(null);
  const dragRef = useRef(null);
  const dragTblRef = useRef(null);
  const movedRef = useRef(false);
  const viewportRef = useRef(null);
  const svgRef = useRef(null);

  const MIN_ZOOM = 0.75;
  const MAX_ZOOM = 3;
  const STEP = 0.25;

  const {
    hall,
    tables: baseTables,
    heaters,
    doors,
    open_sides: openSides,
    features = [],
    stage,
    mandap,
    buffets = [],
    main_entrance: mainEntrance,
    emergency_exits: emergencyExits = [],
    walkways = [],
    accessible_routes: accessibleRoutes = [],
    washroom,
  } = wedding;

  const tables = editMode && draftTables ? draftTables : baseTables;
  const W = editMode && draftDims?.width ? draftDims.width : hall.width;
  const H = editMode && draftDims?.height ? draftDims.height : hall.height;
  const hasMandap = Boolean(mandap && stage);
  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";
  const concertTiers = useMemo(
    () => (isConcert ? getConcertTableTiers(tables, wedding.current?.table_tiers) : {}),
    [isConcert, tables, wedding.current?.table_tiers]
  );
  const officePrestige = useMemo(
    () => (isOffice ? getOfficePrestigeMap(tables, wedding.current?.table_prestige) : {}),
    [isOffice, tables, wedding.current?.table_prestige]
  );
  const officeSections = useMemo(
    () => (isOffice ? getOfficeSectionMap(tables, wedding.current?.table_sections) : {}),
    [isOffice, tables, wedding.current?.table_sections]
  );
  const officeRoles = wedding.current?.office_roles ?? {};
  const officeLateIds = useMemo(
    () => new Set(wedding.current?.office_late_ids ?? wedding.office_late_ids ?? []),
    [wedding.current?.office_late_ids, wedding.office_late_ids]
  );
  const concertUnitTiers = wedding.current?.concert_tiers ?? {};

  // Compute clean horizontal zone bands for Office's 4 corporate priority sections
  const officeBands = useMemo(() => {
    if (!isOffice || !tables.length) return [];
    const keys = ["Front Row", "Second Row", "Middle Section", "Rear Section"];
    const bySec = Object.fromEntries(keys.map((k) => [k, []]));
    for (const tb of tables) {
      const s = officeSections[tb.id] || "Rear Section";
      bySec[s]?.push(tb.y);
    }
    return keys
      .filter((k) => bySec[k].length > 0)
      .map((k) => {
        const minY = Math.min(...bySec[k]) - 1.55;
        const maxY = Math.max(...bySec[k]) + 1.55;
        return {
          key: k,
          y: Math.max(stage ? stage.y + stage.h + 0.3 : 0.4, minY),
          h: Math.max(2.4, maxY - minY),
          ...OFFICE_SECTION_META[k],
        };
      });
  }, [isOffice, tables, officeSections, stage]);

  // Compute clean horizontal zone band boundaries for Concert's 3 payment sections
  const concertBands = useMemo(() => {
    if (!isConcert || !tables.length) return [];
    const byTier = { high: [], medium: [], low: [] };
    for (const tb of tables) {
      byTier[concertTiers[tb.id] || "low"].push(tb.y);
    }
    return ["high", "medium", "low"]
      .filter((k) => byTier[k].length > 0)
      .map((k) => {
        const minY = Math.min(...byTier[k]) - 1.75;
        const maxY = Math.max(...byTier[k]) + 1.75;
        return { tier: k, y: Math.max(stage ? stage.y + stage.h + 0.35 : 0.4, minY), h: Math.max(2.6, maxY - minY), ...CONCERT_TIER_STYLE[k] };
      });
  }, [isConcert, tables, concertTiers, stage]);

  const byId = useMemo(() => new Map(tables.map((t) => [t.id, t])), [tables]);
  const searchSet = useMemo(() => new Set(searchMatches ?? []), [searchMatches]);

  const ok = diff && diff.fits !== false;
  const moved = ok ? diff.moved ?? [] : [];
  const newTable = ok ? diff.new_unit?.table : null;
  const movedTables = useMemo(
    () => new Set(moved.flatMap((m) => [m.from, m.to])),
    [moved]
  );

  const isHighlighted = (t) => {
    const st = tableStats.get(t.id);
    if (searchSet.size > 0) return searchSet.has(t.id);
    if (isConcert) {
      const tr = concertTiers[t.id];
      if (lens === "tier_high") return tr === "high";
      if (lens === "tier_medium") return tr === "medium";
      if (lens === "tier_low") return tr === "low";
      return true;
    }
    if (isOffice) {
      const unitsHere = tableUnits.get(t.id) ?? [];
      const sec = officeSections[t.id];
      if (lens === "front") return sec === "Front Row";
      if (lens === "second") return sec === "Second Row";
      if (lens === "middle") return sec === "Middle Section";
      if (lens === "rear") return sec === "Rear Section";
      if (lens === "exec") return unitsHere.some((u) => (officeRoles[u.id]?.rank ?? 0) >= 4);
      if (lens === "vip") return unitsHere.some((u) => (officeRoles[u.id]?.rank ?? 0) >= 4);
      if (lens === "late") return unitsHere.some((u) => officeLateIds.has(u.id));
      if (lens === "open") return (st?.free ?? t.capacity) > 0;
      return true;
    }
    if (lens === "elderly") return st?.elderly > 0;
    if (lens === "wheelchair") return t.accessible || st?.wheelchair > 0;
    if (lens === "conflicts") return conflictTables.has(t.id);
    if (lens === "open") return (st?.free ?? t.capacity) > 0;
    return true;
  };

  const hasFilter = searchSet.size > 0 || (lens && lens !== "all" && lens !== "warmth");

  const visiblePairs = useMemo(() => {
    if (isOffice || isConcert) return [];
    const activeTable = hoveredId || selected;
    return conflictPairs.filter((p) => {
      if (!p.tableA || !p.tableB || p.tableA === p.tableB) return false;
      if (focusPairId && p.id === focusPairId) return true;
      if (lens === "conflicts") return true;
      if (activeTable && (p.tableA === activeTable || p.tableB === activeTable)) return true;
      return false;
    });
  }, [conflictPairs, hoveredId, selected, lens, focusPairId]);

  const hoveredTable = hoveredId ? byId.get(hoveredId) : null;
  const hoveredStats = hoveredId ? tableStats.get(hoveredId) : null;
  const hoveredUnits = hoveredId ? tableUnits.get(hoveredId) ?? [] : [];

  const padX = hasMandap ? 2.8 : 1.9;
  const padTop = hasMandap ? 2.1 : 1.9;
  const padBottom = hasMandap ? 2.9 : 1.9;

  const baseX = -padX;
  const baseY = -padTop;
  const baseW = W + padX * 2;
  const baseH = H + padTop + padBottom;

  // Reset zoom & pan when switching hall layouts or dimensions
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [hall.id, W, H]);

  const clampZoom = (z) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(z * 100) / 100));

  const clampPan = (nx, ny, z) => {
    const maxX = Math.max(0, (baseW - baseW / z) * 0.58);
    const maxY = Math.max(0, (baseH - baseH / z) * 0.58);
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  };

  const applyZoom = (next) => {
    const z = clampZoom(next);
    setZoom(z);
    setPan((prev) => (z <= 1 ? { x: 0, y: 0 } : clampPan(prev.x, prev.y, z)));
  };

  const zoomIn = () => applyZoom(zoom + STEP);
  const zoomOut = () => applyZoom(zoom - STEP);
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const vw = baseW / zoom;
  const vh = baseH / zoom;
  const vx = baseX + (baseW - vw) / 2 + pan.x;
  const vy = baseY + (baseH - vh) / 2 + pan.y;

  const clientToSvg = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };

  const handlePointerDown = (e) => {
    if (editMode) return;
    if (zoom <= 1 || e.button !== 0) return;
    dragRef.current = { clientX: e.clientX, clientY: e.clientY, startPan: pan };
    movedRef.current = false;
    setDragging(true);
  };

  const handleTablePointerDown = (e, tbl) => {
    if (!editMode || e.button !== 0) return;
    e.stopPropagation();
    const p = clientToSvg(e.clientX, e.clientY);
    if (!p) return;
    dragTblRef.current = { id: tbl.id, dx: tbl.x - p.x, dy: tbl.y - p.y };
    setDragTableId(tbl.id);
    onSelect(tbl.id);
    movedRef.current = false;
    viewportRef.current?.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (dragTblRef.current && editMode && onMoveTable) {
      const p = clientToSvg(e.clientX, e.clientY);
      if (!p) return;
      movedRef.current = true;
      const nx = Math.max(1.2, Math.min(W - 1.2, Math.round((p.x + dragTblRef.current.dx) * 10) / 10));
      const ny = Math.max(1.2, Math.min(H - 1.2, Math.round((p.y + dragTblRef.current.dy) * 10) / 10));
      onMoveTable(dragTblRef.current.id, nx, ny);
      return;
    }
    if (!dragRef.current || !viewportRef.current) return;
    const dxPx = e.clientX - dragRef.current.clientX;
    const dyPx = e.clientY - dragRef.current.clientY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      movedRef.current = true;
    }
    const rect = viewportRef.current.getBoundingClientRect();
    const scaleX = vw / (rect.width || 1);
    const scaleY = vh / (rect.height || 1);
    setPan(
      clampPan(
        dragRef.current.startPan.x - dxPx * scaleX,
        dragRef.current.startPan.y - dyPx * scaleY,
        zoom
      )
    );
  };

  const handlePointerUp = () => {
    dragTblRef.current = null;
    setDragTableId(null);
    dragRef.current = null;
    setDragging(false);
  };

  // Allow smooth Ctrl/Cmd + wheel zooming without hijacking normal page scroll
  const handleWheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    applyZoom(zoom + (e.deltaY < 0 ? STEP : -STEP));
  };

  return (
    <div className="floor-wrap">
      <div
        ref={viewportRef}
        className={`floor-viewport${zoom > 1 ? " is-zoomed" : ""}${dragging ? " is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={(e) => {
          if (e.target.closest(".tbl")) return;
          resetZoom();
        }}
      >
        <svg
          ref={svgRef}
          className={`floor${editMode ? " is-editing" : ""}`}
          viewBox={`${vx} ${vy} ${vw} ${vh}`}
          role="group"
          aria-label={`${hall.name} floor plan`}
        >
        <defs>
          <radialGradient id="heat-wash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D98A2B" stopOpacity="0.24" />
            <stop offset="45%" stopColor="#E4A94F" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#E4A94F" stopOpacity="0" />
          </radialGradient>

          <pattern id="draft-grid" width="2" height="2" patternUnits="userSpaceOnUse">
            <path d="M 2 0 L 0 0 0 2" fill="none" stroke="rgba(110, 96, 76, 0.08)" strokeWidth="0.035" />
          </pattern>

          <pattern id="parquet" width="1.2" height="1.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="1.2" height="1.2" fill="rgba(222, 206, 179, 0.25)" />
            <line x1="0" y1="0" x2="0" y2="1.2" stroke="rgba(146, 118, 82, 0.16)" strokeWidth="0.045" />
            <line x1="0.6" y1="0" x2="0.6" y2="1.2" stroke="rgba(146, 118, 82, 0.10)" strokeWidth="0.035" />
          </pattern>

          <pattern id="mp-mandap-weave" width="0.8" height="0.8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="0.8" height="0.8" fill={theme.isWedding ? "#FFECC8" : theme.palette3d.stage} />
            <line x1="0" y1="0" x2="0" y2="0.8" stroke={theme.swatch} strokeOpacity="0.22" strokeWidth="0.075" />
          </pattern>

          <marker id="arrowhead" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#8C5214" />
          </marker>

          <filter id="disc-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0.08" stdDeviation="0.12" floodColor="#2C2115" floodOpacity="0.18" />
          </filter>

          <filter id="pill-shadow" x="-30%" y="-40%" width="160%" height="180%">
            <feDropShadow dx="0" dy="0.07" stdDeviation="0.1" floodColor="#2C2115" floodOpacity="0.18" />
          </filter>

          <clipPath id="hall-clip">
            <rect x="0" y="0" width={W} height={H} rx="0.2" />
          </clipPath>
        </defs>

        {/* Subtle corner drafting crop marks */}
        <g className="crop-marks">
          <path d={`M ${-padX + 0.6} ${-0.8} L ${-padX + 0.6} ${-padTop + 0.5} L ${-0.8} ${-padTop + 0.5}`} />
          <path d={`M ${W + 0.8} ${-padTop + 0.5} L ${W + padX - 0.6} ${-padTop + 0.5} L ${W + padX - 0.6} ${-0.8}`} />
          <path d={`M ${-padX + 0.6} ${H + 0.8} L ${-padX + 0.6} ${H + padBottom - 0.5} L ${-0.8} ${H + padBottom - 0.5}`} />
          <path d={`M ${W + 0.8} ${H + padBottom - 0.5} L ${W + padX - 0.6} ${H + padBottom - 0.5} L ${W + padX - 0.6} ${H + 0.8}`} />
        </g>

        {/* Hall floor base & architectural 2m grid */}
        <rect x="0" y="0" width={W} height={H} rx="0.2" className="hall-floor" />
        <rect x="0" y="0" width={W} height={H} rx="0.2" fill="url(#draft-grid)" />

        <g clipPath="url(#hall-clip)">
          {/* Soft radial warmth glow ONLY when NOT in Concert mode (zero heating in concert) */}
          {!isConcert &&
            !isOffice &&
            heaters.map((h) => (
              <circle key={`wash-${h.id}`} cx={h.x} cy={h.y} r={hasMandap ? 8.2 : 9.2} fill="url(#heat-wash)" className="heat-wash" />
            ))}

          {/* Office Corporate Priority Section Bands (Front Row -> Second Row -> Middle -> Rear) */}
          {isOffice &&
            officeBands.map((b) => (
              <g key={`oband-${b.key}`} pointerEvents="none">
                <rect x="0.6" y={b.y} width={W - 1.2} height={b.h} rx="0.4" fill={b.band} stroke={b.border} strokeWidth="0.06" strokeDasharray="0.4 0.3" strokeOpacity="0.45" />
                <text
                  x="1.15"
                  y={b.y + b.h / 2}
                  transform={`rotate(-90 1.15 ${b.y + b.h / 2})`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{
                    fontSize: "0.39px",
                    fontWeight: 700,
                    fill: b.bg,
                    letterSpacing: "0.08em",
                    paintOrder: "stroke",
                    stroke: "#fbfdff",
                    strokeWidth: 0.28,
                  }}
                >
                  {b.label.toUpperCase()}
                </text>
              </g>
            ))}

          {/* Concert Payment-Tier Section Bands (Section 1 High/VIP, Section 2 Medium, Section 3 Low) */}
          {isConcert &&
            concertBands.map((b) => (
              <g key={`band-${b.tier}`} pointerEvents="none">
                <rect x="0.6" y={b.y} width={W - 1.2} height={b.h} rx="0.4" fill={b.band} stroke={b.border} strokeWidth="0.06" strokeDasharray="0.4 0.3" strokeOpacity="0.45" />
                <text
                  x="1.15"
                  y={b.y + b.h / 2}
                  transform={`rotate(-90 1.15 ${b.y + b.h / 2})`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{
                    fontSize: "0.42px",
                    fontWeight: 700,
                    fill: b.bg,
                    letterSpacing: "0.08em",
                    paintOrder: "stroke",
                    stroke: "#fffcff",
                    strokeWidth: 0.3,
                  }}
                >
                  {b.section.toUpperCase()} · {b.label.toUpperCase()}
                </text>
              </g>
            ))}

          {/* Mandap Hall Walkways */}
          {hasMandap &&
            walkways.map((w) => (
              <g key={w.id}>
                <rect
                  x={w.x}
                  y={w.y}
                  width={w.w}
                  height={w.h}
                  className={w.id === "W-main" ? "mp-aisle-main" : "mp-aisle-cross"}
                />
                {w.id === "W-main" && (
                  <>
                    <line x1={w.x + 0.14} y1={w.y} x2={w.x + 0.14} y2={w.y + w.h} className="mp-runner-edge" />
                    <line x1={w.x + w.w - 0.14} y1={w.y} x2={w.x + w.w - 0.14} y2={w.y + w.h} className="mp-runner-edge" />
                    <text
                      x={W / 2}
                      y={H * 0.72}
                      className="mp-aisle-label"
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(-90 ${W / 2} ${H * 0.72})`}
                    >
                      {t("mainWalkway")} · {w.w.toFixed(1)} m
                    </text>
                  </>
                )}
              </g>
            ))}

          {/* Mandap sightlines (optional toggle, or active table ray) */}
          {hasMandap &&
            (showSightlines || hoveredId || selected) &&
            tables.map((t) => {
              const isFocus = hoveredId === t.id || selected === t.id;
              if (!showSightlines && !isFocus) return null;
              return (
                <line
                  key={`sl-${t.id}`}
                  x1={t.x}
                  y1={t.y}
                  x2={mandap.cx}
                  y2={mandap.cy}
                  className={isFocus ? "mp-sightline active" : "mp-sightline"}
                />
              );
            })}

          {/* Wheelchair-accessible barrier-free routes */}
          {hasMandap &&
            showRoutes &&
            accessibleRoutes.map((r) => (
              <path key={r.id} d={r.d} className="mp-accessible-route" />
            ))}
        </g>

        {/* Orientation / dimension caption */}
        {hasMandap ? (
          <text x={W / 2} y={-1.08} className="mp-front-caption" textAnchor="middle">
            {t("frontOfHall")} — {W} m × {H} m · {t("tablesCount", { n: tables.length })}
          </text>
        ) : (
          <text x={W - 0.1} y={-0.62} className="dim-label" textAnchor="end">
            {W} m × {H} m
          </text>
        )}

        {/* Dance floor (Courtyard Hall) */}
        {features.map((f, i) =>
          f.type === "dance_floor" ? (
            <g key={i}>
              <rect x={f.x} y={f.y} width={f.width} height={f.height} rx="0.22" fill="url(#parquet)" className="dance-floor" />
              <rect x={f.x + 0.25} y={f.y + 0.25} width={f.width - 0.5} height={f.height - 0.5} rx="0.12" className="dance-floor-inner" />
              <text x={f.x + f.width / 2} y={f.y + f.height / 2} className="feature-label" textAnchor="middle" dominantBaseline="central">
                {t("danceFloor")}
              </text>
            </g>
          ) : null
        )}

        {/* Solid hall outer border */}
        <rect x="0" y="0" width={W} height={H} rx="0.2" className={hasMandap ? "mp-wall" : "hall-wall"} />

        {/* Open sides */}
        {openSides.map((s) => (
          <OpenSide key={s.id} s={s} W={W} H={H} t={t} />
        ))}

        {/* Stage (with Mandap in Mandap Hall, or standalone Stage in Courtyard Hall) */}
        {stage && (
          <g className="mp-stage-group" filter="url(#disc-shadow)">
            <rect x={stage.x} y={stage.y} width={stage.w} height={stage.h} rx="0.3" className="mp-stage" />
            <rect x={stage.x + 0.24} y={stage.y + 0.24} width={stage.w - 0.48} height={stage.h - 0.48} rx="0.18" className="mp-stage-trim" />

            {[stage.steps_left, stage.steps_right].filter(Boolean).map((st, idx) => (
              <g key={idx}>
                <rect x={st.x} y={st.y} width={st.w} height={st.h} className="mp-steps" />
                <line x1={st.x} y1={st.y + st.h * 0.35} x2={st.x + st.w} y2={st.y + st.h * 0.35} className="mp-step-line" />
                <line x1={st.x} y1={st.y + st.h * 0.7} x2={st.x + st.w} y2={st.y + st.h * 0.7} className="mp-step-line" />
              </g>
            ))}

            {stage.ramp && (
              <g>
                <rect x={stage.ramp.x} y={stage.ramp.y} width={stage.ramp.w} height={stage.ramp.h} rx="0.12" className="mp-ramp" />
                <path
                  d={`M ${stage.ramp.x + stage.ramp.w - 0.42} ${stage.ramp.y + stage.ramp.h / 2} L ${stage.ramp.x + 0.42} ${stage.ramp.y + stage.ramp.h / 2}`}
                  className="mp-ramp-arrow"
                />
                <path
                  d={`M ${stage.ramp.x + 0.82} ${stage.ramp.y + stage.ramp.h / 2 - 0.26} L ${stage.ramp.x + 0.4} ${stage.ramp.y + stage.ramp.h / 2} L ${stage.ramp.x + 0.82} ${stage.ramp.y + stage.ramp.h / 2 + 0.26}`}
                  className="mp-ramp-arrow"
                />
                <text
                  x={stage.ramp.x + stage.ramp.w / 2 + 0.18}
                  y={stage.ramp.y + stage.ramp.h + 0.44}
                  className="mp-arch-label access"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {t("stageRamp")}
                </text>
              </g>
            )}

            {hasMandap ? (
              <>
                <text
                  x={stage.x + (mandap.x - stage.x) / 2}
                  y={stage.y + stage.h * 0.52}
                  className="mp-stage-side-label"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {t("stage")}
                </text>
                <text
                  x={mandap.x + mandap.w + (stage.x + stage.w - (mandap.x + mandap.w)) / 2}
                  y={stage.y + stage.h * 0.52}
                  className="mp-stage-side-label"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {t("stage")}
                </text>

                {theme.isWedding ? (
                  <>
                    {/* Ornate Wedding Mandap canopy */}
                    <rect x={mandap.x} y={mandap.y} width={mandap.w} height={mandap.h} rx="0.2" fill="url(#mp-mandap-weave)" className="mp-mandap" />
                    <line x1={mandap.x} y1={mandap.y} x2={mandap.x + mandap.w} y2={mandap.y + mandap.h} className="mp-drape" />
                    <line x1={mandap.x + mandap.w} y1={mandap.y} x2={mandap.x} y2={mandap.y + mandap.h} className="mp-drape" />
                    <rect x={mandap.cx - 0.56} y={mandap.cy - 0.56} width="1.12" height="1.12" rx="0.08" className="mp-kund-outer" />
                    <rect x={mandap.cx - 0.32} y={mandap.cy - 0.32} width="0.64" height="0.64" rx="0.06" className="mp-kund-inner" />
                    <circle cx={mandap.cx} cy={mandap.cy} r="0.15" className="mp-kund-fire" />
                    {[
                      [mandap.x, mandap.y],
                      [mandap.x + mandap.w, mandap.y],
                      [mandap.x, mandap.y + mandap.h],
                      [mandap.x + mandap.w, mandap.y + mandap.h],
                    ].map(([px, py], i) => (
                      <circle key={i} cx={px} cy={py} r="0.22" className="mp-pillar" />
                    ))}
                    <text
                      x={mandap.cx}
                      y={mandap.y + mandap.h - 0.4}
                      className="mp-mandap-label"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {t("mandap")}
                    </text>
                  </>
                ) : theme.id === "corporate" ? (
                  <g>
                    {/* Clean Conference Podium & Backdrop Screen */}
                    <rect x={stage.x + 2.4} y={stage.y + 0.32} width={stage.w - 4.8} height="0.22" rx="0.08" fill={theme.swatch} opacity="0.85" />
                    <rect x={mandap.cx - 1.3} y={mandap.cy - 0.55} width="2.6" height="1.1" rx="0.18" fill="#ffffff" stroke={theme.swatch} strokeWidth="0.1" />
                    <text x={mandap.cx} y={mandap.cy} className="mp-mandap-label" textAnchor="middle" dominantBaseline="central">
                      {theme.focal}
                    </text>
                  </g>
                ) : theme.id === "concert" ? (
                  <g>
                    {/* Open Main Stage with Left/Right Speaker Stacks */}
                    <rect x={stage.x + 0.7} y={stage.y + 0.55} width="1.1" height="2.2" rx="0.14" fill="#3a2640" opacity="0.82" />
                    <rect x={stage.x + stage.w - 1.8} y={stage.y + 0.55} width="1.1" height="2.2" rx="0.14" fill="#3a2640" opacity="0.82" />
                    <text x={mandap.cx} y={mandap.cy + 0.15} className="mp-mandap-label" style={{ fontSize: "0.72px" }} textAnchor="middle" dominantBaseline="central">
                      {theme.focal}
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* Banquet Host Head Table */}
                    <rect x={mandap.cx - 2.6} y={mandap.cy - 0.65} width="5.2" height="1.3" rx="0.22" fill="#fcfefb" stroke={theme.swatch} strokeWidth="0.11" />
                    <text x={mandap.cx} y={mandap.cy} className="mp-mandap-label" textAnchor="middle" dominantBaseline="central">
                      {theme.focal}
                    </text>
                  </g>
                )}
              </>
            ) : (
              <text
                x={stage.x + stage.w / 2}
                y={stage.y + stage.h / 2}
                className="mp-mandap-label"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {t("stage")}
              </text>
            )}
          </g>
        )}

        {/* Food Serving Areas */}
        {buffets.map((b) => {
          const count = b.station_count || 4;
          const stW = (b.w - 0.8 - 0.4 * (count - 1)) / count;
          return (
            <g key={b.id} className="mp-buffet-group">
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="0.2" className="mp-buffet" />
              <line x1={b.x} y1={b.y + 0.12} x2={b.x + b.w} y2={b.y + 0.12} className="mp-buffet-front" />
              {Array.from({ length: count }, (_, i) => (
                <rect key={i} x={b.x + 0.4 + i * (stW + 0.4)} y={b.y + 0.28} width={stW} height="0.46" rx="0.08" className="mp-chafing" />
              ))}
              <text x={b.x + b.w / 2} y={b.y + 1.1} className="mp-buffet-title" textAnchor="middle" dominantBaseline="central">
                {isOffice
                  ? b.id === "B1" ? "Executive Dining" : "Refreshments & Tea"
                  : b.id === "B1" ? t("buffet1") : b.id === "B2" ? t("buffet2") : b.label}
              </text>
              <text x={b.x + b.w / 2} y={b.y + 1.56} className="mp-buffet-sub" textAnchor="middle" dominantBaseline="central">
                {isOffice
                  ? b.id === "B1" ? "Corporate catering counter" : "Coffee, tea & snacks"
                  : b.id === "B1" ? t("buffet1Sub") : b.id === "B2" ? t("buffet2Sub") : b.sub}
              </text>
            </g>
          );
        })}

        {/* Doors, Main Entrance & Emergency Exits */}
        {doors.map((d) => (
          <ArchDoor key={d.id} d={d} W={W} H={H} kind="door" t={t} theme={theme} />
        ))}
        {emergencyExits.map((e) => (
          <ArchDoor key={e.id} d={e} W={W} H={H} kind="exit" t={t} theme={theme} />
        ))}
        {mainEntrance && <ArchDoor d={mainEntrance} W={W} H={H} kind="entrance" t={t} theme={theme} />}

        {/* Geometric centre crosshair (Mandap Hall) showing mandap is NOT at geometric centre */}
        {hasMandap && (
          <g className="mp-geom-center" pointerEvents="none">
            <line x1={W / 2 - 0.65} y1={H / 2} x2={W / 2 + 0.65} y2={H / 2} className="mp-center-line" />
            <line x1={W / 2} y1={H / 2 - 0.65} x2={W / 2} y2={H / 2 + 0.65} className="mp-center-line" />
            <circle cx={W / 2} cy={H / 2} r="0.22" className="mp-center-dot" />
          </g>
        )}

        {/* Round Dining Tables & Seated Guests / Chairs */}
        {tables.map((t) => {
          const units = tableUnits.get(t.id) ?? [];
          const slots = seatSlots(units, t.capacity, t, mandap, !isConcert && !isOffice);
          const st = tableStats.get(t.id);
          const used = isConcert || isOffice ? st?.guests ?? 0 : st?.used ?? 0;
          const isSelected = selected === t.id;
          const isHovered = hoveredId === t.id;
          const lit = isHighlighted(t) || isSelected || isHovered || movedTables.has(t.id) || newTable === t.id;
          const dimmed = hasFilter && !lit;
          const isBroken = brokenTables.has(t.id);
          const hasConflict = conflictTables.has(t.id);
          const angleToMandap = mandap ? Math.atan2(mandap.cy - t.y, mandap.cx - t.x) : null;
          const cTier = isConcert ? concertTiers[t.id] || "low" : null;
          const cStyle = cTier ? CONCERT_TIER_STYLE[cTier] : null;
          const oPrest = isOffice ? officePrestige[t.id] ?? 50 : null;
          const discFill = isConcert
            ? cStyle.bg
            : isOffice
            ? officePrestigeColor(oPrest)
            : warmthColor(t.warmth);
          const discInk = isConcert
            ? cStyle.fg
            : isOffice
            ? officePrestigeText(oPrest)
            : textOn(t.warmth);
          const hasChairmanHere = isOffice && units.some((u) => officeRoles[u.id]?.title === "chairman");

          const label = isConcert
            ? `Table ${tableNum(t.id)}, ${cStyle.section} (${cStyle.label}), ${used} of ${t.capacity} seats`
            : isOffice
            ? `Table ${tableNum(t.id)}, prestige ${Math.round(oPrest)}, ${used} of ${t.capacity} seats`
            : `Table ${tableNum(t.id)}, warmth ${Math.round(t.warmth)} (${warmthLabel(t.warmth)}), ${used} of ${t.capacity} seats used${t.accessible ? ", wheelchair accessible" : ""}`;

          return (
            <g
              key={t.id}
              className={`tbl${dimmed ? " dimmed" : ""}${isSelected ? " is-selected" : ""}${editMode ? " is-draggable" : ""}${dragTableId === t.id ? " is-being-dragged" : ""}`}
              tabIndex={0}
              role="button"
              aria-label={label}
              aria-pressed={isSelected}
              onPointerDown={(e) => handleTablePointerDown(e, t)}
              onClick={() => {
                if (movedRef.current) return;
                onSelect(isSelected && !editMode ? null : t.id);
              }}
              onMouseEnter={() => setHoveredId(t.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === t.id ? null : prev))}
              onFocus={() => setHoveredId(t.id)}
              onBlur={() => setHoveredId((prev) => (prev === t.id ? null : prev))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(isSelected ? null : t.id);
                }
              }}
            >
              <title>{label}</title>

              {searchSet.has(t.id) && <circle cx={t.x} cy={t.y} r="1.62" className="ring-search" />}
              {movedTables.has(t.id) && <circle cx={t.x} cy={t.y} r="1.62" className="ring-moved" />}
              {newTable === t.id && <circle cx={t.x} cy={t.y} r="1.64" className="ring-new" />}
              {t.accessible && <circle cx={t.x} cy={t.y} r={TABLE_R + 0.14} className="ring-access" />}
              {isSelected && <circle cx={t.x} cy={t.y} r={TABLE_R + 0.25} className="ring-selected" />}
              {editMode && dragTableId === t.id && (
                <text x={t.x} y={t.y - 1.55} textAnchor="middle" style={{ fontSize: "0.42px", fontWeight: 700, fill: "#7a4708", paintOrder: "stroke", stroke: "#fff", strokeWidth: 0.25 }}>
                  ({t.x.toFixed(1)}m, {t.y.toFixed(1)}m)
                </text>
              )}

              {hasChairmanHere && <circle cx={t.x} cy={t.y} r={TABLE_R + 0.34} fill="none" stroke="#d4961d" strokeWidth="0.13" />}
              <circle
                cx={t.x}
                cy={t.y}
                r={TABLE_R}
                fill={discFill}
                filter={isSelected || isHovered ? "url(#disc-shadow)" : undefined}
                className={`table-disc${isSelected ? " selected" : ""}`}
              />

              {/* Subtle orientation dot pointing toward the front-centre stage/mandap */}
              {angleToMandap !== null && (
                <circle
                  cx={t.x + Math.cos(angleToMandap) * (TABLE_R - 0.15)}
                  cy={t.y + Math.sin(angleToMandap) * (TABLE_R - 0.15)}
                  r="0.085"
                  fill={discInk}
                  opacity="0.72"
                  pointerEvents="none"
                />
              )}

              {lens === "warmth" && !isConcert && !isOffice ? (
                <>
                  <text x={t.x} y={t.y - 0.04} className="table-no" fill={discInk} textAnchor="middle">
                    {Math.round(t.warmth)}
                  </text>
                  <text x={t.x} y={t.y + 0.4} className="table-count" fill={discInk} textAnchor="middle">
                    T{tableNum(t.id)}
                  </text>
                </>
              ) : (
                <>
                  <text x={t.x} y={t.y - 0.05} className="table-no" fill={discInk} textAnchor="middle">
                    {tableNum(t.id)}
                  </text>
                  <text x={t.x} y={t.y + 0.4} className="table-count" fill={discInk} textAnchor="middle">
                    {used}/{t.capacity}
                  </text>
                </>
              )}

              {/* Chairs / guest seats */}
              {slots.map((s, i) => {
                if (s.kind === "empty") {
                  return <circle key={i} cx={s.cx} cy={s.cy} r="0.14" className="seat-empty" />;
                }
                if (s.kind === "clear") {
                  return <circle key={i} cx={s.cx} cy={s.cy} r="0.15" className="seat-clear" />;
                }
                const cls = `seat ${theme.hasSides ? s.side : "attendee"}${!isConcert && !isOffice && s.elderly ? " elderly" : ""}`;
                if (s.wheelchair && !isConcert) {
                  return (
                    <g key={i}>
                      <rect x={s.cx - 0.18} y={s.cy - 0.18} width="0.36" height="0.36" rx="0.08" className={cls} />
                      <circle cx={s.cx} cy={s.cy} r="0.065" className="wc-dot" />
                    </g>
                  );
                }
                return (
                  <g key={i}>
                    {!isConcert && !isOffice && s.elderly && <circle cx={s.cx} cy={s.cy} r="0.245" className="seat-elder-halo" />}
                    <circle cx={s.cx} cy={s.cy} r="0.17" className={cls} />
                  </g>
                );
              })}

              {/* Broken rule vs satisfied keep-apart marker (Wedding & Banquet only) */}
              {!isOffice && !isConcert && (isBroken ? (
                <g className="marker-broken">
                  <circle cx={t.x + 0.8} cy={t.y - 0.82} r="0.26" className="badge-broken" />
                  <text x={t.x + 0.8} y={t.y - 0.81} className="badge-mark" textAnchor="middle" dominantBaseline="central">
                    !
                  </text>
                </g>
              ) : hasConflict ? (
                <g className="marker-conflict" transform={`translate(${t.x + 0.82} ${t.y - 0.82})`}>
                  <rect x="-0.2" y="-0.2" width="0.4" height="0.4" rx="0.06" transform="rotate(45)" className="badge-apart" />
                  <circle cx="0" cy="0" r="0.065" fill="#FFFDF8" />
                </g>
              ) : null)}
            </g>
          );
        })}

        {/* Brass patio heaters (completely REMOVED in Concert & Office modes!) */}
        {!isConcert &&
          !isOffice &&
          heaters.map((h) => {
            const pos = heaterEmblemPos(h, tables, W, H, hasMandap);
            return (
              <g key={h.id} className="heater-mark">
                {pos.moved && !pos.corner && (
                  <line x1={pos.x} y1={pos.y} x2={h.x} y2={h.y} className="heater-leader" />
                )}
                <circle cx={pos.x} cy={pos.y} r="0.62" className="heater-ripple" />
                <circle cx={pos.x} cy={pos.y} r="0.38" className="heater-ring" />
                <circle cx={pos.x} cy={pos.y} r="0.16" className="heater-core" />
                <text
                  x={pos.x + (pos.labelDx ?? 0)}
                  y={pos.y + (pos.labelDy ?? -0.62)}
                  className="heater-tag"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {h.id}
                </text>
              </g>
            );
          })}

        {/* Washroom directional badge */}
        {washroom && (
          <g className="mp-washroom-sign" transform={`translate(${W - 6.6} ${H + 1.32})`}>
            <rect x="0" y="-0.5" width="6.2" height="1.05" rx="0.26" className="mp-wc-pill" />
            <text x="0.45" y="-0.08" className="mp-wc-title" dominantBaseline="central">
              {t("washrooms")}
            </text>
            <text x="0.45" y="0.28" className="mp-wc-sub" dominantBaseline="central">
              {t("accessibleWc")}
            </text>
          </g>
        )}

        {/* Keep-apart separation curves ABOVE tables so pills are never clipped */}
        {visiblePairs.map((p) => {
          const a = byId.get(p.tableA);
          const b = byId.get(p.tableB);
          if (!a || !b) return null;
          const arc = curvedPath(a, b, 1.38, 1.38, 0.24);
          return (
            <g key={`pair-${p.id}`} className="pair-arc-group">
              <path d={arc.d} className="pair-arc-halo" />
              <path d={arc.d} className="pair-arc" />
              <rect x={arc.mx - 1.35} y={arc.my - 0.36} width="2.7" height="0.72" rx="0.36" filter="url(#pill-shadow)" className="pair-pill" />
              <text x={arc.mx} y={arc.my + 0.02} className="pair-pill-text" textAnchor="middle" dominantBaseline="central">
                {t("keptApartPill")}
              </text>
            </g>
          );
        })}

        {/* Curved ink-and-brass arrows showing moved families/groups after late RSVP (or live preview!) */}
        {moved.map((m) => {
          const a = byId.get(m.from);
          const b = byId.get(m.to);
          if (!a || !b) return null;
          const arc = curvedPath(a, b, 1.54, 1.68, 0.19);
          const badge = `T${tableNum(m.from)} → T${tableNum(m.to)}`;
          return (
            <g key={`arrow-${m.id}`} className="move-arc-group" pointerEvents="none">
              <path d={arc.d} pathLength="100" className="move-arrow" markerEnd="url(#arrowhead)" />
              <rect x={arc.mx - 1.5} y={arc.my - 0.36} width="3.0" height="0.72" rx="0.36" filter="url(#pill-shadow)" fill="#fff8ea" stroke="#9e6214" strokeWidth="0.06" />
              <text x={arc.mx} y={arc.my + 0.02} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "0.35px", fontWeight: 700, fill: "#7a4708" }}>
                {badge}
              </text>
            </g>
          );
        })}
        </svg>
      </div>

      {/* Quiet status strip with docked zoom controls */}
      <div className="hover-strip" aria-live="polite">
        <div className="hover-strip-info">
          {hoveredTable ? (
            <>
              <span className="hs-title">
                <span
                  className="hs-swatch"
                  style={{
                    background: isConcert
                      ? CONCERT_TIER_STYLE[concertTiers[hoveredTable.id] || "low"].bg
                      : isOffice
                      ? officePrestigeColor(officePrestige[hoveredTable.id] ?? 50)
                      : warmthColor(hoveredTable.warmth),
                  }}
                />
                {t("tableLabel", { n: tableNum(hoveredTable.id) })}
              </span>
              <span className="hs-sep">·</span>
              <span>
                {isConcert
                  ? `${CONCERT_TIER_STYLE[concertTiers[hoveredTable.id] || "low"].section} · ${CONCERT_TIER_STYLE[concertTiers[hoveredTable.id] || "low"].label}`
                  : isOffice
                  ? `Prestige ${Math.round(officePrestige[hoveredTable.id] ?? 50)}`
                  : `${locWarmth(hoveredTable.warmth, t)} (${Math.round(hoveredTable.warmth)})`}
              </span>
              <span className="hs-sep">·</span>
              <span>{(isConcert || isOffice ? hoveredStats?.guests : hoveredStats?.used) ?? 0}/{hoveredTable.capacity}</span>
              {hoveredTable.row && hoveredTable.wing && (
                <>
                  <span className="hs-sep">·</span>
                  <span>
                    {wedding.arrangement === "fan"
                      ? t("arcLabel", { n: hoveredTable.row })
                      : t("rowLabel", { n: hoveredTable.row })}{" "}
                    · {hoveredTable.wing === "Left" ? t("wingLeft") : t("wingRight")}
                  </span>
                </>
              )}
              {hoveredTable.accessible && (
                <>
                  <span className="hs-sep">·</span>
                  <span className="hs-accent">{t("accessible")}</span>
                </>
              )}
              {hoveredUnits.length > 0 && (
                <>
                  <span className="hs-sep">·</span>
                  <span className="hs-groups">{hoveredUnits.map((u) => u.id).join(", ")}</span>
                </>
              )}
            </>
          ) : (
            <span className="hs-idle">
              {hasMandap
                ? theme.isWedding
                  ? t("hoverIdleMandap", { y: mandap.cy, cy: H / 2 })
                  : `${theme.focal} is at front-centre (y = ${mandap.cy} m, not hall centre ${H / 2} m). Hover or click any table to inspect guests & sightline.`
                : t("hoverIdle")}
            </span>
          )}
        </div>

        <div className="zoom-controls" role="group" aria-label="Floor plan zoom">
          <button
            type="button"
            className="zoom-btn"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            title="Zoom out"
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            className="zoom-readout"
            onClick={resetZoom}
            title="Reset zoom to 100%"
            aria-label={`Zoom ${Math.round(zoom * 100)}%, click to reset`}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            className="zoom-btn"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            title="Zoom in"
            aria-label="Zoom in"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export function Legend({ hasMandap = false }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  if (theme.id === "concert") {
    return (
      <div className="legend mp-legend">
        <ul className="legend-keys">
          <li><i className="key-dot" style={{ background: "#6d2d6e", boxShadow: "0 0 0 1.5px #c99628" }} />Section 1 · High / VIP</li>
          <li><i className="key-dot" style={{ background: "#b8557c" }} />Section 2 · Medium</li>
          <li><i className="key-dot" style={{ background: "#6e7fa3" }} />Section 3 · Low</li>
          {hasMandap && <li><i className="mk-mandap" />{theme.focal}</li>}
          {hasMandap && <li><i className="mk-access" />{t("legendRoute")}</li>}
          {hasMandap && <li><i className="mk-exit" />{t("legendExit")}</li>}
        </ul>
      </div>
    );
  }
  if (theme.id === "corporate") {
    return (
      <div className="legend mp-legend">
        <ul className="legend-keys">
          <li><i className="key-dot" style={{ background: "#1b436e", boxShadow: "0 0 0 2px #d4961d" }} />Front Row (Chairman, MD, Directors, GM, VIP)</li>
          <li><i className="key-dot" style={{ background: "#2d6596" }} />Second Row (Sr Mgmt, Clients, Partners, Dept Heads)</li>
          <li><i className="key-dot" style={{ background: "#5d8eb8" }} />Middle (Managers, Employers)</li>
          <li><i className="key-dot" style={{ background: "#9ab3c9" }} />Rear (Employees, Staff, Other)</li>
          {hasMandap && <li><i className="mk-mandap" />{theme.focal}</li>}
          {hasMandap && <li><i className="mk-exit" />{t("legendExit")}</li>}
        </ul>
      </div>
    );
  }
  return (
    <div className="legend mp-legend">
      <div className="legend-warmth">
        <span className="legend-end">{t("cooler")}</span>
        <span className="legend-bar" style={{ background: GRADIENT }} />
        <span className="legend-end">{t("warmer")}</span>
      </div>
      <ul className="legend-keys">
        {hasMandap && <li><i className="mk-mandap" />{theme.isWedding ? t("legendMandap") : theme.focal}</li>}
        {theme.hasSides ? (
          <>
            <li><i className="key-dot groom" />{theme.isWedding ? t("groom") : theme.sideA}</li>
            <li><i className="key-dot bride" />{theme.isWedding ? t("bride") : theme.sideB}</li>
          </>
        ) : (
          <li><i className="key-dot attendee" />Attendees</li>
        )}
        <li><i className="key-elder" />{t("lblElderly")}</li>
        <li><i className="key-wc" />{t("lblWheelchair")}</li>
        <li><i className="key-clear" />{t("legendClearance")}</li>
        <li><i className="key-apart" />{t("lensKeepApart")}</li>
        {hasMandap && <li><i className="mk-access" />{t("legendRoute")}</li>}
        {hasMandap && <li><i className="mk-exit" />{t("legendExit")}</li>}
        <li><i className="key-heater" />{t("legendHeater")}</li>
        <li><i className="key-open" />{t("legendOpen")}</li>
      </ul>
    </div>
  );
}
