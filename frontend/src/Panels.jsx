import { useEffect, useState } from "react";
import { warmthColor, warmthLabel, textOn } from "./color.js";
import { describeUnit, explainPlacement, tableNum } from "./derive.js";
import { useI18n } from "./i18n.jsx";
import { useTheme } from "./themes.jsx";

const SCALE_MIN = 50;
const SCALE_MAX = 100;

function scalePct(v) {
  return Math.max(4, Math.min(100, ((v - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100));
}

function sideLabel(side, theme, t) {
  if (theme.isWedding) return side === "groom" ? t("groom") : t("bride");
  return side === "groom" ? theme.sideA : theme.sideB;
}

function cleanGuestName(name, theme) {
  if (theme.isWedding || !name) return name;
  return name.replace(/^(Groom|Bride)Friend_/i, "Guest_");
}

function localizedWarmthLabel(w, t) {
  const lbl = warmthLabel(w);
  if (lbl === "Toasty") return t("warmToasty");
  if (lbl === "Warm") return t("warmWarm");
  if (lbl === "Mild") return t("warmMild");
  return t("warmCool");
}

export function StatsSummary({ wedding }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const cur = wedding.current;
  if (!cur) {
    return (
      <div className="stats-strip empty">
        <div className="stat-item">
          <span className="stat-label">{t("invited")}</span>
          <strong className="stat-value">{wedding.meta.attending}</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t("groups")}</span>
          <strong className="stat-value">{wedding.units.length}</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t("status")}</span>
          <strong className="stat-value muted">{t("unseated")}</strong>
        </div>
      </div>
    );
  }

  const s = cur.stats;
  const broken = cur.violations.length;
  return (
    <div className="stats-strip">
      <div className="stat-item">
        <span className="stat-label">{t("seated")}</span>
        <strong className="stat-value">{s.guests}</strong>
      </div>
      <div className="stat-item">
        <span className="stat-label">{t("spareSeats")}</span>
        <strong className="stat-value">{s.seats_free}</strong>
      </div>
      <div className="stat-item">
        <span className="stat-label">{t("rules")}</span>
        <strong className={`stat-pill ${broken ? "bad" : "good"}`}>
          {broken ? t("brokenRules", { n: broken }) : t("allMet")}
        </strong>
      </div>
    </div>
  );
}

function WarmthRow({ label, value, threshold }) {
  if (value == null) return null;
  const pct = scalePct(value);
  const tPct = scalePct(threshold);
  return (
    <div className="warm-row">
      <span className="warm-label">{label}</span>
      <span className="warm-track" title={`${value} / 100`}>
        <span className="warm-fill" style={{ width: `${pct}%`, background: warmthColor(value) }} />
        <i className="warm-mark" style={{ left: `${tPct}%` }} aria-hidden="true" />
      </span>
      <span className="warm-value">{value}</span>
    </div>
  );
}

export function OverviewTab({
  wedding,
  conflictPairs,
  focusPairId,
  onFocusPair,
  onSelectTable,
  onOpenNewWedding,
  onSeat,
  busy,
}) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const cur = wedding.current;
  const threshold = wedding.constraints?.elderly_min_warmth ?? 70;

  if (!cur) {
    return (
      <div className="tab-body">
        <div className="empty-state">
          <h3>{t("readyTitle")}</h3>
          <p>{t("readyDesc", { attending: wedding.meta.attending, groups: wedding.units.length, hall: wedding.hall.name })}</p>
          <p className="hint-sm">{t("readyRules", { min: threshold })}</p>
          <button type="button" className="btn primary wide" disabled={busy} onClick={onSeat}>
            {t("seatEveryone")}
          </button>
        </div>

        <button type="button" className="subtle-action" onClick={onOpenNewWedding}>
          {theme.isWedding ? t("switchHallBtn") : "Switch hall or configure event"}
        </button>
      </div>
    );
  }

  const s = cur.stats;
  const solver = cur.solver;

  return (
    <div className="tab-body">
      <div className="section-block">
        <div className="section-head">
          <h3>{t("warmthByGroup")}</h3>
          <span className="micro-note">{t("elderlyMinLine", { min: threshold })}</span>
        </div>
        <div className="warm-list">
          <WarmthRow label={t("lblElderly")} value={s.avg_warmth_elderly} threshold={threshold} />
          <WarmthRow label={t("lblWheelchair")} value={s.avg_warmth_wheelchair} threshold={threshold} />
          <WarmthRow label={t("lblEveryone")} value={s.avg_warmth} threshold={threshold} />
          {theme.hasSides && (
            <>
              <WarmthRow label={theme.isWedding ? t("lblGroomSide") : theme.sideA} value={s.avg_warmth_groom} threshold={threshold} />
              <WarmthRow label={theme.isWedding ? t("lblBrideSide") : theme.sideB} value={s.avg_warmth_bride} threshold={threshold} />
            </>
          )}
        </div>
        <p className="meta-caption">
          {t("tablesInUse", { used: s.tables_used, total: wedding.tables.length })} ·{" "}
          {solver?.status === "SAVED"
            ? t("loadedSaved")
            : solver
            ? `${t("solvedIn", { s: solver.seconds })}${solver.status === "OPTIMAL" ? ` ${t("optimal")}` : ""}`
            : t("currentPlan")}
        </p>
      </div>

      {cur.scorecard && (
        <div className="section-block">
          <div className="section-head">
            <h3>Optimization score</h3>
            <span className="score-pill">{cur.scorecard.soft_scores.overall}/100</span>
          </div>
          <div className="mini-score-grid">
            <div><span>{theme.isWedding ? "Mandap view" : "Stage view"}</span><strong>{cur.scorecard.soft_scores.mandap_visibility}</strong></div>
            <div><span>VIP view</span><strong>{cur.scorecard.soft_scores.vip_visibility}</strong></div>
            <div><span>Draft shelter</span><strong>{cur.scorecard.soft_scores.draft_avoidance}</strong></div>
            <div><span>Family cluster</span><strong>{cur.scorecard.soft_scores.family_clustering}%</strong></div>
            <div><span>Kids w/ parents</span><strong>{cur.scorecard.soft_scores.children_with_parents}%</strong></div>
            <div><span>Friends together</span><strong>{cur.scorecard.soft_scores.friends_together}%</strong></div>
          </div>
        </div>
      )}

      {conflictPairs.length > 0 && (
        <div className="section-block">
          <div className="section-head">
            <h3>{t("keepApartPairs")}</h3>
            <span className="micro-note">{t("trackedCount", { n: conflictPairs.length })}</span>
          </div>
          <ul className="pair-list">
            {conflictPairs.map((p) => {
              const active = focusPairId === p.id;
              return (
                <li key={p.id} className={`pair-card${active ? " active" : ""}${p.broken ? " broken" : ""}`}>
                  <div className="pair-names">
                    <strong>{p.guestA}</strong>
                    <span className="pair-sep">{p.broken ? t("sameTable") : t("apartFrom")}</span>
                    <strong>{p.guestB}</strong>
                  </div>
                  <div className="pair-foot">
                    <span>
                      <button type="button" className="text-link" onClick={() => p.tableA && onSelectTable(p.tableA)}>
                        {p.tableA ? t("tableLabel", { n: tableNum(p.tableA) }) : t("unseated")}
                      </button>
                      {" · "}
                      <button type="button" className="text-link" onClick={() => p.tableB && onSelectTable(p.tableB)}>
                        {p.tableB ? t("tableLabel", { n: tableNum(p.tableB) }) : t("unseated")}
                      </button>
                    </span>
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => onFocusPair(active ? null : p.id)}
                    >
                      {active ? t("hideArc") : t("showArc")}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="section-block compact">
        <div className="wedding-facts">
          <span>{t("familiesCount", { n: wedding.meta.families })}</span>
          <span>{t("friendsGroupsCount", { n: wedding.meta.friend_groups })}</span>
          <span>{t("elderlyCount", { n: wedding.meta.elderly })}</span>
          <span>{t("wheelchairCount", { n: wedding.meta.wheelchair })}</span>
        </div>
        <button type="button" className="subtle-action" onClick={onOpenNewWedding}>
          {theme.isWedding ? t("switchHallBtn") : "Switch hall or configure event"}
        </button>
      </div>
    </div>
  );
}

export function TableTab({ table, units, stats, conflictInfo, constraints, onSelectTable }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  if (!table) {
    return (
      <div className="tab-body">
        <div className="empty-state">
          <h3>{t("selectTableTitle")}</h3>
          <p>{t("selectTableDesc")}</p>
        </div>
      </div>
    );
  }

  const lost = constraints?.seats_lost_per_wheelchair ?? 2;
  const clearance = units.reduce((n, u) => n + u.wheelchair * lost, 0);
  const groom = stats?.groom ?? 0;
  const bride = stats?.bride ?? 0;
  const free = Math.max(0, table.capacity - groom - bride - clearance);

  return (
    <div className="tab-body">
      <div className="table-hero">
        <div className="table-hero-top">
          <span
            className="table-badge"
            style={{ background: warmthColor(table.warmth), color: textOn(table.warmth) }}
          >
            {tableNum(table.id)}
          </span>
          <div>
            <h3>{t("tableLabel", { n: tableNum(table.id) })}</h3>
            <p className="table-sub">
              {localizedWarmthLabel(table.warmth, t)} · {t("warmthSuffix", { w: Math.round(table.warmth) })}
              {table.accessible ? ` · ${t("wcAccessible")}` : ""}
            </p>
          </div>
        </div>

        <div className="seat-bar-wrap">
          <div className="seat-bar" aria-label={`${groom + bride + clearance} / ${table.capacity}`}>
            {theme.hasSides ? (
              <>
                {groom > 0 && <span className="sb groom" style={{ flex: groom }} />}
                {bride > 0 && <span className="sb bride" style={{ flex: bride }} />}
              </>
            ) : (
              groom + bride > 0 && <span className="sb attendee" style={{ flex: groom + bride }} />
            )}
            {clearance > 0 && <span className="sb clear" style={{ flex: clearance }} />}
            {free > 0 && <span className="sb free" style={{ flex: free }} />}
          </div>
          <div className="seat-bar-meta">
            <span>{t("guestsStat", { n: groom + bride })}{clearance ? ` ${t("clearanceStat", { n: clearance })}` : ""}</span>
            <span>{t("freeStat", { n: free })}</span>
          </div>
        </div>
      </div>

      {units.length === 0 ? (
        <p className="empty-inline">{t("noOneSeated")}</p>
      ) : (
        <div className="unit-list">
          {units.map((u) => {
            const why = explainPlacement(u, table, conflictInfo, constraints, t);
            const conflicts = conflictInfo.get(u.id) ?? [];
            return (
              <article className="unit-card" key={u.id}>
                <div className="unit-head">
                  {theme.hasSides && (
                    <span className={`side-pill ${u.side}`}>{sideLabel(u.side, theme, t)}</span>
                  )}
                  <strong>{describeUnit(u, t)}</strong>
                  <span className="unit-id">{u.id}</span>
                </div>

                {why.length > 0 && (
                  <div className="why-list">
                    {why.map((w, i) => (
                      <p key={i} className={`why-line${i > 0 && w.includes("!") ? " bad" : ""}`}>{w}</p>
                    ))}
                  </div>
                )}

                {conflicts.some((c) => c.otherTable && !c.broken) && (
                  <div className="jump-row">
                    {conflicts.map(
                      (c, idx) =>
                        c.otherTable && !c.broken && (
                          <button
                            key={idx}
                            type="button"
                            className="chip-btn"
                            onClick={() => onSelectTable(c.otherTable)}
                          >
                            {t("viewOther", { name: c.other, table: t("tableLabel", { n: tableNum(c.otherTable) }) })}
                          </button>
                        )
                    )}
                  </div>
                )}

                <ul className="member-list">
                  {u.members.map((m) => (
                    <li key={m.guest_id} className="member-chip">
                      <span>{cleanGuestName(m.name, theme)}</span>
                      {m.role && m.role !== "relative" && m.role !== "friend" && (
                        <em className={`mini-tag role-${m.role}`}>{m.role}</em>
                      )}
                      {m.vip && m.role !== "grandparent" && <em className="mini-tag vip">VIP</em>}
                      {m.elderly && m.role !== "grandparent" && <em className="mini-tag elder">{t("elderlyTag")}</em>}
                      {m.wheelchair && <em className="mini-tag wc">{t("wheelchairTag")}</em>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function RsvpTab({ wedding, disabled, onSubmit, diff, onPickTable, onUndo, canUndo }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [type, setType] = useState("family");
  const [size, setSize] = useState(4);
  const [side, setSide] = useState("groom");
  const [elderly, setElderly] = useState(0);
  const [wheelchair, setWheelchair] = useState(0);

  const prepared = wedding.prepared_late_rsvp;
  const [min, max] = type === "family" ? [2, 6] : [1, 10];

  const pickType = (tp) => {
    setType(tp);
    const [lo, hi] = tp === "family" ? [2, 6] : [1, 10];
    setSize((s) => Math.max(lo, Math.min(hi, s)));
  };

  const num = (v) => Math.max(0, parseInt(v, 10) || 0);

  return (
    <div className="tab-body">
      <div className="section-block">
        <h3>{t("rsvpTitle")}</h3>
        <p className="hint-sm">{t("rsvpDesc")}</p>

        <div className={theme.hasSides ? "form-grid" : "form-single"}>
          <div className="field">
            <span className="field-label">{t("groupType")}</span>
            <div className="seg" role="group" aria-label={t("groupType")}>
              <button type="button" className={type === "family" ? "on" : ""} onClick={() => pickType("family")}>
                {t("family")}
              </button>
              <button type="button" className={type === "friends" ? "on" : ""} onClick={() => pickType("friends")}>
                {t("friends")}
              </button>
            </div>
          </div>

          {theme.hasSides && (
            <div className="field">
              <span className="field-label">{t("side")}</span>
              <div className="seg" role="group" aria-label={t("side")}>
                <button type="button" className={side === "groom" ? "on groom" : ""} onClick={() => setSide("groom")}>
                  {sideLabel("groom", theme, t)}
                </button>
                <button type="button" className={side === "bride" ? "on bride" : ""} onClick={() => setSide("bride")}>
                  {sideLabel("bride", theme, t)}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="inputs-row">
          <label>
            <span>{t("people")}</span>
            <input
              type="number"
              min={min}
              max={max}
              value={size}
              onChange={(e) => setSize(Math.max(min, Math.min(max, parseInt(e.target.value, 10) || min)))}
            />
          </label>
          <label>
            <span>{t("lblElderly")}</span>
            <input
              type="number"
              min="0"
              max={size}
              value={elderly}
              onChange={(e) => setElderly(Math.min(size, num(e.target.value)))}
            />
          </label>
          <label>
            <span>{t("lblWheelchair")}</span>
            <input
              type="number"
              min="0"
              max={size}
              value={wheelchair}
              onChange={(e) => setWheelchair(Math.min(size, num(e.target.value)))}
            />
          </label>
        </div>

        <button
          type="button"
          className="btn primary wide"
          disabled={disabled}
          onClick={() =>
            onSubmit({
              size,
              group_type: type,
              side,
              elderly: Math.min(elderly, size),
              wheelchair: Math.min(wheelchair, size),
            })
          }
        >
          {t("findSeatsRsvp")}
        </button>

        {prepared?.available && (
          <button
            type="button"
            className="prepared-btn"
            disabled={disabled}
            onClick={() => onSubmit({})}
          >
            <span className="pb-kicker">{t("preparedRsvp")}</span>
            <span className="pb-main">
              {prepared.size} {prepared.group_type === "friends" ? t("friends") : t("family")}
              {theme.hasSides ? ` · ${sideLabel(prepared.side, theme, t)}` : ""}
              {prepared.elderly > 0 ? ` · ${t("elderlyCount", { n: prepared.elderly })}` : ""}
              {prepared.wheelchair > 0 ? ` · ${t("wheelchairCount", { n: prepared.wheelchair })}` : ""}
            </span>
          </button>
        )}

        {disabled && !wedding.current && (
          <p className="hint-sm center-note">{t("seatFirstHint")}</p>
        )}
      </div>

      {diff && (
        <DiffCard diff={diff} onPickTable={onPickTable} onUndo={onUndo} canUndo={canUndo} />
      )}
    </div>
  );
}

function DiffCard({ diff, onPickTable, onUndo, canUndo }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  if (diff.fits === false) {
    return (
      <div className="receipt alert">
        <p className="receipt-kicker">{t("couldNotSeat")}</p>
        <h4>{t("noValidTable")}</h4>
        <ul className="plain-list">
          {diff.reasons.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
        {diff.suggestions?.length > 0 && (
          <>
            <h5>{t("options")}</h5>
            <ul className="plain-list">
              {diff.suggestions.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </>
        )}
      </div>
    );
  }

  const n = diff.moved.length;
  const u = diff.new_unit;
  return (
    <div className="receipt">
      <div className="receipt-top">
        <div>
          <p className="receipt-kicker">{t("seatingSlip")}</p>
          <h4>{n === 0 ? t("nobodyMoved") : n === 1 ? t("oneGroupMoved") : t("groupsMoved", { n })}</h4>
        </div>
        {canUndo && (
          <button type="button" className="chip-btn" onClick={onUndo}>{t("undo")}</button>
        )}
      </div>

      <p className="receipt-summary">
        {theme.hasSides ? (
          t("placedAt", {
            size: u.type === "friends" ? t("friendsCount", { n: u.size }) : t("familyOf", { n: u.size }),
            side: sideLabel(u.side, theme, t),
          })
        ) : (
          `New group (${u.type === "friends" ? t("friendsCount", { n: u.size }) : t("familyOf", { n: u.size })}) placed at`
        )}{" "}
        <button type="button" className="text-link" onClick={() => onPickTable(u.table)}>
          {t("tableLabel", { n: tableNum(u.table) })}
        </button>.
      </p>

      {diff.moved.length > 0 && (
        <ul className="moves-list">
          {diff.moved.map((m) => {
            const drop = Math.round(m.to_warmth - m.from_warmth);
            return (
              <li key={m.id}>
                <div className="move-who">
                  <strong>{m.id}</strong>
                  <span>
                    {m.type === "friends" ? t("friendsCount", { n: m.size }) : t("familyOf", { n: m.size })}
                    {m.elderly ? ` · ${t("elderlyTag")}` : ""}
                    {m.wheelchair ? ` · ${t("wheelchairTag")}` : ""}
                  </span>
                </div>
                <div className="move-route">
                  <button type="button" className="text-link" onClick={() => onPickTable(m.from)}>
                    {t("tableLabel", { n: tableNum(m.from) })}
                  </button>
                  <span className="route-arrow">→</span>
                  <button type="button" className="text-link" onClick={() => onPickTable(m.to)}>
                    {t("tableLabel", { n: tableNum(m.to) })}
                  </button>
                  <span className={`delta-chip ${drop < 0 ? "cold" : "warm"}`}>
                    {t("warmthDelta", { d: drop > 0 ? `+${drop}` : drop })}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {diff.solver && (
        <p className="meta-caption">
          {diff.solver.minimum_moves_proven ? t("provenMin") : t("timeLimitMin")}
        </p>
      )}
    </div>
  );
}

export function NewWeddingModal({ open, onClose, onCreate, disabled, current }) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [hall, setHall] = useState(current?.hall?.id || "M");
  const [tables, setTables] = useState(current?.tables?.length ? String(current.tables.length) : "40");
  const [seatsPerTable, setSeatsPerTable] = useState(
    current?.meta?.seats_per_table ? String(current.meta.seats_per_table) : "10"
  );
  const [arrangement, setArrangement] = useState(current?.arrangement || "fan");
  const [attending, setAttending] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [seed, setSeed] = useState("");

  useEffect(() => {
    if (!open) return;
    setHall(current?.hall?.id || "M");
    setTables(current?.tables?.length ? String(current.tables.length) : "40");
    setSeatsPerTable(current?.meta?.seats_per_table ? String(current.meta.seats_per_table) : "10");
    setArrangement(current?.arrangement || "fan");
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, current]);

  if (!open) return null;

  const isMandap = hall === "M";
  const parsedTables = Math.max(4, Math.min(100, parseInt(tables, 10) || 40));
  const parsedCap = Math.max(4, Math.min(12, parseInt(seatsPerTable, 10) || 10));
  const maxGuests = isMandap ? parsedTables * parsedCap : 500;

  const submit = (e) => {
    e.preventDefault();
    const body = { hall };
    if (isMandap) {
      body.tables = parsedTables;
      body.seats_per_table = parsedCap;
      body.arrangement = arrangement;
      if (width !== "") body.width = parseFloat(width);
      if (height !== "") body.height = parseFloat(height);
    }
    if (attending !== "") {
      body.attending = Math.max(8, Math.min(maxGuests, parseInt(attending, 10) || 8));
    }
    if (seed !== "") body.seed = parseInt(seed, 10);
    onCreate(body);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card modal-wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-wedding-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id="new-wedding-title">{theme.isWedding ? t("modalTitle") : "Configure hall & event"}</h2>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <p className="hint-sm">{t("modalDesc")}</p>
        <form onSubmit={submit} className="modal-form">
          <label>
            <span>{t("hallLayout")}</span>
            <select value={hall} onChange={(e) => setHall(e.target.value)}>
              <option value="M">
                {theme.isWedding ? t("hallMandap") : `${theme.label} Hall (front-centre stage, configurable tables)`}
              </option>
              <option value="B">{t("hallCourtyard")}</option>
            </select>
          </label>

          {isMandap && (
            <>
              <div className="modal-row">
                <label>
                  <span>{t("tablesRange")}</span>
                  <input type="number" min="4" max="100" value={tables} onChange={(e) => setTables(e.target.value)} />
                </label>
                <label>
                  <span>{t("chairsRange")}</span>
                  <input type="number" min="4" max="12" value={seatsPerTable} onChange={(e) => setSeatsPerTable(e.target.value)} />
                </label>
              </div>

              <div className="field">
                <span className="field-label">{t("arrangement")}</span>
                <div className="seg" role="group" aria-label={t("arrangement")}>
                  <button type="button" className={arrangement === "fan" ? "on" : ""} onClick={() => setArrangement("fan")}>
                    {t("fanArcs")}
                  </button>
                  <button type="button" className={arrangement === "rows" ? "on" : ""} onClick={() => setArrangement("rows")}>
                    {t("organizedRows")}
                  </button>
                </div>
              </div>

              <div className="modal-row">
                <label>
                  <span>{t("hallWidth")}</span>
                  <input type="number" min="24" max="90" step="1" placeholder={t("autoFit")} value={width} onChange={(e) => setWidth(e.target.value)} />
                </label>
                <label>
                  <span>{t("hallDepth")}</span>
                  <input type="number" min="18" max="70" step="1" placeholder={t("autoFit")} value={height} onChange={(e) => setHeight(e.target.value)} />
                </label>
              </div>
            </>
          )}

          <div className="modal-row">
            <label>
              <span>{t("guestsMax", { max: maxGuests })}</span>
              <input type="number" min="8" max={maxGuests} placeholder={t("auto")} value={attending} onChange={(e) => setAttending(e.target.value)} />
            </label>
            <label>
              <span>{t("seedNum")}</span>
              <input type="number" min="0" placeholder={t("random")} value={seed} onChange={(e) => setSeed(e.target.value)} />
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn ghost" onClick={onClose}>{t("cancel")}</button>
            <button type="submit" className="btn primary" disabled={disabled}>
              {theme.isWedding ? t("generateWedding") : "Generate layout"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
