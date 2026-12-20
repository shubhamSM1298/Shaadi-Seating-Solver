export function ReallocationPreviewCard({ proposal, onConfirm, onCancel, busy, kicker = "Late RSVP reallocation preview" }) {
  if (!proposal) return null;

  if (proposal.fits === false) {
    return (
      <div className="receipt alert reallocation-card" role="alert">
        <p className="receipt-kicker">Reallocation blocked</p>
        <h4>Existing seating preserved</h4>
        <ul className="plain-list">
          {(proposal.warnings || ["No valid seat available."]).map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
        {onCancel && (
          <button type="button" className="btn ghost wide" style={{ marginTop: 8 }} onClick={onCancel}>
            Dismiss warning
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="receipt reallocation-card" role="region" aria-label="Seat reallocation preview">
      <div className="receipt-top">
        <div>
          <p className="receipt-kicker">{kicker}</p>
          <h4>{proposal.category_label || proposal.category} → {proposal.target_section}</h4>
        </div>
        <span className="mini-tag vip">{proposal.affected_count} moved</span>
      </div>

      <p className="receipt-summary" style={{ marginBottom: 8 }}>
        Review proposed seat changes before approving. Live seats will <strong>not</strong> change until you confirm.
      </p>

      <div className="realloc-table-wrap">
        <table className="realloc-table">
          <thead>
            <tr>
              <th>Guest</th>
              <th>Previous Seat</th>
              <th>Proposed Seat</th>
            </tr>
          </thead>
          <tbody>
            {(proposal.changes || []).map((c) => (
              <tr key={c.id} className={c.is_new ? "is-new-row" : ""}>
                <td>
                  <strong>{c.guest}</strong>
                  <span className="rt-sub">{c.category}{c.is_new ? " · New" : ""}</span>
                </td>
                <td className="rt-prev">{c.previous_seat}</td>
                <td className="rt-next"><strong>{c.proposed_seat}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {proposal.notification_summary && (
        <p className="realloc-notify">
          <strong aria-hidden="true">Notify: </strong>{proposal.notification_summary}
        </p>
      )}

      <div className="realloc-actions">
        <button type="button" className="btn primary" disabled={busy} onClick={onConfirm}>
          Confirm Reallocation
        </button>
        <button type="button" className="btn ghost" disabled={busy} onClick={onCancel}>
          Cancel Reallocation
        </button>
      </div>
    </div>
  );
}

export function ChangeHistoryList({ history, emptyText = "Approved Late RSVP reallocations will be logged here with notified guests." }) {
  return (
    <div className="section-block">
      <div className="section-head">
        <h3>Seat change history</h3>
        <span className="micro-note">{history?.length || 0} approved</span>
      </div>
      {!history || history.length === 0 ? (
        <p className="hint-sm">{emptyText}</p>
      ) : (
        <ul className="ticket-mini-list">
          {history.map((h) => (
            <li key={h.id} className="history-card">
              <div className="hc-head">
                <strong>{h.trigger_guest} ({h.category})</strong>
                <span className="pt-sub">{(h.timestamp || "").replace("T", " ")}</span>
              </div>
              <p className="pt-sub" style={{ margin: "2px 0 4px" }}>
                {h.changes?.length || 0} assignment(s) updated · {h.affected_count} existing moved
              </p>
              {h.notified?.length > 0 && (
                <p className="hc-notified">
                  Notified: {h.notified.slice(0, 4).join(", ")}{h.notified.length > 4 ? ` +${h.notified.length - 4} more` : ""}
                  {h.aws_notification?.delivered ? " · Sent via Amazon SNS" : ""}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
