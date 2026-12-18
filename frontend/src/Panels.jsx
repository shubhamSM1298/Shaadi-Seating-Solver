import { useState } from "react";
import { warmthColor } from "./color.js";
import { describeUnit, explainPlacement } from "./derive.js";

function WarmthRow({ label, value }) {
  if (value == null) return null;
  const pct = Math.max(4, Math.min(100, ((value - 50) / 50) * 100));
  return (
    <div className="warm-row">
      <span className="warm-label">{label}</span>
      <span className="warm-track"><span style={{ width: `${pct}%`, background: warmthColor(value) }} /></span>
      <span className="warm-value">{value}</span>
    </div>
  );
}

export function Stats({ wedding }) {
  const cur = wedding.current;
  if (!cur) {
    return (
      <section className="panel">
        <h2>Ready to seat</h2>
        <p>
          {wedding.meta.attending} guests in {wedding.units.length} groups are waiting for a table in the {wedding.hall.name}.
          Choose Seat everyone and the solver places each group.
        </p>
      </section>
    );
  }
  const s = cur.stats;
  const broken = cur.violations.length;
  const solver = cur.solver;
  return (
    <section className="panel">
      <h2>The plan</h2>
      <dl className="facts">
        <div><dt>Guests seated</dt><dd>{s.guests}</dd></div>
        <div><dt>Free seats</dt><dd>{s.seats_free}</dd></div>
        <div>
          <dt>Rules</dt>
          <dd className={broken ? "bad" : "good"}>{broken ? `${broken} broken` : "All met"}</dd>
        </div>
      </dl>
      <h3>How warm each group sits</h3>
      <WarmthRow label="Elderly" value={s.avg_warmth_elderly} />
      <WarmthRow label="Wheelchair" value={s.avg_warmth_wheelchair} />
      <WarmthRow label="Everyone" value={s.avg_warmth} />
      <WarmthRow label="Groom side" value={s.avg_warmth_groom} />
      <WarmthRow label="Bride side" value={s.avg_warmth_bride} />
      {solver && (
        <p className="note">
          {solver.status === "SAVED"
            ? "Loaded the saved plan."
            : `Solved in ${solver.seconds} seconds${solver.status === "OPTIMAL" ? ", proven best possible." : "."}`}
        </p>
      )}
    </section>
  );
}

export function RsvpForm({ wedding, disabled, onSubmit }) {
  const [type, setType] = useState("family");
  const [size, setSize] = useState(4);
  const [side, setSide] = useState("groom");
  const [elderly, setElderly] = useState(0);
  const [wheelchair, setWheelchair] = useState(0);
  const prepared = wedding.prepared_late_rsvp;
  const [min, max] = type === "family" ? [2, 6] : [1, 10];

  const pickType = (t) => {
    setType(t);
    const [lo, hi] = t === "family" ? [2, 6] : [1, 10];
    setSize((s) => Math.max(lo, Math.min(hi, s)));
  };
  const num = (v) => Math.max(0, parseInt(v, 10) || 0);

  return (
    <section className="panel">
      <h2>A late RSVP arrives</h2>
      <p className="hint">The plan keeps everyone else where they are and moves as few groups as it can.</p>
      <div className="field">
        <span className="field-label">Who is coming</span>
        <div className="seg" role="group" aria-label="Group type">
          <button type="button" className={type === "family" ? "on" : ""} onClick={() => pickType("family")}>Family</button>
          <button type="button" className={type === "friends" ? "on" : ""} onClick={() => pickType("friends")}>Friends</button>
        </div>
      </div>
      <div className="field">
        <span className="field-label">Side</span>
        <div className="seg" role="group" aria-label="Side">
          <button type="button" className={side === "groom" ? "on groom" : ""} onClick={() => setSide("groom")}>Groom</button>
          <button type="button" className={side === "bride" ? "on bride" : ""} onClick={() => setSide("bride")}>Bride</button>
        </div>
      </div>
      <div className="inputs">
        <label>People<input type="number" min={min} max={max} value={size} onChange={(e) => setSize(Math.max(min, Math.min(max, parseInt(e.target.value, 10) || min)))} /></label>
        <label>Elderly<input type="number" min="0" max={size} value={elderly} onChange={(e) => setElderly(Math.min(size, num(e.target.value)))} /></label>
        <label>Wheelchair<input type="number" min="0" max={size} value={wheelchair} onChange={(e) => setWheelchair(Math.min(size, num(e.target.value)))} /></label>
      </div>
      <button
        type="button" className="btn primary wide" disabled={disabled}
        onClick={() => onSubmit({ size, group_type: type, side, elderly: Math.min(elderly, size), wheelchair: Math.min(wheelchair, size) })}
      >
        Add late guests
      </button>
      {prepared.available && (
        <button type="button" className="btn ghost wide" disabled={disabled} onClick={() => onSubmit({})}>
          Use the prepared RSVP: {prepared.size} {prepared.group_type === "friends" ? "friends" : "family members"}, {prepared.side} side
        </button>
      )}
      {disabled && <p className="hint">Seat everyone first, then add late guests.</p>}
    </section>
  );
}

export function DiffPanel({ diff, onPick }) {
  if (!diff) return null;
  if (diff.fits === false) {
    return (
      <section className="panel alert">
        <h2>No valid seat for this group</h2>
        <p>
          {diff.unit.size} {diff.unit.type === "friends" ? "friends" : "family members"} on the {diff.unit.side} side cannot be seated without breaking a rule.
        </p>
        <ul className="plain">{diff.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        <h3>What you can do</h3>
        <ul className="plain">{diff.suggestions.map((r, i) => <li key={i}>{r}</li>)}</ul>
      </section>
    );
  }
  const n = diff.moved.length;
  const u = diff.new_unit;
  return (
    <section className="panel diff">
      <p className="diff-count">{n === 0 ? "Nobody moved" : `${n} ${n === 1 ? "family" : "families"} moved`}</p>
      <p>
        The new {u.type === "friends" ? `group of ${u.size} friends` : `family of ${u.size}`} ({u.side} side) sits at{" "}
        <button type="button" className="link" onClick={() => onPick(u.table)}>table {Number(u.table.slice(1))}</button>.
      </p>
      {diff.moved.length > 0 && (
        <ul className="moves">
          {diff.moved.map((m) => {
            const drop = Math.round(m.to_warmth - m.from_warmth);
            return (
              <li key={m.id}>
                <span className="move-who">
                  {m.id}, {m.type === "friends" ? `${m.size} friends` : `family of ${m.size}`}
                  {m.elderly ? ", elderly" : ""}{m.wheelchair ? ", wheelchair" : ""}
                </span>
                <span className="move-path">
                  <button type="button" className="link" onClick={() => onPick(m.from)}>table {Number(m.from.slice(1))}</button>
                  {" to "}
                  <button type="button" className="link" onClick={() => onPick(m.to)}>table {Number(m.to.slice(1))}</button>
                  <span className={drop < 0 ? "delta cold" : "delta warm"}>{drop > 0 ? `+${drop}` : drop} warmth</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {diff.solver && (
        <p className="note">
          {diff.solver.minimum_moves_proven
            ? "No plan with fewer moves exists."
            : "Time ran out before the fewest moves could be proven."}
        </p>
      )}
    </section>
  );
}

export function TableDetail({ table, units, conflictInfo, constraints }) {
  if (!table) {
    return (
      <section className="panel">
        <h2>Tables</h2>
        <p className="hint">Select a table on the plan to see who sits there and why.</p>
      </section>
    );
  }
  const seats = units.reduce((n, u) => n + u.size + u.wheelchair * constraints.seats_lost_per_wheelchair, 0);
  return (
    <section className="panel">
      <h2>Table {Number(table.id.slice(1))}</h2>
      <p className="hint">
        Warmth {Math.round(table.warmth)}, {seats} of {table.capacity} seats used{table.accessible ? ", wheelchair accessible" : ""}.
      </p>
      {units.length === 0 && <p>No one is seated here.</p>}
      {units.map((u) => {
        const why = explainPlacement(u, table, conflictInfo, constraints);
        return (
          <div className="unit" key={u.id}>
            <div className="unit-head">
              <span className={`chip ${u.side}`}>{u.side}</span>
              <strong>{describeUnit(u)}</strong>
              <span className="unit-id">{u.id}</span>
            </div>
            {why.map((w, i) => <p className="why" key={i}>{w}</p>)}
            <ul className="members">
              {u.members.map((m) => (
                <li key={m.guest_id}>
                  {m.name}
                  {m.elderly && <em className="tag elder">elderly</em>}
                  {m.wheelchair && <em className="tag wc">wheelchair</em>}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

export function NewWedding({ onCreate, disabled }) {
  const [hall, setHall] = useState("");
  const [attending, setAttending] = useState("");
  const [seed, setSeed] = useState("");
  return (
    <details className="panel more">
      <summary>Try another wedding</summary>
      <div className="inputs">
        <label>Hall
          <select value={hall} onChange={(e) => setHall(e.target.value)}>
            <option value="">Either</option>
            <option value="A">Grand Hall</option>
            <option value="B">Courtyard Hall</option>
          </select>
        </label>
        <label>Guests<input type="number" min="100" max="500" placeholder="random" value={attending} onChange={(e) => setAttending(e.target.value)} /></label>
        <label>Seed<input type="number" min="0" placeholder="random" value={seed} onChange={(e) => setSeed(e.target.value)} /></label>
      </div>
      <button
        type="button" className="btn ghost wide" disabled={disabled}
        onClick={() => {
          if (!window.confirm("This replaces the current wedding and clears the plan.")) return;
          const body = {};
          if (hall) body.hall = hall;
          if (attending) body.attending = parseInt(attending, 10);
          if (seed !== "") body.seed = parseInt(seed, 10);
          onCreate(body);
        }}
      >
        Create new wedding
      </button>
    </details>
  );
}
