import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import { buildDerived, findMatches } from "./derive.js";
import Dashboard from "./Dashboard.jsx";
import FloorPlan, { Legend } from "./FloorPlan.jsx";
import FloorPlan3D from "./FloorPlan3D.jsx";
import { LANGUAGES, useI18n } from "./i18n.jsx";
import { THEMES, useTheme } from "./themes.jsx";
import {
  ConcertBookingTab,
  ConcertDashboard,
  ConcertLegend,
  ConcertOverviewTab,
  ConcertSeatMap,
  ConcertStatsStrip,
  ConcertTicketTab,
} from "./ConcertStudio.jsx";
import { CONCERT_TICKET_CATEGORIES } from "./derive.js";
import { NewWeddingModal, OverviewTab, RsvpTab, StatsSummary, TableTab } from "./Panels.jsx";
import RegistrationModal from "./RegistrationModal.jsx";
import WelcomePage from "./WelcomePage.jsx";
import LayoutBuilder from "./LayoutBuilder.jsx";
import WorkspaceSidebar from "./WorkspaceSidebar.jsx";
import { AllocationPage, EventSettingsPage, GuestListPage } from "./WorkspacePages.jsx";

const LENS_KEYS = [
  { id: "all", key: "lensAll" },
  { id: "warmth", key: "lensWarmth" },
  { id: "elderly", key: "lensElderly" },
  { id: "wheelchair", key: "lensWheelchair" },
  { id: "conflicts", key: "lensKeepApart" },
  { id: "open", key: "lensOpen" },
];

function describeError(err, t) {
  if (err.offline) {
    return {
      title: t("offlineTitle"),
      body: t("offlineBody"),
    };
  }
  const d = err.detail;
  if (Array.isArray(d) && d.length > 0) {
    return {
      title: t("errorTitle"),
      body: d.map((item) => item.msg || JSON.stringify(item)).join(" "),
    };
  }
  if (d && typeof d === "object") {
    return {
      title: t("noValidPlan"),
      body: [d.message, ...(d.suggestions ?? [])].filter(Boolean).join(" ") || err.message,
    };
  }
  return { title: t("errorTitle"), body: err.message };
}

export default function App() {
  const { lang, setLang, t } = useI18n();
  const { themeId, theme, setThemeId } = useTheme();
  const [wedding, setWedding] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [diff, setDiff] = useState(null);
  const [tab, setTab] = useState("overview");
  const [lens, setLens] = useState("all");
  const [query, setQuery] = useState("");
  const [focusPairId, setFocusPairId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [regOpen, setRegOpen] = useState(false);
  const [regStartImport, setRegStartImport] = useState(false);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showSightlines, setShowSightlines] = useState(false);
  const [view, setView] = useState("plan"); // "plan" | "dashboard" (legacy sub-state)
  const [screen, setScreen] = useState("welcome"); // "welcome" | "builder" | "workspace"
  const [wsPage, setWsPage] = useState("dashboard"); // sidebar route
  const [sbCollapsed, setSbCollapsed] = useState(false);
  const [builderPreset, setBuilderPreset] = useState(null); // null | "fixed-mandap" | "fixed-courtyard"
  const [dim, setDim] = useState("2d"); // "2d" | "3d"
  // Dedicated independent Concert payment-based ticketing state
  const [concert, setConcert] = useState(null);
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [concertSecFilter, setConcertSecFilter] = useState("all");
  const [concertCatFilter, setConcertCatFilter] = useState("all");
  const [concertProposal, setConcertProposal] = useState(null);
  const [officeProposal, setOfficeProposal] = useState(null);
  const [toast, setToast] = useState(null);
  // Interactive drag-and-drop floor plan editor state (Wedding / Office / Banquet)
  const [editMode, setEditMode] = useState(false);
  const [draftTables, setDraftTables] = useState(null);
  const [draftDims, setDraftDims] = useState(null);

  const load = useCallback(async () => {
    const w = await api.wedding();
    setWedding(w);
    return w;
  }, []);

  const loadConcert = useCallback(async () => {
    const c = await api.concertTickets();
    setConcert(c);
    return c;
  }, []);

  useEffect(() => {
    load().catch((e) => setError(describeError(e, t)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  useEffect(() => {
    if (themeId === "concert") {
      loadConcert().catch((e) => setError(describeError(e, t)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeId, loadConcert]);

  const actConcert = async (labelKey, fn) => {
    setBusy(labelKey);
    setError(null);
    try {
      const data = await fn();
      if (data && data.tickets) setConcert(data);
      return data;
    } catch (e) {
      setError(describeError(e, t));
      return null;
    } finally {
      setBusy(null);
    }
  };

  const handleUpdateOfficeCategory = (unitId, officeCategory) =>
    act("busySeating", () => api.officeCategory({ unit_id: unitId, office_category: officeCategory, auto_reseat: true }), () => setDiff(null));

  const proposalToDiff = (prop) => {
    if (!prop || prop.fits === false || !Array.isArray(prop.changes)) return null;
    const newRow = prop.changes.find((c) => c.is_new && c.proposed_table);
    const movedRows = prop.changes
      .filter((c) => !c.is_new && c.previous_table && c.proposed_table && c.previous_table !== c.proposed_table)
      .map((c) => ({ id: c.id, from: c.previous_table, to: c.proposed_table, guest: c.guest }));
    return {
      fits: true,
      preview: true,
      new_unit: newRow ? { id: newRow.id, table: newRow.proposed_table } : null,
      moved: movedRows,
    };
  };

  const handleProposeOfficeRsvp = async (body) => {
    setBusy("busyRsvp");
    setError(null);
    setToast(null);
    try {
      const prop = await api.proposeOfficeRsvp(body);
      setOfficeProposal(prop);
      const nextDiff = proposalToDiff(prop);
      setDiff(nextDiff);
      if (nextDiff?.new_unit?.table) setSelected(nextDiff.new_unit.table);
    } catch (e) {
      setError(describeError(e, t));
    } finally {
      setBusy(null);
    }
  };

  const handleConfirmOfficeRsvp = () =>
    act("busyRsvp", () => api.confirmOfficeRsvp(), (res) => {
      const entry = res?.confirmed_entry;
      const curDiff = res?.current
        ? {
            fits: true,
            new_unit: res.current.new_unit,
            moved: res.current.moved || [],
          }
        : null;
      setOfficeProposal(null);
      if (curDiff) {
        setDiff(curDiff);
        if (curDiff.new_unit?.table) setSelected(curDiff.new_unit.table);
      }
      if (entry) {
        setToast(`Approved: ${entry.trigger_guest} (${entry.category}). Notified ${entry.notified?.length || 1} guest(s).`);
      }
    });

  const handleCancelOfficeRsvp = () =>
    act("busyRsvp", () => api.cancelOfficeRsvp(), () => {
      setOfficeProposal(null);
      setDiff(null);
      setToast("Reallocation cancelled — previous Office seating preserved.");
    });

  const handleProposeConcertRsvp = async (body) => {
    setBusy("busySeating");
    setError(null);
    setToast(null);
    try {
      const prop = await api.proposeConcertRsvp(body);
      setConcertProposal(prop);
    } catch (e) {
      setError(describeError(e, t));
    } finally {
      setBusy(null);
    }
  };

  const handleConfirmConcertRsvp = () =>
    actConcert("busySeating", async () => {
      const res = await api.confirmConcertRsvp();
      setConcertProposal(null);
      const e = res?.confirmed_entry;
      if (e) {
        setToast(`Approved: ${e.trigger_guest} (${e.category}). Notified ${e.notified?.length || 1} guest(s).`);
      }
      return res;
    });

  const handleUpdateConcertTicket = (tid, body) =>
    actConcert("busySeating", async () => {
      const res = await api.updateConcertTicket(tid, body);
      const tk = res?.updated_ticket || res?.tickets?.find((x) => x.ticket_id === tid);
      if (tk) {
        if (body.payment_status === "Cancelled") {
          setToast(`Cancelled ${tk.ticket_id} (${tk.guest_name}) — seat released.`);
        } else if (body.payment_status === "Refunded") {
          setToast(`Refunded ${tk.ticket_id} (${tk.guest_name}) — ₹${Number(tk.amount_paid || 0).toLocaleString("en-IN")} refunded & seat released.`);
        } else if (body.payment_status === "Paid") {
          setToast(`Marked ${tk.ticket_id} (${tk.guest_name}) Paid — assigned ${tk.seat_number || "section"}.`);
        } else {
          setToast(`Updated ${tk.ticket_id} (${tk.ticket_category}).`);
        }
      }
      return res;
    });

  const handleCancelConcertRsvp = () =>
    actConcert("busySeating", async () => {
      const res = await api.cancelConcertRsvp();
      setConcertProposal(null);
      setToast("Reallocation cancelled — previous Concert seating preserved.");
      return res;
    });

  const act = async (labelKey, fn, done) => {
    setBusy(labelKey);
    setError(null);
    try {
      const result = await fn();
      await load();
      done?.(result);
    } catch (e) {
      setError(describeError(e, t));
    } finally {
      setBusy(null);
    }
  };

  useEffect(() => {
    setLens("all");
    setToast(null);
    setEditMode(false);
    setDraftTables(null);
    setDraftDims(null);
  }, [themeId]);

  const derived = useMemo(() => buildDerived(wedding), [wedding]);
  const searchMatches = useMemo(
    () => findMatches(query, wedding, derived.plan),
    [query, wedding, derived.plan]
  );

  const pickTable = (tid) => {
    setSelected(tid);
    if (tid) {
      setTab("table");
      if (wsPage !== "floor_plan") {
        setWsPage("floor_plan");
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  };

  const resetView = () => {
    setDiff(null);
    setSelected(null);
    setFocusPairId(null);
    setQuery("");
    setTab("overview");
  };

  const openReg = (startImport = false) => {
    setRegStartImport(Boolean(startImport));
    setRegOpen(true);
  };

  const handleSelectSidebarPage = (pageId) => {
    setWsPage(pageId);
    if (pageId === "registration") {
      openReg(false);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleEnterTheme = (tid) => {
    setThemeId(tid);
    setScreen("workspace");
    setWsPage("dashboard");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (screen === "welcome") {
    return (
      <>
        <WelcomePage
          onSelectTheme={handleEnterTheme}
          onOpenBuilder={(preset = null) => {
            setBuilderPreset(typeof preset === "string" ? preset : null);
            setScreen("builder");
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
          onOpenRegistration={() => openReg(false)}
        />
        <RegistrationModal
          open={regOpen}
          onClose={() => {
            setRegOpen(false);
            setRegStartImport(false);
          }}
          initialImport={regStartImport}
          activeThemeId={themeId}
          onSynced={(syncedTheme, res) => {
            setToast(res.message);
            if (syncedTheme === "concert" && res.concert) setConcert(res.concert);
            setThemeId(syncedTheme);
            setScreen("workspace");
            setWsPage("dashboard");
          }}
        />
      </>
    );
  }

  if (screen === "builder") {
    return (
      <LayoutBuilder
        initialWedding={wedding}
        initialPreset={builderPreset}
        activeThemeLabel={theme.label}
        onBackHome={() => {
          setBuilderPreset(null);
          setScreen("welcome");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
        onApplied={() => {
          setBuilderPreset(null);
          load().catch(() => null);
          setScreen("workspace");
          setWsPage("floor_plan");
          setToast(`Applied custom layout to ${theme.label} workspace!`);
        }}
      />
    );
  }

  if (!wedding) {
    return (
      <div className="app app-loading">
        <div className="loading-card">
          <Wordmark t={t} theme={theme} />
          <div className="loading-lang">
            <LanguagePicker lang={lang} setLang={setLang} />
          </div>
          {error ? (
            <ErrorBar error={error} t={t} />
          ) : (
            <p className="loading-text">{t("loading")}</p>
          )}
        </div>
      </div>
    );
  }

  const {
    tableUnits,
    tableStats,
    conflictInfo,
    conflictPairs,
    conflictTables,
    brokenTables,
    plan,
  } = derived;
  const hasPlan = Boolean(plan);
  const hasMandap = Boolean(wedding.mandap && wedding.stage);
  const history = wedding.current?.history ?? [];
  const table = selected ? wedding.tables.find((tb) => tb.id === selected) : null;
  const seatedGuests = wedding.current?.stats?.guests ?? wedding.meta.attending;
  const activeMode =
    themeId === "corporate" ? "office" : themeId === "concert" ? "concert" : themeId === "festive" ? "banquet" : "wedding";
  const isOffice = activeMode === "office";
  const isConcert = activeMode === "concert";
  const activeLensKeys = isConcert
    ? [
        { id: "all", label: "All sections" },
        { id: "high", label: "Front · High" },
        { id: "medium", label: "Middle · Medium" },
        { id: "low", label: "Rear · Low" },
      ]
    : isOffice
    ? [
        { id: "all", label: "All" },
        { id: "front", label: "Front Row" },
        { id: "second", label: "Second Row" },
        { id: "middle", label: "Middle" },
        { id: "rear", label: "Rear" },
        { id: "vip", label: "VIP" },
        { id: "late", label: "Late RSVP" },
      ]
    : LENS_KEYS.map((item) => ({ id: item.id, label: t(item.key) }));

  const selectedTicket = isConcert && concert && selectedTicketId
    ? concert.tickets.find((tk) => tk.ticket_id === selectedTicketId) || null
    : null;

  const startEditLayout = () => {
    if (!wedding) return;
    setDim("2d");
    setDraftTables(wedding.tables.map((tb) => ({ ...tb })));
    setDraftDims({ width: wedding.hall.width, height: wedding.hall.height });
    setEditMode(true);
  };

  const cancelEditLayout = () => {
    setEditMode(false);
    setDraftTables(null);
    setDraftDims(null);
  };

  const handleMoveTable = (tid, nx, ny) => {
    setDraftTables((prev) =>
      prev ? prev.map((tb) => (tb.id === tid ? { ...tb, x: nx, y: ny } : tb)) : prev
    );
  };

  const handlePatchDraftTable = (tid, patch) => {
    setDraftTables((prev) =>
      prev ? prev.map((tb) => (tb.id === tid ? { ...tb, ...patch } : tb)) : prev
    );
  };

  const handleAddDraftTable = () => {
    if (!draftTables || !draftDims) return;
    const nums = draftTables.map((tb) => Number(tb.id.slice(1)) || 0);
    const nextN = (nums.length ? Math.max(...nums) : 0) + 1;
    const newId = `T${String(nextN).padStart(2, "0")}`;
    const newTbl = {
      id: newId,
      x: Math.round((draftDims.width / 2) * 10) / 10,
      y: Math.round((draftDims.height / 2) * 10) / 10,
      capacity: 10,
      accessible: false,
      warmth: 70,
      mandap_visibility: 75,
    };
    setDraftTables([...draftTables, newTbl]);
    setSelected(newId);
  };

  const handleDeleteDraftTable = (tid) => {
    if (!draftTables || draftTables.length <= 1) return;
    setDraftTables(draftTables.filter((tb) => tb.id !== tid));
    if (selected === tid) setSelected(null);
  };

  const handleSaveEditLayout = () =>
    act("busySeating", () =>
      api.saveLayoutGeometry({
        width: draftDims.width,
        height: draftDims.height,
        tables: draftTables.map((tb) => ({
          id: tb.id,
          x: tb.x,
          y: tb.y,
          capacity: Number(tb.capacity) || 10,
          accessible: Boolean(tb.accessible),
        })),
      }),
      () => {
        setEditMode(false);
        setDraftTables(null);
        setDraftDims(null);
        setToast("Custom layout saved! Warmth, visibility & prestige updated for all themes.");
      }
    );

  const handleResetDefaultGeometry = () =>
    act("busySeating", () => api.resetLayoutGeometry(), () => {
      setEditMode(false);
      setDraftTables(null);
      setDraftDims(null);
      setToast("Reverted to default generated hall layout.");
    });

  const draftSelected = editMode && draftTables && selected ? draftTables.find((tb) => tb.id === selected) : null;

  const pickConcertTicket = (ticketId) => {
    setSelectedTicketId(ticketId);
    if (ticketId) {
      setTab("table");
      if (wsPage !== "floor_plan") {
        setWsPage("floor_plan");
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  };

  return (
    <div className={`ws-shell${sbCollapsed ? " sb-collapsed" : ""}`}>
      <WorkspaceSidebar
        activePage={wsPage}
        onSelectPage={handleSelectSidebarPage}
        collapsed={sbCollapsed}
        onToggleCollapse={() => setSbCollapsed((v) => !v)}
        theme={theme}
        themeId={themeId}
        onChangeTheme={setThemeId}
        onBackHome={() => {
          setScreen("welcome");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
        hasPendingProposal={Boolean(isConcert ? concertProposal : officeProposal)}
      />

      <div className="app ws-main">
        <header className="masthead">
          <div className="masthead-left">
            <Wordmark t={t} theme={theme} />
            <div className="context-line">
              {isConcert && concert ? (
                <>
                  <span>Concert Hall</span>
                  <i className="dot" aria-hidden="true" />
                  <span>3 sections</span>
                  <i className="dot" aria-hidden="true" />
                  <span>{concert.summary.confirmed_seats}/{concert.summary.total_capacity} seats</span>
                  <i className="dot" aria-hidden="true" />
                  <span>₹{Number(concert.summary.revenue_confirmed || 0).toLocaleString("en-IN")}</span>
                </>
              ) : (
                <>
                  <span>{!theme.isWedding && wedding.hall.id === "M" ? `${theme.label} Hall` : wedding.hall.name}</span>
                  <i className="dot" aria-hidden="true" />
                  <span>{t("tablesCount", { n: wedding.tables.length })}</span>
                  <i className="dot" aria-hidden="true" />
                  <span>
                    {t("guestsCount", { n: seatedGuests })}
                    {seatedGuests > wedding.meta.attending
                      ? ` (${t("latePlus", { n: seatedGuests - wedding.meta.attending })})`
                      : ""}
                  </span>
                  <i className="dot" aria-hidden="true" />
                  <span>#{wedding.meta.seed}</span>
                </>
              )}
            </div>
          </div>

          <div className="masthead-actions">
            <ThemePicker themeId={themeId} setThemeId={setThemeId} current={theme} />
            <LanguagePicker lang={lang} setLang={setLang} />
            <button
              type="button"
              className="btn ghost"
              disabled={Boolean(busy)}
              onClick={() => setRegOpen(true)}
            >
              Register Guests
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={Boolean(busy)}
              onClick={() =>
                isConcert
                  ? actConcert("busySeating", () => api.allocateConcertTickets())
                  : act("busySeating", () => api.solve({ time_limit: 8, mode: activeMode }), resetView)
              }
            >
              {isConcert ? "Allocate by payment" : hasPlan ? t("reseatHall") : t("seatEveryone")}
            </button>
            {!isConcert && (
              <>
                <button
                  type="button"
                  className="btn ghost"
                  disabled={Boolean(busy) || history.length < 2}
                  onClick={() => act("busyUndo", () => api.undo(), () => setDiff(null))}
                >
                  {t("undo")}
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  disabled={Boolean(busy)}
                  onClick={() => act("busyReset", () => api.reset(), resetView)}
                >
                  {t("reset")}
                </button>
              </>
            )}
          </div>
        </header>

        {error && <ErrorBar error={error} t={t} onClose={() => setError(null)} />}
        {toast && (
          <div className="toast-bar" role="status">
            <span>{toast}</span>
            <button type="button" className="chip-btn" onClick={() => setToast(null)}>Dismiss</button>
          </div>
        )}

        {wsPage === "dashboard" ? (
          isConcert ? (
            <ConcertDashboard
              concert={concert}
              onSelectTicket={pickConcertTicket}
              onUpdate={handleUpdateConcertTicket}
              onReallocate={() => actConcert("busySeating", () => api.allocateConcertTickets())}
              busy={Boolean(busy)}
            />
          ) : (
            <Dashboard
              wedding={wedding}
              derived={derived}
              onOpenTable={pickTable}
              onSeat={() => act("busySeating", () => api.solve({ time_limit: 8, mode: activeMode }), () => setDiff(null))}
              onOpenConfig={() => setModalOpen(true)}
              busy={Boolean(busy)}
            />
          )
        ) : wsPage === "registration" ? (
          <div className="ws-page-wrap">
            <div className="ws-page-head">
              <div>
                <h2>Event Registration — {theme.label}</h2>
                <p>Configure event categories, family/group sizes, custom fields, and import CSV guest lists.</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="button" className="btn ghost" onClick={() => openReg(true)}>
                  ↑ Import Data
                </button>
                <button type="button" className="btn primary" onClick={() => openReg(false)}>
                  Open Registration Studio
                </button>
              </div>
            </div>
            <div className="ws-card">
              <h3>Current {theme.label} Registration Summary</h3>
              <div className="ws-kpi-grid">
                <div><span>Theme Strategy</span><strong>{theme.label}</strong></div>
                <div><span>{isConcert ? "Total Tickets" : "Registered Units"}</span><strong>{isConcert ? (concert?.tickets?.length ?? 0) : wedding.units.length}</strong></div>
                <div><span>{isConcert ? "Confirmed Seats" : "Total Guests"}</span><strong>{isConcert ? (concert?.summary?.confirmed_seats ?? 0) : wedding.meta.attending}</strong></div>
                <div><span>Hall Capacity</span><strong>{isConcert ? (concert?.summary?.total_capacity ?? 0) : wedding.tables.reduce((s, tb) => s + tb.capacity, 0)}</strong></div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                <button type="button" className="btn primary" onClick={() => openReg(false)}>Launch 5-Step Wizard</button>
                <button type="button" className="btn ghost" onClick={() => openReg(true)}>↑ Import CSV / JSON</button>
                <button type="button" className="btn ghost" onClick={() => setWsPage("guest_list")}>View Guest List</button>
                <button type="button" className="btn ghost" onClick={() => setWsPage("allocation")}>Go to Seating Allocation</button>
              </div>
            </div>
          </div>
        ) : wsPage === "guest_list" ? (
          <GuestListPage
            wedding={wedding}
            concert={concert}
            theme={theme}
            derived={derived}
            onSelectTable={pickTable}
            onSelectTicket={pickConcertTicket}
            onOpenReg={() => openReg(false)}
            onImportData={() => openReg(true)}
          />
        ) : wsPage === "allocation" ? (
          <AllocationPage
            wedding={wedding}
            concert={concert}
            theme={theme}
            busy={Boolean(busy)}
            canUndo={history.length >= 2}
            onRun={() =>
              isConcert
                ? actConcert("busySeating", () => api.allocateConcertTickets())
                : act("busySeating", () => api.solve({ time_limit: 8, mode: activeMode }), resetView)
            }
            onUndo={() => act("busyUndo", () => api.undo(), () => setDiff(null))}
            onReset={() => act("busyReset", () => api.reset(), resetView)}
            onViewPlan={() => setWsPage("floor_plan")}
          />
        ) : wsPage === "late_rsvp" ? (
          <div className="ws-page-wrap">
            <div className="ws-page-head">
              <div>
                <h2>Late RSVP &amp; Intelligent Seat Reallocation</h2>
                <p>Preview minimal-move seat proposals, inspect affected guests, and approve or reject before applying.</p>
              </div>
              <button type="button" className="btn ghost" onClick={() => setWsPage("floor_plan")}>
                View Moves on Floor Plan
              </button>
            </div>
            <div className="ws-card ws-rsvp-card">
              {isConcert ? (
                <ConcertBookingTab
                  concert={concert}
                  busy={Boolean(busy)}
                  proposal={concertProposal}
                  onPropose={handleProposeConcertRsvp}
                  onConfirmProposal={handleConfirmConcertRsvp}
                  onCancelProposal={handleCancelConcertRsvp}
                  onCreate={(body) => actConcert("busySeating", () => api.createConcertTicket(body))}
                  onUpdate={handleUpdateConcertTicket}
                  onSelectTicket={pickConcertTicket}
                />
              ) : (
                <RsvpTab
                  wedding={wedding}
                  disabled={!hasPlan || Boolean(busy)}
                  diff={diff}
                  onPickTable={pickTable}
                  canUndo={history.length >= 2 && !busy}
                  onUndo={() => act("busyUndo", () => api.undo(), () => setDiff(null))}
                  onUpdateOfficeCategory={isOffice ? handleUpdateOfficeCategory : undefined}
                  officeProposal={officeProposal}
                  onProposeOfficeRsvp={isOffice ? handleProposeOfficeRsvp : undefined}
                  onConfirmOfficeRsvp={isOffice ? handleConfirmOfficeRsvp : undefined}
                  onCancelOfficeRsvp={isOffice ? handleCancelOfficeRsvp : undefined}
                  onSubmit={(body) =>
                    act("busyRsvp", () => api.rsvp(body), (r) => {
                      setDiff(r);
                      if (r.fits !== false) setSelected(r.new_unit.table);
                    })
                  }
                />
              )}
            </div>
          </div>
        ) : wsPage === "layout_builder" ? (
          <LayoutBuilder
            initialWedding={wedding}
            initialPreset={builderPreset}
            activeThemeLabel={theme.label}
            onApplied={() => {
              setBuilderPreset(null);
              load().catch(() => null);
              setWsPage("floor_plan");
              setToast(`Applied custom layout to ${theme.label} floor plan!`);
            }}
          />
        ) : wsPage === "settings" ? (
          <EventSettingsPage
            wedding={wedding}
            theme={theme}
            themeId={themeId}
            onChangeTheme={setThemeId}
            lang={lang}
            setLang={setLang}
            busy={Boolean(busy)}
            onOpenHallModal={() => setModalOpen(true)}
            onOpenReg={() => openReg(false)}
            onOpenBuilder={(preset = null) => {
              setBuilderPreset(typeof preset === "string" ? preset : null);
              setWsPage("layout_builder");
            }}
            onApplyFixedHall={(hallCode) =>
              act(
                "busyGenerate",
                () =>
                  api.generate({
                    hall: hallCode,
                    seed: wedding.meta.seed,
                    tables: hallCode === "M" ? 40 : 50,
                    seats_per_table: 10,
                  }),
                () => {
                  resetView();
                  setToast(`Switched to fixed ${hallCode === "M" ? "Mandap Hall" : "Courtyard Hall"} layout.`);
                }
              )
            }
          />
        ) : (
        <main className="workspace">
        <section className="sheet" aria-busy={Boolean(busy)}>
          <div className="sheet-toolbar">
            <div className="lens-group" role="tablist" aria-label="Floor plan highlight">
              <div className="dim-switch" role="group" aria-label="2D or 3D view">
                <button
                  type="button"
                  className={`dim-btn${dim === "2d" ? " active" : ""}`}
                  onClick={() => setDim("2d")}
                >
                  2D
                </button>
                <button
                  type="button"
                  className={`dim-btn${dim === "3d" ? " active" : ""}`}
                  onClick={() => setDim("3d")}
                >
                  3D
                </button>
              </div>
              <span className="toolbar-sep" aria-hidden="true" />
              {activeLensKeys.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={(isConcert ? concertSecFilter : lens) === item.id}
                  className={`lens-pill${(isConcert ? concertSecFilter : lens) === item.id ? " active" : ""}`}
                  onClick={() => (isConcert ? setConcertSecFilter(item.id) : setLens(item.id))}
                >
                  {item.label}
                </button>
              ))}
              {isConcert && (
                <select
                  className="dash-sort"
                  style={{ marginLeft: 4 }}
                  value={concertCatFilter}
                  onChange={(e) => setConcertCatFilter(e.target.value)}
                  aria-label="Filter ticket category"
                >
                  <option value="all">All categories</option>
                  {CONCERT_TICKET_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.id}</option>
                  ))}
                </select>
              )}
              {hasMandap && !isConcert && (
                <>
                  <span className="toolbar-sep" aria-hidden="true" />
                  <button
                    type="button"
                    className={`lens-pill${showSightlines ? " active" : ""}`}
                    onClick={() => setShowSightlines((v) => !v)}
                  >
                    {t("sightlines")}
                  </button>
                  <button
                    type="button"
                    className={`lens-pill${showRoutes ? " active" : ""}`}
                    onClick={() => setShowRoutes((v) => !v)}
                  >
                    {t("routes")}
                  </button>
                </>
              )}
            </div>

            <div className="toolbar-right">
              <div className="search-box">
                <svg viewBox="0 0 16 16" className="search-icon" aria-hidden="true">
                  <circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10.4" y1="10.4" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchMatches.length > 0) {
                      pickTable(searchMatches[0]);
                    }
                  }}
                  placeholder={t("searchPlaceholder")}
                  aria-label={t("searchPlaceholder")}
                />
                {query && (
                  <span className="search-count" aria-live="polite">
                    {searchMatches.length}
                  </span>
                )}
              </div>

              {!isConcert && dim === "2d" && (
                <button
                  type="button"
                  className={`edit-layout-icon-btn${editMode ? " active" : ""}`}
                  onClick={() => (editMode ? cancelEditLayout() : startEditLayout())}
                  title={editMode ? "Exit layout editing" : "Edit layout (move tables & resize hall)"}
                  aria-label={editMode ? "Exit layout editing" : "Edit layout"}
                  aria-pressed={editMode}
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z" />
                    <path d="M11.8 5.2l3 3" />
                  </svg>
                  <span>{editMode ? "Done" : "Edit"}</span>
                </button>
              )}
            </div>
          </div>

          {editMode && draftDims && (
            <div className="layout-editor-bar" role="region" aria-label="Interactive layout editor">
              <div className="leb-group">
                <span className="leb-badge">Drag tables to move</span>
                <label>W(m) <input type="number" min="20" max="120" value={draftDims.width} onChange={(e) => setDraftDims((d) => ({ ...d, width: Math.max(20, Math.min(120, Number(e.target.value) || 20)) }))} /></label>
                <label>H(m) <input type="number" min="14" max="90" value={draftDims.height} onChange={(e) => setDraftDims((d) => ({ ...d, height: Math.max(14, Math.min(90, Number(e.target.value) || 14)) }))} /></label>
                <button type="button" className="chip-btn" onClick={handleAddDraftTable}>+ Add table</button>
              </div>
              {draftSelected && (
                <div className="leb-group leb-sel">
                  <strong>{draftSelected.id}</strong>
                  <label>X <input type="number" step="0.5" value={draftSelected.x} onChange={(e) => handlePatchDraftTable(draftSelected.id, { x: Number(e.target.value) || 1.2 })} /></label>
                  <label>Y <input type="number" step="0.5" value={draftSelected.y} onChange={(e) => handlePatchDraftTable(draftSelected.id, { y: Number(e.target.value) || 1.2 })} /></label>
                  <label>Seats <input type="number" min="2" max="16" value={draftSelected.capacity} onChange={(e) => handlePatchDraftTable(draftSelected.id, { capacity: Math.max(2, Math.min(16, Number(e.target.value) || 2)) })} /></label>
                  <label className="leb-check"><input type="checkbox" checked={Boolean(draftSelected.accessible)} onChange={(e) => handlePatchDraftTable(draftSelected.id, { accessible: e.target.checked })} /> Accessible</label>
                  <button type="button" className="chip-btn leb-del" onClick={() => handleDeleteDraftTable(draftSelected.id)}>Delete</button>
                </div>
              )}
              <div className="leb-group">
                <button type="button" className="btn primary" style={{ padding: "4px 12px", fontSize: "0.78rem" }} disabled={Boolean(busy)} onClick={handleSaveEditLayout}>Save Layout</button>
                <button type="button" className="chip-btn" disabled={Boolean(busy)} onClick={handleResetDefaultGeometry}>Reset Default</button>
                <button type="button" className="chip-btn" onClick={cancelEditLayout}>Cancel</button>
              </div>
            </div>
          )}

          <div className="floor-frame">
            {dim === "3d" ? (
              <FloorPlan3D
                wedding={wedding}
                tableUnits={tableUnits}
                selected={selected}
                onSelect={pickTable}
              />
            ) : isConcert ? (
              <ConcertSeatMap
                concert={concert}
                selectedTicketId={selectedTicketId}
                onSelectTicket={pickConcertTicket}
                sectionFilter={concertSecFilter}
                categoryFilter={concertCatFilter}
                searchQuery={query}
              />
            ) : (
              <FloorPlan
                wedding={wedding}
                tableUnits={tableUnits}
                tableStats={tableStats}
                conflictPairs={conflictPairs}
                conflictTables={conflictTables}
                brokenTables={brokenTables}
                selected={selected}
                onSelect={pickTable}
                diff={diff}
                lens={lens}
                searchMatches={searchMatches}
                focusPairId={focusPairId}
                showRoutes={showRoutes}
                showSightlines={showSightlines}
                editMode={editMode}
                draftTables={draftTables}
                draftDims={draftDims}
                onMoveTable={handleMoveTable}
              />
            )}
            {busy && (
              <div className="busy-veil" role="status">
                <div className="busy-chip">
                  <span className="busy-dot" aria-hidden="true" />
                  <span>{t(busy)}…</span>
                </div>
              </div>
            )}
          </div>

          {isConcert ? <ConcertLegend /> : <Legend hasMandap={hasMandap} />}
        </section>

        <aside className="rail">
          {isConcert ? <ConcertStatsStrip concert={concert} /> : <StatsSummary wedding={wedding} />}

          <nav className="rail-tabs" aria-label="Inspector views">
            <button
              type="button"
              className={`rail-tab${tab === "overview" ? " active" : ""}`}
              onClick={() => setTab("overview")}
            >
              {t("tabOverview")}
            </button>
            <button
              type="button"
              className={`rail-tab${tab === "table" ? " active" : ""}`}
              onClick={() => setTab("table")}
            >
              {isConcert
                ? selectedTicket?.seat_number || "Seat"
                : `${t("tabTable")}${table ? ` ${Number(table.id.slice(1))}` : ""}`}
            </button>
            <button
              type="button"
              className={`rail-tab${tab === "rsvp" ? " active" : ""}`}
              onClick={() => setTab("rsvp")}
            >
              {isConcert ? "Book ticket" : t("tabRsvp")}
              {!isConcert && diff && <i className="tab-dot" aria-hidden="true" />}
            </button>
          </nav>

          <div className="rail-content">
            {tab === "overview" &&
              (isConcert ? (
                <ConcertOverviewTab
                  concert={concert}
                  busy={Boolean(busy)}
                  onReallocate={() => actConcert("busySeating", () => api.allocateConcertTickets())}
                  onSelectTicket={pickConcertTicket}
                  onFilterSection={(secId) => setConcertSecFilter(secId)}
                />
              ) : (
                <OverviewTab
                  wedding={wedding}
                  conflictPairs={conflictPairs}
                  focusPairId={focusPairId}
                  onFocusPair={setFocusPairId}
                  onSelectTable={pickTable}
                  onOpenNewWedding={() => setModalOpen(true)}
                  onSeat={() => act("busySeating", () => api.solve({ time_limit: 8, mode: activeMode }), resetView)}
                  busy={Boolean(busy)}
                />
              ))}

            {tab === "table" &&
              (isConcert ? (
                <ConcertTicketTab
                  ticket={selectedTicket}
                  busy={Boolean(busy)}
                  onUpdate={handleUpdateConcertTicket}
                />
              ) : (
                <TableTab
                  table={table}
                  units={table ? tableUnits.get(table.id) ?? [] : []}
                  stats={table ? tableStats.get(table.id) : null}
                  conflictInfo={conflictInfo}
                  constraints={wedding.constraints}
                  onSelectTable={pickTable}
                  wedding={wedding}
                  onUpdateOfficeCategory={isOffice ? handleUpdateOfficeCategory : undefined}
                  busy={Boolean(busy)}
                />
              ))}

            {tab === "rsvp" &&
              (isConcert ? (
                <ConcertBookingTab
                  concert={concert}
                  busy={Boolean(busy)}
                  proposal={concertProposal}
                  onPropose={handleProposeConcertRsvp}
                  onConfirmProposal={handleConfirmConcertRsvp}
                  onCancelProposal={handleCancelConcertRsvp}
                  onCreate={(body) => actConcert("busySeating", () => api.createConcertTicket(body))}
                  onUpdate={handleUpdateConcertTicket}
                  onSelectTicket={pickConcertTicket}
                />
              ) : (
                <RsvpTab
                  wedding={wedding}
                  disabled={!hasPlan || Boolean(busy)}
                  diff={diff}
                  onPickTable={pickTable}
                  canUndo={history.length >= 2 && !busy}
                  onUndo={() => act("busyUndo", () => api.undo(), () => setDiff(null))}
                  onUpdateOfficeCategory={isOffice ? handleUpdateOfficeCategory : undefined}
                  officeProposal={officeProposal}
                  onProposeOfficeRsvp={isOffice ? handleProposeOfficeRsvp : undefined}
                  onConfirmOfficeRsvp={isOffice ? handleConfirmOfficeRsvp : undefined}
                  onCancelOfficeRsvp={isOffice ? handleCancelOfficeRsvp : undefined}
                  onSubmit={(body) =>
                    act("busyRsvp", () => api.rsvp(body), (r) => {
                      setDiff(r);
                      setTab("rsvp");
                      if (r.fits !== false) setSelected(r.new_unit.table);
                    })
                  }
                />
              ))}
          </div>
        </aside>
      </main>
      )}

      <NewWeddingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        disabled={Boolean(busy)}
        current={wedding}
        concert={concert}
        onSwitchTheme={(tid) => setThemeId(tid)}
        onApplyConcertLayout={(sections) =>
          actConcert("busySeating", async () => {
            const res = await api.updateConcertLayout(sections);
            setToast(`Applied custom Concert layout (${res.summary.total_capacity} total seats).`);
            return res;
          })
        }
        onCreate={(body) => act("busyGenerate", () => api.generate(body), resetView)}
      />

      <RegistrationModal
        open={regOpen}
        onClose={() => {
          setRegOpen(false);
          setRegStartImport(false);
        }}
        initialImport={regStartImport}
        activeThemeId={themeId}
        onSynced={(syncedTheme, res) => {
          setToast(res.message);
          if (syncedTheme === "concert" && res.concert) {
            setConcert(res.concert);
          }
        }}
      />
      </div>
    </div>
  );
}

function Wordmark({ t, theme }) {
  return (
    <div className="wordmark-block">
      <h1 className="wordmark">
        {t("brand")}
        <i className="wordmark-mark" aria-hidden="true" />
      </h1>
      <p className="tagline">{theme.isWedding ? t("tagline") : theme.subtitle}</p>
    </div>
  );
}

function ThemePicker({ themeId, setThemeId, current }) {
  return (
    <label className="lang-picker" title="Event theme">
      <i className="theme-dot" style={{ background: current.swatch }} aria-hidden="true" />
      <select
        value={themeId}
        onChange={(e) => setThemeId(e.target.value)}
        aria-label="Select event theme"
      >
        {THEMES.map((th) => (
          <option key={th.id} value={th.id}>
            {th.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function LanguagePicker({ lang, setLang }) {
  return (
    <label className="lang-picker" title="Language">
      <svg viewBox="0 0 18 18" className="lang-icon" aria-hidden="true">
        <circle cx="9" cy="9" r="6.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="9" cy="9" rx="3" ry="6.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <line x1="2.4" y1="9" x2="15.6" y2="9" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Select language"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}

function ErrorBar({ error, onClose, t }) {
  return (
    <div className="error-bar" role="alert">
      <div>
        <strong>{error.title}</strong>
        <p>{error.body}</p>
      </div>
      {onClose && (
        <button type="button" className="btn ghost" onClick={onClose}>
          {t("dismiss")}
        </button>
      )}
    </div>
  );
}
