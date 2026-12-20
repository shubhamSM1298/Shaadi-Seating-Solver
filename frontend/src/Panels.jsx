import { useEffect, useState } from "react";
import { warmthColor, warmthLabel, textOn } from "./color.js";
import {
  describeUnit,
  describeCorporateUnit,
  explainPlacement,
  tableNum,
  CONCERT_TIER_STYLE,
  getConcertTableTiers,
  getOfficePrestigeMap,
  getOfficeSectionMap,
  OFFICE_CATEGORIES,
  OFFICE_CAT_MAP,
  OFFICE_SECTION_META,
  officeRoleLabel,
  officePrestigeColor,
  officePrestigeText,
} from "./derive.js";
import { useI18n } from "./i18n.jsx";
import { useTheme } from "./themes.jsx";
import { api } from "./api.js";
import { ChangeHistoryList, ReallocationPreviewCard } from "./ReallocationPreview.jsx";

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
  let s = name.replace(/^(Groom|Bride)Friend_/i, "Guest_");
  if (theme.id === "corporate") {
    s = s.replace(/^Uncle_/i, "Executive_").replace(/^Aunt_/i, "Director_").replace(/^Cousin_/i, "Manager_");
  }
  return s;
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
    const isOff = theme.id === "corporate";
    return (
      <div className="tab-body">
        <div className="empty-state">
          <h3>{isOff ? "Ready to seat the office hall" : t("readyTitle")}</h3>
          <p>
            {isOff
              ? `${wedding.meta.attending} corporate attendees across ${wedding.units.length} groups are ready for Front Row, Second Row, Middle Section, and Rear Section assignment.`
              : t("readyDesc", { attending: wedding.meta.attending, groups: wedding.units.length, hall: wedding.hall.name })}
          </p>
          <p className="hint-sm">
            {isOff
              ? "Prioritises Chairman, MD, Directors, GM, VIP Guests, and Important Clients. Zero elderly or family rules."
              : t("readyRules", { min: threshold })}
          </p>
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
  const isOffice = theme.id === "corporate";
  const isConcert = theme.id === "concert";
  const sc = cur.scorecard;

  // Dedicated Concert Overview — Payment Tiers ONLY (ZERO elderly, ZERO heating/warmth!)
  if (isConcert) {
    const tierCounts = sc?.mode === "concert" ? sc.tier_counts : null;
    const tierMap = getConcertTableTiers(wedding.tables, cur.table_tiers);
    const sectionTables = { high: 0, medium: 0, low: 0 };
    for (const tb of wedding.tables) sectionTables[tierMap[tb.id] || "low"] += 1;

    return (
      <div className="tab-body">
        <div className="section-block">
          <div className="section-head">
            <h3>Payment tier sections</h3>
            <span className="score-pill">{sc?.mode === "concert" ? "100% matched" : "Concert mode"}</span>
          </div>
          <div className="warm-list">
            {["high", "medium", "low"].map((k) => {
              const st = CONCERT_TIER_STYLE[k];
              const vis = sc?.mode === "concert" ? sc.soft_scores[`${k}_visibility`] : null;
              return (
                <div className="warm-row" key={k}>
                  <span className="warm-label">{st.section}</span>
                  <span className="warm-track">
                    <span className="warm-fill" style={{ width: `${vis ?? 85}%`, background: st.bg }} />
                  </span>
                  <span className="warm-value">{tierCounts ? tierCounts[k] : sectionTables[k]}</span>
                </div>
              );
            })}
          </div>
          <p className="meta-caption">
            {sc?.mode === "concert"
              ? `Solved in ${solver?.seconds ?? 0}s · No heating · No elderly rules`
              : "Click Re-seat hall to apply strict High / Medium / Low payment-tier seating."}
          </p>
        </div>

        <div className="section-block compact">
          <button type="button" className="subtle-action" onClick={onOpenNewWedding}>
            Switch hall or configure event
          </button>
        </div>
      </div>
    );
  }

  // Dedicated Office Overview — VIP & Hierarchy ONLY (ZERO elderly, ZERO family/friends, ZERO warmth!)
  if (isOffice) {
    const hc = sc?.mode === "office" ? sc.hierarchy_counts : null;
    const secCounts = sc?.mode === "office" ? sc.section_counts : null;
    const os = sc?.mode === "office" ? sc.soft_scores : null;
    const lateIds = new Set(cur.office_late_ids || wedding.office_late_ids || []);

    return (
      <div className="tab-body">
        <div className="section-block">
          <div className="section-head">
            <h3>Corporate seating priority</h3>
            <span className="score-pill">{os ? `${os.overall}/100` : "Office mode"}</span>
          </div>
          {os ? (
            <div className="mini-score-grid">
              <div><span>Chairman</span><strong>{os.chairman_prestige}</strong></div>
              <div><span>Front Row</span><strong>{os.executive_visibility}</strong></div>
              <div><span>VIP &amp; Clients</span><strong>{os.vip_priority}</strong></div>
              <div><span>Average</span><strong>{os.attendee_average}</strong></div>
            </div>
          ) : (
            <p className="hint-sm">Click Re-seat hall to assign Front Row, Second Row, Middle Section, and Rear Section strictly by corporate designation and VIP status.</p>
          )}

          {secCounts && (
            <div className="office-sec-list" style={{ marginTop: 10 }}>
              {["Front Row", "Second Row", "Middle Section", "Rear Section"].map((sec) => {
                const meta = OFFICE_SECTION_META[sec];
                return (
                  <div key={sec} className="office-sec-row">
                    <div>
                      <strong><i style={{ background: meta.bg }} />{sec}</strong>
                      <span>{meta.desc}</span>
                    </div>
                    <strong>{secCounts[sec] ?? 0}</strong>
                  </div>
                );
              })}
            </div>
          )}

          {hc && (
            <div className="role-pills" style={{ marginTop: 10 }}>
              {OFFICE_CATEGORIES.map((c) => (
                <span key={c.id} className="role-pill">
                  <span>{c.label}</span>
                  <strong>{hc[c.id] ?? 0}</strong>
                </span>
              ))}
            </div>
          )}

          <p className="meta-caption">
            {sc?.mode === "office"
              ? `Solved in ${solver?.seconds ?? 0}s · Late RSVP retains category · No elderly bias`
              : `${s.tables_used} of ${wedding.tables.length} tables in use`}
            {lateIds.size > 0 ? ` · ${lateIds.size} Late RSVP group(s)` : ""}
          </p>
        </div>

        <div className="section-block compact">
          <button type="button" className="subtle-action" onClick={onOpenNewWedding}>
            Switch hall or configure event
          </button>
        </div>
      </div>
    );
  }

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

export function TableTab({
  table,
  units,
  stats,
  conflictInfo,
  constraints,
  onSelectTable,
  wedding,
  onUpdateOfficeCategory,
  busy,
}) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";
  const officeRoles = wedding?.current?.office_roles ?? {};
  const officeCats = wedding?.current?.office_categories ?? wedding?.office_categories ?? {};
  const officeLateIds = new Set(wedding?.current?.office_late_ids ?? wedding?.office_late_ids ?? []);
  const officeSections = isOffice && wedding ? getOfficeSectionMap(wedding.tables, wedding.current?.table_sections) : {};
  const concertUnitTiers = wedding?.current?.concert_tiers ?? {};
  const concertTableTiers = isConcert && wedding ? getConcertTableTiers(wedding.tables, wedding.current?.table_tiers) : {};
  const officePrestige = isOffice && wedding ? getOfficePrestigeMap(wedding.tables, wedding.current?.table_prestige) : {};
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
  const clearance = isConcert || isOffice ? 0 : units.reduce((n, u) => n + u.wheelchair * lost, 0);
  const groom = stats?.groom ?? 0;
  const bride = stats?.bride ?? 0;
  const free = Math.max(0, table.capacity - groom - bride - clearance);

  const cTier = isConcert ? concertTableTiers[table.id] || "low" : null;
  const cStyle = cTier ? CONCERT_TIER_STYLE[cTier] : null;
  const oPrest = isOffice ? officePrestige[table.id] ?? 50 : null;
  const badgeBg = isConcert ? cStyle.bg : isOffice ? officePrestigeColor(oPrest) : warmthColor(table.warmth);
  const badgeFg = isConcert ? cStyle.fg : isOffice ? officePrestigeText(oPrest) : textOn(table.warmth);

  return (
    <div className="tab-body">
      <div className="table-hero">
        <div className="table-hero-top">
          <span
            className="table-badge"
            style={{ background: badgeBg, color: badgeFg }}
          >
            {tableNum(table.id)}
          </span>
          <div>
            <h3>{t("tableLabel", { n: tableNum(table.id) })}</h3>
            <p className="table-sub">
              {isConcert
                ? `${cStyle.section} · ${cStyle.label}`
                : isOffice
                ? `${officeSections[table.id] || "Corporate"} · Prestige ${Math.round(oPrest)}`
                : `${localizedWarmthLabel(table.warmth, t)} · ${t("warmthSuffix", { w: Math.round(table.warmth) })}${table.accessible ? ` · ${t("wcAccessible")}` : ""}`}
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
                  <strong>{isOffice ? describeCorporateUnit(u, officeRoles, officeCats) : describeUnit(u, t)}</strong>
                  {isOffice && officeLateIds.has(u.id) && <em className="mini-tag vip">Late RSVP</em>}
                  <span className="unit-id">{u.id}</span>
                </div>

                {isConcert ? (
                  <div className="why-list">
                    <p className="why-line">
                      {cStyle.section} ({cStyle.label}) payment-tier seating — allocated strictly by ticket price.
                    </p>
                  </div>
                ) : isOffice ? (
                  <div className="why-list">
                    <p className="why-line">
                      {officeRoleLabel(u, officeRoles, officeCats)} — {officeSections[table.id] || "Corporate"} (Prestige {Math.round(oPrest)}).
                      {officeLateIds.has(u.id) ? " Late RSVP status retained category priority." : ""}
                    </p>
                    {onUpdateOfficeCategory && (
                      <label className="inline-cat-edit">
                        <span>Category</span>
                        <select
                          disabled={busy}
                          value={officeCats[u.id] || officeRoles[u.id]?.title || u.office_category || "employee"}
                          onChange={(e) => onUpdateOfficeCategory(u.id, e.target.value)}
                        >
                          {OFFICE_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>{c.label} ({c.section})</option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>
                ) : (
                  why.length > 0 && (
                    <div className="why-list">
                      {why.map((w, i) => (
                        <p key={i} className={`why-line${i > 0 && w.includes("!") ? " bad" : ""}`}>{w}</p>
                      ))}
                    </div>
                  )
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
                      {isConcert ? (
                        <em className="mini-tag vip">
                          {CONCERT_TIER_STYLE[concertUnitTiers[u.id] || cTier]?.label || "Ticket"}
                        </em>
                      ) : isOffice ? (
                        (() => {
                          const catKey = officeCats[u.id] || officeRoles[u.id]?.title;
                          const meta = OFFICE_CAT_MAP[catKey];
                          if (!meta) return null;
                          return (
                            <em className={`mini-tag ${meta.rank >= 4 ? "role-grandparent" : meta.rank >= 3 ? "vip" : "role-parent"}`}>
                              {meta.short}
                            </em>
                          );
                        })()
                      ) : (
                        <>
                          {m.role && m.role !== "relative" && m.role !== "friend" && (
                            <em className={`mini-tag role-${m.role}`}>{m.role}</em>
                          )}
                          {m.vip && m.role !== "grandparent" && <em className="mini-tag vip">VIP</em>}
                          {m.elderly && m.role !== "grandparent" && <em className="mini-tag elder">{t("elderlyTag")}</em>}
                          {m.wheelchair && <em className="mini-tag wc">{t("wheelchairTag")}</em>}
                        </>
                      )}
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

export function RsvpTab({
  wedding,
  disabled,
  onSubmit,
  onUpdateOfficeCategory,
  officeProposal,
  onProposeOfficeRsvp,
  onConfirmOfficeRsvp,
  onCancelOfficeRsvp,
  diff,
  onPickTable,
  onUndo,
  canUndo,
}) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isOffice = theme.id === "corporate";
  const [type, setType] = useState("family");
  const [size, setSize] = useState(4);
  const [side, setSide] = useState("groom");
  const [elderly, setElderly] = useState(0);
  const [wheelchair, setWheelchair] = useState(0);

  // Dedicated Office corporate registration & Late RSVP state
  const [officeName, setOfficeName] = useState("");
  const [officeCategory, setOfficeCategory] = useState("vip_guest");
  const [officeDept, setOfficeDept] = useState("");
  const [officeSize, setOfficeSize] = useState(1);
  const [isLateStatus, setIsLateStatus] = useState(true);

  if (isOffice) {
    const catMeta = OFFICE_CAT_MAP[officeCategory];
    const officeRoles = wedding.current?.office_roles ?? {};
    const officeCats = wedding.current?.office_categories ?? wedding.office_categories ?? {};
    const officeLateIds = new Set(wedding.current?.office_late_ids ?? wedding.office_late_ids ?? []);
    const lateUnits = wedding.units.filter((u) => officeLateIds.has(u.id));
    const plan = wedding.current?.plan ?? {};
    const tableSections = getOfficeSectionMap(wedding.tables, wedding.current?.table_sections);

    return (
      <div className="tab-body">
        <div className="section-block modal-form">
          <h3>Corporate Late RSVP &amp; Guest Entry</h3>
          <p className="hint-sm">
            Late RSVP is an <strong>RSVP status</strong>, not a guest category. A Chairman or VIP Client who confirms late still receives Front / Second Row priority.
          </p>

          <label>
            <span>Guest / Group Name</span>
            <input
              type="text"
              placeholder="e.g. Rajesh Nair (Apex Corp)"
              value={officeName}
              onChange={(e) => setOfficeName(e.target.value)}
            />
          </label>

          <label>
            <span>Corporate Guest Category</span>
            <select value={officeCategory} onChange={(e) => setOfficeCategory(e.target.value)}>
              {OFFICE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} — {c.section}
                </option>
              ))}
            </select>
          </label>

          <div className="modal-row">
            <label>
              <span>Attendees (1–10)</span>
              <input
                type="number"
                min="1"
                max="10"
                value={officeSize}
                onChange={(e) => setOfficeSize(Math.max(1, Math.min(10, parseInt(e.target.value, 10) || 1)))}
              />
            </label>
            <label>
              <span>Department (optional)</span>
              <input
                type="text"
                placeholder="e.g. Executive Office"
                value={officeDept}
                onChange={(e) => setOfficeDept(e.target.value)}
              />
            </label>
          </div>

          <label className="check-row">
            <input
              type="checkbox"
              checked={isLateStatus}
              onChange={(e) => setIsLateStatus(e.target.checked)}
            />
            <span>Mark as Late RSVP (status badge only — keeps {catMeta.section} priority)</span>
          </label>

          <div className="corp-prio-preview">
            <span>Target priority:</span>
            <strong>{catMeta.label}</strong>
            <em className={`mini-tag ${catMeta.isVip ? "vip" : "role-parent"}`}>{catMeta.section}</em>
          </div>

          <button
            type="button"
            className="btn primary wide"
            disabled={disabled}
            onClick={() => {
              const payload = {
                mode: "office",
                size: officeSize,
                office_category: officeCategory,
                guest_name: officeName.trim() || undefined,
                department: officeDept.trim() || undefined,
                is_late_rsvp: isLateStatus,
              };
              if (onProposeOfficeRsvp) onProposeOfficeRsvp(payload);
              else onSubmit(payload);
              setOfficeName("");
            }}
          >
            Preview Reallocation
          </button>

          {disabled && !wedding.current && (
            <p className="hint-sm center-note">{t("seatFirstHint")}</p>
          )}
        </div>

        <ReallocationPreviewCard
          proposal={officeProposal || wedding.office_pending_proposal}
          busy={disabled}
          onConfirm={onConfirmOfficeRsvp}
          onCancel={onCancelOfficeRsvp}
        />

        {diff && diff.new_unit?.type === "corporate" && (
          <OfficeDiffCard diff={diff} onPickTable={onPickTable} onUndo={onUndo} canUndo={canUndo} />
        )}

        <div className="section-block">
          <div className="section-head">
            <h3>Late RSVP guest list</h3>
            <span className="micro-note">{lateUnits.length} group(s)</span>
          </div>
          {lateUnits.length === 0 ? (
            <p className="hint-sm">No late corporate RSVPs added yet. Add a Chairman, VIP Guest, or Client above to verify priority retention.</p>
          ) : (
            <ul className="ticket-mini-list">
              {lateUnits.map((u) => {
                const tid = plan[u.id];
                const curCat = officeCats[u.id] || officeRoles[u.id]?.title || u.office_category || "employee";
                return (
                  <li key={u.id} className="corp-late-card">
                    <div className="clc-top">
                      <div>
                        <strong>{u.members[0]?.name || u.id}</strong>
                        <span className="pt-sub">
                          {u.id} · {u.size} seat(s) · <em className="mini-tag vip">Late RSVP</em>
                        </span>
                      </div>
                      {tid && (
                        <button type="button" className="text-link" onClick={() => onPickTable(tid)}>
                          Table {tableNum(tid)} ({tableSections[tid] || ""})
                        </button>
                      )}
                    </div>
                    {onUpdateOfficeCategory && (
                      <select
                        disabled={disabled}
                        value={curCat}
                        onChange={(e) => onUpdateOfficeCategory(u.id, e.target.value)}
                      >
                        {OFFICE_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>{c.label} ({c.section})</option>
                        ))}
                      </select>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <ChangeHistoryList history={wedding.office_change_history} />
      </div>
    );
  }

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

function OfficeDiffCard({ diff, onPickTable, onUndo, canUndo }) {
  if (diff.fits === false) {
    return (
      <div className="receipt alert">
        <p className="receipt-kicker">Could not assign seat</p>
        <h4>Insufficient capacity</h4>
        <ul className="plain-list">
          {(diff.reasons || []).map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </div>
    );
  }
  const u = diff.new_unit;
  return (
    <div className="receipt">
      <div className="receipt-top">
        <div>
          <p className="receipt-kicker">Corporate seating slip</p>
          <h4>{u.category_label} · {u.section}</h4>
        </div>
        {canUndo && <button type="button" className="chip-btn" onClick={onUndo}>Undo</button>}
      </div>
      <p className="receipt-summary">
        Placed <strong>{u.id}</strong> ({u.size} seat{u.size === 1 ? "" : "s"}{u.is_late_rsvp ? ", Late RSVP status" : ""}) at{" "}
        <button type="button" className="text-link" onClick={() => onPickTable(u.table)}>
          Table {tableNum(u.table)}
        </button>.
      </p>
      {diff.moved?.length > 0 && (
        <ul className="moves-list">
          {diff.moved.map((m) => (
            <li key={m.id}>
              <div className="move-who">
                <strong>{m.id}</strong>
                <span>{m.category} · {m.size} seat(s)</span>
              </div>
              <div className="move-route">
                <button type="button" className="text-link" onClick={() => onPickTable(m.from)}>T{tableNum(m.from)}</button>
                <span className="route-arrow">→</span>
                <button type="button" className="text-link" onClick={() => onPickTable(m.to)}>T{tableNum(m.to)}</button>
              </div>
            </li>
          ))}
        </ul>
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

const STARTER_LAYOUTS = [
  { id: "preset-intimate", name: "Intimate (20 tables)", hall: "M", tables: 20, seats_per_table: 8, arrangement: "fan", width: 34, height: 24, concert_sections: [{ id: "high", rows: 2, cols: 10 }, { id: "medium", rows: 3, cols: 12 }, { id: "low", rows: 3, cols: 14 }] },
  { id: "preset-standard", name: "Standard (40 tables)", hall: "M", tables: 40, seats_per_table: 10, arrangement: "fan", width: 49, height: 31, concert_sections: [{ id: "high", rows: 3, cols: 14 }, { id: "medium", rows: 4, cols: 16 }, { id: "low", rows: 4, cols: 18 }] },
  { id: "preset-grand", name: "Grand Gala (64 tables)", hall: "M", tables: 64, seats_per_table: 10, arrangement: "rows", width: 64, height: 38, concert_sections: [{ id: "high", rows: 4, cols: 18 }, { id: "medium", rows: 5, cols: 20 }, { id: "low", rows: 5, cols: 22 }] },
];

export function NewWeddingModal({ open, onClose, onCreate, disabled, current, concert, onApplyConcertLayout, onSwitchTheme }) {
  const { t } = useI18n();
  const { theme, themeId } = useTheme();
  const isConcertTheme = theme.id === "concert";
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
  const [savedLayouts, setSavedLayouts] = useState([]);
  const [presetName, setPresetName] = useState("");
  const [presetMsg, setPresetMsg] = useState(null);
  const [concertRows, setConcertRows] = useState([
    { id: "high", label: "Section 1 · Front (High)", rows: 3, cols: 14 },
    { id: "medium", label: "Section 2 · Middle (Medium)", rows: 4, cols: 16 },
    { id: "low", label: "Section 3 · Rear (Low)", rows: 4, cols: 18 },
  ]);

  useEffect(() => {
    if (!open) return;
    setHall(current?.hall?.id || "M");
    setTables(current?.tables?.length ? String(current.tables.length) : "40");
    setSeatsPerTable(current?.meta?.seats_per_table ? String(current.meta.seats_per_table) : "10");
    setArrangement(current?.arrangement || "fan");
    setPresetMsg(null);
    if (concert?.sections?.length === 3) {
      setConcertRows(concert.sections.map((s) => ({ id: s.id, label: s.label, rows: s.rows, cols: s.cols })));
    }
    api.getLayouts().then((d) => {
      setSavedLayouts(d.layouts || []);
      if (d.concert_sections?.length === 3) {
        setConcertRows(d.concert_sections.map((s) => ({ id: s.id, label: s.label, rows: s.rows, cols: s.cols })));
      }
    }).catch(() => {});
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, current, concert]);

  if (!open) return null;

  const isMandap = hall === "M";
  const parsedTables = Math.max(4, Math.min(100, parseInt(tables, 10) || 40));
  const parsedCap = Math.max(4, Math.min(12, parseInt(seatsPerTable, 10) || 10));
  const maxGuests = isMandap ? parsedTables * parsedCap : 500;
  const concertTotalCap = concertRows.reduce((s, r) => s + (parseInt(r.rows, 10) || 1) * (parseInt(r.cols, 10) || 4), 0);

  const applyPreset = (p) => {
    setHall(p.hall || "M");
    setTables(String(p.tables || 40));
    setSeatsPerTable(String(p.seats_per_table || 10));
    setArrangement(p.arrangement || "fan");
    setWidth(p.width ? String(p.width) : "");
    setHeight(p.height ? String(p.height) : "");
    if (p.concert_sections?.length === 3) {
      setConcertRows((prev) => prev.map((cur) => {
        const match = p.concert_sections.find((s) => s.id === cur.id);
        return match ? { ...cur, rows: match.rows, cols: match.cols } : cur;
      }));
    }
    setPresetMsg(`Loaded "${p.name}". Click Generate / Apply to use it in ${theme.label}.`);
  };

  const handleSavePreset = async () => {
    if (!presetName.trim()) return;
    try {
      const res = await api.saveLayout({
        name: presetName.trim(),
        hall,
        tables: parsedTables,
        seats_per_table: parsedCap,
        arrangement,
        width: width !== "" ? parseFloat(width) : null,
        height: height !== "" ? parseFloat(height) : null,
        attending: attending !== "" ? parseInt(attending, 10) : null,
        concert_sections: concertRows.map((r) => ({ id: r.id, rows: parseInt(r.rows, 10) || 1, cols: parseInt(r.cols, 10) || 4 })),
      });
      setSavedLayouts(res.layouts || []);
      setPresetName("");
      setPresetMsg(`Saved "${res.saved.name}" — now reusable across Wedding, Office, Concert & Banquet!`);
    } catch (e) {
      setPresetMsg(e.message || "Could not save layout.");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (isConcertTheme && onApplyConcertLayout) {
      onApplyConcertLayout(
        concertRows.map((r) => ({
          id: r.id,
          rows: Math.max(1, Math.min(10, parseInt(r.rows, 10) || 1)),
          cols: Math.max(4, Math.min(30, parseInt(r.cols, 10) || 4)),
        }))
      );
      onClose();
      return;
    }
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
          <h2 id="new-wedding-title">Hall &amp; Layout Studio ({theme.label})</h2>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <p className="hint-sm">Customise your hall dimensions, tables, or concert section grid, and save reusable presets for any theme.</p>

        {/* Cross-theme Reusable Layout Presets */}
        <div className="reg-tpl-box" style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <strong>Reusable Layouts (use in any theme)</strong>
            {onSwitchTheme && (
              <label className="reg-mini-field">
                <span>Apply to theme</span>
                <select value={themeId} onChange={(e) => onSwitchTheme(e.target.value)}>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Office</option>
                  <option value="concert">Concert</option>
                  <option value="festive">Banquet</option>
                </select>
              </label>
            )}
          </div>
          <div className="reg-tpl-pills">
            {STARTER_LAYOUTS.map((p) => (
              <button key={p.id} type="button" className="chip-btn" onClick={() => applyPreset(p)}>
                {p.name}
              </button>
            ))}
            {savedLayouts.map((p) => (
              <span key={p.id} style={{ display: "inline-flex", gap: 3, alignItems: "center" }}>
                <button type="button" className="chip-btn" onClick={() => applyPreset(p)}>
                  ★ {p.name}
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  title="Delete saved layout"
                  onClick={async () => {
                    const d = await api.deleteLayout(p.id);
                    setSavedLayouts(d.layouts || []);
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="reg-inline-add">
            <input type="text" placeholder="Save current layout as… (e.g. Campus Auditorium)" value={presetName} onChange={(e) => setPresetName(e.target.value)} />
            <button type="button" className="btn ghost" disabled={!presetName.trim()} onClick={handleSavePreset}>Save Layout</button>
          </div>
          {presetMsg && <p className="hint-sm" style={{ margin: 0, color: "#1c6b42", fontWeight: 600 }}>{presetMsg}</p>}
        </div>

        <form onSubmit={submit} className="modal-form">
          {isConcertTheme ? (
            <>
              <p className="hint-sm" style={{ margin: 0 }}>
                Customise the 3 stage-facing Concert sections. Total capacity: <strong>{concertTotalCap} seats</strong>.
              </p>
              {concertRows.map((sec, idx) => (
                <div key={sec.id} className="reg-list-row">
                  <strong style={{ flex: 1, fontSize: "0.82rem" }}>{sec.label}</strong>
                  <label className="reg-mini-field">
                    <span>Rows</span>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={sec.rows}
                      onChange={(e) => {
                        const next = [...concertRows];
                        next[idx] = { ...sec, rows: Math.max(1, Math.min(10, parseInt(e.target.value, 10) || 1)) };
                        setConcertRows(next);
                      }}
                    />
                  </label>
                  <label className="reg-mini-field">
                    <span>Seats/row</span>
                    <input
                      type="number"
                      min="4"
                      max="30"
                      value={sec.cols}
                      onChange={(e) => {
                        const next = [...concertRows];
                        next[idx] = { ...sec, cols: Math.max(4, Math.min(30, parseInt(e.target.value, 10) || 4)) };
                        setConcertRows(next);
                      }}
                    />
                  </label>
                  <span className="micro-note" style={{ minWidth: 64, textAlign: "right" }}>{sec.rows * sec.cols} seats</span>
                </div>
              ))}
              <div className="modal-actions">
                <button type="button" className="btn ghost" onClick={onClose}>{t("cancel")}</button>
                <button type="submit" className="btn primary" disabled={disabled}>
                  Apply Concert Layout
                </button>
              </div>
            </>
          ) : (
            <>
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
          </>
          )}
        </form>
      </div>
    </div>
  );
}
