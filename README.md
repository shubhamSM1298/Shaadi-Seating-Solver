# Event Seating Studio

**Constraint-aware, multi-event seating optimisation, AI floor plan design & guest registration platform built for AWS Winter Hacks 2026.**

Event Seating Studio turns chaotic spreadsheets, last-minute RSVPs, wheelchair clearances, family conflicts, corporate hierarchy, and concert ticket tiers into **provably valid, interactive 2D + 3D seating plans** in under a second — with four strictly independent optimisation strategies powered by **Google OR-Tools CP-SAT**, **FastAPI**, **React 18 + Three.js**, and **AWS Serverless**.

---

## Why It Matters (Idea & Impact)

Event organisers routinely lose hours manually resolving conflicting seating constraints:
- **Weddings:** Keeping families together, prioritising **clear Mandap visibility (Priority 2)**, separating conflicting guests, guaranteeing wheelchair clearance & accessible routes, and protecting elderly guests from cold drafts.
- **Office / Corporate Summits:** Ensuring the **Chairman**, **MD**, **Directors**, **GM**, **VIP Guests**, and **Important Clients** always receive Front / Second Row prestige — even when confirming late.
- **Concerts:** Enforcing strict payment-verified **3-section seating** (`VIP Platinum` / `VIP Gold` / `High` → Front, `Premium` / `Medium` → Middle, `Low` → Rear) with clickable multi-seat booking (up to 4 seats), best-view recommendations, zero unpaid confirmed seats, and instant refund release.
- **Banquets:** Compactly packing dining groups (`95.3%` table packing efficiency) to eliminate scattered empty seats while preserving accessibility and VIP front tables.

Built with **7-language accessibility** (English, हिन्दी, ಕನ್ನಡ, తెలుగు, தமிழ், मराठी, বাংলা) so regional event teams can collaborate effortlessly.

---

## AWS Architecture

```mermaid
flowchart LR
    U["Organiser Browser\n(React 18 + Three.js)"] -->|HTTPS| AMP["AWS Amplify Hosting\n(frontend/dist CI/CD)"]
    U -->|REST / JSON| FURL["AWS Lambda Function URL\n(Auth NONE, CORS in FastAPI)"]
    FURL --> LMB["AWS Lambda Container\n(ECR Image: Python 3.12\nFastAPI + OR-Tools + Mangum)"]
    LMB -->|"GetItem / PutItem\n(7 partitions)"| DDB[("Amazon DynamoDB\nPAY_PER_REQUEST\n+ PITR enabled")]
    LMB -->|"Converse API\n(AI Floor Plan NLP)"| BRK["Amazon Bedrock\n(Nova Lite / Claude)"]
    LMB -->|"Presigned URLs &\nEncrypted JSON"| S3[("Amazon S3\nSSE-S3 AES256")]
    LMB -->|"Reallocation Alerts"| SNS["Amazon SNS\n(Event Alerts Topic)"]
    LMB -->|Structured JSON Logs| CW["Amazon CloudWatch Logs\n(14-day retention)"]
    ECR["Amazon ECR"] -.->|Container Image| LMB
```

### AWS Services Used & Purpose
| Service | Purpose |
| :--- | :--- |
| **AWS Amplify Hosting** | Builds and hosts the Vite/React/Three.js frontend (`amplify.yml`, `frontend/dist`) over global HTTPS CDN. |
| **AWS Lambda (Container Image)** | Runs the FastAPI + OR-Tools CP-SAT optimisation engine (`backend/Dockerfile`, 3008 MB, 60s timeout, `Mangum` ASGI adapter). |
| **Amazon ECR** | Stores the versioned backend container image including `app.py`, `registration.py`, `ai_layout.py`, `floorplan_cv.py`, `aws_services.py`, and `solver/engine/`. |
| **Amazon DynamoDB** | Persistent serverless NoSQL storage using a **7-key partitioned schema** (avoids the 400 KB single-item limit) with Point-in-Time Recovery (`template.yaml`). |
| **Amazon Bedrock** | Natural-language venue layout parsing via Bedrock Runtime `Converse` API (`amazon.nova-lite-v1:0`) feeding the geometric floor plan validator (`backend/aws_services.py`), with automatic deterministic fallback offline. |
| **Amazon S3** | Private, SSE-S3 encrypted object storage (`EventSeatingAssetsBucket`) for presigned floor plan blueprint uploads (`PNG/JPG/PDF`) and durable custom layout JSON backups. |
| **Amazon SNS** | Publishes structured seat-reallocation notifications (`ReallocationAlertsTopic`) whenever Late RSVP reallocations are confirmed by the organiser. |
| **Amazon CloudWatch Logs** | Captures structured JSON application logs (`LOG_LEVEL=INFO`) and unhandled error traces for observability. |
| **AWS SAM (`template.yaml`)** | Infrastructure-as-Code template defining DynamoDB, S3, SNS, least-privilege IAM policies (including `bedrock:InvokeModel`), Lambda container, Function URL, and log retention. |

---

## Partitioned DynamoDB Schema

| Partition Key (`pk`) | Contents |
| :--- | :--- |
| `session#state` | Active theme, per-theme isolated state snapshots (`theme_states`, `theme_cleared`), hall config, plan history, registration-synced units, Office categories & reallocation history |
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
| **`office`** | Greedy Warm-Start + OR-Tools CP-SAT (`relative_gap_limit = 0.015`) | Capacity, uniqueness, conflict separation | 14 corporate categories across 4 sections (`Front Row` → `Rear Section`), Chairman prestige `100.0` |
| **`wedding`** | Greedy Warm-Start + OR-Tools CP-SAT | Families intact, capacity + wheelchair clearance, conflicts apart, accessible tables, elderly warmth floor | **Priority 2 front-centre Mandap visibility**, winter comfort, VIP sightlines, draft shielding, Bride/Groom wing clustering |
| **`banquet`** | Greedy Warm-Start + OR-Tools CP-SAT (bin-packing) | Capacity + wheelchair clearance, groups intact, conflicts apart, accessible tables | Compact table packing (minimise opened tables), VIP front tables, walking comfort |

Above **12,000 unit-table pairs**, the shared engine automatically switches to **`priority_greedy_local_search`** (relocate + pairwise swap hill-climbing) to handle 1,000+ guest events in sub-second time.

---

## Verified Performance Benchmarks (`79 units · 322 guests · 50 tables`)

| Strategy | Before | After | Speedup | Status / Result |
| :--- | :---: | :---: | :---: | :--- |
| **Wedding** | `3.03s` | **`0.48s`** | **6.3× faster** | `OPTIMAL`, score `80.23`, `0` violations |
| **Office** | `6.12s` | **`1.07s`** | **5.7× faster** | `OPTIMAL`, score `86.67`, Chairman prestige `100.0`, `0` violations |
| **Banquet** | *(shared w/ Wedding, `3.03s`)* | **`1.60s`** | **1.9× faster** | `OPTIMAL`, score `82.28`, `34/50` tables opened (**`95.3%` packing**), `0` violations |
| **Concert** (row-wise seat map) | *(round-table `3.27s`)* | **`0.0004s`** | **Instant (< 1 ms)** | `OPTIMAL`, score `86.3`, `0` moved on late RSVP, `0` violations |
| **Scale test (1,000 guests)** | — | **`0.27s`** | — | `priority_greedy_local_search`, `159,750` iters, score `82.82`, `0` violations |

---

## Key Features Implemented

- **Welcome Page & Hash-Based URL Routing** (`WelcomePage.jsx`, `App.jsx`): Landing page with `Event Seating Studio` header (`Home`, `Features`, `About`, `Help`, 7-language switcher), hero CTAs, and 4 interactive theme cards. Hash-based routing (`#/`, `#/builder`, `#/<theme>/<page>`) preserves the active page across browser refreshes and supports native Back/Forward navigation.
- **Per-Theme Data Isolation & Collapsible Workspace Sidebar** (`WorkspaceSidebar.jsx`, `WorkspacePages.jsx`, `backend/app.py`):
  - Switching themes prompts a confirmation dialog (`Save & Switch to <Theme>`) and saves each theme's data independently — guests from one theme never leak into or overwrite another.
  - Each theme's **Dashboard** provides a guarded **`Clear Data`** button that resets only the active theme.
  - **Concert Workspace** streamlines navigation to `Dashboard`, `Seat Allocation`, `Registration`, `Guest List`, `Mock Allocation`, and `Layout Builder` (no Late RSVP or Event Settings).
  - **Mock Allocation** (all 4 themes) lets organisers set attendee counts, generate mock data on demand, and run strict allocation (`400 NO_DATA` guard if no guests/tickets are loaded).
- **AI-Powered 2D + 3D Custom Floor Plan Builder** (`LayoutBuilder.jsx`, `LayoutBuilder3D.jsx`, `backend/ai_layout.py`, `backend/floorplan_cv.py`):
  - **Natural-Language AI Layout Generator**: Describe any hall configuration — including theater-style chair layouts (e.g., *"0 tables, 250 chairs, 1 stage"*) or banquet/wedding/office table halls — and receive a geometrically validated proposal with collision checks, exit-clearance checks, aisle-spacing recommendations, quality score, and one-click **Confirm Proposal** / **Discard & Restore**.
  - **CV Floor Plan Image Analyzer**: Upload a hall blueprint (`PNG`, `JPG/JPEG`, `SVG`, `PDF`) to extract tables, circular/rectangular stages, dance floors, doors, stairs, walls, and adjacent rooms automatically, or lock it as an opacity-adjustable background layer.
  - **23 Design Elements & Reactive Workspace**: Includes tables, chairs, VIP seating, sofas, stage, mandap, dining, reception, dance floor, rooms, doors, emergency exits, stairs, pillars, walls, partitions, and annotations. Features collapsible left/right sidebars, live cursor coordinates (`X / Y` in metres), bottom-center **`Drag | Click`** + **`2D | 3D`** dock, keyboard copy-paste (`Ctrl+C`/`Ctrl+V`), **`Custom Layouts & Templates…`** selector with copy-on-write **`Save As New`**, **`Manage Saved`**, and PNG/PDF export.
- **4-Step Dynamic Event Registration Studio & Sample Imports** (`RegistrationModal.jsx`, `backend/registration.py`, `sample_imports/`):
  - Automatically bound to the active theme with streamlined 4-step flow (Event Details → Categories & Counts → Guest/Family Entry & Bulk CSV/JSON Import → Review & Save).
  - Empty-data validation prevents saving blank registrations, and **Save All** / **Send to Seating Engine** immediately updates the Guest List and closes the modal.
  - Ready-to-test `.csv` and `.xlsx` sample import files for all 4 themes live in [`sample_imports/`](sample_imports/).
- **Interactive Concert Seat Allocation & Multi-Seat Booking** (`ConcertStudio.jsx`): Click up to 4 open seats directly on the 3-section hall map, highlight best-view seats, book with payment status validation, and handle cancellations/refunds with duplicate-action protection (`409`).
- **Two-Step Late RSVP Seat Reallocation (Office & Wedding/Banquet)** (`ReallocationPreview.jsx`): `Preview Reallocation` → `Guest | Previous Seat | Proposed Seat` table → `Confirm Reallocation` / `Cancel Reallocation` → persistent **Seat Change History** and live move arrows on the 2D floor plan.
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
│   ├── app.py                  # FastAPI API, per-theme isolation, DynamoDB store, CloudWatch logs
│   ├── aws_services.py         # Amazon Bedrock (Converse), S3 (presigned/layouts) & SNS alerts
│   ├── ai_layout.py            # Natural-language AI layout generator & geometric validator
│   ├── floorplan_cv.py         # Computer-vision floor plan image analyzer (tables, stage, doors, stairs, rooms)
│   ├── registration.py         # 4-theme registration configs, CRUD, CSV import, validation
│   ├── Dockerfile              # AWS Lambda container image
│   └── requirements*.txt       # Local & Lambda Python dependencies
├── solver/
│   ├── engine/                 # Shared optimisation engine + 4 independent strategies
│   │   ├── base.py             # Geometry cache, validator, scoring, local search
│   │   ├── concert.py          # Payment-based 3-section contiguous seating strategy
│   │   ├── office.py           # 14-category corporate hierarchy strategy
│   │   ├── wedding.py          # Family, Priority 2 Mandap view, warmth, access & conflict strategy
│   │   └── banquet.py          # Compact bin-packing dining-group strategy
│   ├── generate_data.py        # Configurable Hall M (Mandap) & Hall B (Courtyard) generator
│   ├── repair_rsvp.py          # Minimal-movement Wedding/Banquet late-RSVP repair
│   └── seating_solver.py       # Legacy CLI wrapper & data loader
├── frontend/src/
│   ├── App.jsx                 # Hash router, theme isolation, modals, workspace shell
│   ├── WelcomePage.jsx         # Landing page, hero CTAs, 4 theme cards, language switcher
│   ├── WorkspaceSidebar.jsx    # Collapsible persistent left sidebar navigation
│   ├── WorkspacePages.jsx      # Guest List, Mock Allocation & Event Settings views
│   ├── LayoutBuilder.jsx       # AI-powered 2D floor plan studio + Custom Layouts & Templates
│   ├── LayoutBuilder3D.jsx     # Live Three.js 3D preview for custom Layout Builder designs
│   ├── ConcertStudio.jsx       # Row-wise Concert Seat Map, multi-seat booking & revenue UI
│   ├── RegistrationModal.jsx   # 4-step Registration Studio + Import Data (CSV/TSV/TXT/JSON)
│   ├── ReallocationPreview.jsx # Shared Late RSVP preview, approve/reject & history UI
│   ├── Dashboard.jsx           # Theme-aware KPIs, Clear Data action & directories
│   ├── FloorPlan.jsx           # Interactive 2D SVG architectural floor plan
│   ├── FloorPlan3D.jsx         # Three.js sunlit 3D viewer with raycast table picking
│   ├── Panels.jsx              # Overview, Table Inspector, Corporate Late RSVP
│   └── i18n.jsx                # 7 Indian language translations
├── datasets/                   # Validated sample CSV datasets for all 4 events
├── sample_imports/             # Ready-to-import .csv and .xlsx test files for all 4 themes
├── tests/
│   ├── test_seating_engine.py  # All 4 strategies + 1,000-guest scale benchmark
│   └── test_api_and_aws.py     # Partitioned DynamoDB, legacy fallback, 422/404, security
├── amplify.yml                 # AWS Amplify Hosting build spec
├── template.yaml               # AWS SAM IaC (DynamoDB, Lambda, Function URL, CloudWatch)
└── DEPLOY_AWS.md               # Step-by-step AWS deployment guide
```

---

## Honest Limitations

- **Live AWS state requires rebuilding the ECR image:** Pushing local changes and rebuilding the Lambda container image is required to update any already-deployed AWS endpoint (note: add `numpy` and `pillow` to `backend/requirements-lambda.txt` if enabling `/api/layouts/analyze-image` on Lambda).
- **No user authentication yet:** Suitable for hackathon demos and single-organiser workspaces; production multi-tenant deployment should add Amazon Cognito authentication and per-tenant partition prefixes (`tenant#<id>#...`).
- **Concert 3D mode:** Shows the hall's round-table layout shell, while the interactive row-wise seat map is rendered in **2D**.

---

## Development Contributions & AI Tooling

Built with AI-assisted development support from:

- **Claude (Anthropic)**
- **Google Antigravity**

---

## Copyright

© 2026 Event Seating Studio. All rights reserved.

Built for the **AWS Winter Hacks Hackathon 2026**. Unauthorized copying, redistribution, or commercial use of this repository's source code, datasets, or designs without permission from the copyright holder is prohibited.
