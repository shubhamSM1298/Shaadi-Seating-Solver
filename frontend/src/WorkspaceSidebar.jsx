import React from "react";
import { THEMES } from "./themes.jsx";
import { useI18n } from "./i18n.jsx";

const SB_I18N = {
  kn: {
    brand: "ಈವೆಂಟ್ ಸೀಟಿಂಗ್",
    workspaceSuffix: "ವರ್ಕ್‌ಸ್ಪೇಸ್",
    activeTheme: "ಸಕ್ರಿಯ ಥೀಮ್",
    mainNav: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್",
    guestMgmt: "ಅತಿಥಿ ನಿರ್ವಹಣೆ",
    layoutSettings: "ಲೇಔಟ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    floor_plan: "ಫ್ಲೋರ್ ಪ್ಲಾನ್",
    registration: "ನೋಂದಣಿ",
    guest_list: "ಅತಿಥಿ ಪಟ್ಟಿ",
    allocation: "ಮಾಕ್ ಹಂಚಿಕೆ",
    late_rsvp: "ತಡ RSVP / ಮರುಹಂಚಿಕೆ",
    layout_builder: "ಲೇಔಟ್ ಬಿಲ್ಡರ್",
    settings: "ಈವೆಂಟ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    home: "ಸ್ವಾಗತ ಪುಟ",
    themeWedding: "ಮದುವೆ",
    themeOffice: "ಕಚೇರಿ",
    themeConcert: "ಕಾನ್ಸರ್ಟ್",
    themeBanquet: "ಬ್ಯಾಂಕ್ವೆಟ್",
  },
};

function NavIcon({ name }) {
  const props = { width: 17, height: 17, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  switch (name) {
    case "dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="6" height="6" rx="1.2" />
          <rect x="11" y="3" width="6" height="4" rx="1.2" />
          <rect x="11" y="9" width="6" height="8" rx="1.2" />
          <rect x="3" y="11" width="6" height="6" rx="1.2" />
        </svg>
      );
    case "floor_plan":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="14" height="14" rx="2" />
          <line x1="3" y1="8" x2="17" y2="8" />
          <circle cx="7" cy="12.5" r="1.5" />
          <circle cx="13" cy="12.5" r="1.5" />
        </svg>
      );
    case "registration":
      return (
        <svg {...props}>
          <path d="M12 4H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" />
          <path d="M14.5 3.5l2 2L11 11H9V9l5.5-5.5z" />
        </svg>
      );
    case "guest_list":
      return (
        <svg {...props}>
          <circle cx="7.5" cy="7" r="2.5" />
          <path d="M3 16c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4" />
          <line x1="13.5" y1="7" x2="17.5" y2="7" />
          <line x1="13.5" y1="10.5" x2="17.5" y2="10.5" />
          <line x1="13.5" y1="14" x2="16.5" y2="14" />
        </svg>
      );
    case "allocation":
      return (
        <svg {...props}>
          <path d="M4 15l4-4 3 3 5-7" />
          <path d="M13 7h3v3" />
          <circle cx="4" cy="15" r="1.2" fill="currentColor" />
        </svg>
      );
    case "late_rsvp":
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6v4l2.8 1.8" />
        </svg>
      );
    case "layout_builder":
      return (
        <svg {...props}>
          <path d="M3 17l3.5-.8L15.8 7a1.8 1.8 0 0 0-2.6-2.6L4 13.7 3 17z" />
          <line x1="11.5" y1="6" x2="14.2" y2="8.7" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="2.6" />
          <path d="M10 3v2M10 15v2M3 10h2M15 10h2M5 5l1.4 1.4M13.6 13.6L15 15M15 5l-1.4 1.4M6.4 13.6L5 15" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <path d="M3 9.5L10 3l7 6.5" />
          <path d="M5 8.5V16a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8.5" />
        </svg>
      );
    default:
      return null;
  }
}

const NAV_GROUPS = [
  {
    label: "Main Navigation",
    items: [
      { id: "dashboard", label: "Dashboard" },
      { id: "floor_plan", label: "Floor Plan" },
    ],
  },
  {
    label: "Guest Management",
    items: [
      { id: "registration", label: "Registration" },
      { id: "guest_list", label: "Guest List" },
      { id: "allocation", label: "Mock Allocation" },
      { id: "late_rsvp", label: "Late RSVP / Reallocation" },
    ],
  },
  {
    label: "Layout and Settings",
    items: [
      { id: "layout_builder", label: "Layout Builder" },
      { id: "settings", label: "Event Settings" },
    ],
  },
];

export default function WorkspaceSidebar({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  theme,
  themeId,
  onChangeTheme,
  onBackHome,
  hasPendingProposal = false,
}) {
  const { lang } = useI18n();
  const s = SB_I18N[lang] || null;
  const themeLbl = (th) => {
    if (!s) return th.label;
    if (th.id === "wedding") return s.themeWedding;
    if (th.id === "corporate") return s.themeOffice;
    if (th.id === "concert") return s.themeConcert;
    if (th.id === "festive") return s.themeBanquet;
    return th.label;
  };
  const groupLbl = (lbl) => {
    if (themeId === "concert" && lbl === "Layout and Settings") return s ? "ಲೇಔಟ್" : "Layout";
    if (!s) return lbl;
    if (lbl === "Main Navigation") return s.mainNav;
    if (lbl === "Guest Management") return s.guestMgmt;
    if (lbl === "Layout and Settings") return s.layoutSettings;
    return lbl;
  };
  const itemLbl = (item) => (s && s[item.id]) || item.label;

  return (
    <aside className={`ws-sidebar${collapsed ? " collapsed" : ""}`} aria-label="Event workspace navigation">
      <div className="ws-sb-top">
        <button
          type="button"
          className="ws-sb-brand"
          onClick={onBackHome}
          title={s ? s.home : "Back to Welcome Page"}
        >
          {collapsed ? (
            <span className="ws-sb-logo" style={{ background: theme.swatch }} aria-hidden="true">
              {theme.label[0]}
            </span>
          ) : (
            <span className="ws-sb-brand-txt">
              <img src="/logo.png" alt="CooLAce" className="ws-sb-logo-img" />
              <small>{themeLbl(theme)} {s ? s.workspaceSuffix : "Workspace"}</small>
            </span>
          )}
        </button>

        <button
          type="button"
          className="ws-sb-collapse"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {collapsed ? <path d="M6 3l5 5-5 5" /> : <path d="M10 3L5 8l5 5" />}
          </svg>
        </button>
      </div>

      {!collapsed && (
        <div className="ws-sb-theme-box">
          <span className="ws-sb-kicker">{s ? s.activeTheme : "Active Theme"}</span>
          <div className="ws-sb-theme-row">
            <i className="theme-dot" style={{ background: theme.swatch }} aria-hidden="true" />
            <select
              value={themeId}
              onChange={(e) => onChangeTheme(e.target.value)}
              aria-label="Switch active theme"
            >
              {THEMES.map((th) => (
                <option key={th.id} value={th.id}>{themeLbl(th)}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <nav className="ws-sb-nav">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="ws-sb-group">
            {!collapsed && <div className="ws-sb-group-lbl">{groupLbl(group.label)}</div>}
            {group.items
              .filter((item) => !(themeId === "concert" && (item.id === "late_rsvp" || item.id === "settings")))
              .map((item) => {
                const active = activePage === item.id || (themeId === "concert" && item.id === "allocation" && activePage === "late_rsvp");
                const label = themeId === "concert" && item.id === "floor_plan"
                  ? "Seat Allocation"
                  : item.id === "allocation"
                  ? (s ? s.allocation : "Mock Allocation")
                  : itemLbl(item);
                const showDot = hasPendingProposal && (themeId === "concert" ? item.id === "allocation" : item.id === "late_rsvp");
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ws-sb-item${active ? " active" : ""}`}
                    onClick={() => onSelectPage(item.id)}
                    title={collapsed ? label : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    <NavIcon name={item.id} />
                    {!collapsed && <span className="ws-sb-item-lbl">{label}</span>}
                    {showDot && (
                      <i className="ws-sb-dot" aria-label="Pending proposal" />
                    )}
                  </button>
                );
              })}
          </div>
        ))}
      </nav>

      <div className="ws-sb-bottom">
        <button
          type="button"
          className="ws-sb-item ws-sb-home"
          onClick={onBackHome}
          title={collapsed ? (s ? s.home : "Welcome Page") : undefined}
        >
          <NavIcon name="home" />
          {!collapsed && <span className="ws-sb-item-lbl">{s ? s.home : "Welcome Page"}</span>}
        </button>
      </div>
    </aside>
  );
}
