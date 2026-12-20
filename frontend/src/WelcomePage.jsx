import React from "react";

const THEME_CARDS = [
  {
    id: "wedding",
    title: "Wedding",
    cta: "Explore Wedding",
    accent: "#c4412a",
    soft: "#fceae4",
    tag: "Family & Mandap",
    description: "Organise families, relatives, friends and VIP guests.",
    highlights: ["Front-centre Mandap sightlines", "Wheelchair & elderly comfort", "Conflict separation"],
  },
  {
    id: "corporate",
    title: "Office",
    cta: "Explore Office",
    accent: "#1e4d78",
    soft: "#e6eef6",
    tag: "Hierarchy & VIP",
    description: "Manage corporate hierarchy, VIPs, employees and important customers.",
    highlights: ["Chairman to Staff ranking", "Front Row VIP priority", "Late RSVP minimal-move"],
  },
  {
    id: "concert",
    title: "Concert",
    cta: "Explore Concert",
    accent: "#6d2d6e",
    soft: "#f3e6f4",
    tag: "Payment Tiers",
    description: "Organise ticket-based seating with Front, Middle and Rear sections.",
    highlights: ["VIP Platinum, Gold & High", "Verified Paid-only gating", "Refund & seat release"],
  },
  {
    id: "festive",
    title: "Banquet",
    cta: "Explore Banquet",
    accent: "#1e6b52",
    soft: "#e4f2ec",
    tag: "Dining Groups",
    description: "Manage dining tables, families, corporate groups and VIP guests.",
    highlights: ["High-packing table bins", "Group & VIP placement", "Accessible dining paths"],
  },
];

function BrandLogo() {
  return (
    <svg className="wp-logo-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="9" fill="#c4412a" />
      <rect x="9" y="8" width="18" height="6" rx="2.5" fill="#fffdf8" opacity="0.95" />
      <circle cx="12" cy="22" r="4.2" fill="#fdf1d6" />
      <circle cx="24" cy="22" r="4.2" fill="#fdf1d6" />
      <circle cx="12" cy="22" r="1.5" fill="#c4412a" />
      <circle cx="24" cy="22" r="1.5" fill="#c4412a" />
      <path d="M16.5 26.5h3" stroke="#fffdf8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ThemeIllustration({ id }) {
  if (id === "wedding") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="wedBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff3ea" />
            <stop offset="100%" stopColor="#f9decb" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#wedBg)" />
        {/* Mandap canopy front-centre */}
        <rect x="96" y="12" width="88" height="32" rx="6" fill="#fffdf8" stroke="#c4412a" strokeWidth="1.6" />
        <rect x="116" y="17" width="48" height="22" rx="4" fill="#f7be65" opacity="0.55" stroke="#b8442f" strokeWidth="1.2" />
        <circle cx="140" cy="28" r="5" fill="#c4412a" opacity="0.85" />
        {/* Main aisle */}
        <rect x="133" y="44" width="14" height="76" rx="2" fill="#c4412a" opacity="0.14" />
        {/* Fan dining tables */}
        {[
          [56, 66, "#c4412a"], [94, 60, "#c4412a"], [186, 60, "#18707a"], [224, 66, "#18707a"],
          [44, 98, "#c4412a"], [88, 94, "#c4412a"], [192, 94, "#18707a"], [236, 98, "#18707a"],
        ].map(([cx, cy, col], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="15" fill="#fffdf8" stroke={col} strokeWidth="1.6" />
            {[0, 60, 120, 180, 240, 300].map((ang) => {
              const rad = (ang * Math.PI) / 180;
              return (
                <circle
                  key={ang}
                  cx={cx + Math.cos(rad) * 18.5}
                  cy={cy + Math.sin(rad) * 18.5}
                  r="2.1"
                  fill={col}
                  opacity="0.45"
                />
              );
            })}
            <circle cx={cx} cy={cy} r="5.5" fill={col} opacity="0.22" />
          </g>
        ))}
        {/* Corner heaters */}
        <circle cx="16" cy="16" r="5" fill="#e68a2e" opacity="0.6" />
        <circle cx="264" cy="16" r="5" fill="#e68a2e" opacity="0.6" />
      </svg>
    );
  }

  if (id === "corporate") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="offBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eff4fa" />
            <stop offset="100%" stopColor="#d9e5f2" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#offBg)" />
        {/* Executive stage / podium */}
        <rect x="88" y="11" width="104" height="22" rx="4" fill="#1e4d78" />
        <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" letterSpacing="1.2">PODIUM</text>
        {/* 4 hierarchy bands */}
        <rect x="24" y="42" width="232" height="17" rx="4" fill="#c98520" opacity="0.2" stroke="#c98520" strokeWidth="1" />
        <rect x="24" y="63" width="232" height="17" rx="4" fill="#1e4d78" opacity="0.16" stroke="#1e4d78" strokeWidth="1" />
        <rect x="24" y="84" width="232" height="17" rx="4" fill="#2b7a72" opacity="0.15" stroke="#2b7a72" strokeWidth="1" />
        <rect x="24" y="105" width="232" height="15" rx="4" fill="#64748b" opacity="0.16" />
        {/* Executive dots */}
        {[60, 100, 140, 180, 220].map((cx) => (
          <rect key={`f${cx}`} x={cx - 10} y="46" width="20" height="9" rx="4.5" fill="#c98520" opacity="0.88" />
        ))}
        {[52, 92, 140, 188, 228].map((cx) => (
          <rect key={`s${cx}`} x={cx - 10} y="67" width="20" height="9" rx="4.5" fill="#1e4d78" opacity="0.82" />
        ))}
        {[46, 84, 122, 158, 196, 234].map((cx) => (
          <rect key={`m${cx}`} x={cx - 9} y="88" width="18" height="9" rx="4.5" fill="#2b7a72" opacity="0.72" />
        ))}
        {[42, 74, 106, 140, 174, 206, 238].map((cx) => (
          <circle key={`r${cx}`} cx={cx} cy="112.5" r="4" fill="#64748b" opacity="0.65" />
        ))}
      </svg>
    );
  }

  if (id === "concert") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="conBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5eef8" />
            <stop offset="100%" stopColor="#e5d4eb" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#conBg)" />
        {/* Concert Stage */}
        <path d="M72 10 H208 L194 34 H86 Z" fill="#5d2461" />
        <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700" letterSpacing="1.6">STAGE</text>
        {/* Front VIP Platinum/Gold/High */}
        <rect x="44" y="42" width="192" height="22" rx="5" fill="#b45309" opacity="0.18" stroke="#b45309" strokeWidth="1" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={`h${i}`} x={54 + i * 18} y="49" width="11" height="8" rx="2.5" fill="#b45309" opacity={i >= 3 && i <= 6 ? 0.95 : 0.65} />
        ))}
        {/* Middle Section */}
        <rect x="30" y="69" width="220" height="22" rx="5" fill="#2563eb" opacity="0.15" stroke="#2563eb" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={`m${i}`} x={40 + i * 17} y="76" width="10" height="8" rx="2.5" fill="#2563eb" opacity="0.7" />
        ))}
        {/* Rear Section */}
        <rect x="18" y="96" width="244" height="22" rx="5" fill="#475569" opacity="0.16" stroke="#64748b" strokeWidth="1" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={`l${i}`} x={28 + i * 16.5} y="103" width="9.5" height="8" rx="2.5" fill="#475569" opacity="0.58" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
      <defs>
        <linearGradient id="banBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#edf6f1" />
          <stop offset="100%" stopColor="#d4e8dc" />
        </linearGradient>
      </defs>
      <rect width="280" height="128" rx="10" fill="url(#banBg)" />
      {/* Host table top */}
      <rect x="92" y="12" width="96" height="20" rx="10" fill="#1e6b52" />
      <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" letterSpacing="1.1">HOST TABLE</text>
      {/* Banquet dining rounds */}
      {[
        [52, 62], [110, 62], [170, 62], [228, 62],
        [78, 98], [140, 98], [202, 98],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="16" fill="#fffdf8" stroke="#1e6b52" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="6.5" fill="#d49428" opacity="0.28" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
            const rad = (ang * Math.PI) / 180;
            return (
              <circle
                key={ang}
                cx={cx + Math.cos(rad) * 19.5}
                cy={cy + Math.sin(rad) * 19.5}
                r="2"
                fill="#1e6b52"
                opacity="0.45"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export default function WelcomePage({ onSelectTheme, onOpenBuilder, onOpenRegistration }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="wp-shell">
      <header className="wp-header">
        <div className="wp-header-inner">
          <button type="button" className="wp-brand" onClick={() => scrollTo("wp-home")}>
            <BrandLogo />
            <span>
              <strong>Event Seating Management System</strong>
              <small>Intelligent multi-event floor planning &amp; allocation</small>
            </span>
          </button>

          <nav className="wp-nav" aria-label="Primary">
            <button type="button" onClick={() => scrollTo("wp-home")}>Home</button>
            <button type="button" onClick={() => scrollTo("wp-features")}>Features</button>
            <button type="button" onClick={() => scrollTo("wp-about")}>About</button>
            <button type="button" onClick={() => scrollTo("wp-help")}>Help</button>
          </nav>

          <div className="wp-header-cta">
            <button type="button" className="btn ghost" onClick={onOpenBuilder}>
              Layout Builder
            </button>
            <button type="button" className="btn primary" onClick={() => scrollTo("wp-themes")}>
              Open Studio
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="wp-home" className="wp-hero">
          <div className="wp-hero-copy">
            <span className="wp-eyebrow">Four Dedicated Allocation Engines · Custom Floor Plan Studio</span>
            <h1>Design Your Event. Organise Your Guests. Perfect Every Seat.</h1>
            <p>
              An intelligent event seating management platform to plan, design and optimise seating
              arrangements for every occasion.
            </p>
            <div className="wp-hero-actions">
              <button type="button" className="btn primary wp-cta-lg" onClick={() => scrollTo("wp-themes")}>
                Explore Event Themes
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={onOpenBuilder}>
                Build Your Own Layout
              </button>
            </div>
            <div className="wp-metrics-row">
              <div>
                <strong>4</strong>
                <span>Independent event engines</span>
              </div>
              <div>
                <strong>OR-Tools</strong>
                <span>CP-SAT &amp; greedy warm-start</span>
              </div>
              <div>
                <strong>2D &amp; 3D</strong>
                <span>Live floor plans + sightlines</span>
              </div>
              <div>
                <strong>7 Languages</strong>
                <span>English &amp; Indian scripts</span>
              </div>
            </div>
          </div>

          <div className="wp-hero-preview" aria-hidden="true">
            <div className="wp-preview-card">
              <div className="wp-preview-top">
                <i /><i /><i />
                <span>Studio Workspace · Live Preview</span>
              </div>
              <ThemeIllustration id="wedding" />
              <div className="wp-preview-split">
                <ThemeIllustration id="corporate" />
                <ThemeIllustration id="concert" />
              </div>
            </div>
          </div>
        </section>

        <section id="wp-themes" className="wp-section">
          <div className="wp-section-head">
            <span className="wp-section-kicker">Event Workspaces</span>
            <h2>Choose your event theme</h2>
            <p>
              Each theme opens an isolated workspace with its own registration categories,
              allocation algorithm, dashboard metrics, and floor plan rules.
            </p>
          </div>

          <div className="wp-theme-grid">
            {THEME_CARDS.map((card) => (
              <article
                key={card.id}
                className="wp-theme-card"
                style={{ "--card-accent": card.accent, "--card-soft": card.soft }}
              >
                <button
                  type="button"
                  className="wp-card-hit"
                  onClick={() => onSelectTheme(card.id)}
                >
                  <div className="wp-card-art-wrap">
                    <ThemeIllustration id={card.id} />
                    <span className="wp-card-tag">{card.tag}</span>
                  </div>
                  <div className="wp-card-body">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <ul className="wp-card-list">
                      {card.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <span className="wp-card-btn">
                      {card.cta}
                      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="wp-section wp-builder-band">
          <div className="wp-builder-copy">
            <span className="wp-section-kicker">Custom Design Studio</span>
            <h2>Build Your Own Layout</h2>
            <p>
              Create your event floor plan from scratch or import an existing hall layout and customise it.
            </p>
            <div className="wp-builder-pills">
              <span>Round, Rect &amp; Square Tables</span>
              <span>Stage &amp; Mandap</span>
              <span>Doors, Walls &amp; Partitions</span>
              <span>Import PNG / JPG / SVG / PDF</span>
              <span>Rotate, Resize &amp; Align</span>
              <span>Export PNG &amp; PDF</span>
            </div>
            <div className="wp-hero-actions">
              <button type="button" className="btn primary wp-cta-lg" onClick={() => onOpenBuilder(null)}>
                Open Layout Builder
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={() => onOpenBuilder("fixed-mandap")}>
                Mandap Hall Layout
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={() => onOpenBuilder("fixed-courtyard")}>
                Courtyard Hall Layout
              </button>
            </div>
          </div>
          <div className="wp-builder-visual">
            <div className="wp-blueprint">
              <svg viewBox="0 0 320 190" width="100%" aria-hidden="true">
                <defs>
                  <pattern id="wpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#c8b79e" strokeWidth="0.6" opacity="0.6" />
                  </pattern>
                </defs>
                <rect width="320" height="190" rx="10" fill="#fffdf8" stroke="#d9c8b0" strokeWidth="1.5" />
                <rect width="320" height="190" rx="10" fill="url(#wpGrid)" />
                <rect x="96" y="18" width="128" height="32" rx="4" fill="#1e4d78" opacity="0.16" stroke="#1e4d78" strokeWidth="1.5" />
                <text x="160" y="38" textAnchor="middle" fill="#1e4d78" fontSize="9.5" fontWeight="700" letterSpacing="1.2">STAGE · 8 m × 3 m</text>
                <circle cx="80" cy="100" r="22" fill="#fceae4" stroke="#c4412a" strokeWidth="1.6" />
                <text x="80" y="103" textAnchor="middle" fill="#c4412a" fontSize="9" fontWeight="700">T1 · 10</text>
                <rect x="132" y="84" width="56" height="32" rx="5" fill="#e4f2ec" stroke="#1e6b52" strokeWidth="1.6" />
                <text x="160" y="103" textAnchor="middle" fill="#1e6b52" fontSize="8.5" fontWeight="700">VIP · 8</text>
                <circle cx="240" cy="100" r="22" fill="#e6eef6" stroke="#1e4d78" strokeWidth="1.6" strokeDasharray="4 3" />
                <text x="240" y="103" textAnchor="middle" fill="#1e4d78" fontSize="9" fontWeight="700">T3 · 10</text>
                <line x1="58" y1="148" x2="262" y2="148" stroke="#8a7562" strokeWidth="1.2" strokeDasharray="3 3" />
                <text x="160" y="162" textAnchor="middle" fill="#8a7562" fontSize="8" fontWeight="600">← 36.0 m hall width →</text>
                <rect x="138" y="176" width="44" height="10" rx="2" fill="#d4891a" opacity="0.85" />
              </svg>
            </div>
          </div>
        </section>

        <section id="wp-features" className="wp-section">
          <div className="wp-section-head">
            <span className="wp-section-kicker">Platform Capabilities</span>
            <h2>Built for real organisers &amp; complex constraints</h2>
          </div>
          <div className="wp-feat-grid">
            <div className="wp-feat-card">
              <h3>Shared Optimisation Engine</h3>
              <p>Greedy warm-start + OR-Tools CP-SAT ensures zero duplicate assignments, hard constraint guarantees, and sub-second results for large halls.</p>
            </div>
            <div className="wp-feat-card">
              <h3>Late RSVP Reallocation</h3>
              <p>Preview minimal-move seat changes before committing. Late VIPs, Chairmen, and paid ticket holders never get downgraded to the rear.</p>
            </div>
            <div className="wp-feat-card">
              <h3>Dynamic Registration</h3>
              <p>Multi-step registration popup with theme-specific categories, family/group builders, custom fields, and CSV bulk import synced straight to the solver.</p>
            </div>
            <div className="wp-feat-card">
              <h3>2D &amp; 3D Visual Inspection</h3>
              <p>Inspect sightlines, wheelchair routes, payment sections, and table directories in crisp 2D SVG or interactive sunlit 3D Three.js views.</p>
            </div>
          </div>
        </section>

        <section id="wp-about" className="wp-section wp-two-col">
          <div>
            <span className="wp-section-kicker">About</span>
            <h2>Four independent strategies, zero cross-contamination</h2>
            <p>
              Wedding planners care about families staying together, elderly warmth, wheelchair routes, and
              mandap visibility. Corporate teams prioritise Chairman-to-Staff hierarchy and client prestige.
              Concerts enforce verified ticket payments across Front, Middle, and Rear sections with zero
              heating or age rules. Banquets pack dining groups cleanly into tables.
            </p>
          </div>
          <div id="wp-help" className="wp-help-card">
            <span className="wp-section-kicker">Quick Help</span>
            <h3>How to get started</h3>
            <ol>
              <li>Pick one of the four <strong>Event Themes</strong> above or click <strong>Build Your Own Layout</strong>.</li>
              <li>Use the collapsible left sidebar to switch between <strong>Dashboard</strong>, <strong>Floor Plan</strong>, <strong>Registration</strong>, <strong>Guest List</strong>, <strong>Seating Allocation</strong>, <strong>Late RSVP</strong>, <strong>Layout Builder</strong>, and <strong>Event Settings</strong>.</li>
              <li>Run <strong>Seating Allocation</strong> to optimise, then preview any late RSVP change before approving it.</li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="wp-footer">
        <span>Event Seating Management System</span>
        <span>Wedding · Office · Concert · Banquet</span>
      </footer>
    </div>
  );
}
