import { warmthColor, textOn, GRADIENT } from "./color.js";

const SEAT_RING = 1.15;
const TABLE_R = 0.82;

// One dot per person. A wheelchair user also reserves two clearance seats.
function seatSlots(units, capacity) {
  const slots = [];
  for (const u of units) {
    for (const m of u.members) {
      slots.push({ kind: "guest", side: u.side, elderly: m.elderly, wheelchair: m.wheelchair, name: m.name });
      if (m.wheelchair) slots.push({ kind: "clear" }, { kind: "clear" });
    }
  }
  while (slots.length < capacity) slots.push({ kind: "empty" });
  return slots.slice(0, capacity);
}

function Door({ d, W, H }) {
  const horizontal = d.y === 0 || d.y === H;
  return horizontal ? (
    <line x1={d.x - 1} x2={d.x + 1} y1={d.y} y2={d.y} className="door" />
  ) : (
    <line x1={d.x} x2={d.x} y1={d.y - 1} y2={d.y + 1} className="door" />
  );
}

export default function FloorPlan({ wedding, tableUnits, conflictTables, selected, onSelect, diff }) {
  const { hall, tables, heaters, doors, open_sides: openSides, features } = wedding;
  const W = hall.width;
  const H = hall.height;
  const byId = new Map(tables.map((t) => [t.id, t]));

  const ok = diff && diff.fits !== false;
  const moved = ok ? diff.moved ?? [] : [];
  const newTable = ok ? diff.new_unit?.table : null;
  const movedTables = new Set(moved.flatMap((m) => [m.from, m.to]));

  return (
    <svg className="floor" viewBox={`-1.2 -1.2 ${W + 2.4} ${H + 2.4}`} role="group" aria-label={`${hall.name} floor plan`}>
      <defs>
        <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffd36b" />
        </marker>
        <pattern id="floorboards" width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M0 1H1" stroke="rgba(255,255,255,0.035)" strokeWidth="0.03" />
        </pattern>
      </defs>

      <rect x="0" y="0" width={W} height={H} rx="0.25" className="hall-floor" />
      <rect x="0" y="0" width={W} height={H} rx="0.25" fill="url(#floorboards)" />

      {features.map((f, i) =>
        f.type === "dance_floor" ? (
          <g key={i}>
            <rect x={f.x} y={f.y} width={f.width} height={f.height} rx="0.3" className="dance-floor" />
            <text x={f.x + f.width / 2} y={f.y + f.height * 0.2} className="feature-label" textAnchor="middle" transform={`rotate(-90 ${f.x + f.width / 2} ${f.y + f.height * 0.2})`}>
              dance floor
            </text>
          </g>
        ) : null
      )}

      {/* the warmth glow behind each table */}
      {tables.map((t) => (
        <circle key={`glow-${t.id}`} cx={t.x} cy={t.y} r="2.1" fill={warmthColor(t.warmth)} opacity="0.3" filter="url(#bloom)" />
      ))}

      {openSides.map((s) => (
        <line key={s.id} x1={s.start[0]} y1={s.start[1]} x2={s.end[0]} y2={s.end[1]} className="open-side" />
      ))}
      {doors.map((d) => <Door key={d.id} d={d} W={W} H={H} />)}
      {heaters.map((h) => (
        <circle key={`halo-${h.id}`} cx={h.x} cy={h.y} r="1.4" className="heater-halo" />
      ))}

      {/* tables and seats */}
      {tables.map((t) => {
        const units = tableUnits.get(t.id) ?? [];
        const slots = seatSlots(units, t.capacity);
        const used = slots.filter((s) => s.kind !== "empty").length;
        const isSelected = selected === t.id;
        const label = `Table ${Number(t.id.slice(1))}, warmth ${Math.round(t.warmth)}, ${used} of ${t.capacity} seats${t.accessible ? ", wheelchair accessible" : ""}`;
        return (
          <g
            key={t.id}
            className="tbl"
            tabIndex={0}
            role="button"
            aria-label={label}
            aria-pressed={isSelected}
            onClick={() => onSelect(isSelected ? null : t.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(isSelected ? null : t.id);
              }
            }}
          >
            <title>{label}</title>
            {movedTables.has(t.id) && <circle cx={t.x} cy={t.y} r="1.6" className="ring-moved" />}
            {newTable === t.id && <circle cx={t.x} cy={t.y} r="1.6" className="ring-new" />}
            {t.accessible && <circle cx={t.x} cy={t.y} r={TABLE_R + 0.15} className="ring-access" />}
            <circle cx={t.x} cy={t.y} r={TABLE_R} fill={warmthColor(t.warmth)} className={isSelected ? "table-disc selected" : "table-disc"} />
            <text x={t.x} y={t.y - 0.06} className="table-no" fill={textOn(t.warmth)} textAnchor="middle">
              {Number(t.id.slice(1))}
            </text>
            <text x={t.x} y={t.y + 0.42} className="table-count" fill={textOn(t.warmth)} textAnchor="middle">
              {used}/{t.capacity}
            </text>
            {slots.map((s, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / t.capacity;
              const cx = t.x + SEAT_RING * Math.cos(a);
              const cy = t.y + SEAT_RING * Math.sin(a);
              if (s.kind === "empty") return <circle key={i} cx={cx} cy={cy} r="0.15" className="seat-empty" />;
              if (s.kind === "clear") return <circle key={i} cx={cx} cy={cy} r="0.15" className="seat-clear" />;
              const cls = `seat ${s.side}${s.elderly ? " elderly" : ""}`;
              return s.wheelchair ? (
                <rect key={i} x={cx - 0.17} y={cy - 0.17} width="0.34" height="0.34" rx="0.07" className={cls} />
              ) : (
                <circle key={i} cx={cx} cy={cy} r="0.17" className={cls} />
              );
            })}
            {conflictTables.has(t.id) && (
              <g>
                <circle cx={t.x + 0.8} cy={t.y - 0.8} r="0.24" className="badge" />
                <text x={t.x + 0.8} y={t.y - 0.7} className="badge-mark" textAnchor="middle">!</text>
              </g>
            )}
          </g>
        );
      })}

      {/* heaters are drawn above the tables so a corner heater is never hidden */}
      {heaters.map((h) => (
        <g key={h.id} className="heater-mark">
          <circle cx={h.x} cy={h.y} r="0.55" className="heater-ring" />
          <circle cx={h.x} cy={h.y} r="0.2" className="heater" />
        </g>
      ))}

      {/* arrows showing where moved families came from */}
      {moved.map((m) => {
        const a = byId.get(m.from);
        const b = byId.get(m.to);
        if (!a || !b) return null;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const pad = 1.45;
        return (
          <line
            key={`arrow-${m.id}`}
            x1={a.x + (dx / len) * pad} y1={a.y + (dy / len) * pad}
            x2={b.x - (dx / len) * pad} y2={b.y - (dy / len) * pad}
            pathLength="100" className="move-arrow" markerEnd="url(#arrowhead)"
          />
        );
      })}
    </svg>
  );
}

export function Legend() {
  return (
    <div className="legend">
      <div className="legend-row">
        <span>colder</span>
        <span className="legend-bar" style={{ background: GRADIENT }} />
        <span>warmer</span>
      </div>
      <ul className="legend-keys">
        <li><i className="key-dot groom" />groom side</li>
        <li><i className="key-dot bride" />bride side</li>
        <li><i className="key-dot elderly" />elderly guest</li>
        <li><i className="key-square" />wheelchair user</li>
        <li><i className="key-clear" />clearance seat</li>
        <li><i className="key-access" />accessible table</li>
        <li><i className="key-badge">!</i>keep apart</li>
        <li><i className="key-heater" />heater</li>
        <li><i className="key-door" />door</li>
        <li><i className="key-open" />open side</li>
      </ul>
    </div>
  );
}
