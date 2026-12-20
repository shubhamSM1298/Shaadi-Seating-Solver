# Event Seating Studio

**Constraint-aware, multi-event seating optimisation & registration platform built for AWS Winter Hacks 2026.**

Event Seating Studio turns chaotic spreadsheets, last-minute RSVPs, wheelchair clearances, family conflicts, corporate hierarchy, and concert ticket tiers into **provably valid, visual 2D + 3D seating plans** in under a second — with four strictly independent optimisation strategies powered by **Google OR-Tools CP-SAT**, **FastAPI**, **React + Three.js**, and **AWS Serverless**.

---

## Why It Matters (Idea & Impact)

Event organisers routinely lose hours manually resolving impossible seating constraints:
- **Weddings:** Keeping families together, separating conflicting guests, guaranteeing wheelchair clearance & accessible routes, protecting elderly guests from cold drafts, and orienting every table toward a front-centre **Mandap**.
- **Office / Corporate Summits:** Ensuring the **Chairman**, **MD**, **Directors**, **GM**, **VIP Guests**, and **Important Clients** always receive Front / Second Row prestige — even when confirming late!
- **Concerts:** Enforcing strict payment-verified **3-section seating** (`VIP Platinum` / `VIP Gold` / `High` → Front, `Premium` / `Medium` → Middle, `Low` → Rear) with zero unpaid confirmed seats, instant refund release, and **zero heating/elderly leakage**.
- **Banquets:** Compactly packing dining groups (`95.3%` table packing efficiency) to eliminate scattered empty seats while preserving accessibility and VIP front tables.

Built with **7-language accessibility** (English, हिन्दी, ಕನ್ನಡ, తెలుగు, தமிழ், मराठी, বাংলা) so regional Indian event teams can collaborate effortlessly.

---

## AWS Architecture

```mermaid
flowchart LR
    U["Organiser Browser\n(React 18 + Three.js)"] -->|HTTPS| AMP["AWS Amplify Hosting\n(frontend/dist CI/CD)"]
    U -->|REST / JSON| FURL["AWS Lambda Function URL\n(Auth NONE, CORS in FastAPI)"]
    FURL --> LMB["AWS Lambda Container\n(ECR Image: Python 3.12\nFastAPI + OR-Tools + Mangum)"]
    LMB -->|"GetItem / PutItem\n(7 partitions)"| DDB[("Amazon DynamoDB\nPAY_PER_REQUEST\n+ PITR enabled")]
    LMB -->|Structured JSON Logs| CW["Amazon CloudWatch Logs\n(14-day retention)"]
    ECR["Amazon ECR"] -.->|Container Image| LMB
```

### AWS Services Used & Purpose
| Service | Purpose |
| :--- | :--- |
| **AWS Amplify Hosting** | Builds and hosts the Vite/React/Three.js frontend (`amplify.yml`, `frontend/dist`) over global HTTPS CDN. |
| **AWS Lambda (Container Image)** | Runs the FastAPI + OR-Tools CP-SAT optimisation engine (`backend/Dockerfile`, 3008 MB, 60s timeout, `Mangum` ASGI adapter). |
| **Amazon ECR** | Stores the versioned backend container image including `app.py`, `registration.py`, and `solver/engine/`. |
| **Amazon DynamoDB** | Persistent serverless NoSQL storage using a **7-key partitioned schema** (avoids the 400 KB single-item limit) with Point-in-Time Recovery (`template.yaml`). |
| **Amazon CloudWatch Logs** | Captures structured JSON application logs (`LOG_LEVEL=INFO`) and unhandled error traces for observability. |
| **AWS SAM (`template.yaml`)** | Infrastructure-as-Code template defining DynamoDB, least-privilege IAM policy, Lambda container, Function URL, and log retention. |

---

## Partitioned DynamoDB Schema

| Partition Key (`pk`) | Contents |
| :--- | :--- |
| `session#state` | Active hall config, plan version history, late RSVP units, Office categories, pending Office proposal, Office change history |
| `concert#tickets` | Independent Concert ticket ledger, pending proposal, Concert change history |
| `reg#wedding` | Wedding Event Registration Studio config & guest records |
| `reg#office` | Office Event Registration Studio config & corporate attendee records |
| `reg#concert` | Concert Event Registration Studio config & ticket records |
| `reg#banquet` | Banquet Event Registration Studio config & dining group records |
| `reg#templates` | Reusable saved registration configuration templates |

*Automatic backwards-compatible fallback reads legacy single-item `pk = "wedding#current"` records without data loss.*

---

## Four Independent Optimisation Strategies (`solver/engine/`)

| Strategy | Algorithm | Hard Constraints | Optimisation Objective |
| :--- | :--- | :--- | :--- |
| **`concert`** | Payment-tier contiguous greedy (`< 1 ms`) | Paid-only (`amount_paid >= price`), zero duplicates, zero downgrades | Front rows + centre viewing quality, same-booking adjacency, incremental zero-move Late RSVP |
| **`office`** | Greedy Warm-Start + OR-Tools CP-SAT (`relative_gap_limit = 0.015`) | Capacity, uniqueness, conflict separation, zero elderly bias | 14 corporate categories across 4 sections (`Front Row` → `Rear Section`), Chairman prestige `100.0` |
| **`wedding`** | Greedy Warm-Start + OR-Tools CP-SAT | Families intact, capacity + wheelchair clearance, conflicts apart, accessible tables, elderly warmth floor | Winter comfort, front-centre mandap visibility, VIP sightlines, draft shielding, Bride/Groom wing clustering |
| **`banquet`** | Greedy Warm-Start + OR-Tools CP-SAT (bin-packing) | Capacity + wheelchair clearance, groups intact, conflicts apart, accessible tables | Compact table packing (minimise opened tables), VIP front tables, walking comfort |

Above **12,000 unit-table pairs**, the shared engine automatically switches to **`priority_greedy_local_search`** (relocate + pairwise swap hill-climbing) to handle 1,000+ guest events in sub-second time.

---

## Verified Performance Benchmarks (`79 units · 322 guests · 50 tables`)

| Strategy | Before | After | Speedup | Status / Result |
| :--- | :---: | :---: | :---: | :--- |
| **Wedding** | `3.03s` | **`0.48s`** | **6.3× faster** | `OPTIMAL`, score `77.4`, `0` violations |
| **Office** | `6.12s` | **`1.07s`** | **5.7× faster** | `OPTIMAL`, score `86.67`, Chairman prestige `100.0`, `0` violations |
| **Banquet** | *(shared w/ Wedding, `3.03s`)* | **`1.60s`** | **1.9× faster** | `OPTIMAL`, score `82.28`, `34/50` tables opened (**`95.3%` packing**), `0` violations |
| **Concert** (row-wise seat map) | *(round-table `3.27s`)* | **`0.0004s`** | **Instant (< 1 ms)** | `OPTIMAL`, score `86.3`, `0` moved on late RSVP, `0` violations |
| **Scale test (1,000 guests)** | — | **`0.27s`** | — | `priority_greedy_local_search`, `159,750` iters, score `82.82`, `0` violations |

---

## Key Features Implemented

- **Welcome Page & Event Theme Selector** (`WelcomePage.jsx`): Landing page with `Event Seating Management System` header (`Home`, `Features`, `About`, `Help`), hero headline (*"Design Your Event. Organise Your Guests. Perfect Every Seat."*), **Explore Event Themes** / **Build Your Own Layout** CTAs, and 4 interactive theme cards (**Wedding**, **Office**, **Concert**, **Banquet**) with bespoke offline SVG floor plan previews.
- **Collapsible Event Workspace Sidebar** (`WorkspaceSidebar.jsx`, `WorkspacePages.jsx`): Persistent, collapsible left navigation keeping the active theme visible across all pages — **Main Navigation** (`Dashboard`, `Floor Plan`), **Guest Management** (`Registration`, `Guest List`, `Seating Allocation`, `Late RSVP / Reallocation`), and **Layout and Settings** (`Layout Builder`, `Event Settings`).
- **Dedicated 2D + 3D Layout Builder Studio** (`LayoutBuilder.jsx`, `LayoutBuilder3D.jsx`):
  - **21 Design Elements** grouped into *Seating* (Round/Rect/Square tables, Chair, VIP seating, Sofa), *Stage & Zones* (Stage, Mandap, Dining area, Reception desk, Dance floor), *Doors & Structure* (Entrance, Exit, Door, Emergency exit, Pillar, Wall, Partition), and *Annotations* (Custom shape, Text label, Measurement line).
  - **Window-Captured Drag & Drop + Keyboard Copy-Paste**: Smooth pointer dragging of canvas objects and left-palette elements (with floating ghost preview, never drops on fast mouse movement), multi-select (`Shift+click`), keyboard copy-paste (`Ctrl+C`/`Ctrl+V` or `Cmd+C`/`Cmd+V` with cascading offsets and unique IDs), resize handle, rotation, align/distribute, snap-to-grid, undo/redo (`Ctrl+Z`/`Ctrl+Y`), and live overlap detection.
  - **Bottom-Center Floating Dock**: Toggle seamlessly between **`Drag | Click`** interaction modes (`Drag` moves objects or pans canvas; `Click` selects/inspects or arms click-to-place) and **`2D | 3D`** views.
  - **Live Three.js 3D Preview**: Real-time 3D rendering of all placed elements with OrbitControls, click-to-select syncing with the Properties Panel, and **`3D Iso`**, **`Stage View`**, and **`Top-Down`** camera presets.
  - **Fixed Hall Layouts & Safe Copy-on-Write Management**: Built-in protected **`Mandap Hall (Fixed · 40 tables)`** and **`Courtyard Hall (Fixed · 50 tables)`** presets (also selectable in **Event Settings** and quick-launchable from the **Welcome Page**). Editing a fixed or saved layout never overwrites the original — **`Save As New`** prompts for a unique name and blocks duplicates. Icon-labeled **`Update`**, **`Delete`**, **`Save Template`**, and **`Save As New`** controls plus the **`Manage Saved`** modal let you **Load**, **Update** (user-saved copies/templates only), or **Delete** with inline confirmation while keeping fixed layouts protected.
  - **Reference Floor Plan Import & Export**: Upload `PNG`, `JPG/JPEG`, `SVG`, or `PDF` as an adjustable background layer (position, size, opacity, lock toggle), click **`Use in <Theme>`** to sync tables to `/api/layout/geometry`, and export **PNG** or **PDF**.
- **5-Step Dynamic Event Registration Studio & Import Data** (`RegistrationModal.jsx`): Theme switcher, customisable categories & ticket prices, Family/Group member builder, 8-type custom field builder (`Text`, `Number`, `Dropdown`, `Radio`, `Checkbox`, `Date`, `Phone`, `Email`), reusable templates, live expected-revenue calculation, prominent **`↑ Import Data`** button (file upload / drag-and-drop for `.csv`, `.tsv`, `.txt`, `.json`, **Load Sample**, **Download Sample CSV**, live row detection), full CRUD, duplicate rejection, and explicit `Send to Seating Engine` handoff.
- **Two-Step Late RSVP Seat Reallocation (Office & Concert)**: `Preview Reallocation` → `Guest | Previous Seat | Proposed Seat` table → `Confirm Reallocation` / `Cancel Reallocation` → affected-guest notification summary → persistent **Seat Change History**, plus live move arrows on the 2D floor plan.
- **Interactive 2D + 3D Floor Plans & Exact Error Diagnostics**: Zoom/pan, sightlines, wheelchair routes, 4 corporate section bands, row-wise Concert seat map with clickable seats & payment actions (with `409` duplicate cancel/refund guard and exact seat-in-place release), sunlit Three.js 3D hall preview, and detailed infeasibility diagnostics from `/api/solve`.
- **Live Analytics Dashboards**: KPI cards, optimisation engine telemetry strip (`Strategy`, `Algorithm`, `Score / 100`, `Time`, `Iterations`, `Violations`), filterable Table / Ticket directories.
- **Sample Datasets**: Four independent validated Indian event CSV datasets + consolidated `seating_assignments.csv` in [`datasets/`](datasets/README.md).

---

## Running Locally

### Prerequisites
- Python `3.11+`
- Node.js `18+`

### 1. Backend API (FastAPI + OR-Tools)
```bash
pip install -r backend/requirements.txt
python -m uvicorn app:app --app-dir backend --host 127.0.0.1 --port 8000
```
Verify: open `http://127.0.0.1:8000/api/health` → `{"status":"ok","version":"1.0.0","store":"memory",...}`.

### 2. Frontend UI (React + Vite + Three.js)
```bash
npm --prefix frontend install
npm --prefix frontend run dev
```
Open `http://localhost:5173/`. (Vite proxies `/api` to `http://127.0.0.1:8000` automatically.)

### 3. Run Automated Tests
```bash
python tests/test_seating_engine.py
python tests/test_api_and_aws.py
```

---

## Deploying to AWS (`ap-south-1`)

See [`DEPLOY_AWS.md`](DEPLOY_AWS.md) for the step-by-step CloudShell guide, or deploy the backend stack with AWS SAM using [`template.yaml`](template.yaml):

```bash
# Build & push container image to ECR
docker build -t garam-baithak-api -f backend/Dockerfile .
docker tag garam-baithak-api:latest $ACCOUNT.dkr.ecr.ap-south-1.amazonaws.com/garam-baithak-api:latest
docker push $ACCOUNT.dkr.ecr.ap-south-1.amazonaws.com/garam-baithak-api:latest

# Deploy Lambda + partitioned DynamoDB + CloudWatch Logs
sam deploy --template-file template.yaml --parameter-overrides ImageUri=$IMAGE_URI AllowedOrigins=https://YOUR-AMPLIFY-URL
```

Set `VITE_API_URL` in **AWS Amplify Hosting** to the output `ApiFunctionUrl` (no trailing slash). Never commit `.env` files or AWS credentials (see `.env.example` and `frontend/.env.example`).

---

## Repository Structure

```text
├── backend/
│   ├── app.py                  # FastAPI API, partitioned DynamoDB store, CloudWatch logs
│   ├── registration.py         # 4-theme registration configs, CRUD, CSV import, validation
│   ├── Dockerfile              # AWS Lambda container image (includes app, registration, solver)
│   └── requirements*.txt       # Local & Lambda Python dependencies
├── solver/
│   ├── engine/                 # Shared optimisation engine + 4 independent strategies
│   │   ├── base.py             # Geometry cache, validator, scoring, local search
│   │   ├── concert.py          # Payment-based 3-section contiguous seating strategy
│   │   ├── office.py           # 14-category corporate hierarchy strategy
│   │   ├── wedding.py          # Family, mandap, warmth, access & conflict strategy
│   │   └── banquet.py          # Compact bin-packing dining-group strategy
│   ├── generate_data.py        # Configurable Hall M (Mandap) & Hall B (Courtyard) generator
│   ├── repair_rsvp.py          # Minimal-movement Wedding/Banquet late-RSVP repair
│   └── seating_solver.py       # Legacy CLI wrapper & data loader
├── frontend/src/
│   ├── App.jsx                 # Welcome/Builder/Workspace router, themes, masthead, toasts
│   ├── WelcomePage.jsx         # Landing page, hero CTAs, 4 theme cards, Features/About/Help
│   ├── WorkspaceSidebar.jsx    # Collapsible persistent left sidebar navigation
│   ├── WorkspacePages.jsx      # Guest List, Seating Allocation & Event Settings views
│   ├── LayoutBuilder.jsx       # 2D drag-and-drop floor plan editor + Drag/Click & 2D/3D dock
│   ├── LayoutBuilder3D.jsx     # Live Three.js 3D preview for custom Layout Builder designs
│   ├── ConcertStudio.jsx       # Dedicated row-wise Concert Seat Map, booking & revenue UI
│   ├── RegistrationModal.jsx   # 5-step Registration Studio + Import Data (CSV/TSV/TXT/JSON)
│   ├── ReallocationPreview.jsx # Shared Late RSVP preview, approve/reject & history UI
│   ├── Dashboard.jsx           # Theme-aware KPIs, telemetry strip & directories
│   ├── FloorPlan.jsx           # Interactive 2D SVG architectural floor plan
│   ├── FloorPlan3D.jsx         # Three.js sunlit 3D viewer with raycast table picking
│   ├── Panels.jsx              # Overview, Table Inspector, Corporate Late RSVP
│   └── i18n.jsx                # 7 Indian language translations
├── datasets/                   # Validated sample CSV datasets for all 4 events
├── tests/
│   ├── test_seating_engine.py  # All 4 strategies + 1,000-guest scale benchmark
│   └── test_api_and_aws.py     # Partitioned DynamoDB, legacy fallback, 422/404, security
├── amplify.yml                 # AWS Amplify Hosting build spec
├── template.yaml               # AWS SAM IaC (DynamoDB, Lambda, Function URL, CloudWatch)
└── DEPLOY_AWS.md               # Step-by-step AWS deployment guide
```

---

## Automated Test Results

Both suites executed and passed locally:
- **`python tests/test_seating_engine.py`:** `PASS` across Concert (`0.0004s`, `0` late moves), Office (`OPTIMAL`, Chairman prestige `100.0`, `0` violations), Wedding (`OPTIMAL`, `0` violations), Banquet (`OPTIMAL`, `95.3%` packing), 1,000-guest scale test (`0.27s`, `0` violations), Shared validators, and API integration.
- **`python tests/test_api_and_aws.py`:** `PASS` across 7-key partitioned `DynamoStore` round-trip, legacy `wedding#current` fallback, `/api/health`, `422`/`404` edge cases, `Dockerfile` completeness (`app.py` + `registration.py` + `solver/`), and zero hardcoded AWS secrets scan.
- **`npm --prefix frontend run build`:** `PASS` (`47 modules transformed`, `0` errors).
- **Browser Visual Verification (`http://localhost:5173/`):** `PASS` across Welcome Page, Layout Builder (Drag mode, Click-to-place mode, bottom-center `Drag | Click` + `2D | 3D` dock, live 3D view, Fixed Mandap & Courtyard presets, protected `Save As New`, `Manage Saved` Delete confirmation, `Ctrl+C` copy, and Update/Delete/Save icons), Office workspace collapsible sidebar, and Registration **`↑ Import Data`** flow (`0` JS console errors; automated `Ctrl+V` skipped due to browser sandbox policy).

---

## Honest Limitations

- **Live AWS state requires rebuilding the ECR image:** The local repository includes the fixed `backend/Dockerfile` (`COPY backend/registration.py`) and partitioned DynamoDB store, so pushing to GitHub and rebuilding the Lambda container image in CloudShell is required to update the already-deployed endpoint.
- **No user authentication yet:** Suitable for hackathon demos and single-organiser workspaces; production multi-tenant deployment should add Amazon Cognito authentication and per-tenant partition prefixes (`tenant#<id>#...`).
- **Concert 3D mode:** Shows the hall's round-table layout shell, while the interactive row-wise seat map is rendered in **2D**.

---

## Three-Minute Demo Video Script

| Timestamp | Visual Action | Talking Point |
| :--- | :--- | :--- |
| **0:00 – 0:25** | Open **Welcome Page**, briefly hover the 4 theme cards, then click **Explore Wedding** | *"Manual event seating breaks under real constraints — families split, wheelchairs blocked, VIPs displaced. Event Seating Studio gives each event type its own workspace, registration rules, and provably valid solver."* |
| **0:25 – 0:55** | Click **Seat everyone**, show **2D sightlines**, click **3D**, and orbit hall | *"Our shared OR-Tools engine uses greedy warm-starting to place 322 guests in 0.48s with zero violations — keeping families together, conflicts apart, and wheelchair routes clear, all in 2D and 3D."* |
| **0:55 – 1:25** | Switch to **Office** → **Late RSVP** → `Chairman` → **Preview Reallocation** → **Confirm** | *"In Office mode, wedding rules disappear completely. A late Chairman never goes to the back row — the system previews the exact minimal seat moves, waits for organiser approval, logs history, and notifies affected guests."* |
| **1:25 – 1:55** | Switch to **Concert** → show 3-section Seat Map → preview **Partial** ticket (blocked!) → preview **Paid VIP Platinum** (`0 moved`) → **Dashboard** | *"Concert is strictly payment-based with zero heating or elderly logic. Partial payments are blocked automatically, paid VIPs land in Section 1 with zero downgrades, and refunds release seats instantly."* |
| **1:55 – 2:30** | Open **Layout Builder** → drag/place a table in 2D using the bottom-center **`Drag \| Click`** dock → toggle **`3D`** → open **Register Guests → `↑ Import Data`** | *"Organisers can design custom floor plans from scratch or over an imported blueprint, toggle smoothly between Drag/Click and 2D/3D, and import guests from CSV, TSV, TXT, or JSON before sending them straight to the solver."* |
| **2:30 – 3:00** | Show **Dashboard telemetry strip**, **Hindi/Telugu switch**, and **AWS architecture diagram** | *"Everything runs serverlessly on AWS Amplify, Lambda containers with OR-Tools, partitioned DynamoDB, and CloudWatch JSON logs — scaling to 1,000 guests in 0.27s across 7 Indian languages. Thank you!"* |
