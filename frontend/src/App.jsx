import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import { buildDerived } from "./derive.js";
import FloorPlan, { Legend } from "./FloorPlan.jsx";
import { DiffPanel, NewWedding, RsvpForm, Stats, TableDetail } from "./Panels.jsx";

function describeError(err) {
  if (err.offline) {
    return {
      title: "The seating service is not running",
      body: "Open a terminal in the backend folder and run: python -m uvicorn app:app --port 8000",
    };
  }
  const d = err.detail;
  if (d && typeof d === "object") {
    return { title: "No valid plan", body: [d.message, ...(d.suggestions ?? [])].filter(Boolean).join(" ") };
  }
  return { title: "Something went wrong", body: err.message };
}

export default function App() {
  const [wedding, setWedding] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [diff, setDiff] = useState(null);

  const load = useCallback(async () => {
    const w = await api.wedding();
    setWedding(w);
    return w;
  }, []);

  useEffect(() => {
    load().catch((e) => setError(describeError(e)));
  }, [load]);

  const act = async (label, fn, done) => {
    setBusy(label);
    setError(null);
    try {
      const result = await fn();
      await load();
      done?.(result);
    } catch (e) {
      setError(describeError(e));
    } finally {
      setBusy(null);
    }
  };

  const derived = useMemo(() => buildDerived(wedding), [wedding]);

  if (!wedding) {
    return (
      <div className="app">
        <Wordmark />
        {error ? <ErrorBar error={error} /> : <p className="loading">Loading the hall</p>}
      </div>
    );
  }

  const { tableUnits, conflictInfo, conflictTables, plan } = derived;
  const hasPlan = Boolean(plan);
  const history = wedding.current?.history ?? [];
  const table = selected ? wedding.tables.find((t) => t.id === selected) : null;

  const reset = () => { setDiff(null); setSelected(null); };

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <Wordmark />
          <p className="where">
            {wedding.hall.name}, {wedding.meta.attending} guests, wedding number {wedding.meta.seed}
          </p>
        </div>
        <div className="actions">
          <button type="button" className="btn primary" disabled={Boolean(busy)} onClick={() => act("Seating everyone", () => api.solve({ time_limit: 8 }), reset)}>
            {hasPlan ? "Seat everyone again" : "Seat everyone"}
          </button>
          <button type="button" className="btn ghost" disabled={Boolean(busy) || history.length < 2} onClick={() => act("Undoing", () => api.undo(), () => setDiff(null))}>
            Undo last change
          </button>
          <button type="button" className="btn ghost" disabled={Boolean(busy)} onClick={() => act("Starting over", () => api.reset(), reset)}>
            Start over
          </button>
        </div>
      </header>

      {error && <ErrorBar error={error} onClose={() => setError(null)} />}

      <main className="grid">
        <section className="stage" aria-busy={Boolean(busy)}>
          <FloorPlan
            wedding={wedding} tableUnits={tableUnits} conflictTables={conflictTables}
            selected={selected} onSelect={setSelected} diff={diff}
          />
          {busy && <div className="busy" role="status">{busy}</div>}
          <Legend />
        </section>

        <aside className="side">
          <Stats wedding={wedding} />
          <RsvpForm
            wedding={wedding} disabled={!hasPlan || Boolean(busy)}
            onSubmit={(body) => act("Finding a seat for the late guests", () => api.rsvp(body), (r) => {
              setDiff(r);
              if (r.fits !== false) setSelected(r.new_unit.table);
            })}
          />
          <DiffPanel diff={diff} onPick={setSelected} />
          <TableDetail table={table} units={table ? tableUnits.get(table.id) ?? [] : []} conflictInfo={conflictInfo} constraints={wedding.constraints} />
          <NewWedding disabled={Boolean(busy)} onCreate={(body) => act("Creating a new wedding", () => api.generate(body), reset)} />
        </aside>
      </main>
    </div>
  );
}

function Wordmark() {
  return (
    <h1 className="wordmark">
      Garam Baithak
      <span>Everyone warm, nobody awkward</span>
    </h1>
  );
}

function ErrorBar({ error, onClose }) {
  return (
    <div className="error" role="alert">
      <div>
        <strong>{error.title}</strong>
        <p>{error.body}</p>
      </div>
      {onClose && <button type="button" className="btn ghost" onClick={onClose}>Dismiss</button>}
    </div>
  );
}
