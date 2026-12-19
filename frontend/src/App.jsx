import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import { buildDerived, findMatches } from "./derive.js";
import Dashboard from "./Dashboard.jsx";
import FloorPlan, { Legend } from "./FloorPlan.jsx";
import FloorPlan3D from "./FloorPlan3D.jsx";
import { LANGUAGES, useI18n } from "./i18n.jsx";
import { THEMES, useTheme } from "./themes.jsx";
import { NewWeddingModal, OverviewTab, RsvpTab, StatsSummary, TableTab } from "./Panels.jsx";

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
  const [showRoutes, setShowRoutes] = useState(true);
  const [showSightlines, setShowSightlines] = useState(false);
  const [view, setView] = useState("plan"); // "plan" | "dashboard"
  const [dim, setDim] = useState("2d"); // "2d" | "3d"

  const load = useCallback(async () => {
    const w = await api.wedding();
    setWedding(w);
    return w;
  }, []);

  useEffect(() => {
    load().catch((e) => setError(describeError(e, t)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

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

  const derived = useMemo(() => buildDerived(wedding), [wedding]);
  const searchMatches = useMemo(
    () => findMatches(query, wedding, derived.plan),
    [query, wedding, derived.plan]
  );

  const pickTable = (tid) => {
    setSelected(tid);
    if (tid) {
      setTab("table");
      if (view !== "plan") {
        setView("plan");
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

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-left">
          <Wordmark t={t} theme={theme} />
          <div className="mode-switch" role="tablist" aria-label="Workspace view">
            <button
              type="button"
              role="tab"
              aria-selected={view === "plan"}
              className={`mode-btn${view === "plan" ? " active" : ""}`}
              onClick={() => setView("plan")}
            >
              {t("viewPlan")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "dashboard"}
              className={`mode-btn${view === "dashboard" ? " active" : ""}`}
              onClick={() => setView("dashboard")}
            >
              {t("viewDashboard")}
            </button>
          </div>
          <div className="context-line">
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
          </div>
        </div>

        <div className="masthead-actions">
          <ThemePicker themeId={themeId} setThemeId={setThemeId} current={theme} />
          <LanguagePicker lang={lang} setLang={setLang} />
          <button
            type="button"
            className="btn ghost"
            disabled={Boolean(busy)}
            onClick={() => setModalOpen(true)}
          >
            {t("hallAndGuests")}
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={Boolean(busy)}
            onClick={() => act("busySeating", () => api.solve({ time_limit: 8 }), resetView)}
          >
            {hasPlan ? t("reseatHall") : t("seatEveryone")}
          </button>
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
        </div>
      </header>

      {error && <ErrorBar error={error} t={t} onClose={() => setError(null)} />}

      {view === "dashboard" ? (
        <Dashboard
          wedding={wedding}
          derived={derived}
          onOpenTable={pickTable}
          onSeat={() => act("busySeating", () => api.solve({ time_limit: 8 }), () => setDiff(null))}
          onOpenConfig={() => setModalOpen(true)}
          busy={Boolean(busy)}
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
              {LENS_KEYS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={lens === item.id}
                  className={`lens-pill${lens === item.id ? " active" : ""}`}
                  onClick={() => setLens(item.id)}
                >
                  {t(item.key)}
                </button>
              ))}
              {hasMandap && (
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
          </div>

          <div className="floor-frame">
            {dim === "3d" ? (
              <FloorPlan3D
                wedding={wedding}
                tableUnits={tableUnits}
                selected={selected}
                onSelect={pickTable}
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

          <Legend hasMandap={hasMandap} />
        </section>

        <aside className="rail">
          <StatsSummary wedding={wedding} />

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
              {t("tabTable")}{table ? ` ${Number(table.id.slice(1))}` : ""}
            </button>
            <button
              type="button"
              className={`rail-tab${tab === "rsvp" ? " active" : ""}`}
              onClick={() => setTab("rsvp")}
            >
              {t("tabRsvp")}
              {diff && <i className="tab-dot" aria-hidden="true" />}
            </button>
          </nav>

          <div className="rail-content">
            {tab === "overview" && (
              <OverviewTab
                wedding={wedding}
                conflictPairs={conflictPairs}
                focusPairId={focusPairId}
                onFocusPair={setFocusPairId}
                onSelectTable={pickTable}
                onOpenNewWedding={() => setModalOpen(true)}
                onSeat={() => act("busySeating", () => api.solve({ time_limit: 8 }), resetView)}
                busy={Boolean(busy)}
              />
            )}

            {tab === "table" && (
              <TableTab
                table={table}
                units={table ? tableUnits.get(table.id) ?? [] : []}
                stats={table ? tableStats.get(table.id) : null}
                conflictInfo={conflictInfo}
                constraints={wedding.constraints}
                onSelectTable={pickTable}
              />
            )}

            {tab === "rsvp" && (
              <RsvpTab
                wedding={wedding}
                disabled={!hasPlan || Boolean(busy)}
                diff={diff}
                onPickTable={pickTable}
                canUndo={history.length >= 2 && !busy}
                onUndo={() => act("busyUndo", () => api.undo(), () => setDiff(null))}
                onSubmit={(body) =>
                  act("busyRsvp", () => api.rsvp(body), (r) => {
                    setDiff(r);
                    setTab("rsvp");
                    if (r.fits !== false) setSelected(r.new_unit.table);
                  })
                }
              />
            )}
          </div>
        </aside>
      </main>
      )}

      <NewWeddingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        disabled={Boolean(busy)}
        current={wedding}
        onCreate={(body) => act("busyGenerate", () => api.generate(body), resetView)}
      />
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
