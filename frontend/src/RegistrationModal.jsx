import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api.js";

const STEPS = [
  { id: 1, label: "Event Details" },
  { id: 2, label: "Categories" },
  { id: 3, label: "Quantities" },
  { id: 4, label: "Custom Fields" },
  { id: 5, label: "Review & Register" },
];

const THEME_OPTIONS = [
  { id: "wedding", label: "Wedding" },
  { id: "office", label: "Office" },
  { id: "concert", label: "Concert" },
  { id: "banquet", label: "Banquet" },
];

const FIELD_TYPES = [
  { id: "text", label: "Text" },
  { id: "number", label: "Number" },
  { id: "dropdown", label: "Dropdown" },
  { id: "radio", label: "Radio Button" },
  { id: "checkbox", label: "Checkbox" },
  { id: "date", label: "Date" },
  { id: "phone", label: "Phone Number" },
  { id: "email", label: "Email" },
];

function toRegTheme(themeId) {
  if (themeId === "corporate") return "office";
  if (themeId === "festive") return "banquet";
  return themeId || "wedding";
}

function inr(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

export default function RegistrationModal({ open, onClose, activeThemeId, onSynced, initialImport = false }) {
  const [regTheme, setRegTheme] = useState(() => toRegTheme(activeThemeId));
  const [step, setStep] = useState(1);
  const [cfg, setCfg] = useState(null);
  const [guests, setGuests] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  // Add-category / add-field / template controls
  const [newCatLabel, setNewCatLabel] = useState("");
  const [newCatPrice, setNewCatPrice] = useState("2000");
  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState("text");
  const [tplName, setTplName] = useState("");

  // Guest registration & edit state (Step 5)
  const [editingId, setEditingId] = useState(null);
  const [gName, setGName] = useState("");
  const [gCat, setGCat] = useState("");
  const [gGroup, setGGroup] = useState("");
  const [gMembers, setGMembers] = useState(1);
  const [gRsvp, setGRsvp] = useState("Confirmed");
  const [gCustom, setGCustom] = useState({});
  const [csvText, setCsvText] = useState("");
  const [showCsv, setShowCsv] = useState(false);
  const [importFileName, setImportFileName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const importFileRef = useRef(null);

  const loadTheme = useCallback(async (th) => {
    setLoading(true);
    setErr(null);
    setMsg(null);
    try {
      const data = await api.getRegistration(th);
      setCfg(data.config);
      setGuests(data.guests || []);
      setTemplates(data.templates || []);
      const firstCat = data.config.categories?.[0]?.id || "";
      setGCat(firstCat);
      const defaults = {};
      for (const f of data.config.custom_fields || []) {
        defaults[f.id] = f.default ?? (f.type === "checkbox" ? false : "");
      }
      setGCustom(defaults);
      setEditingId(null);
    } catch (e) {
      setErr(e.message || "Failed to load registration configuration.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = toRegTheme(activeThemeId);
    setRegTheme(t);
    setStep(initialImport ? 5 : 1);
    setShowCsv(Boolean(initialImport));
    setImportFileName("");
    loadTheme(t);
  }, [open, activeThemeId, initialImport, loadTheme]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const liveSummary = useMemo(() => {
    if (!cfg) return null;
    const catTotals = {};
    for (const c of cfg.categories) catTotals[c.id] = Math.max(0, parseInt(c.count, 10) || 0);
    let groupTotal = 0;
    for (const g of cfg.groups || []) {
      const m = Math.max(0, parseInt(g.members, 10) || 0);
      groupTotal += m;
      if (g.category_id in catTotals) catTotals[g.category_id] += m;
    }
    const plannedTotal = Object.values(catTotals).reduce((a, b) => a + b, 0);
    const registeredTotal = guests.reduce((a, g) => a + Math.max(1, parseInt(g.members, 10) || 1), 0);
    const pendingCount = guests.filter(
      (g) =>
        String(g.rsvp_status).toLowerCase() === "pending" ||
        ["unpaid", "partial"].includes(String(g.custom_values?.payment_status || "").toLowerCase())
    ).length;
    const cap = Math.max(0, parseInt(cfg.venue_capacity, 10) || 0);
    const expectedRevenue =
      regTheme === "concert"
        ? cfg.categories.reduce((s, c) => s + (catTotals[c.id] || 0) * Math.max(0, parseInt(c.price, 10) || 0), 0)
        : 0;
    return {
      catTotals,
      groupTotal,
      plannedTotal,
      expected: Math.max(parseInt(cfg.expected_guests, 10) || 0, plannedTotal),
      registeredTotal,
      cap,
      remaining: cap - registeredTotal,
      pendingCount,
      overCapacity: (cap > 0 && plannedTotal > cap) || (cap > 0 && registeredTotal > cap),
      expectedRevenue,
    };
  }, [cfg, guests, regTheme]);

  const detectedRowCount = useMemo(() => {
    const lines = csvText.trim().split(/\r?\n/).filter((l) => l.trim().length > 0);
    return lines.length > 1 ? lines.length - 1 : 0;
  }, [csvText]);

  if (!open) return null;

  const updateCfg = (patch) => setCfg((prev) => ({ ...prev, ...patch }));

  const saveConfig = async (quiet = false) => {
    setSaving(true);
    setErr(null);
    if (!quiet) setMsg(null);
    try {
      const data = await api.saveRegistrationConfig(regTheme, cfg);
      setCfg(data.config);
      setGuests(data.guests || []);
      setTemplates(data.templates || []);
      if (!quiet) setMsg("Registration configuration saved.");
      return true;
    } catch (e) {
      const d = e.detail;
      setErr(Array.isArray(d?.errors) ? d.errors.join(" ") : e.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTemplate = async () => {
    if (!tplName.trim()) return;
    const ok = await saveConfig(true);
    if (!ok) return;
    setSaving(true);
    try {
      const data = await api.saveRegistrationTemplate(regTheme, { name: tplName.trim() });
      setTemplates(data.templates || []);
      setTplName("");
      setMsg(`Saved reusable template "${data.saved_template?.name}".`);
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  };

  const addCategory = () => {
    const lbl = newCatLabel.trim();
    if (!lbl) return;
    const cid = lbl.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || `cat_${Date.now()}`;
    if (cfg.categories.some((c) => c.id === cid)) {
      setErr("A category with that name already exists.");
      return;
    }
    const nextCat = { id: cid, label: lbl, count: 0, priority: 3, note: "" };
    if (regTheme === "concert") nextCat.price = Math.max(0, parseInt(newCatPrice, 10) || 0);
    updateCfg({ categories: [...cfg.categories, nextCat] });
    setNewCatLabel("");
    setErr(null);
  };

  const addGroup = () => {
    const idx = (cfg.groups?.length || 0) + 1;
    const defaultCat = cfg.categories[0]?.id || "";
    updateCfg({
      groups: [
        ...(cfg.groups || []),
        {
          id: `${regTheme === "wedding" ? "FAM" : "GRP"}-${idx}`,
          name: `${regTheme === "wedding" ? "Family" : "Group"} ${idx}`,
          category_id: defaultCat,
          side: regTheme === "wedding" ? "Bride" : "",
          members: 4,
        },
      ],
    });
  };

  const addCustomField = () => {
    const lbl = newFieldLabel.trim();
    if (!lbl) return;
    const fid = lbl.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || `fld_${Date.now()}`;
    if (cfg.custom_fields.some((f) => f.id === fid)) {
      setErr("A field with that name already exists.");
      return;
    }
    updateCfg({
      custom_fields: [
        ...cfg.custom_fields,
        {
          id: fid,
          label: lbl,
          type: newFieldType,
          required: false,
          default: newFieldType === "checkbox" ? false : "",
          options: ["dropdown", "radio"].includes(newFieldType) ? ["Option 1", "Option 2"] : [],
        },
      ],
    });
    setNewFieldLabel("");
    setErr(null);
  };

  const resetGuestForm = (targetCfg = cfg) => {
    setEditingId(null);
    setGName("");
    setGGroup("");
    setGMembers(1);
    setGRsvp("Confirmed");
    const def = {};
    for (const f of targetCfg?.custom_fields || []) {
      def[f.id] = f.default ?? (f.type === "checkbox" ? false : "");
    }
    setGCustom(def);
  };

  const submitGuest = async (e) => {
    e.preventDefault();
    if (!gName.trim()) return;
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      await api.saveRegistrationConfig(regTheme, cfg);
      const body = {
        name: gName.trim(),
        category_id: gCat || cfg.categories[0]?.id,
        group_name: gGroup.trim(),
        members: Math.max(1, parseInt(gMembers, 10) || 1),
        rsvp_status: gRsvp,
        custom_values: gCustom,
      };
      const data = editingId
        ? await api.editRegistrationGuest(regTheme, editingId, body)
        : await api.addRegistrationGuest(regTheme, body);
      setGuests(data.guests || []);
      setMsg(editingId ? `Updated ${data.guest.name}.` : `Registered ${data.guest.name} (${data.guest.guest_id}).`);
      resetGuestForm(data.config);
    } catch (e2) {
      const d = e2.detail;
      setErr(Array.isArray(d?.errors) ? d.errors.join(" ") : e2.message);
    } finally {
      setSaving(false);
    }
  };

  const handleImportCsv = async () => {
    if (!csvText.trim()) return;
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      const data = await api.importRegistrationCsv(regTheme, csvText);
      setGuests(data.guests || []);
      const r = data.import_result;
      setMsg(`Imported ${r.imported} registration(s)${r.skipped ? `, skipped ${r.skipped}` : ""}.`);
      if (r.errors?.length) setErr(r.errors.slice(0, 3).join(" | "));
      if (r.imported > 0) {
        setCsvText("");
        setImportFileName("");
      }
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  };

  const jsonArrayToCsv = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return "";
    const keys = Array.from(new Set(arr.flatMap((row) => (row && typeof row === "object" ? Object.keys(row) : []))));
    const esc = (v) => {
      const s = v == null ? "" : String(v);
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return [keys.map(esc).join(","), ...arr.map((row) => keys.map((k) => esc(row?.[k])).join(","))].join("\n");
  };

  const loadImportFile = (file) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!["csv", "tsv", "txt", "json"].includes(ext)) {
      setErr("Unsupported file type. Please upload a .csv, .tsv, .txt, or .json file (Excel files can be saved as CSV).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        let content = String(reader.result || "").replace(/^\uFEFF/, "");
        if (ext === "json") {
          const parsed = JSON.parse(content);
          const rows = Array.isArray(parsed) ? parsed : parsed?.guests || parsed?.tickets || parsed?.data;
          if (!Array.isArray(rows) || rows.length === 0) {
            setErr("JSON file must contain a non-empty array of guest objects.");
            return;
          }
          content = jsonArrayToCsv(rows);
        } else if (ext === "tsv") {
          content = content.split(/\r?\n/).map((line) => line.split("\t").map((c) => (/[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(",")).join("\n");
        }
        setCsvText(content.trim());
        setImportFileName(file.name);
        setShowCsv(true);
        setStep(5);
        setErr(null);
        setMsg(`Loaded "${file.name}" — review the row count and click Import Rows.`);
      } catch (e) {
        setErr(`Could not read "${file.name}": ${e.message}`);
      }
    };
    reader.onerror = () => setErr(`Failed to read "${file.name}".`);
    reader.readAsText(file);
  };

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([sampleCsv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${regTheme}_import_sample.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSync = async () => {
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      const res = await api.syncRegistrationToSolver(regTheme);
      setMsg(res.message);
      onSynced?.(regTheme, res);
      onClose?.();
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  };

  const sampleCsv =
    regTheme === "concert"
      ? "Name,Category,Ticket Price,Amount Paid,Payment Status,Booking Date\nAarav Mehta,VIP Platinum,6500,6500,Paid,2026-12-20\nRiya Nair,Medium,2200,1100,Partial,2026-12-20"
      : regTheme === "office"
      ? "Name,Category,Designation,Department,RSVP Status\nVikram Rao,director,VP Engineering,Engineering,Confirmed\nNeha Joshi,important_client,Client Director,External,Late RSVP"
      : "Name,Category,Group Name,Members,RSVP Status\nSharma Family,bride_family,Sharma Parivar,5,Confirmed\nKaran Malhotra,friends,College Friends,4,Confirmed";

  const renderCustomInput = (fld) => {
    const val = gCustom[fld.id];
    const setVal = (v) => setGCustom((prev) => ({ ...prev, [fld.id]: v }));
    if (fld.type === "dropdown") {
      return (
        <select value={val ?? ""} onChange={(e) => setVal(e.target.value)}>
          {(fld.options || []).map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      );
    }
    if (fld.type === "radio") {
      return (
        <div className="reg-radio-row">
          {(fld.options || []).map((opt) => (
            <label key={opt} className="reg-radio">
              <input type="radio" name={`rf-${fld.id}`} checked={val === opt} onChange={() => setVal(opt)} />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );
    }
    if (fld.type === "checkbox") {
      return (
        <label className="check-row">
          <input type="checkbox" checked={Boolean(val)} onChange={(e) => setVal(e.target.checked)} />
          <span>Yes</span>
        </label>
      );
    }
    const inputType = fld.type === "phone" ? "tel" : fld.type;
    return (
      <input
        type={inputType}
        min={fld.type === "number" ? "0" : undefined}
        value={val ?? ""}
        onChange={(e) => setVal(e.target.value)}
      />
    );
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal-card reg-modal" role="dialog" aria-modal="true" aria-label="Dynamic Event Registration" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h2>Event Registration Studio</h2>
            <p className="hint-sm" style={{ margin: 0 }}>Configure categories, custom fields, group counts, and register or import guests before optimisation.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              className="btn ghost"
              style={{ padding: "6px 12px", fontSize: "0.8rem", fontWeight: 700 }}
              onClick={() => {
                setStep(5);
                setShowCsv(true);
              }}
            >
              ↑ Import Data
            </button>
            <button type="button" className="icon-close" onClick={onClose} aria-label="Close">×</button>
          </div>
        </div>

        {/* 5-step stepper */}
        <nav className="reg-stepper" aria-label="Registration steps">
          {STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`reg-step-btn${step === s.id ? " active" : ""}${step > s.id ? " done" : ""}`}
              onClick={() => setStep(s.id)}
            >
              <i>{s.id}</i>
              <span>{s.label}</span>
            </button>
          ))}
        </nav>

        {/* Live status summary strip */}
        {liveSummary && (
          <div className={`reg-summary-bar${liveSummary.overCapacity ? " warn" : ""}`}>
            <span>Expected <strong>{liveSummary.expected}</strong></span>
            <span>Planned <strong>{liveSummary.plannedTotal}</strong></span>
            <span>Registered <strong>{liveSummary.registeredTotal}</strong></span>
            <span>Remaining <strong>{liveSummary.remaining}</strong></span>
            <span>Pending <strong>{liveSummary.pendingCount}</strong></span>
            {regTheme === "concert" && (
              <span>Expected revenue <strong>{inr(liveSummary.expectedRevenue)}</strong></span>
            )}
            {liveSummary.overCapacity && <em className="mini-tag apart">Exceeds venue capacity ({liveSummary.cap})</em>}
          </div>
        )}

        {err && <div className="reg-alert err">{err}</div>}
        {msg && <div className="reg-alert ok">{msg}</div>}

        <div className="reg-body">
          {loading || !cfg ? (
            <p className="hint-sm">Loading {regTheme} registration setup…</p>
          ) : step === 1 ? (
            <div className="reg-panel modal-form">
              <div className="modal-row">
                <label>
                  <span>Event Theme (switches categories &amp; fields dynamically)</span>
                  <select
                    value={regTheme}
                    onChange={(e) => {
                      const next = e.target.value;
                      setRegTheme(next);
                      loadTheme(next);
                    }}
                  >
                    {THEME_OPTIONS.map((th) => <option key={th.id} value={th.id}>{th.label}</option>)}
                  </select>
                </label>
                <label>
                  <span>Event Name</span>
                  <input type="text" value={cfg.event_name} onChange={(e) => updateCfg({ event_name: e.target.value })} />
                </label>
              </div>
              <div className="modal-row">
                <label>
                  <span>Event Date</span>
                  <input type="date" value={cfg.event_date} onChange={(e) => updateCfg({ event_date: e.target.value })} />
                </label>
                <label>
                  <span>Venue Name</span>
                  <input type="text" value={cfg.venue_name} onChange={(e) => updateCfg({ venue_name: e.target.value })} />
                </label>
              </div>
              <div className="modal-row">
                <label>
                  <span>Expected Number of Guests</span>
                  <input type="number" min="0" value={cfg.expected_guests} onChange={(e) => updateCfg({ expected_guests: Math.max(0, parseInt(e.target.value, 10) || 0) })} />
                </label>
                <label>
                  <span>Venue Seating Capacity</span>
                  <input type="number" min="0" value={cfg.venue_capacity} onChange={(e) => updateCfg({ venue_capacity: Math.max(0, parseInt(e.target.value, 10) || 0) })} />
                </label>
              </div>

              <div className="reg-tpl-box">
                <strong>Reusable Templates ({templates.length})</strong>
                <div className="reg-inline-add">
                  <input type="text" placeholder="Template name (e.g. Standard Summit)" value={tplName} onChange={(e) => setTplName(e.target.value)} />
                  <button type="button" className="btn ghost" disabled={saving || !tplName.trim()} onClick={handleSaveTemplate}>Save Template</button>
                </div>
                {templates.length > 0 && (
                  <div className="reg-tpl-pills">
                    {templates.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className="chip-btn"
                        onClick={() => {
                          setCfg(JSON.parse(JSON.stringify(t.config)));
                          setMsg(`Loaded template "${t.name}".`);
                        }}
                      >
                        Load: {t.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : step === 2 ? (
            <div className="reg-panel">
              <div className="reg-inline-add">
                <input type="text" placeholder="New category label…" value={newCatLabel} onChange={(e) => setNewCatLabel(e.target.value)} />
                {regTheme === "concert" && (
                  <input type="number" min="0" style={{ maxWidth: 120 }} placeholder="Price (₹)" value={newCatPrice} onChange={(e) => setNewCatPrice(e.target.value)} />
                )}
                <button type="button" className="btn primary" onClick={addCategory}>+ Add Category</button>
              </div>

              <div className="reg-list">
                {cfg.categories.map((c, idx) => (
                  <div key={c.id} className="reg-list-row">
                    <input
                      type="text"
                      value={c.label}
                      aria-label="Category label"
                      onChange={(e) => {
                        const next = [...cfg.categories];
                        next[idx] = { ...c, label: e.target.value };
                        updateCfg({ categories: next });
                      }}
                    />
                    {regTheme === "concert" && (
                      <label className="reg-mini-field">
                        <span>Price ₹</span>
                        <input
                          type="number"
                          min="0"
                          value={c.price ?? 0}
                          onChange={(e) => {
                            const next = [...cfg.categories];
                            next[idx] = { ...c, price: Math.max(0, parseInt(e.target.value, 10) || 0) };
                            updateCfg({ categories: next });
                          }}
                        />
                      </label>
                    )}
                    <label className="reg-mini-field">
                      <span>Priority</span>
                      <select
                        value={c.priority}
                        onChange={(e) => {
                          const next = [...cfg.categories];
                          next[idx] = { ...c, priority: parseInt(e.target.value, 10) || 3 };
                          updateCfg({ categories: next });
                        }}
                      >
                        <option value={1}>1 (Highest)</option>
                        <option value={2}>2 (High)</option>
                        <option value={3}>3 (Standard)</option>
                        <option value={4}>4 (General)</option>
                      </select>
                    </label>
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => updateCfg({ categories: cfg.categories.filter((x) => x.id !== c.id) })}
                      disabled={cfg.categories.length <= 1}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : step === 3 ? (
            <div className="reg-panel">
              <div className="reg-qty-grid">
                {cfg.categories.map((c, idx) => (
                  <div key={c.id} className="reg-qty-card">
                    <div>
                      <strong>{c.label}</strong>
                      <span className="pt-sub">
                        {regTheme === "concert"
                          ? `${inr(c.price)} × ${liveSummary.catTotals[c.id] || 0} = ${inr((c.price || 0) * (liveSummary.catTotals[c.id] || 0))}`
                          : c.note || `Total in category: ${liveSummary.catTotals[c.id] || 0}`}
                      </span>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={c.count}
                      onChange={(e) => {
                        const next = [...cfg.categories];
                        next[idx] = { ...c, count: Math.max(0, parseInt(e.target.value, 10) || 0) };
                        updateCfg({ categories: next });
                      }}
                    />
                  </div>
                ))}
              </div>

              {(regTheme === "wedding" || regTheme === "banquet") && (
                <div className="reg-group-builder">
                  <div className="section-head">
                    <h3>{regTheme === "wedding" ? "Family Member Builder" : "Family & Group Size Builder"}</h3>
                    <button type="button" className="chip-btn" onClick={addGroup}>
                      + Add {regTheme === "wedding" ? "Family" : "Group"}
                    </button>
                  </div>
                  {(cfg.groups || []).map((g, idx) => (
                    <div key={g.id} className="reg-list-row">
                      <input
                        type="text"
                        value={g.name}
                        onChange={(e) => {
                          const next = [...cfg.groups];
                          next[idx] = { ...g, name: e.target.value };
                          updateCfg({ groups: next });
                        }}
                      />
                      <select
                        value={g.category_id}
                        onChange={(e) => {
                          const next = [...cfg.groups];
                          next[idx] = { ...g, category_id: e.target.value };
                          updateCfg({ groups: next });
                        }}
                      >
                        {cfg.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                      <label className="reg-mini-field">
                        <span>Members</span>
                        <input
                          type="number"
                          min="0"
                          value={g.members}
                          onChange={(e) => {
                            const next = [...cfg.groups];
                            next[idx] = { ...g, members: Math.max(0, parseInt(e.target.value, 10) || 0) };
                            updateCfg({ groups: next });
                          }}
                        />
                      </label>
                      <button type="button" className="chip-btn" onClick={() => updateCfg({ groups: cfg.groups.filter((x) => x.id !== g.id) })}>Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : step === 4 ? (
            <div className="reg-panel">
              <div className="reg-inline-add">
                <input type="text" placeholder="New custom field label…" value={newFieldLabel} onChange={(e) => setNewFieldLabel(e.target.value)} />
                <select value={newFieldType} onChange={(e) => setNewFieldType(e.target.value)}>
                  {FIELD_TYPES.map((ft) => <option key={ft.id} value={ft.id}>{ft.label}</option>)}
                </select>
                <button type="button" className="btn primary" onClick={addCustomField}>+ Add Field</button>
              </div>

              <div className="reg-list">
                {cfg.custom_fields.map((fld, idx) => (
                  <div key={fld.id} className="reg-field-card">
                    <div className="reg-list-row">
                      <input
                        type="text"
                        value={fld.label}
                        onChange={(e) => {
                          const next = [...cfg.custom_fields];
                          next[idx] = { ...fld, label: e.target.value };
                          updateCfg({ custom_fields: next });
                        }}
                      />
                      <select
                        value={fld.type}
                        onChange={(e) => {
                          const next = [...cfg.custom_fields];
                          next[idx] = { ...fld, type: e.target.value };
                          updateCfg({ custom_fields: next });
                        }}
                      >
                        {FIELD_TYPES.map((ft) => <option key={ft.id} value={ft.id}>{ft.label}</option>)}
                      </select>
                      <label className="check-row" style={{ whiteSpace: "nowrap" }}>
                        <input
                          type="checkbox"
                          checked={fld.required}
                          onChange={(e) => {
                            const next = [...cfg.custom_fields];
                            next[idx] = { ...fld, required: e.target.checked };
                            updateCfg({ custom_fields: next });
                          }}
                        />
                        <span>Required</span>
                      </label>
                      <button type="button" className="chip-btn" onClick={() => updateCfg({ custom_fields: cfg.custom_fields.filter((x) => x.id !== fld.id) })}>Remove</button>
                    </div>
                    {["dropdown", "radio"].includes(fld.type) && (
                      <input
                        type="text"
                        className="reg-opts-input"
                        placeholder="Comma-separated options…"
                        value={(fld.options || []).join(", ")}
                        onChange={(e) => {
                          const next = [...cfg.custom_fields];
                          next[idx] = { ...fld, options: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) };
                          updateCfg({ custom_fields: next });
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="reg-panel">
              <div className="reg-step5-grid">
                {/* Left: Add / Edit Guest Form */}
                <form className="reg-subcard modal-form" onSubmit={submitGuest}>
                  <div className="section-head">
                    <h3>{editingId ? `Edit ${editingId}` : `Add ${regTheme === "office" ? "Employee / Client" : regTheme === "concert" ? "Ticket" : "Guest / Family"}`}</h3>
                    <button type="button" className={`chip-btn${showCsv ? " active" : ""}`} onClick={() => setShowCsv((v) => !v)}>
                      {showCsv ? "Hide Import Data" : "↑ Import Data"}
                    </button>
                  </div>

                  {showCsv && (
                    <div className="reg-csv-box">
                      <div
                        className={`reg-import-drop${dragOver ? " drag-over" : ""}`}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOver(false);
                          const f = e.dataTransfer.files?.[0];
                          if (f) loadImportFile(f);
                        }}
                        onClick={() => importFileRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") importFileRef.current?.click();
                        }}
                      >
                        <strong>{importFileName ? `Selected: ${importFileName}` : "Click to upload or drag & drop data file"}</strong>
                        <span>Supports CSV (Excel UTF-8), TSV, TXT &amp; JSON arrays</span>
                        <input
                          ref={importFileRef}
                          type="file"
                          accept=".csv,.tsv,.txt,.json"
                          hidden
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) loadImportFile(f);
                            e.target.value = "";
                          }}
                        />
                      </div>

                      <textarea
                        rows={4}
                        placeholder={sampleCsv}
                        value={csvText}
                        onChange={(e) => {
                          setCsvText(e.target.value);
                          if (!e.target.value.trim()) setImportFileName("");
                        }}
                      />

                      <div className="realloc-actions" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button type="button" className="btn ghost" onClick={() => { setCsvText(sampleCsv); setImportFileName(""); }}>Load Sample</button>
                          <button type="button" className="btn ghost" onClick={handleDownloadSampleCsv}>Download Sample CSV</button>
                        </div>
                        <button type="button" className="btn primary" disabled={saving || detectedRowCount === 0} onClick={handleImportCsv}>
                          {detectedRowCount > 0 ? `Import ${detectedRowCount} Row${detectedRowCount === 1 ? "" : "s"}` : "Import Rows"}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="modal-row">
                    <label>
                      <span>{regTheme === "office" ? "Employee / Guest Name *" : "Guest / Family Name *"}</span>
                      <input type="text" required value={gName} onChange={(e) => setGName(e.target.value)} placeholder="e.g. Ananya Sharma" />
                    </label>
                    <label>
                      <span>Category *</span>
                      <select value={gCat} onChange={(e) => setGCat(e.target.value)}>
                        {cfg.categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.label}{regTheme === "concert" ? ` (${inr(c.price)})` : ""}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="modal-row">
                    <label>
                      <span>Group / Family Name</span>
                      <input type="text" value={gGroup} onChange={(e) => setGGroup(e.target.value)} placeholder="Optional" />
                    </label>
                    <label>
                      <span>Members / Seats</span>
                      <input type="number" min="1" value={gMembers} onChange={(e) => setGMembers(Math.max(1, parseInt(e.target.value, 10) || 1))} />
                    </label>
                  </div>

                  <div className="reg-custom-grid">
                    {cfg.custom_fields.map((fld) => (
                      <label key={fld.id}>
                        <span>{fld.label}{fld.required ? " *" : ""}</span>
                        {renderCustomInput(fld)}
                      </label>
                    ))}
                  </div>

                  <div className="realloc-actions">
                    <button type="submit" className="btn primary" disabled={saving || !gName.trim()}>
                      {editingId ? "Update Registration" : "Add Registration"}
                    </button>
                    {editingId && (
                      <button type="button" className="btn ghost" onClick={() => resetGuestForm()}>Cancel Edit</button>
                    )}
                  </div>
                </form>

                {/* Right: Registered Guests Table */}
                <div className="reg-subcard">
                  <div className="section-head">
                    <h3>Registered Guests ({guests.length})</h3>
                    <button type="button" className="btn primary" disabled={saving || guests.length === 0} onClick={handleSync}>
                      Send to Seating Engine
                    </button>
                  </div>
                  <p className="hint-sm" style={{ marginTop: 0 }}>
                    Seats are <strong>not</strong> assigned during registration. Click <em>Send to Seating Engine</em> when ready.
                  </p>
                  {guests.length === 0 ? (
                    <div className="hint-sm">
                      <p style={{ margin: "0 0 8px" }}>No guests registered yet. Add one on the left or import from a file.</p>
                      <button type="button" className="chip-btn" onClick={() => setShowCsv(true)}>↑ Import Data (CSV / JSON)</button>
                    </div>
                  ) : (
                    <div className="reg-guests-scroll">
                      {guests.map((g) => (
                        <div key={g.guest_id} className="reg-guest-row">
                          <div>
                            <strong>{g.name}</strong> <span className="pt-sub" style={{ display: "inline" }}>({g.guest_id})</span>
                            <span className="pt-sub">
                              {g.category_label} · {g.members} seat(s) · {g.rsvp_status}
                              {regTheme === "concert" && g.custom_values?.payment_status ? ` · ${g.custom_values.payment_status}` : ""}
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: 4 }}>
                            <button
                              type="button"
                              className="chip-btn"
                              onClick={() => {
                                setEditingId(g.guest_id);
                                setGName(g.name);
                                setGCat(g.category_id);
                                setGGroup(g.group_name || "");
                                setGMembers(g.members || 1);
                                setGRsvp(g.rsvp_status || "Confirmed");
                                setGCustom({ ...(g.custom_values || {}) });
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="chip-btn"
                              onClick={async () => {
                                const data = await api.deleteRegistrationGuest(regTheme, g.guest_id);
                                setGuests(data.guests || []);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer navigation */}
        <div className="reg-footer">
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="btn ghost" onClick={onClose}>Close</button>
            <button type="button" className="btn ghost" disabled={saving || !cfg} onClick={() => saveConfig(false)}>
              Save Configuration
            </button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {step > 1 && <button type="button" className="btn ghost" onClick={() => setStep((s) => s - 1)}>← Back</button>}
            {step < 5 ? (
              <button type="button" className="btn primary" onClick={() => setStep((s) => s + 1)}>Next →</button>
            ) : (
              <button
                type="button"
                className="btn primary"
                disabled={saving}
                onClick={async () => {
                  const ok = await saveConfig(false);
                  if (ok) onClose?.();
                }}
              >
                Save All
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
