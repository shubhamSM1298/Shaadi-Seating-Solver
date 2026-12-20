import { useMemo, useState } from "react";
import { warmthColor, warmthLabel, textOn } from "./color.js";
import {
  tableNum,
  getConcertTableTiers,
  CONCERT_TIER_STYLE,
  getOfficePrestigeMap,
  getOfficeSectionMap,
  OFFICE_CATEGORIES,
  OFFICE_SECTION_META,
  officePrestigeColor,
  officePrestigeText,
} from "./derive.js";
import { useI18n } from "./i18n.jsx";
import { useTheme } from "./themes.jsx";

function locWarmth(w, t) {
  const lbl = warmthLabel(w);
  if (lbl === "Toasty") return t("warmToasty");
  if (lbl === "Warm") return t("warmWarm");
  if (lbl === "Mild") return t("warmMild");
  return t("warmCool");
}

// Hand-crafted SVG donut chart comparing Groom (Sindoor) vs Bride (Peacock teal)
function SideDonut({ aCount, bCount, labelA, labelB, t }) {
  const total = aCount + bCount || 1;
  const gPct = aCount / total;
  const r = 42;
  const c = 2 * Math.PI * r;
  const gDash = gPct * c;
  const bDash = (1 - gPct) * c;

  return (
    <div className="dash-donut-wrap">
      <svg viewBox="0 0 116 116" className="dash-donut" role="img" aria-label={`${labelA} ${aCount}, ${labelB} ${bCount}`}>
        <circle cx="58" cy="58" r={r} fill="none" stroke="#efe4d2" strokeWidth="14" />
        <circle
          cx="58"
          cy="58"
          r={r}
          fill="none"
          stroke="var(--terracotta)"
          strokeWidth="14"
          strokeDasharray={`${gDash} ${c}`}
          transform="rotate(-90 58 58)"
          strokeLinecap="butt"
        />
        <circle
          cx="58"
          cy="58"
          r={r}
          fill="none"
          stroke="var(--teal)"
          strokeWidth="14"
          strokeDasharray={`${bDash} ${c}`}
          strokeDashoffset={-gDash}
          transform="rotate(-90 58 58)"
          strokeLinecap="butt"
        />
        <text x="58" y="54" textAnchor="middle" className="donut-big">
          {aCount + bCount}
        </text>
        <text x="58" y="68" textAnchor="middle" className="donut-sub">
          {t("people")}
        </text>
      </svg>

      <div className="donut-legend">
        <div className="dl-row">
          <i className="dl-dot groom" />
          <span className="dl-label">{labelA}</span>
          <strong>{aCount}</strong>
          <span className="dl-pct">{Math.round(gPct * 100)}%</span>
        </div>
        <div className="dl-row">
          <i className="dl-dot bride" />
          <span className="dl-label">{labelB}</span>
          <strong>{bCount}</strong>
          <span className="dl-pct">{Math.round((1 - gPct) * 100)}%</span>
        </div>
      </div>
    </div>
  );
}

function WarmBar({ label, value, threshold }) {
  if (value == null) return null;
  const pct = Math.max(4, Math.min(100, ((value - 50) / 50) * 100));
  const tPct = Math.max(4, Math.min(100, ((threshold - 50) / 50) * 100));
  return (
    <div className="dash-warm-row">
      <span className="dw-label">{label}</span>
      <span className="dw-track">
        <span className="dw-fill" style={{ width: `${pct}%`, background: warmthColor(value) }} />
        <i className="dw-mark" style={{ left: `${tPct}%` }} aria-hidden="true" />
      </span>
      <strong className="dw-val">{value}</strong>
    </div>
  );
}

export default function Dashboard({
  wedding,
  derived,
  onOpenTable,
  onSeat,
  onOpenConfig,
  onClearData,
  busy,
}) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("number");

  const { tableUnits, tableStats, conflictPairs, conflictTables, plan } = derived;
  const cur = wedding.current;
  const hasPlan = Boolean(plan && cur);
  const threshold = wedding.constraints?.elderly_min_warmth ?? 70;
  const lostPerWc = wedding.constraints?.seats_lost_per_wheelchair ?? 2;

  // Guest composition (works both before and after solving!)
  const summary = useMemo(() => {
    let groom = 0;
    let bride = 0;
    let familyGuests = 0;
    let friendGuests = 0;
    let elderly = 0;
    let wheelchair = 0;
    let familyUnits = 0;
    let friendUnits = 0;

    for (const u of wedding.units) {
      if (u.side === "groom") groom += u.size;
      else bride += u.size;
      if (u.type === "friends") {
        friendGuests += u.size;
        friendUnits += 1;
      } else {
        familyGuests += u.size;
        familyUnits += 1;
      }
      elderly += u.elderly;
      wheelchair += u.wheelchair;
    }

    const totalSeats = wedding.tables.reduce((n, tb) => n + tb.capacity, 0);
    const totalGuests = groom + bride;
    const clearanceSeats = wheelchair * lostPerWc;
    const usedSeats = totalGuests + clearanceSeats;
    const utilPct = totalSeats ? Math.round((usedSeats / totalSeats) * 100) : 0;

    // Warmth zones across all tables
    const zones = [
      { key: "toasty", label: t("warmToasty"), color: warmthColor(88), range: "82+", tables: 0, guests: 0 },
      { key: "warm", label: t("warmWarm"), color: warmthColor(76), range: "72–81", tables: 0, guests: 0 },
      { key: "mild", label: t("warmMild"), color: warmthColor(67), range: "64–71", tables: 0, guests: 0 },
      { key: "cool", label: t("warmCool"), color: warmthColor(58), range: "<64", tables: 0, guests: 0 },
    ];
    for (const tb of wedding.tables) {
      const st = tableStats.get(tb.id);
      const z =
        tb.warmth >= 82 ? zones[0] : tb.warmth >= 72 ? zones[1] : tb.warmth >= 64 ? zones[2] : zones[3];
      z.tables += 1;
      z.guests += st?.guests ?? 0;
    }

    // Check elderly / wheelchair compliance
    let elderlyWarmOk = 0;
    let wcAccessOk = 0;
    if (hasPlan) {
      for (const u of wedding.units) {
        const tid = plan[u.id];
        const tb = wedding.tables.find((x) => x.id === tid);
        if (!tb) continue;
        if (u.elderly > 0 && tb.warmth >= threshold) elderlyWarmOk += u.elderly;
        if (u.wheelchair > 0 && tb.accessible) wcAccessOk += u.wheelchair;
      }
    }

    return {
      groom,
      bride,
      familyGuests,
      friendGuests,
      familyUnits,
      friendUnits,
      elderly,
      wheelchair,
      totalSeats,
      totalGuests,
      clearanceSeats,
      usedSeats,
      utilPct,
      zones,
      elderlyWarmOk,
      wcAccessOk,
    };
  }, [wedding, tableStats, hasPlan, plan, threshold, lostPerWc, t]);

  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";
  const scMode = cur?.scorecard?.mode;
  const concertTierMap = useMemo(
    () => (isConcert ? getConcertTableTiers(wedding.tables, cur?.table_tiers) : {}),
    [isConcert, wedding.tables, cur?.table_tiers]
  );
  const officePrestigeMap = useMemo(
    () => (isOffice ? getOfficePrestigeMap(wedding.tables, cur?.table_prestige) : {}),
    [isOffice, wedding.tables, cur?.table_prestige]
  );
  const officeSectionMap = useMemo(
    () => (isOffice ? getOfficeSectionMap(wedding.tables, cur?.table_sections) : {}),
    [isOffice, wedding.tables, cur?.table_sections]
  );
  const officeRoles = cur?.office_roles ?? {};
  const officeCats = cur?.office_categories ?? wedding.office_categories ?? {};
  const officeLateIds = useMemo(
    () => new Set(cur?.office_late_ids ?? wedding.office_late_ids ?? []),
    [cur?.office_late_ids, wedding.office_late_ids]
  );
  const officeStats = useMemo(() => {
    if (!isOffice) return null;
    const sections = { "Front Row": 0, "Second Row": 0, "Middle Section": 0, "Rear Section": 0 };
    const catCounts = Object.fromEntries(OFFICE_CATEGORIES.map((c) => [c.id, 0]));
    let vipTotal = 0;
    for (const u of wedding.units) {
      const key = officeCats[u.id] || officeRoles[u.id]?.title || (u.vip ? "vip_guest" : "employee");
      if (key in catCounts) catCounts[key] += u.size;
      const tid = plan?.[u.id];
      const sec = tid ? officeSectionMap[tid] : null;
      if (sec && sec in sections) sections[sec] += u.size;
      if (u.vip || ["chairman", "md", "director", "gm", "vip_guest", "important_client", "business_partner", "dept_head", "senior_mgmt"].includes(key)) {
        vipTotal += u.size;
      }
    }
    return { sections, catCounts, vipTotal };
  }, [isOffice, wedding.units, officeCats, officeRoles, officeSectionMap, plan]);

  const rows = useMemo(() => {
    const filtered = wedding.tables.filter((tb) => {
      const st = tableStats.get(tb.id);
      if (isOffice) {
        const unitsHere = tableUnits.get(tb.id) ?? [];
        if (filter === "front") return officeSectionMap[tb.id] === "Front Row";
        if (filter === "second") return officeSectionMap[tb.id] === "Second Row";
        if (filter === "middle") return officeSectionMap[tb.id] === "Middle Section";
        if (filter === "rear") return officeSectionMap[tb.id] === "Rear Section";
        if (filter === "vip") return unitsHere.some((u) => (officeRoles[u.id]?.rank ?? 0) >= 4);
        if (filter === "late") return unitsHere.some((u) => officeLateIds.has(u.id));
        return true;
      }
      if (filter === "occupied") return (st?.guests ?? 0) > 0;
      if (filter === "empty") return (st?.guests ?? 0) === 0;
      if (filter === "accessible") return tb.accessible;
      if (filter === "conflicts") return conflictTables.has(tb.id);
      return true;
    });
    return filtered.sort((a, b) => {
      if (sortBy === "warmth") return isOffice ? (officePrestigeMap[b.id] ?? 0) - (officePrestigeMap[a.id] ?? 0) : b.warmth - a.warmth;
      if (sortBy === "seats") {
        return (tableStats.get(b.id)?.used ?? 0) - (tableStats.get(a.id)?.used ?? 0);
      }
      return tableNum(a.id) - tableNum(b.id);
    });
  }, [wedding.tables, tableStats, conflictTables, filter, sortBy, isOffice, tableUnits, officeSectionMap, officeRoles, officeLateIds, officePrestigeMap]);

  const maxZoneTables = Math.max(1, ...summary.zones.map((z) => z.tables));
  const broken = cur?.violations?.length ?? 0;
  const elderlyAvg = cur?.stats?.avg_warmth_elderly;
  const hasMandap = Boolean(wedding.mandap);

  return (
    <main className="dash">
      {/* Header strip */}
      <div className="dash-head">
        <div>
          <h2 className="dash-title">{theme.isWedding ? t("dashTitle") : `${theme.label} seating dashboard`}</h2>
          <p className="dash-sub">
            {isOffice ? "Corporate hierarchy, VIP seating priority & Late RSVP status." : t("dashSubtitle")}
          </p>
        </div>
        <div className="dash-head-actions" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {!hasPlan && (
            <button type="button" className="btn primary" disabled={busy} onClick={onSeat}>
              {t("seatEveryone")}
            </button>
          )}
          {onClearData && (
            <button
              type="button"
              className="btn ghost"
              disabled={busy}
              onClick={onClearData}
              style={{ color: "#a82828", borderColor: "rgba(168,40,40,0.38)" }}
            >
              Clear Data
            </button>
          )}
        </div>
      </div>

      {!hasPlan && (
        <div className="dash-banner">
          <span>{t("dashEmptyNote")}</span>
          <button type="button" className="btn primary" disabled={busy} onClick={onSeat}>
            {t("seatEveryone")}
          </button>
        </div>
      )}

      {hasPlan && cur.metrics && (
        <div className="engine-metrics-strip" role="region" aria-label="Optimisation engine telemetry">
          <span><strong>Strategy:</strong> {cur.metrics.theme}</span>
          <span><strong>Algorithm:</strong> {cur.metrics.algorithm}</span>
          <span><strong>Score:</strong> {cur.metrics.score} / 100</span>
          <span><strong>Time:</strong> {cur.metrics.seconds}s</span>
          <span><strong>Iterations:</strong> {cur.metrics.iterations}</span>
          <span><strong>Violations:</strong> {cur.metrics.violation_count}</span>
        </div>
      )}

      {/* 4 KPI cards */}
      <section className="dash-kpis">
        <div className="kpi-card kpi-sindoor">
          <span className="kpi-label">{isOffice ? "Corporate attendees" : t("kpiTotalGuests")}</span>
          <strong className="kpi-value">{summary.totalGuests}</strong>
          <span className="kpi-meta">
            {isOffice
              ? `${officeStats?.vipTotal ?? 0} executives / VIP / clients · ${officeLateIds.size} Late RSVP`
              : `${t("familiesCount", { n: summary.familyUnits })} · ${t("friendsGroupsCount", { n: summary.friendUnits })}`}
          </span>
        </div>

        <div className="kpi-card kpi-marigold">
          <span className="kpi-label">{t("kpiSeatUtil")}</span>
          <strong className="kpi-value">{hasPlan ? `${summary.utilPct}%` : `${summary.totalSeats}`}</strong>
          <div className="kpi-bar">
            <span style={{ width: `${summary.utilPct}%` }} />
          </div>
          <span className="kpi-meta">
            {t("ofTotalSeats", { used: summary.usedSeats, total: summary.totalSeats })}
          </span>
        </div>

        {isConcert ? (
          <div className="kpi-card kpi-teal">
            <span className="kpi-label">Tier compliance</span>
            <strong className="kpi-value">
              {hasPlan && scMode === "concert" ? `${cur.scorecard.soft_scores.tier_compliance}%` : "—"}
            </strong>
            <span className="kpi-meta">High / Medium / Low sections</span>
          </div>
        ) : isOffice ? (
          <div className="kpi-card kpi-teal">
            <span className="kpi-label">Chairman prestige</span>
            <strong className="kpi-value">
              {hasPlan && scMode === "office" ? cur.scorecard.soft_scores.chairman_prestige : "—"}
            </strong>
            <span className="kpi-meta">Hierarchy-first allocation</span>
          </div>
        ) : (
          <div className="kpi-card kpi-teal">
            <span className="kpi-label">{t("kpiElderlyWarmth")}</span>
            <strong className="kpi-value">{hasPlan && elderlyAvg != null ? elderlyAvg : "—"}</strong>
            <span className="kpi-meta">
              {hasPlan && elderlyAvg != null
                ? elderlyAvg >= threshold
                  ? t("kpiAboveMin", { d: (elderlyAvg - threshold).toFixed(1) })
                  : t("kpiNeedsReview")
                : `${t("elderlyMinLine", { min: threshold })}`}
            </span>
          </div>
        )}

        <div className={`kpi-card ${hasPlan ? (broken ? "kpi-bad" : "kpi-sage") : "kpi-neutral"}`}>
          <span className="kpi-label">{t("kpiRulesHealth")}</span>
          <strong className="kpi-value">
            {hasPlan ? (broken ? t("brokenRules", { n: broken }) : t("allMet")) : t("kpiAwaitingPlan")}
          </strong>
          <span className="kpi-meta">
            {isConcert
              ? "No heating · No elderly bias"
              : isOffice
              ? "No elderly bias · VIP priority"
              : `${t("elderlyCount", { n: summary.elderly })} · ${t("wheelchairCount", { n: summary.wheelchair })}`}
          </span>
        </div>
      </section>

      {/* 2-column charts */}
      <section className="dash-grid">
        {isOffice ? (
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Corporate seating sections</h3>
              <span className="micro-note">Front-to-rear priority</span>
            </div>
            <div className="office-sec-list">
              {["Front Row", "Second Row", "Middle Section", "Rear Section"].map((sec) => {
                const meta = OFFICE_SECTION_META[sec];
                const cnt = officeStats?.sections[sec] ?? 0;
                const pct = summary.totalGuests ? Math.round((cnt / summary.totalGuests) * 100) : 0;
                return (
                  <div key={sec} className="office-sec-row">
                    <div>
                      <strong><i style={{ background: meta.bg }} />{sec}</strong>
                      <span>{meta.desc}</span>
                    </div>
                    <strong>{cnt} ({pct}%)</strong>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>
              {theme.hasSides
                ? theme.isWedding ? t("sideSplitTitle") : `${theme.sideA} & ${theme.sideB} split`
                : "Attendee breakdown"}
            </h3>
            <span className="micro-note">{t("familiesVsFriends")}</span>
          </div>
          {theme.hasSides ? (
            <SideDonut
              aCount={summary.groom}
              bCount={summary.bride}
              labelA={theme.isWedding ? t("lblGroomSide") : theme.sideA}
              labelB={theme.isWedding ? t("lblBrideSide") : theme.sideB}
              t={t}
            />
          ) : (
            <SideDonut
              aCount={summary.familyGuests}
              bCount={summary.friendGuests}
              labelA={t("family")}
              labelB={t("friends")}
              t={t}
            />
          )}
          <div className="split-meter-wrap">
            <div className="split-meter">
              <span
                className="sm-fam"
                style={{ flex: summary.familyGuests || 1 }}
                title={`${t("family")}: ${summary.familyGuests}`}
              />
              <span
                className="sm-fr"
                style={{ flex: summary.friendGuests || 1 }}
                title={`${t("friends")}: ${summary.friendGuests}`}
              />
            </div>
            <div className="split-meta">
              <span>{t("family")}: <strong>{summary.familyGuests}</strong> ({summary.familyUnits})</span>
              <span>{t("friends")}: <strong>{summary.friendGuests}</strong> ({summary.friendUnits})</span>
            </div>
          </div>
        </div>
        )}

        {!isConcert && !isOffice && (
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>{t("warmthByGroup")}</h3>
            <span className="micro-note">{t("elderlyMinLine", { min: threshold })}</span>
          </div>
          {hasPlan ? (
            <div className="dash-warm-list">
              <WarmBar label={t("lblElderly")} value={cur.stats.avg_warmth_elderly} threshold={threshold} />
              <WarmBar label={t("lblWheelchair")} value={cur.stats.avg_warmth_wheelchair} threshold={threshold} />
              <WarmBar label={t("lblEveryone")} value={cur.stats.avg_warmth} threshold={threshold} />
              {theme.hasSides && (
                <>
                  <WarmBar label={theme.isWedding ? t("lblGroomSide") : theme.sideA} value={cur.stats.avg_warmth_groom} threshold={threshold} />
                  <WarmBar label={theme.isWedding ? t("lblBrideSide") : theme.sideB} value={cur.stats.avg_warmth_bride} threshold={threshold} />
                </>
              )}
            </div>
          ) : (
            <p className="dash-empty-inline">{t("dashEmptyNote")}</p>
          )}
          <div className="dash-foot-note">
            {hasPlan
              ? `${t("tablesInUse", { used: cur.stats.tables_used, total: wedding.tables.length })}${
                  cur.solver?.seconds != null ? ` · ${t("solvedIn", { s: cur.solver.seconds })}` : ""
                }`
              : `${wedding.hall.name} · ${wedding.hall.width} m × ${wedding.hall.height} m`}
          </div>
        </div>
        )}

        {/* Warmth zone distribution (Wedding / Banquet ONLY) */}
        {!isConcert && !isOffice && (
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>{t("warmthZonesTitle")}</h3>
              <span className="micro-note">{t("tablesCount", { n: wedding.tables.length })}</span>
            </div>
            <div className="zone-bars">
              {summary.zones.map((z) => (
                <div key={z.key} className="zone-col">
                  <span className="zone-count">{z.tables}</span>
                  <div className="zone-track">
                    <div
                      className="zone-fill"
                      style={{
                        height: `${Math.max(z.tables ? 8 : 0, (z.tables / maxZoneTables) * 100)}%`,
                        background: z.color,
                      }}
                    />
                  </div>
                  <strong className="zone-name">{z.label}</strong>
                  <span className="zone-sub">{z.range}</span>
                  {hasPlan && <span className="zone-guests">{t("guestsCount", { n: z.guests })}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Special care & safety checklist (Wedding / Banquet ONLY) */}
        {!isConcert && !isOffice && (
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>{t("careReadinessTitle")}</h3>
              <span className="micro-note">{wedding.hall.name}</span>
            </div>
            <ul className="care-list">
              <li className="care-item">
                <span className="care-dot warm" />
                <div>
                  <strong>{t("elderlyCount", { n: summary.elderly })}</strong>
                  <p>
                    {hasPlan
                      ? `${summary.elderlyWarmOk}/${summary.elderly} · ${t("allElderlyWarm")}`
                      : t("elderlyMinLine", { min: threshold })}
                  </p>
                </div>
              </li>
              <li className="care-item">
                <span className="care-dot wc" />
                <div>
                  <strong>{t("wheelchairCount", { n: summary.wheelchair })}</strong>
                  <p>
                    {hasPlan
                      ? `${summary.wcAccessOk}/${summary.wheelchair} · ${t("clearanceReserved", { n: summary.clearanceSeats })}`
                      : t("clearanceReserved", { n: summary.clearanceSeats })}
                  </p>
                </div>
              </li>
              <li className="care-item">
                <span className="care-dot apart" />
                <div>
                  <strong>{t("keepApartPairs")} ({conflictPairs.length})</strong>
                  <div className="care-pairs">
                    {conflictPairs.map((p) => (
                      <span key={p.id} className="care-pair-chip">
                        {p.guestA} ≠ {p.guestB}
                        {hasPlan && p.tableA && p.tableB && (
                          <>
                            {" ("}
                            <button type="button" className="text-link" onClick={() => onOpenTable(p.tableA)}>
                              T{tableNum(p.tableA)}
                            </button>
                            {" / "}
                            <button type="button" className="text-link" onClick={() => onOpenTable(p.tableB)}>
                              T{tableNum(p.tableB)}
                            </button>
                            {")"}
                          </>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
              {hasMandap && (
                <li className="care-item">
                  <span className="care-dot sage" />
                  <div>
                    <strong>{wedding.hall.width} m × {wedding.hall.height} m</strong>
                    <p>
                      {t("amenitiesSummary", {
                        h: wedding.heaters.length,
                        b: wedding.buffets?.length ?? 0,
                      })}
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>
        )}
      </section>

      {/* Dedicated Concert / Office Scorecards */}
      {hasPlan && cur.scorecard && cur.scorecard.mode === "concert" && (
        <section className="dash-grid">
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Concert payment-tier rules</h3>
              <span className={`stat-pill ${cur.scorecard.hard_ok ? "good" : "bad"}`}>
                {cur.scorecard.hard_ok ? "All enforced" : "Violation"}
              </span>
            </div>
            <ul className="hc-grid">
              {[
                ["All guests seated", cur.scorecard.hard_constraints.all_seated],
                ["Table capacity", cur.scorecard.hard_constraints.capacity_ok],
                ["One seat per guest", cur.scorecard.hard_constraints.one_seat_per_guest],
                ["Strict tier match", cur.scorecard.hard_constraints.tier_matched],
                ["No heating active", cur.scorecard.hard_constraints.no_heating_active],
                ["No elderly bias", cur.scorecard.hard_constraints.no_elderly_bias],
              ].map(([label, ok]) => (
                <li key={label} className={ok ? "hc-ok" : "hc-bad"}>
                  <i aria-hidden="true">{ok ? "✓" : "✕"}</i>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="role-pills">
              <span className="role-pill"><span>Section 1 · High / VIP</span><strong>{cur.scorecard.tier_counts.high}</strong></span>
              <span className="role-pill"><span>Section 2 · Medium</span><strong>{cur.scorecard.tier_counts.medium}</strong></span>
              <span className="role-pill"><span>Section 3 · Low</span><strong>{cur.scorecard.tier_counts.low}</strong></span>
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Stage visibility by section</h3>
              <span className="score-pill">{cur.scorecard.soft_scores.overall} / 100</span>
            </div>
            <div className="dash-warm-list">
              {[
                ["Section 1 (High)", cur.scorecard.soft_scores.high_visibility, "#6d2d6e"],
                ["Section 2 (Med)", cur.scorecard.soft_scores.medium_visibility, "#b8557c"],
                ["Section 3 (Low)", cur.scorecard.soft_scores.low_visibility, "#6e7fa3"],
                ["Tier compliance", cur.scorecard.soft_scores.tier_compliance, "#25704c"],
              ].map(([lbl, val, col]) => (
                <div className="dash-warm-row" key={lbl}>
                  <span className="dw-label">{lbl}</span>
                  <span className="dw-track">
                    <span className="dw-fill" style={{ width: `${Math.max(4, Math.min(100, val))}%`, background: col }} />
                  </span>
                  <strong className="dw-val">{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasPlan && cur.scorecard && cur.scorecard.mode === "office" && (
        <section className="dash-grid">
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Office hierarchy rules</h3>
              <span className={`stat-pill ${cur.scorecard.hard_ok ? "good" : "bad"}`}>
                {cur.scorecard.hard_ok ? "All enforced" : "Violation"}
              </span>
            </div>
            <ul className="hc-grid">
              {[
                ["All guests seated", cur.scorecard.hard_constraints.all_seated],
                ["Table capacity", cur.scorecard.hard_constraints.capacity_ok],
                ["One seat per guest", cur.scorecard.hard_constraints.one_seat_per_guest],
                ["No VIP conflicts", cur.scorecard.hard_constraints.no_vip_conflicts],
                ["No elderly bias", cur.scorecard.hard_constraints.no_elderly_bias],
              ].map(([label, ok]) => (
                <li key={label} className={ok ? "hc-ok" : "hc-bad"}>
                  <i aria-hidden="true">{ok ? "✓" : "✕"}</i>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="role-pills">
              {OFFICE_CATEGORIES.map((c) => (
                <span key={c.id} className="role-pill">
                  <span>{c.label}</span>
                  <strong>{cur.scorecard.hierarchy_counts[c.id] ?? 0}</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Prestige & visibility score</h3>
              <span className="score-pill">{cur.scorecard.soft_scores.overall} / 100</span>
            </div>
            <div className="dash-warm-list">
              {[
                ["Chairman prestige", cur.scorecard.soft_scores.chairman_prestige, "#1b436e"],
                ["Executive view", cur.scorecard.soft_scores.executive_visibility, "#2d6596"],
                ["VIP priority", cur.scorecard.soft_scores.vip_priority, "#227a72"],
                ["Attendee average", cur.scorecard.soft_scores.attendee_average, "#6d7f92"],
              ].map(([lbl, val, col]) => (
                <div className="dash-warm-row" key={lbl}>
                  <span className="dw-label">{lbl}</span>
                  <span className="dw-track">
                    <span className="dw-fill" style={{ width: `${Math.max(4, Math.min(100, val))}%`, background: col }} />
                  </span>
                  <strong className="dw-val">{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Wedding / Banquet Hard Constraints & Soft Preferences Optimization Scorecard */}
      {hasPlan && cur.scorecard && !isConcert && !isOffice && (
        <section className="dash-grid">
          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Hard constraints & guest roles</h3>
              <span className={`stat-pill ${cur.scorecard.hard_ok ? "good" : "bad"}`}>
                {cur.scorecard.hard_ok ? "All enforced" : "Violation"}
              </span>
            </div>
            <ul className="hc-grid">
              {[
                ["All guests seated", cur.scorecard.hard_constraints.all_seated],
                ["Table capacity", cur.scorecard.hard_constraints.capacity_ok],
                ["Families together", cur.scorecard.hard_constraints.families_together],
                ["Uncles kept apart", cur.scorecard.hard_constraints.conflicts_apart],
                ["Wheelchair spaces", cur.scorecard.hard_constraints.wheelchair_reserved],
                ["Elderly warmth floor", cur.scorecard.hard_constraints.elderly_warmth],
                ["Exits & routes clear", cur.scorecard.hard_constraints.exits_clear],
              ].map(([label, ok]) => (
                <li key={label} className={ok ? "hc-ok" : "hc-bad"}>
                  <i aria-hidden="true">{ok ? "✓" : "✕"}</i>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="role-pills">
              {[
                ["Grandparents", cur.scorecard.role_counts.grandparents],
                ["Parents", cur.scorecard.role_counts.parents],
                ["Couples", cur.scorecard.role_counts.couples],
                ["Children", cur.scorecard.role_counts.children],
                ["Friends", cur.scorecard.role_counts.friends],
                ["Relatives", cur.scorecard.role_counts.relatives],
                ["Wheelchair", cur.scorecard.role_counts.wheelchair],
                ["VIP", cur.scorecard.role_counts.vip],
              ].map(([lbl, n]) => (
                <span key={lbl} className="role-pill">
                  <span>{lbl}</span>
                  <strong>{n}</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <h3>Soft preference balance</h3>
              <span className="score-pill">{cur.scorecard.soft_scores.overall} / 100</span>
            </div>
            <div className="dash-warm-list">
              {[
                ["Winter comfort", cur.scorecard.soft_scores.winter_comfort, "#d4891a"],
                [theme.isWedding ? "Mandap visibility" : "Stage visibility", cur.scorecard.soft_scores.mandap_visibility, "var(--terracotta)"],
                ["VIP visibility", cur.scorecard.soft_scores.vip_visibility, "#a9321e"],
                ["Draft avoidance", cur.scorecard.soft_scores.draft_avoidance, "#18707a"],
                ["Family clustering", cur.scorecard.soft_scores.family_clustering, "#25704c"],
                ["Kids w/ parents", cur.scorecard.soft_scores.children_with_parents, "#3b6f99"],
                ["Friends together", cur.scorecard.soft_scores.friends_together, "#7c5670"],
                ["Walking comfort", cur.scorecard.soft_scores.walking_comfort, "#9a7450"],
              ].map(([lbl, val, col]) => (
                <div className="dash-warm-row" key={lbl}>
                  <span className="dw-label">{lbl}</span>
                  <span className="dw-track">
                    <span className="dw-fill" style={{ width: `${Math.max(4, Math.min(100, val))}%`, background: col }} />
                  </span>
                  <strong className="dw-val">{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Table Directory */}
      <section className="dash-card dash-table-card">
        <div className="dash-card-head wrap">
          <div>
            <h3>{t("tableDirTitle")}</h3>
            <span className="micro-note">{t("tablesUnit", { n: rows.length })}</span>
          </div>
          <div className="dash-table-controls">
            <div className="lens-group">
              {(isOffice
                ? [
                    ["all", "All"],
                    ["front", "Front Row"],
                    ["second", "Second Row"],
                    ["middle", "Middle"],
                    ["rear", "Rear"],
                    ["vip", "VIP / Exec"],
                    ["late", "Late RSVP"],
                  ]
                : [
                    ["all", t("lensAll")],
                    ["occupied", t("filterOccupied")],
                    ["empty", t("filterEmpty")],
                    ["accessible", t("accessible")],
                    ["conflicts", t("lensKeepApart")],
                  ]
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  className={`lens-pill${filter === id ? " active" : ""}`}
                  onClick={() => setFilter(id)}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <select
              className="dash-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort tables"
            >
              <option value="number">{t("sortTable")}</option>
              <option value="warmth">{isOffice ? "Sort by prestige" : t("sortWarmth")}</option>
              <option value="seats">{t("sortSeats")}</option>
            </select>
          </div>
        </div>

        <div className="dash-table-scroll">
          <table className="dash-table">
            <thead>
              <tr>
                <th>{t("colTable")}</th>
                <th>{t("colZone")}</th>
                <th>{isConcert ? "Section / Tier" : isOffice ? "Prestige" : t("colWarmth")}</th>
                <th>{t("colOccupancy")}</th>
                <th>{t("colFlags")}</th>
                <th>{t("colGroups")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((tb) => {
                const st = tableStats.get(tb.id);
                const units = tableUnits.get(tb.id) ?? [];
                const clearance = isConcert || isOffice ? 0 : units.reduce((n, u) => n + u.wheelchair * lostPerWc, 0);
                const occCount = isConcert || isOffice ? st?.guests ?? 0 : st?.used ?? 0;
                const free = Math.max(0, tb.capacity - occCount);
                const cSt = isConcert ? CONCERT_TIER_STYLE[concertTierMap[tb.id] || "low"] : null;
                const oP = isOffice ? officePrestigeMap[tb.id] ?? 50 : null;
                const bBg = isConcert ? cSt.bg : isOffice ? officePrestigeColor(oP) : warmthColor(tb.warmth);
                const bFg = isConcert ? cSt.fg : isOffice ? officePrestigeText(oP) : textOn(tb.warmth);
                return (
                  <tr key={tb.id} onClick={() => onOpenTable(tb.id)}>
                    <td>
                      <span
                        className="dt-badge"
                        style={{ background: bBg, color: bFg }}
                      >
                        {tableNum(tb.id)}
                      </span>
                    </td>
                    <td className="dt-muted">
                      {tb.row && tb.wing
                        ? `${wedding.arrangement === "fan" ? t("arcLabel", { n: tb.row }) : t("rowLabel", { n: tb.row })} · ${tb.wing === "Left" ? t("wingLeft") : t("wingRight")}`
                        : `(${Math.round(tb.x)}m, ${Math.round(tb.y)}m)`}
                    </td>
                    <td>
                      {isConcert ? (
                        <span className="dt-warm">
                          <strong>{cSt.section}</strong>
                          <span>{cSt.label}</span>
                        </span>
                      ) : isOffice ? (
                        <span className="dt-warm">
                          <strong>{officeSectionMap[tb.id] || "—"}</strong>
                          <span>Prestige {Math.round(oP)}</span>
                        </span>
                      ) : (
                        <span className="dt-warm">
                          <strong>{Math.round(tb.warmth)}</strong>
                          <span>{locWarmth(tb.warmth, t)}</span>
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="dt-occ">
                        <div className="seat-bar">
                          {theme.hasSides ? (
                            <>
                              {(st?.groom ?? 0) > 0 && <span className="sb groom" style={{ flex: st.groom }} />}
                              {(st?.bride ?? 0) > 0 && <span className="sb bride" style={{ flex: st.bride }} />}
                            </>
                          ) : (
                            (st?.groom ?? 0) + (st?.bride ?? 0) > 0 && (
                              <span className="sb attendee" style={{ flex: (st?.groom ?? 0) + (st?.bride ?? 0) }} />
                            )
                          )}
                          {clearance > 0 && <span className="sb clear" style={{ flex: clearance }} />}
                          {free > 0 && <span className="sb free" style={{ flex: free }} />}
                        </div>
                        <span className="dt-occ-num">{occCount}/{tb.capacity}</span>
                      </div>
                    </td>
                    <td>
                      <div className="dt-flags">
                        {isOffice && units.some((u) => officeLateIds.has(u.id)) && <em className="mini-tag vip">Late RSVP</em>}
                        {isOffice && units.some((u) => (officeRoles[u.id]?.rank ?? 0) >= 4) && <em className="mini-tag role-grandparent">Front VIP</em>}
                        {!isConcert && !isOffice && tb.accessible && <em className="mini-tag wc">{t("accessible")}</em>}
                        {!isConcert && !isOffice && (st?.elderly ?? 0) > 0 && <em className="mini-tag elder">{t("elderlyTag")}</em>}
                        {!isConcert && !isOffice && conflictTables.has(tb.id) && <em className="mini-tag apart">{t("lensKeepApart")}</em>}
                      </div>
                    </td>
                    <td className="dt-groups">
                      {units.length ? units.map((u) => u.id).join(", ") : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
