import React, { useEffect, useMemo, useState } from "react";
import { CONCERT_TIER_STYLE, OFFICE_CAT_MAP, OFFICE_SECTION_META, getOfficeSectionMap } from "./derive.js";
import { LANGUAGES } from "./i18n.jsx";
import { THEMES } from "./themes.jsx";

export function GuestListPage({ wedding, concert, theme, derived, onSelectTable, onSelectTicket, onOpenReg, onImportData }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (isConcert && concert) {
      return concert.tickets
        .filter((tk) => (filter === "all" ? true : tk.payment_status === filter || tk.section === filter))
        .filter((tk) => !q || `${tk.ticket_id} ${tk.guest_name} ${tk.ticket_category} ${tk.seat_number || ""}`.toLowerCase().includes(q));
    }
    const plan = derived?.plan || {};
    const sectionMap = isOffice ? getOfficeSectionMap(wedding.tables, wedding.current?.table_sections) : {};
    const roleMap = wedding.current?.office_roles || wedding.office_categories || {};
    return (wedding.units || [])
      .map((u) => {
        const tid = plan[u.id] || null;
        const cat = isOffice ? roleMap[u.id] || u.office_category || "employees" : u.group_type;
        const sec = isOffice
          ? tid
            ? sectionMap[tid] || "Rear Section"
            : "Pending"
          : theme.isWedding
          ? u.side || "—"
          : "Group";
        const catMeta = isOffice ? OFFICE_CAT_MAP[cat] : null;
        const rawLead = u.members?.[0]?.name || u.id;
        const cleanLead = theme.isWedding
          ? rawLead
          : String(rawLead)
              .replace(/^(Groom|Bride)Friend_/i, "Guest_")
              .replace(/^Uncle_/i, "Executive_")
              .replace(/^Aunt_/i, "Director_")
              .replace(/^Cousin_/i, "Manager_");
        return {
          id: u.id,
          name: u.members?.[0]?.name ? `${cleanLead}${u.size > 1 ? ` +${u.size - 1}` : ""}` : u.id,
          size: u.size,
          catLabel: isOffice ? (catMeta?.label || cat) : u.group_type === "friends" ? "Friends" : "Family",
          catKey: cat,
          sideOrSec: sec,
          table: tid,
          vip: Boolean(u.vip || (catMeta && catMeta.priority <= 1)),
          wheelchair: Number(u.wheelchair || 0),
          elderly: Number(u.elderly || 0),
        };
      })
      .filter((r) => {
        if (filter === "vip") return r.vip;
        if (filter === "wc") return r.wheelchair > 0;
        if (filter === "unseated") return !r.table;
        if (filter !== "all") return r.sideOrSec === filter;
        return true;
      })
      .filter((r) => !q || `${r.id} ${r.name} ${r.catLabel} ${r.table || ""} ${r.sideOrSec}`.toLowerCase().includes(q));
  }, [isConcert, isOffice, concert, wedding, derived, search, filter]);

  return (
    <div className="ws-page-wrap">
      <div className="ws-page-head">
        <div>
          <h2>{isConcert ? "Concert Ticket & Guest List" : `${theme.label} Guest List`}</h2>
          <p>{rows.length} record(s) shown · Click a row to inspect on the floor plan.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {onImportData && (
            <button type="button" className="btn ghost" onClick={onImportData}>
              ↑ Import Data
            </button>
          )}
          <button type="button" className="btn primary" onClick={onOpenReg}>
            + Register Guests
          </button>
        </div>
      </div>

      <div className="ws-filter-bar">
        <input
          type="search"
          className="ws-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={isConcert ? "Search ticket ID, guest, category or seat…" : "Search group, guest, category or table…"}
        />
        <select className="dash-sort" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter guests">
          <option value="all">All</option>
          {isConcert ? (
            <>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Partial">Partial</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Refunded">Refunded</option>
            </>
          ) : isOffice ? (
            <>
              <option value="vip">VIP &amp; Execs</option>
              <option value="Front Row">Front Row</option>
              <option value="Second Row">Second Row</option>
              <option value="Middle Section">Middle Section</option>
              <option value="Rear Section">Rear Section</option>
            </>
          ) : (
            <>
              <option value="vip">VIP</option>
              <option value="wc">Wheelchair</option>
              <option value="unseated">Unseated</option>
            </>
          )}
        </select>
      </div>

      <div className="ws-table-card">
        <table className="ws-data-table">
          <thead>
            {isConcert ? (
              <tr>
                <th>Ticket ID</th>
                <th>Guest Name</th>
                <th>Category</th>
                <th>Paid</th>
                <th>Status</th>
                <th>Section</th>
                <th>Seat</th>
              </tr>
            ) : (
              <tr>
                <th>Group</th>
                <th>Lead Guest</th>
                <th>Size</th>
                <th>Category</th>
                <th>{isOffice ? "Section" : theme.isWedding ? "Side" : "Group"}</th>
                <th>Table</th>
                <th>{isOffice ? "Priority" : "Needs"}</th>
              </tr>
            )}
          </thead>
          <tbody>
            {rows.slice(0, 120).map((r) =>
              isConcert ? (
                <tr key={r.ticket_id} onClick={() => onSelectTicket(r.ticket_id)} className="ws-row-click">
                  <td><strong>{r.ticket_id}</strong></td>
                  <td>{r.guest_name}</td>
                  <td>{r.ticket_category}</td>
                  <td>₹{Number(r.amount_paid || 0).toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`ws-pill st-${String(r.payment_status || "").toLowerCase()}`}>
                      {r.payment_status}
                    </span>
                  </td>
                  <td>
                    {(() => {
                      const tier = r.tier_key || (r.section?.includes("Front") ? "high" : r.section?.includes("Middle") ? "medium" : "low");
                      const st = CONCERT_TIER_STYLE[tier];
                      return <span className="ws-pill" style={{ background: st?.bgSoft || "#eef2f6", color: st?.text || "#334155" }}>{r.section || "—"}</span>;
                    })()}
                  </td>
                  <td><strong>{r.seat_number || "—"}</strong></td>
                </tr>
              ) : (
                <tr key={r.id} onClick={() => r.table && onSelectTable(r.table)} className={r.table ? "ws-row-click" : ""}>
                  <td><strong>{r.id}</strong></td>
                  <td>{r.name}</td>
                  <td>{r.size}</td>
                  <td>{r.catLabel}</td>
                  <td>
                    {isOffice && OFFICE_SECTION_META[r.sideOrSec] ? (
                      <span className="ws-pill" style={{ background: OFFICE_SECTION_META[r.sideOrSec].soft, color: OFFICE_SECTION_META[r.sideOrSec].bg }}>
                        {r.sideOrSec}
                      </span>
                    ) : (
                      r.sideOrSec
                    )}
                  </td>
                  <td><strong>{r.table || "Unseated"}</strong></td>
                  <td>
                    {isOffice
                      ? (r.vip ? <span className="ws-pill st-paid">VIP / Exec</span> : "Standard")
                      : (
                        <span>
                          {r.vip ? "VIP " : ""}
                          {r.wheelchair > 0 ? "WC " : ""}
                          {r.elderly > 0 ? "Elderly" : ""}
                          {!r.vip && !r.wheelchair && !r.elderly ? "—" : ""}
                        </span>
                      )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AllocationPage({ wedding, concert, theme, busy, onRun, onMockConcert, onMockGuests, onUndo, onReset, onViewPlan, canUndo }) {
  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";
  const metrics = wedding.current?.metrics;
  const violations = wedding.current?.violations || [];
  const tableCap = (wedding.tables || []).reduce((s, tb) => s + (tb.capacity || 0), 0) || 400;
  const totalCap = isConcert ? (concert?.summary?.total_capacity || 178) : tableCap;
  const defaultCount = isConcert
    ? Math.min(totalCap, concert?.tickets?.length || 120)
    : Math.min(totalCap, wedding.meta?.attending || Math.round(totalCap * 0.6));
  const [customerCount, setCustomerCount] = useState(defaultCount);
  const [includeUnpaid, setIncludeUnpaid] = useState(true);
  const [autoSolve, setAutoSolve] = useState(true);
  useEffect(() => {
    setCustomerCount(defaultCount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.id, totalCap]);
  const personNoun = isConcert ? "customers" : isOffice ? "employees" : "guests";
  const personLabel = isConcert
    ? "Number of customers coming"
    : isOffice
    ? "Number of employees / VIPs coming"
    : "Number of guests coming";
  const presetCounts = isConcert
    ? [50, 100, 140, totalCap]
    : Array.from(new Set([
        Math.max(20, Math.round(totalCap * 0.25 / 10) * 10),
        Math.max(40, Math.round(totalCap * 0.5 / 10) * 10),
        Math.max(60, Math.round(totalCap * 0.75 / 10) * 10),
        Math.max(80, Math.round(totalCap * 0.85 / 10) * 10),
      ])).filter((n) => n <= totalCap);
  const rules = isConcert
    ? [
        "Allocate seats strictly by verified ticket payment and category",
        "Front Section: VIP Platinum, VIP Gold, High",
        "Middle Section: Medium & Premium tickets",
        "Rear Section: Low-payment tickets",
        "Unpaid or partially paid tickets never receive confirmed seats",
      ]
    : isOffice
    ? [
        "Chairman receives the highest prestige Front Row seat",
        "MD, Directors, GMs & VIP Guests pinned in Front Row",
        "Senior Management, Important Clients & Partners in Second Row",
        "Managers & Employers in Middle; Employees & Staff in Rear",
        "Late RSVP never downgrades designation priority",
      ]
    : theme.isWedding
    ? [
        "Keep every family together without splitting",
        "Separate conflicting uncle pairs at different tables",
        "Reserve wheelchair-accessible tables with clear buffer seats",
        "Elderly guests meet the minimum warmth comfort floor",
        "Priority 2: Ensure every guest has a good view of the mandap",
        "Optimise front-centre mandap sightlines and Bride/Groom wings",
      ]
    : [
        "Maximise table capacity packing across dining groups",
        "Keep families and corporate groups intact wherever possible",
        "Reserve premium tables for VIPs and chief guests",
        "Respect wheelchair-accessible routes and dining access",
        "Independent from Wedding Bride/Groom wing clustering",
      ];

  return (
    <div className="ws-page-wrap">
      <div className="ws-page-head">
        <div>
          <h2>Mock Allocation · Seating Allocation Engine — {theme.label}</h2>
          <p>
            Choose how many {personNoun} are coming, generate realistic mock data, and run the {theme.label} allocation strategy.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn primary" disabled={busy} onClick={onRun}>
            {isConcert ? "Allocate Seat" : "Run Optimisation"}
          </button>
          {!isConcert && (
            <button type="button" className="btn ghost" disabled={busy || !canUndo} onClick={onUndo}>Undo</button>
          )}
          <button type="button" className="btn ghost" onClick={onViewPlan}>
            {isConcert ? "Open Seat Allocation" : "Open Floor Plan"}
          </button>
        </div>
      </div>

      <div className="ws-card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 240, flex: "1 1 280px" }}>
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: "#4d3e31" }}>
                {personLabel} (Hall capacity: {totalCap} seats)
              </span>
              <input
                type="number"
                min={1}
                max={isConcert ? 2000 : Math.max(totalCap, 1000)}
                value={customerCount}
                onChange={(e) => setCustomerCount(Math.max(1, Math.min(isConcert ? 2000 : Math.max(totalCap, 1000), parseInt(e.target.value, 10) || 1)))}
                style={{ maxWidth: 200, padding: "8px 10px", borderRadius: 8, border: "1px solid #d5c7b5", fontWeight: 700 }}
              />
            </label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {presetCounts.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`chip-btn${customerCount === n ? " active" : ""}`}
                  onClick={() => setCustomerCount(n)}
                >
                  {n} {personNoun}
                </button>
              ))}
            </div>
            {isConcert ? (
              <label className="check-row" style={{ marginTop: 2 }}>
                <input
                  type="checkbox"
                  checked={includeUnpaid}
                  onChange={(e) => setIncludeUnpaid(e.target.checked)}
                />
                <span>Include sample Partial / Unpaid / Cancelled tickets</span>
              </label>
            ) : (
              <label className="check-row" style={{ marginTop: 2 }}>
                <input
                  type="checkbox"
                  checked={autoSolve}
                  onChange={(e) => setAutoSolve(e.target.checked)}
                />
                <span>Auto-allocate seats immediately after generating mock data</span>
              </label>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
            <button
              type="button"
              className="btn primary"
              disabled={busy || (isConcert ? !onMockConcert : !onMockGuests)}
              onClick={() =>
                isConcert
                  ? onMockConcert?.({ customer_count: customerCount, include_unpaid: includeUnpaid })
                  : onMockGuests?.({ count: customerCount, autoSolve })
              }
            >
              Mock Data ({customerCount} {personNoun})
            </button>
            <span className="micro-note">
              {customerCount > totalCap
                ? `Exceeds hall capacity by ${customerCount - totalCap} (${isConcert ? "overflow will be waitlisted" : "may be infeasible"})`
                : `Fits inside ${totalCap}-seat ${isConcert ? "concert hall" : theme.label.toLowerCase() + " hall"}`}
            </span>
          </div>
        </div>
      </div>

      <div className="ws-alloc-grid">
        <div className="ws-card">
          <h3>Active Strategy Rules</h3>
          <ul className="ws-rule-list">
            {rules.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>

        <div className="ws-card">
          <h3>Latest Allocation Result</h3>
          {isConcert && concert ? (
            <div className="ws-kpi-grid">
              <div><span>Confirmed Seats</span><strong>{concert.summary.confirmed_seats} / {concert.summary.total_capacity}</strong></div>
              <div><span>Pending / Unpaid</span><strong>{(concert.summary.status_counts?.Partial ?? 0) + (concert.summary.status_counts?.Unpaid ?? 0)}</strong></div>
              <div><span>Revenue Confirmed</span><strong>₹{Number(concert.summary.revenue_confirmed || 0).toLocaleString("en-IN")}</strong></div>
              <div><span>Rule Check</span><strong className="ws-good">Entitlement Locked</strong></div>
            </div>
          ) : wedding.current ? (
            <div className="ws-kpi-grid">
              <div><span>Status</span><strong>{wedding.current.solver?.status || "SOLVED"}</strong></div>
              <div><span>Execution Time</span><strong>{wedding.current.solver?.seconds ?? 0}s</strong></div>
              <div><span>Optimisation Score</span><strong>{metrics?.score != null ? `${metrics.score} / 100` : "—"}</strong></div>
              <div><span>Hard Violations</span><strong className={violations.length ? "ws-bad" : "ws-good"}>{violations.length}</strong></div>
              <div><span>Algorithm</span><strong>{metrics?.algorithm || "cp_sat"}</strong></div>
              <div><span>Seated Guests</span><strong>{wedding.current.stats?.guests ?? 0}</strong></div>
            </div>
          ) : (
            <p className="hint-sm">No active seating plan yet. Click <strong>Run Optimisation</strong> to generate a valid arrangement.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function EventSettingsPage({
  wedding,
  theme,
  themeId,
  onChangeTheme,
  lang,
  setLang,
  onOpenHallModal,
  onOpenReg,
  onOpenBuilder,
  onApplyFixedHall,
  busy = false,
}) {
  const activeHallId = wedding?.hall?.id;
  return (
    <div className="ws-page-wrap">
      <div className="ws-page-head">
        <div>
          <h2>Event Settings — {theme.label}</h2>
          <p>Choose a fixed hall layout, customise dimensions, or switch theme and language.</p>
        </div>
      </div>

      {onApplyFixedHall && (
        <div className="ws-card" style={{ marginBottom: 16 }}>
          <h3>Fixed Hall Layouts</h3>
          <p className="hint-sm" style={{ marginTop: -6, marginBottom: 12 }}>
            Switch immediately between pre-engineered architectural layouts with calibrated seating, aisles, and sightlines.
          </p>
          <div className="ws-fixed-grid">
            <div className={`ws-fixed-card${activeHallId === "M" ? " active" : ""}`}>
              <div className="ws-fixed-head">
                <strong>Mandap Hall</strong>
                {activeHallId === "M" && <span className="ws-pill st-paid">Active</span>}
              </div>
              <p>Front-centre focal {theme.isWedding ? "mandap" : "stage"}, fan-shaped arcs, buffet zones, corner heaters, emergency exits, and wheelchair routes.</p>
              <div className="ws-fixed-meta">40 tables · 400 seats · Configurable</div>
              <div className="ws-fixed-actions">
                <button
                  type="button"
                  className="btn primary"
                  disabled={busy || activeHallId === "M"}
                  onClick={() => onApplyFixedHall("M")}
                >
                  {activeHallId === "M" ? "Active Layout" : "Use Mandap Hall"}
                </button>
                <button type="button" className="btn ghost" onClick={() => onOpenBuilder("fixed-mandap")}>
                  Open in Builder
                </button>
              </div>
            </div>

            <div className={`ws-fixed-card${activeHallId === "B" ? " active" : ""}`}>
              <div className="ws-fixed-head">
                <strong>Courtyard Hall</strong>
                {activeHallId === "B" && <span className="ws-pill st-paid">Active</span>}
              </div>
              <p>36 m × 22 m open-side courtyard with two symmetric 5×5 table blocks flanking a central dance floor and front stage.</p>
              <div className="ws-fixed-meta">50 tables · 500 seats · Fixed Grid</div>
              <div className="ws-fixed-actions">
                <button
                  type="button"
                  className="btn primary"
                  disabled={busy || activeHallId === "B"}
                  onClick={() => onApplyFixedHall("B")}
                >
                  {activeHallId === "B" ? "Active Layout" : "Use Courtyard Hall"}
                </button>
                <button type="button" className="btn ghost" onClick={() => onOpenBuilder("fixed-courtyard")}>
                  Open in Builder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="ws-alloc-grid">
        <div className="ws-card">
          <h3>Theme &amp; Language</h3>
          <div className="lb-prop-form">
            <label>Event Theme
              <select value={themeId} onChange={(e) => onChangeTheme(e.target.value)}>
                {THEMES.map((th) => <option key={th.id} value={th.id}>{th.label} — {th.subtitle}</option>)}
              </select>
            </label>
            <label>Display Language
              <select value={lang} onChange={(e) => setLang(e.target.value)}>
                {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.native} ({l.label})</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="ws-card">
          <h3>Active Hall Summary</h3>
          <div className="ws-kpi-grid">
            <div><span>Hall</span><strong>{wedding.hall.name}</strong></div>
            <div><span>Dimensions</span><strong>{wedding.hall.width} m × {wedding.hall.height} m</strong></div>
            <div><span>Tables</span><strong>{wedding.tables.length}</strong></div>
            <div><span>Seed</span><strong>#{wedding.meta.seed}</strong></div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
            <button type="button" className="btn primary" onClick={onOpenHallModal}>Configure Hall &amp; Guests</button>
            <button type="button" className="btn ghost" onClick={onOpenBuilder}>Open Layout Builder</button>
            <button type="button" className="btn ghost" onClick={onOpenReg}>Manage Registration</button>
          </div>
        </div>
      </div>
    </div>
  );
}
