import { useEffect, useMemo, useState } from "react";
import { CONCERT_CAT_MAP, CONCERT_PAYMENT_STATUS, CONCERT_TICKET_CATEGORIES } from "./derive.js";
import { ChangeHistoryList, ReallocationPreviewCard } from "./ReallocationPreview.jsx";

function inr(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

export function ConcertStatsStrip({ concert }) {
  if (!concert) {
    return (
      <div className="stats-strip empty">
        <div className="stat-item"><span className="stat-label">Confirmed</span><strong className="stat-value">—</strong></div>
        <div className="stat-item"><span className="stat-label">Revenue</span><strong className="stat-value">—</strong></div>
        <div className="stat-item"><span className="stat-label">Status</span><strong className="stat-value muted">Loading</strong></div>
      </div>
    );
  }
  const s = concert.summary;
  const pending = (s.status_counts.Partial || 0) + (s.status_counts.Unpaid || 0);
  return (
    <div className="stats-strip">
      <div className="stat-item">
        <span className="stat-label">Confirmed</span>
        <strong className="stat-value">{s.confirmed_seats}</strong>
      </div>
      <div className="stat-item">
        <span className="stat-label">Revenue</span>
        <strong className="stat-value" style={{ fontSize: "1.02rem" }}>{inr(s.revenue_confirmed)}</strong>
      </div>
      <div className="stat-item">
        <span className="stat-label">Pending</span>
        <strong className={`stat-pill ${pending ? "bad" : "good"}`}>
          {pending ? `${pending} unpaid` : "All paid"}
        </strong>
      </div>
    </div>
  );
}

function viewHeatColor(score) {
  if (score >= 90) return "#dcfce7"; // Best View — crisp emerald
  if (score >= 76) return "#fef3c7"; // Excellent — soft amber/gold
  if (score >= 58) return "#e0f2fe"; // Good — light sky
  return "#f1f5f9"; // Standard — cool slate
}

export function ConcertSeatMap({
  concert,
  selectedTicketId,
  selectedOpenSeats = [],
  onSelectTicket,
  onSelectOpenSeat,
  sectionFilter,
  categoryFilter,
  searchQuery,
}) {
  const [hoveredTicket, setHoveredTicket] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showBestView, setShowBestView] = useState(true);

  const bySeat = useMemo(() => {
    const map = new Map();
    for (const tk of concert?.tickets ?? []) {
      if (tk.seat_number) map.set(tk.seat_number, tk);
    }
    return map;
  }, [concert]);

  const viewAnalysis = concert?.view_analysis || null;
  const seatViews = viewAnalysis?.seat_views || {};
  const bestOverall = viewAnalysis?.best_overall_open?.seat_number || null;
  const bestBySec = viewAnalysis?.best_by_section_open || {};
  const bestSecSeats = useMemo(() => {
    const s = new Set();
    for (const v of Object.values(bestBySec)) {
      if (v?.seat_number) s.add(v.seat_number);
    }
    return s;
  }, [bestBySec]);

  const q = (searchQuery || "").trim().toLowerCase();
  const hasFilter =
    Boolean(q) ||
    (sectionFilter && sectionFilter !== "all") ||
    (categoryFilter && categoryFilter !== "all");

  const matchesTicket = (tk, secId) => {
    if (sectionFilter && sectionFilter !== "all" && secId !== sectionFilter) return false;
    if (!tk) return !q && (!categoryFilter || categoryFilter === "all");
    if (categoryFilter && categoryFilter !== "all" && tk.ticket_category !== categoryFilter) return false;
    if (q) {
      return (
        tk.ticket_id.toLowerCase().includes(q) ||
        tk.guest_name.toLowerCase().includes(q) ||
        tk.seat_number.toLowerCase().includes(q) ||
        tk.ticket_category.toLowerCase().includes(q)
      );
    }
    return true;
  };

  if (!concert) {
    return <div className="concert-loading">Loading concert seating map…</div>;
  }

  return (
    <div className="concert-map-shell">
      <div className="concert-map-scroll">
        <div className="concert-map-canvas" style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}>
          {/* Open Main Stage */}
          <div className="concert-stage-bar">
            <div className="concert-spk" aria-hidden="true" />
            <div className="concert-stage-center">
              <strong>MAIN STAGE</strong>
              <span>Click up to 4 open seats to book together · Gold ★ marks Best View from hall</span>
            </div>
            <div className="concert-spk" aria-hidden="true" />
          </div>

          {/* Best View Algorithm Bar */}
          {viewAnalysis && (
            <div className="concert-best-bar">
              <button
                type="button"
                className={`chip-btn${showBestView ? " active" : ""}`}
                onClick={() => setShowBestView((v) => !v)}
              >
                {showBestView ? "★ Best View ON" : "☆ Show Best View"}
              </button>
              {viewAnalysis.best_overall_open && (
                <button
                  type="button"
                  className="concert-best-pick"
                  onClick={() =>
                    onSelectOpenSeat?.(
                      viewAnalysis.best_overall_open.seat_number,
                      viewAnalysis.best_overall_open.section
                    )
                  }
                  title={`Click to book #1 best view seat (${viewAnalysis.formula})`}
                >
                  <span>★ Best Available:</span>
                  <strong>{viewAnalysis.best_overall_open.seat_number}</strong>
                  <em>{viewAnalysis.best_overall_open.view_score}/100 · {viewAnalysis.best_overall_open.distance_m} m</em>
                </button>
              )}
              <div className="concert-best-sec-chips">
                {["high", "medium", "low"].map((sid) => {
                  const b = bestBySec[sid];
                  if (!b) return null;
                  const lbl = sid === "high" ? "Front" : sid === "medium" ? "Mid" : "Rear";
                  return (
                    <button
                      key={sid}
                      type="button"
                      className="chip-btn"
                      onClick={() => onSelectOpenSeat?.(b.seat_number, b.section)}
                      title={`Best open ${lbl} seat: ${b.distance_m} m, ${b.angle_deg}° off centre`}
                    >
                      {lbl}: <strong>{b.seat_number}</strong> ({b.view_score})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Exactly 3 Payment-Based Seating Sections */}
          {concert.sections.map((sec) => {
            const dimSec = sectionFilter && sectionFilter !== "all" && sectionFilter !== sec.id;
            return (
              <section
                key={sec.id}
                className={`concert-section cs-${sec.id}${dimSec ? " is-dimmed" : ""}`}
                aria-label={sec.label}
              >
                <div className="concert-section-head">
                  <div>
                    <strong>{sec.label}</strong>
                    <span className="cs-meta">
                      {sec.id === "high"
                        ? "VIP Platinum · VIP Gold · High"
                        : sec.id === "medium"
                        ? "Premium · Medium"
                        : "Low"}
                    </span>
                  </div>
                  <div className="cs-stats">
                    <span>{sec.confirmed}/{sec.capacity} seats</span>
                    <span className="cs-rev">{inr(sec.revenue)}</span>
                  </div>
                </div>

                <div className="concert-rows">
                  {Array.from({ length: sec.rows }, (_, rIdx) => {
                    const rowCode = `R${rIdx + 1}`;
                    return (
                      <div key={rowCode} className="concert-row">
                        <span className="concert-row-lbl">{rowCode}</span>
                        <div className="concert-seats">
                          {Array.from({ length: sec.cols }, (_, cIdx) => {
                            const seatCode = `${sec.prefix}-${rowCode}-${String(cIdx + 1).padStart(2, "0")}`;
                            const tk = bySeat.get(seatCode);
                            const cat = tk ? CONCERT_CAT_MAP[tk.ticket_category] : null;
                            const isSel = tk
                              ? selectedTicketId === tk.ticket_id
                              : selectedOpenSeats.includes(seatCode);
                            const sv = seatViews[seatCode] || null;
                            const isBestOverall = !tk && bestOverall === seatCode;
                            const isBestInSec = !tk && bestSecSeats.has(seatCode);
                            const hit = matchesTicket(tk, sec.id);
                            const dimmed = hasFilter && !hit;
                            const seatStyle = tk && cat
                              ? {
                                  background: cat.color,
                                  color: cat.fg,
                                  borderColor: tk.ticket_category.startsWith("VIP") ? "#e5b84b" : "transparent",
                                }
                              : showBestView && sv
                              ? {
                                  background: viewHeatColor(sv.view_score),
                                  color: "#1e293b",
                                  borderColor: isBestOverall ? "#d97706" : isBestInSec ? "#b45309" : undefined,
                                }
                              : undefined;
                            return (
                              <button
                                key={seatCode}
                                type="button"
                                className={`cseat${tk ? " booked" : " open clickable"}${isSel ? " selected" : ""}${isBestOverall && showBestView ? " best-overall" : ""}${isBestInSec && showBestView ? " best-sec" : ""}${dimmed ? " dimmed" : ""}`}
                                style={seatStyle}
                                title={
                                  tk
                                    ? `${seatCode} · ${tk.ticket_id} · ${tk.guest_name} (${tk.ticket_category}, ${inr(tk.amount_paid)}, ${tk.payment_status})${sv ? ` · View ${sv.view_score}/100` : ""}`
                                    : `${seatCode} · Click to book · ${sec.short}${sv ? ` · View ${sv.view_score}/100 (#${sv.hall_rank} overall, ${sv.distance_m} m, ${sv.angle_deg}°)` : ""}`
                                }
                                onClick={() =>
                                  tk
                                    ? onSelectTicket(tk.ticket_id)
                                    : onSelectOpenSeat?.(seatCode, sec.id)
                                }
                                onMouseEnter={() =>
                                  setHoveredTicket(
                                    tk
                                      ? { ...tk, view: sv }
                                      : { seat_number: seatCode, empty: true, assigned_section: sec.label, view: sv }
                                  )
                                }
                                onMouseLeave={() => setHoveredTicket(null)}
                              >
                                {isBestOverall && showBestView ? "★" : cIdx + 1}
                              </button>
                            );
                          })}
                        </div>
                        <span className="concert-row-lbl">{rowCode}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Status strip + zoom */}
      <div className="hover-strip" aria-live="polite">
        <div className="hover-strip-info">
          {hoveredTicket ? (
            hoveredTicket.empty ? (
              <span>
                <strong>{hoveredTicket.seat_number}</strong> · Available (click to book) · {hoveredTicket.assigned_section}
                {hoveredTicket.view && (
                  <>
                    <span className="hs-sep">·</span>
                    <strong>View {hoveredTicket.view.view_score}/100</strong> ({hoveredTicket.view.tier}, #{hoveredTicket.view.hall_rank}, {hoveredTicket.view.distance_m} m, {hoveredTicket.view.angle_deg}°)
                  </>
                )}
              </span>
            ) : (
              <>
                <span className="hs-title">
                  <span className="hs-swatch" style={{ background: CONCERT_CAT_MAP[hoveredTicket.ticket_category]?.color }} />
                  {hoveredTicket.seat_number}
                </span>
                <span className="hs-sep">·</span>
                <span><strong>{hoveredTicket.guest_name}</strong> ({hoveredTicket.ticket_id})</span>
                <span className="hs-sep">·</span>
                <span>{hoveredTicket.ticket_category}</span>
                <span className="hs-sep">·</span>
                <span>{inr(hoveredTicket.amount_paid)}</span>
                {hoveredTicket.view && (
                  <>
                    <span className="hs-sep">·</span>
                    <span>View {hoveredTicket.view.view_score}/100</span>
                  </>
                )}
                <span className="hs-sep">·</span>
                <span className={`pay-pill st-${hoveredTicket.payment_status.toLowerCase()}`}>{hoveredTicket.payment_status}</span>
              </>
            )
          ) : (
            <span className="hs-idle">
              Click any <strong>available seat</strong> to book it directly, or click a booked seat to inspect/refund. Gold ★ marks the #1 Best View seat from the hall.
            </span>
          )}
        </div>
        <div className="zoom-controls" role="group" aria-label="Seat map zoom">
          <button type="button" className="zoom-btn" onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}>−</button>
          <button type="button" className="zoom-readout" onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
          <button type="button" className="zoom-btn" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(2)))}>+</button>
        </div>
      </div>
    </div>
  );
}

export function ConcertLegend() {
  return (
    <div className="legend mp-legend">
      <ul className="legend-keys">
        {CONCERT_TICKET_CATEGORIES.map((c) => (
          <li key={c.id}>
            <i className="key-dot" style={{ background: c.color, boxShadow: c.id.startsWith("VIP") ? "0 0 0 1.5px #e5b84b" : undefined }} />
            {c.id} ({inr(c.price)})
          </li>
        ))}
        <li><i className="key-dot" style={{ background: "#dcfce7", border: "1.5px solid #d97706" }} />★ Best View (90+)</li>
        <li><i className="key-dot" style={{ background: "#fef3c7", border: "1px solid #d4a353" }} />Excellent (76–89)</li>
        <li><i className="key-dot" style={{ background: "#e0f2fe", border: "1px solid #93c5fd" }} />Good (58–75)</li>
        <li><i className="key-dot" style={{ background: "#f1f5f9", border: "1px solid #cbd5e1" }} />Standard</li>
      </ul>
    </div>
  );
}

export function ConcertOverviewTab({ concert, onReallocate, onSelectTicket, onFilterSection, busy }) {
  if (!concert) return <div className="tab-body"><p className="hint-sm">Loading concert tickets…</p></div>;
  const { sections, summary, tickets } = concert;
  const pendingTickets = tickets.filter((tk) => tk.payment_status !== "Paid").slice(0, 6);

  return (
    <div className="tab-body">
      <div className="section-block">
        <div className="section-head">
          <h3>Seating sections</h3>
          <span className="score-pill">{summary.confirmed_seats} / {summary.total_capacity}</span>
        </div>
        <div className="concert-sec-cards">
          {sections.map((sec) => {
            const pct = sec.capacity ? Math.round((sec.confirmed / sec.capacity) * 100) : 0;
            return (
              <button
                key={sec.id}
                type="button"
                className={`concert-sec-card cs-${sec.id}`}
                onClick={() => onFilterSection?.(sec.id)}
              >
                <div className="csc-top">
                  <strong>{sec.short}</strong>
                  <span>{inr(sec.revenue)}</span>
                </div>
                <div className="csc-bar"><span style={{ width: `${pct}%` }} /></div>
                <div className="csc-meta">
                  <span>{sec.confirmed} booked · {sec.available} open</span>
                  <span>{pct}% full</span>
                </div>
              </button>
            );
          })}
        </div>
        <button type="button" className="btn primary wide" style={{ marginTop: 10 }} disabled={busy} onClick={onReallocate}>
          Allocate Seat
        </button>
      </div>

      <div className="section-block">
        <div className="section-head">
          <h3>Ticket categories</h3>
          <span className="micro-note">{summary.total_tickets} total</span>
        </div>
        <div className="role-pills">
          {CONCERT_TICKET_CATEGORIES.map((c) => (
            <span key={c.id} className="role-pill">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <i style={{ width: 8, height: 8, borderRadius: "50%", background: c.color, display: "inline-block" }} />
                {c.id}
              </span>
              <strong>{summary.category_counts[c.id] || 0}</strong>
            </span>
          ))}
        </div>
      </div>

      <div className="section-block">
        <div className="section-head">
          <h3>Payment status</h3>
          <span className="micro-note">{inr(summary.revenue_confirmed)} paid</span>
        </div>
        <div className="role-pills">
          {CONCERT_PAYMENT_STATUS.map((st) => (
            <span key={st} className="role-pill">
              <span>{st}</span>
              <strong>{summary.status_counts[st] || 0}</strong>
            </span>
          ))}
        </div>
        {pendingTickets.length > 0 && (
          <ul className="ticket-mini-list">
            {pendingTickets.map((tk) => (
              <li key={tk.ticket_id}>
                <button type="button" className="tml-btn" onClick={() => onSelectTicket(tk.ticket_id)}>
                  <span><strong>{tk.guest_name}</strong> · {tk.ticket_category}</span>
                  <span className={`pay-pill st-${tk.payment_status.toLowerCase()}`}>{tk.payment_status}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function ConcertTicketTab({ ticket, onUpdate, busy }) {
  if (!ticket) {
    return (
      <div className="tab-body">
        <div className="empty-state">
          <h3>Select a seat or ticket</h3>
          <p>Click any booked seat in the concert map, or choose a ticket from the Dashboard directory, to inspect payment details, change category, cancel, or refund.</p>
        </div>
      </div>
    );
  }
  const cat = CONCERT_CAT_MAP[ticket.ticket_category];
  return (
    <div className="tab-body">
      <div className="table-hero">
        <div className="table-hero-top">
          <span className="table-badge" style={{ background: cat?.color || "#6d2d6e", color: cat?.fg || "#fff", fontSize: "0.78rem", width: "auto", padding: "0 10px" }}>
            {ticket.seat_number || "NO SEAT"}
          </span>
          <div>
            <h3>{ticket.guest_name}</h3>
            <p className="table-sub">{ticket.ticket_id} · {ticket.ticket_category}</p>
          </div>
        </div>
      </div>

      <div className="section-block">
        <dl className="ticket-kv">
          <div><dt>Ticket ID</dt><dd>{ticket.ticket_id}</dd></div>
          <div><dt>Payment Status</dt><dd><span className={`pay-pill st-${ticket.payment_status.toLowerCase()}`}>{ticket.payment_status}</span></dd></div>
          <div><dt>Ticket Price</dt><dd>{inr(ticket.ticket_price)}</dd></div>
          <div><dt>Amount Paid</dt><dd>{inr(ticket.amount_paid)}</dd></div>
          <div><dt>Booking Date</dt><dd>{ticket.booking_date}</dd></div>
          <div><dt>Assigned Section</dt><dd>{ticket.assigned_section}</dd></div>
          <div><dt>Row Number</dt><dd>{ticket.row_number || "—"}</dd></div>
          <div><dt>Seat Number</dt><dd>{ticket.seat_number || "Unassigned"}</dd></div>
        </dl>
      </div>

      <div className="section-block">
        <label className="field">
          <span className="field-label">Change ticket category (re-allocates section)</span>
          <select
            disabled={busy}
            value={ticket.ticket_category}
            onChange={(e) => {
              const newCat = CONCERT_CAT_MAP[e.target.value];
              onUpdate(ticket.ticket_id, {
                ticket_category: e.target.value,
                ticket_price: newCat.price,
                amount_paid: ticket.payment_status === "Paid" ? newCat.price : ticket.amount_paid,
              });
            }}
          >
            {CONCERT_TICKET_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.id} — {inr(c.price)} ({c.sectionLabel})</option>
            ))}
          </select>
        </label>

        <div className="ticket-actions">
          {ticket.payment_status !== "Paid" && (
            <button
              type="button"
              className="btn primary wide"
              disabled={busy}
              onClick={() => onUpdate(ticket.ticket_id, { payment_status: "Paid", amount_paid: ticket.ticket_price })}
            >
              Mark Paid &amp; Assign Seat ({inr(ticket.ticket_price)})
            </button>
          )}
          {ticket.payment_status !== "Cancelled" && ticket.payment_status !== "Refunded" && (
            <button
              type="button"
              className="btn ghost wide"
              disabled={busy}
              onClick={() => onUpdate(ticket.ticket_id, { payment_status: "Cancelled" })}
            >
              Cancel Ticket &amp; Release Seat
            </button>
          )}
          {ticket.payment_status !== "Cancelled" && ticket.payment_status !== "Refunded" && ticket.amount_paid > 0 && (
            <button
              type="button"
              className="btn ghost wide"
              disabled={busy}
              onClick={() => onUpdate(ticket.ticket_id, { payment_status: "Refunded" })}
            >
              Refund Ticket &amp; Release Seat
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ConcertBookingTab({
  concert,
  onCreate,
  onUpdate,
  onSelectTicket,
  selectedOpenSeats = [],
  onRemoveOpenSeat,
  onClearOpenSeats,
  proposal,
  onPropose,
  onConfirmProposal,
  onCancelProposal,
  busy,
}) {
  const [guestName, setGuestName] = useState("");
  const [category, setCategory] = useState("VIP Gold");
  const [amountPaid, setAmountPaid] = useState("5000");
  const [status, setStatus] = useState("Paid");
  const [bookingDate, setBookingDate] = useState("2026-12-20");
  const [feedback, setFeedback] = useState(null);

  const selectedCount = selectedOpenSeats.length;
  const seatCountForCalc = Math.max(1, selectedCount);
  const selectedViews = useMemo(
    () =>
      selectedOpenSeats
        .map((code) => concert?.view_analysis?.seat_views?.[code])
        .filter(Boolean),
    [selectedOpenSeats, concert]
  );
  const primaryView = selectedViews[0] || null;
  const avgViewScore = selectedViews.length
    ? (selectedViews.reduce((s, v) => s + v.view_score, 0) / selectedViews.length).toFixed(1)
    : null;
  const allowedCategories = useMemo(() => {
    if (!primaryView) return CONCERT_TICKET_CATEGORIES;
    return CONCERT_TICKET_CATEGORIES.filter((c) => c.section === primaryView.section);
  }, [primaryView]);

  const catInfo = CONCERT_CAT_MAP[category];
  const unitPrice = catInfo.price;
  const totalPrice = unitPrice * seatCountForCalc;

  // Keep category synced with clicked seats' section & auto-sync Paid total when seat count changes
  useEffect(() => {
    if (primaryView && !allowedCategories.some((c) => c.id === category)) {
      const next = allowedCategories[0]?.id;
      if (next) {
        setCategory(next);
        const p = CONCERT_CAT_MAP[next].price * seatCountForCalc;
        if (status === "Paid") setAmountPaid(String(p));
        else if (status === "Partial") setAmountPaid(String(Math.round(p / 2)));
        return;
      }
    }
    if (status === "Paid") setAmountPaid(String(totalPrice));
    else if (status === "Partial") setAmountPaid(String(Math.round(totalPrice / 2)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOpenSeats.join(","), primaryView?.section]);

  const paidNum = Math.max(0, parseInt(amountPaid, 10) || 0);
  const willSeat = status === "Paid" && paidNum >= totalPrice;

  const submit = async (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const res = await onCreate({
      guest_name: guestName.trim(),
      ticket_category: category,
      ticket_price: unitPrice,
      amount_paid: status === "Unpaid" ? 0 : paidNum,
      payment_status: status,
      booking_date: bookingDate,
      requested_seats: selectedCount > 0 ? selectedOpenSeats : undefined,
    });
    if (res?.created_tickets?.length || res?.created_ticket) {
      const list = res.created_tickets || [res.created_ticket];
      setFeedback({
        ...list[0],
        multiCount: list.length,
        seatList: list.map((x) => x.seat_number).filter(Boolean).join(", "),
      });
      setGuestName("");
      onClearOpenSeats?.();
    }
  };

  const pending = (concert?.tickets ?? []).filter((tk) => tk.payment_status === "Unpaid" || tk.payment_status === "Partial");

  return (
    <div className="tab-body">
      <form className="section-block modal-form" onSubmit={submit}>
        <h3>
          {selectedCount === 0
            ? "Book Concert Ticket"
            : selectedCount === 1
            ? `Book Seat ${selectedOpenSeats[0]}`
            : `Book ${selectedCount} Seats (${selectedCount}/4)`}
        </h3>
        {selectedCount > 0 && primaryView ? (
          <div className="concert-picked-seat">
            <div className="cps-top">
              <strong>{selectedCount} of 4 selected</strong>
              {avgViewScore && (
                <span className={`cps-tier t-${primaryView.tier.toLowerCase().replace(/\s+/g, "-")}`}>
                  Avg View {avgViewScore}/100
                </span>
              )}
              <button type="button" className="chip-btn" onClick={onClearOpenSeats}>Clear all</button>
            </div>
            <div className="cps-chips">
              {selectedOpenSeats.map((code) => {
                const sv = concert?.view_analysis?.seat_views?.[code];
                return (
                  <span key={code} className="cps-chip">
                    <strong>{code}</strong>
                    {sv && <em>{sv.view_score}</em>}
                    <button
                      type="button"
                      aria-label={`Remove seat ${code}`}
                      onClick={() => onRemoveOpenSeat?.(code)}
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
            <div className="cps-meta">
              <span>{primaryView.section_label}</span>
              <span>
                {selectedCount < 4
                  ? `Click up to ${4 - selectedCount} more seat${4 - selectedCount === 1 ? "" : "s"} in this section`
                  : "Max 4 seats reached for this booking"}
              </span>
            </div>
          </div>
        ) : (
          <p className="hint-sm">
            Click up to <strong>4 available seats</strong> in the same section to book together (or leave blank to auto-assign). Only Paid tickets receive confirmed seats.
          </p>
        )}

        <label>
          <span>Guest / Group Name</span>
          <input type="text" required placeholder="e.g. Rohan Kulkarni" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
        </label>

        <label>
          <span>Ticket Category{selectedCount > 0 ? " (for this section)" : ""}</span>
          <select
            value={category}
            onChange={(e) => {
              const next = e.target.value;
              setCategory(next);
              const p = CONCERT_CAT_MAP[next].price * seatCountForCalc;
              if (status === "Paid") setAmountPaid(String(p));
              else if (status === "Partial") setAmountPaid(String(Math.round(p / 2)));
            }}
          >
            {allowedCategories.map((c) => (
              <option key={c.id} value={c.id}>{c.id} — {inr(c.price)} ({c.sectionLabel})</option>
            ))}
          </select>
        </label>

        <div className="modal-row">
          <label>
            <span>{selectedCount > 1 ? `Total Price (${selectedCount} × ₹${unitPrice})` : "Ticket Price (₹)"}</span>
            <input type="number" readOnly value={totalPrice} />
          </label>
          <label>
            <span>{selectedCount > 1 ? "Total Amount Paid (₹)" : "Amount Paid (₹)"}</span>
            <input type="number" min="0" value={status === "Unpaid" ? 0 : amountPaid} disabled={status === "Unpaid"} onChange={(e) => setAmountPaid(e.target.value)} />
          </label>
        </div>

        <div className="modal-row">
          <label>
            <span>Payment Status</span>
            <select
              value={status}
              onChange={(e) => {
                const st = e.target.value;
                setStatus(st);
                if (st === "Paid") setAmountPaid(String(totalPrice));
                else if (st === "Partial") setAmountPaid(String(Math.round(totalPrice / 2)));
                else if (st === "Unpaid") setAmountPaid("0");
              }}
            >
              {CONCERT_PAYMENT_STATUS.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </label>
          <label>
            <span>Booking Date</span>
            <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
          </label>
        </div>

        <p className={`hint-sm ${willSeat ? "" : "warn-note"}`}>
          {willSeat
            ? selectedCount > 0
              ? `Exact seat${selectedCount > 1 ? "s" : ""} ${selectedOpenSeats.join(", ")} will be locked together (no auto-reassignment).`
              : `Confirmed seat will be assigned automatically in ${catInfo.sectionLabel}.`
            : "Payment incomplete / non-confirmed: ticket(s) will be saved WITHOUT assigning seats until marked Paid."}
        </p>

        <div className="realloc-actions">
          {selectedCount > 0 ? (
            <button type="submit" className="btn primary wide" disabled={busy || !guestName.trim()}>
              {willSeat
                ? selectedCount === 1
                  ? `Book Seat ${selectedOpenSeats[0]} (${inr(totalPrice)})`
                  : `Book ${selectedCount} Seats (${inr(totalPrice)})`
                : `Save ${selectedCount} Pending`}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn primary"
                disabled={busy || !guestName.trim()}
                onClick={async () => {
                  if (!guestName.trim() || !onPropose) return;
                  await onPropose({
                    guest_name: guestName.trim(),
                    ticket_category: category,
                    ticket_price: unitPrice,
                    amount_paid: status === "Unpaid" ? 0 : paidNum,
                    payment_status: status,
                    booking_date: bookingDate,
                  });
                }}
              >
                Preview Reallocation
              </button>
              <button type="submit" className="btn ghost" disabled={busy || !guestName.trim()}>
                {willSeat ? "Book Now" : "Save Pending"}
              </button>
            </>
          )}
        </div>

        {feedback && (
          <div className="receipt" style={{ marginTop: 10 }}>
            <p className="receipt-kicker">{feedback.multiCount > 1 ? `${feedback.multiCount} tickets saved` : "Ticket saved"}</p>
            <h4>{feedback.ticket_id}{feedback.multiCount > 1 ? ` (+${feedback.multiCount - 1})` : ""} · {feedback.guest_name}</h4>
            <p className="receipt-summary">
              {feedback.seatList
                ? `Assigned ${feedback.seatList} (${feedback.assigned_section}).`
                : `Status ${feedback.payment_status} — no seat assigned yet.`}
            </p>
          </div>
        )}
      </form>

      <ReallocationPreviewCard
        proposal={proposal || concert?.pending_proposal}
        busy={busy}
        kicker="Seat allocation preview"
        onConfirm={async () => {
          await onConfirmProposal?.();
          setGuestName("");
        }}
        onCancel={onCancelProposal}
      />

      {pending.length > 0 && (
        <div className="section-block">
          <div className="section-head">
            <h3>Pending payments (no seat)</h3>
            <span className="micro-note">{pending.length}</span>
          </div>
          <ul className="ticket-mini-list">
            {pending.map((tk) => (
              <li key={tk.ticket_id} className="pending-ticket-row">
                <div>
                  <button type="button" className="text-link" onClick={() => onSelectTicket(tk.ticket_id)}>
                    <strong>{tk.guest_name}</strong>
                  </button>
                  <span className="pt-sub">{tk.ticket_id} · {tk.ticket_category} · {inr(tk.amount_paid)}/{inr(tk.ticket_price)}</span>
                </div>
                <button
                  type="button"
                  className="chip-btn"
                  disabled={busy}
                  onClick={() => onUpdate(tk.ticket_id, { payment_status: "Paid", amount_paid: tk.ticket_price })}
                >
                  Mark Paid
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <ChangeHistoryList
        history={concert?.change_history}
        emptyText="Approved seat allocations will be logged here with notified guests."
      />
    </div>
  );
}

export function ConcertDashboard({ concert, onSelectTicket, onUpdate, onReallocate, onClearData, busy }) {
  const [secFilter, setSecFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return (concert?.tickets ?? []).filter((tk) => {
      const c = CONCERT_CAT_MAP[tk.ticket_category];
      if (secFilter !== "all" && c?.section !== secFilter) return false;
      if (catFilter !== "all" && tk.ticket_category !== catFilter) return false;
      if (statusFilter !== "all" && tk.payment_status !== statusFilter) return false;
      if (query) {
        return (
          tk.ticket_id.toLowerCase().includes(query) ||
          tk.guest_name.toLowerCase().includes(query) ||
          (tk.seat_number || "").toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [concert, secFilter, catFilter, statusFilter, q]);

  if (!concert) {
    return <main className="dash"><p className="hint-sm">Loading concert dashboard…</p></main>;
  }
  const { sections, summary } = concert;
  const pendingCount = (summary.status_counts.Partial || 0) + (summary.status_counts.Unpaid || 0);
  const cancelCount = (summary.status_counts.Cancelled || 0) + (summary.status_counts.Refunded || 0);

  return (
    <main className="dash">
      <div className="dash-head">
        <div>
          <h2 className="dash-title">Concert ticket &amp; revenue dashboard</h2>
          <p className="dash-sub">Strictly payment-based allocation across Front, Middle, and Rear sections.</p>
        </div>
        <div className="dash-head-actions" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn primary" disabled={busy} onClick={onReallocate}>
            Allocate Seat
          </button>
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

      {concert.metrics && (
        <div className="engine-metrics-strip" role="region" aria-label="Optimisation engine telemetry">
          <span><strong>Strategy:</strong> {concert.metrics.theme}</span>
          <span><strong>Algorithm:</strong> {concert.metrics.algorithm}</span>
          <span><strong>Score:</strong> {concert.metrics.score} / 100</span>
          <span><strong>Time:</strong> {concert.metrics.seconds}s</span>
          <span><strong>Iterations:</strong> {concert.metrics.iterations}</span>
          <span><strong>Violations:</strong> {concert.metrics.violation_count}</span>
        </div>
      )}

      <section className="dash-kpis">
        <div className="kpi-card kpi-sindoor">
          <span className="kpi-label">Confirmed revenue</span>
          <strong className="kpi-value">{inr(summary.revenue_confirmed)}</strong>
          <span className="kpi-meta">{summary.status_counts.Paid || 0} paid tickets</span>
        </div>
        <div className="kpi-card kpi-marigold">
          <span className="kpi-label">Confirmed seats</span>
          <strong className="kpi-value">{summary.confirmed_seats} / {summary.total_capacity}</strong>
          <div className="kpi-bar">
            <span style={{ width: `${Math.round((summary.confirmed_seats / Math.max(1, summary.total_capacity)) * 100)}%` }} />
          </div>
          <span className="kpi-meta">Zero duplicate seat assignments</span>
        </div>
        <div className="kpi-card kpi-teal">
          <span className="kpi-label">Pending payment</span>
          <strong className="kpi-value">{pendingCount}</strong>
          <span className="kpi-meta">{inr(summary.revenue_partial)} partial received · no seat assigned</span>
        </div>
        <div className="kpi-card kpi-neutral">
          <span className="kpi-label">Cancelled / Refunded</span>
          <strong className="kpi-value">{cancelCount}</strong>
          <span className="kpi-meta">{inr(summary.revenue_refunded)} refunded · seats released</span>
        </div>
      </section>

      <section className="dash-grid" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {sections.map((sec) => {
          const pct = sec.capacity ? Math.round((sec.confirmed / sec.capacity) * 100) : 0;
          return (
            <div key={sec.id} className={`dash-card concert-dash-sec cs-${sec.id}`}>
              <div className="dash-card-head">
                <h3>{sec.label}</h3>
                <span className="score-pill">{pct}%</span>
              </div>
              <div className="csc-bar" style={{ height: 10, margin: "6px 0 10px" }}>
                <span style={{ width: `${pct}%` }} />
              </div>
              <p className="hint-sm" style={{ margin: 0 }}>
                <strong>{sec.confirmed}</strong> / {sec.capacity} seats booked · <strong>{inr(sec.revenue)}</strong>
              </p>
            </div>
          );
        })}
      </section>

      <section className="dash-card dash-table-card">
        <div className="dash-card-head wrap">
          <div>
            <h3>Ticket directory</h3>
            <span className="micro-note">{filtered.length} of {summary.total_tickets} tickets</span>
          </div>
          <div className="dash-table-controls">
            <input
              type="search"
              className="dash-sort"
              style={{ minWidth: 185 }}
              placeholder="Search ticket / seat…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select className="dash-sort" value={secFilter} onChange={(e) => setSecFilter(e.target.value)}>
              <option value="all">All sections</option>
              {sections.map((s) => <option key={s.id} value={s.id}>{s.short}</option>)}
            </select>
            <select className="dash-sort" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
              <option value="all">All categories</option>
              {CONCERT_TICKET_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}
            </select>
            <select className="dash-sort" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All statuses</option>
              {CONCERT_PAYMENT_STATUS.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
        </div>

        <div className="dash-table-scroll">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Guest Name</th>
                <th>Category</th>
                <th>Paid / Price</th>
                <th>Status</th>
                <th>Section</th>
                <th>Row / Seat</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tk) => {
                const cat = CONCERT_CAT_MAP[tk.ticket_category];
                return (
                  <tr key={tk.ticket_id} onClick={() => onSelectTicket(tk.ticket_id)}>
                    <td><strong>{tk.ticket_id}</strong></td>
                    <td>{tk.guest_name}</td>
                    <td>
                      <span className="mini-tag" style={{ background: cat?.color, color: cat?.fg }}>{tk.ticket_category}</span>
                    </td>
                    <td>{inr(tk.amount_paid)} / {inr(tk.ticket_price)}</td>
                    <td><span className={`pay-pill st-${tk.payment_status.toLowerCase()}`}>{tk.payment_status}</span></td>
                    <td className="dt-muted">{tk.assigned_section}</td>
                    <td><strong>{tk.row_number ? `${tk.row_number} · ${tk.seat_number}` : "—"}</strong></td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {tk.payment_status !== "Paid" && tk.payment_status !== "Refunded" ? (
                        <button type="button" className="chip-btn" disabled={busy} onClick={() => onUpdate(tk.ticket_id, { payment_status: "Paid", amount_paid: tk.ticket_price })}>
                          Mark Paid
                        </button>
                      ) : tk.payment_status === "Paid" ? (
                        <button type="button" className="chip-btn" disabled={busy} onClick={() => onUpdate(tk.ticket_id, { payment_status: "Refunded" })}>
                          Refund
                        </button>
                      ) : "—"}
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
