import React, { useMemo, useState } from "react";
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

export function AllocationPage({ wedding, concert, theme, busy, onRun, onUndo, onReset, onViewPlan, canUndo }) {
  const isConcert = theme.id === "concert";
  const isOffice = theme.id === "corporate";
  const metrics = wedding.current?.metrics;
  const violations = wedding.current?.violations || [];
  const rules = isConcert
    ? [
        "Allocate seats strictly by verified ticket payment and category",
        "Front Section: VIP Platinum, VIP Gold, High",
        "Middle Section: Medium & Premium tickets",
        "Rear Section: Low-payment tickets",
        "Unpaid or partially paid tickets never receive confirmed seats",
        "No heating, elderly, family, or job-designation rules",
      ]
    : isOffice
    ? [
        "Chairman receives the highest prestige Front Row seat",
        "MD, Directors, GMs & VIP Guests pinned in Front Row",
        "Senior Management, Important Clients & Partners in Second Row",
        "Managers & Employers in Middle; Employees & Staff in Rear",
        "Late RSVP never downgrades designation priority",
        "Zero elderly, family, or heating rules",
      ]
    : theme.isWedding
    ? [
        "Keep every family together without splitting",
        "Separate conflicting uncle pairs at different tables",
        "Reserve wheelchair-accessible tables with clear buffer seats",
        "Elderly guests meet the minimum warmth comfort floor",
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
          <h2>Seating Allocation Engine — {theme.label}</h2>
          <p>Run the dedicated {theme.label} strategy and inspect optimisation health.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn primary" disabled={busy} onClick={onRun}>
            {isConcert ? "Allocate by Payment" : "Run Optimisation"}
          </button>
          {!isConcert && (
            <>
              <button type="button" className="btn ghost" disabled={busy || !canUndo} onClick={onUndo}>Undo</button>
              <button type="button" className="btn ghost" disabled={busy} onClick={onReset}>Reset</button>
            </>
          )}
          <button type="button" className="btn ghost" onClick={onViewPlan}>Open Floor Plan</button>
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
              <div><span>Pending / Unpaid</span><strong>{concert.summary.pending_count ?? 0}</strong></div>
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
