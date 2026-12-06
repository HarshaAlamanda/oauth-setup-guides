# OAuth Setup Guides

A developer tool that answers one question before you write a single line of integration code: **what does it actually take to get an OAuth app registered, configured, and approved with this provider?**

Every provider handles OAuth app registration differently. GitHub is a form and an instant result. Slack needs distribution enabled before other workspaces can install your app. Google requires verification plus an annual third-party security assessment for restricted scopes. Developers find out about these requirements mid-launch. This project surfaces all of it upfront — difficulty, time estimates, step-by-step walkthroughs, blockers, and what can be automated versus what requires manual intervention.

## What It Does

**Guide Library** — 17 pre-built, evidence-checked guides spanning the full difficulty range:

| Difficulty | Providers |
|---|---|
| Easy | GitHub, Airtable, Linear, Discord, Asana |
| Medium | Slack, Notion, HubSpot, Dropbox, Microsoft, Figma, Twitter/X |
| Hard | LinkedIn, Salesforce, Stripe, Zoom |
| Very Hard | Google |

Each guide includes:
- Difficulty rating with setup time and approval wait estimates
- Step-by-step walkthrough with deep links to provider pages
- Per-step labeling of what an agent can automate vs. what a human must do
- Requirements checklist (privacy policy, security audit, paid plan, etc.)
- Blockers and gotchas with workarounds
- Setup kit with copy-paste values (redirect URIs, scopes, Slack app manifests)
- Live endpoint checks against the provider's real OAuth endpoints
- Confidence badges and a verification panel showing what was confirmed, corrected, or unverified
- Export as Markdown or JSON

**Live Generation** — enter any app name and a Gemini-powered research agent investigates it in real time. It searches the web, reads provider docs, produces a guide in the same structured format, tests every URL it cites, probes OAuth discovery metadata, and streams its progress as it works. Generated guides are shareable by link and persist across sessions.

## Architecture

```
Frontend (Next.js 15, React 19)              Backend (FastAPI, Python)
┌──────────────────────────────┐             ┌─────────────────────────────────┐
│  /            Library browse │  REST/SSE   │  GET  /api/guides               │
│  /guide/:slug Guide detail  │◄───────────►│  GET  /api/guides/:slug         │
│  /generate    Live research  │             │  GET  /api/search?q=            │
│  /methodology How it works   │             │  POST /api/generate  (SSE)      │
└──────────────────────────────┘             │  POST /api/probe               │
                                             │                                 │
                                             │  agent/researcher.py  Gemini    │
                                             │  agent/probe.py       Endpoint  │
                                             │  agent/setup.py       Setup kit │
                                             │  guides/library/*.json          │
                                             └─────────────────────────────────┘
```

The frontend talks to the backend over REST for static data and SSE for streamed generation progress. Guides are flat JSON files — version-controlled, diffable, reviewable. No database required.

## Quick Start

**Prerequisites:** Python 3.11+, Node.js 18+, and optionally a [Gemini API key](https://aistudio.google.com/app/apikey) (only needed for live generation — the library works without one).

### 1. Clone and set up the backend

```bash
git clone https://github.com/HarshaAlamanda/oauth-setup-guides.git
cd oauth-setup-guides/backend

python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env              # then set GEMINI_API_KEY if you want live generation
uvicorn main:app --reload --port 8000
```

Verify: open http://localhost:8000/api/guides — you should see JSON for 17 guides.

### 2. Set up the frontend (separate terminal)

```bash
cd oauth-setup-guides/frontend

npm install
npm run dev
```

Open http://localhost:3000.

### 3. Try it

| Action | What it demonstrates |
|---|---|
| Open **GitHub** | Easy path: one form, instant, no review |
| Open **Google** | Hard path: verification + security assessment, unverified community-reported costs |
| Open **Slack** | Medium path: setup kit with a prefilled Slack manifest, live endpoint check |
| Go to `/generate` → type an app name | Live agent: streamed progress, sources, machine-checked links |

## Configuration

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `GEMINI_API_KEY` | For live generation | — | [Google AI Studio](https://aistudio.google.com/app/apikey) API key |
| `GEMINI_MODEL` | No | Auto-discovered | Preferred Gemini model (falls back through available Flash models) |
| `ALLOWED_ORIGINS` | In production | `*` | Comma-separated frontend origins for CORS |
| `RATE_LIMIT_PER_HOUR` | No | `12` | Max generation runs per IP per hour |

### Frontend (`frontend/.env.local`)

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | — | Backend URL (uses Next.js rewrite proxy to `localhost:8000` by default) |
| `API_PROXY_TARGET` | `http://127.0.0.1:8000` | Proxy target for the `/api/*` rewrite in development |

## How the Research Agent Works

The agent (`backend/agent/researcher.py`) uses Gemini with Google Search grounding to investigate OAuth setup for any provider:

1. **Searches** the live web for the provider's developer portal, OAuth docs, and community reports
2. **Extracts** scopes, approval requirements, prerequisites, and blockers
3. **Validates** output against a strict Pydantic schema (`backend/guides/schema.py`)
4. **Tests** every cited URL for reachability and probes `/.well-known/openid-configuration`
5. **Probes** the provider's real OAuth endpoints with deliberately invalid credentials to confirm they're live
6. **Caps** confidence — generated guides can never be labeled "verified"

The agent does not register apps or operate provider consoles. It investigates, tests, and prepares a setup kit. Each step in the guide is marked whether an agent can handle it or whether the developer must.

**Resilience:** per-attempt timeouts (60s first token, 30s idle, 110s max), automatic fallback from grounded to ungrounded search, model rotation, and resumable background jobs (refresh the page mid-run and it picks up where it left off).

## Testing

```bash
# Backend unit tests
cd backend
python -m unittest test_api

# Frontend type checking and linting
cd frontend
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

**Backend** — any Python host (Render, Railway, Fly.io):
1. Set `GEMINI_API_KEY` and `ALLOWED_ORIGINS` in the host's environment
2. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

**Frontend** — Vercel:
1. Set root directory to `frontend`
2. Set `NEXT_PUBLIC_API_URL` to your backend's public URL
3. Add your Vercel URL to the backend's `ALLOWED_ORIGINS`

## Project Structure

```
├── backend/
│   ├── main.py                  # FastAPI routes, CORS, SSE streaming
│   ├── requirements.txt
│   ├── test_api.py              # API and schema tests
│   ├── agent/
│   │   ├── researcher.py        # Gemini research agent
│   │   ├── probe.py             # URL reachability and OAuth endpoint probing
│   │   ├── setup.py             # Setup kit generation (manifests, redirect URIs)
│   │   └── jobs.py              # Background job management
│   └── guides/
│       ├── schema.py            # Pydantic guide model (single source of truth)
│       ├── library/             # 17 pre-built guides (JSON)
│       └── generated/           # Cache for live-generated guides (gitignored)
├── frontend/
│   ├── app/
│   │   ├── page.tsx             # Home: hero, search, filters, guide cards
│   │   ├── guide/[slug]/        # Guide detail page
│   │   ├── generate/            # Live generation UI with streaming terminal
│   │   └── methodology/         # How it works page
│   ├── components/
│   │   ├── GuideDetail.tsx      # Full guide renderer (shared between library and generated)
│   │   ├── SetupKit.tsx         # Copy-paste values, manifests, endpoint checks
│   │   ├── DifficultyBadge.tsx  # Difficulty rating with segmented meter
│   │   └── ...                  # Navbar, Footer, Logo, animations
│   └── lib/
│       ├── api.ts               # Backend API client
│       └── types.ts             # TypeScript guide types (mirrors Pydantic schema)
├── docs/
│   └── DETAILS.md               # Full architecture and design documentation
└── VERIFICATION.md              # Evidence report: what was checked against official docs
```

## Design Decisions

- **17 apps, not 100.** A deep, evidence-backed guide for each difficulty tier is more useful than shallow entries. Unknown apps go through the live agent.
- **One schema for everything.** Library and generated guides use identical Pydantic/TypeScript types. Same renderer, same export, same share links.
- **Flat JSON, no database.** Guides are version-controlled and diffable. A factual correction is a one-line commit.
- **Evidence is part of the product.** Every guide states its confidence level and what was confirmed, corrected, or left unverified. Transparency over polish.
- **SSE over WebSockets.** One-directional server-to-client streaming is all that's needed. SSE is plain HTTP, proxy-friendly, and the replay mechanism makes runs resumable.

## Verification

14 of 17 library guides were checked against official provider documentation. 9 headline corrections were made (wrong managed-auth flags, outdated pricing, missing requirements). Only GitHub carries "verified" confidence — everything else is "source supported" or lower. The full record is in [VERIFICATION.md](VERIFICATION.md).

Generated guides are model-written, schema-validated, and machine-checked for link reachability and OAuth discovery. They are explicitly capped below "verified" confidence.

## Limitations

- Provider processes change. Guides reflect documentation as of their last check date.
- The agent does not register apps or operate provider consoles.
- Generated guide quality depends on how well-documented the provider is.
- Jobs and rate limits are in-memory (reset on server restart).
- Checklist progress is per-browser (`localStorage`), not synced across devices.

## License

MIT
