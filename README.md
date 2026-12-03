# VASTUU (वस्तु)

> **One India. One Network. Every Lost Item Deserves a Way Back.**

VASTUU is a Pan-India AI-powered lost and found discovery, matching, and institutional recovery platform covering all **28 Indian States and 8 Union Territories**.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **NextAuth.js**, and **Prisma / PostgreSQL** (with resilient in-memory and local JSON fallbacks so every workflow runs immediately out of the box even without a live database).

---

## Tech Stack

- **Framework:** Next.js `14.2.11` (App Router) + React `18.3` + TypeScript `5.5`
- **Styling & UI:** Tailwind CSS `3.4`, Framer Motion, Lucide React icons
- **Authentication & RBAC:** NextAuth.js `4.24` (`CredentialsProvider` + JWT strategy) + `bcryptjs`
- **Database & Schema:** Prisma ORM (`prisma/schema.prisma`) targeting PostgreSQL (PostGIS + pgvector compatible)
- **Resilience Fallback:** Shared in-memory registries + `.vastuu-local-users.json` local fallback auth store when `DATABASE_URL` is not configured

---

## Core Product Modules

1. **VASTUU Core (`/explore`, `/explore/[id]`):** Nationwide searchable registry with item photos, cross-lingual expansion, category/state filters, and Haversine distance ranking.
2. **AI Discovery (`/matches`):** Multimodal matching engine scoring lost/found pairs across 5 weighted signals (semantic text, visual colorway, category/brand taxonomy, timeline proximity, and transit corridor alignment) plus an Interactive Match Simulator and Double-Blind Challenge.
3. **LOSTPATH (`/corridors`):** Journey-corridor discovery connecting airports, metro lines, railways, intercity buses, and highways across cities.
4. **FINDNET (`/findnet`, `/findnet/desk`, `/findnet/org`):** Verified institutional network for airports, metro stations, railways, campuses, and hotels—supporting physical custody lockers, staff desk terminals, verified handovers, and organization onboarding.
5. **VASTUU Trust (`/safety`, `/authority`):** Zero-PII public policy, SHA-256 serial number hashing, private ownership challenges, evidence checks, and authority coordination.
6. **Command Centre (`/admin`, `/status`):** Central telemetry, moderation queue, user RBAC governance, DPDPA audit logs, emergency broadcasts, and system health diagnostics.

---

## How the Project Works (Step-by-Step Architecture)

### 1. App Entry, Security Headers & Global Shell
- **[next.config.mjs](next.config.mjs):** Configures external HTTPS image loading (`images.remotePatterns`) and attaches security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`) across all routes.
- **[src/app/layout.tsx](src/app/layout.tsx):** Wraps every page in `SessionProvider`, fixed top `Navbar` ([src/components/layout/navbar.tsx](src/components/layout/navbar.tsx)), active page `<main>`, and `Footer` ([src/components/layout/footer.tsx](src/components/layout/footer.tsx)).

### 2. Request Guard, Registration & Authentication
- **[src/middleware.ts](src/middleware.ts):** Protects `/profile/:path*` via `next-auth/middleware` (`withAuth`), redirecting unauthenticated users to `/auth/login` and enforcing role checks for `/admin` and `/findnet/desk`.
- **Registration (`/auth/register` -> `POST /api/auth/register`):**
  - Validates email and password (minimum 6 characters) and hashes the password with `bcryptjs`.
  - Checks `DEMO_ACCOUNTS`, the local fallback store, and Prisma (when `DATABASE_URL` is set) to prevent duplicate accounts.
  - Saves new users to PostgreSQL via Prisma when `DATABASE_URL` is active, or to **[src/lib/auth-store.ts](src/lib/auth-store.ts)** (`globalThis` + `.vastuu-local-users.json`) when running without a live database.
- **Sign In (`/auth/login` -> `/api/auth/[...nextauth]`):**
  - Configured in **[src/lib/auth.ts](src/lib/auth.ts)**. `authorize()` checks `DEMO_ACCOUNTS`, then Prisma (if `DATABASE_URL` is set), then `findLocalUserByEmail()`, issuing a signed JWT session cookie with user `id`, `role`, `phone`, `city`, and `state`.

### 3. Homepage & Pan-India Discovery
- **Homepage (`/`)** ([src/app/page.tsx](src/app/page.tsx)): Provides the nationwide search bar, voice search modal (`VoiceSearchModal`), Pan-India metrics, and `Recently Reported Items` photo cards.
- **Explore Feed (`/explore` -> `GET /api/search`):**
  - Powered by `searchRegistry()` in **[src/lib/registry.ts](src/lib/registry.ts)**, which expands multilingual terms (`src/lib/multilingual.ts`), filters by type/category/state/corridor, scores relevance, and displays photo cards linking to `/explore/[id]`.
- **Item Detail (`/explore/[id]`):** Displays the full item photo, brand, colorway, custody verification badge, Zero-PII approximate zone notice, and claim/found initiation modal.

### 4. Lost & Found Reporting
- **Report Forms (`/reports/lost`, `/reports/found` -> `POST /api/reports`):**
  - [src/app/api/reports/route.ts](src/app/api/reports/route.ts) validates required fields, generates a reference code (`LR-xxxxx` or `FR-xxxxx`), hashes any sensitive serial number using SHA-256, persists to Prisma when connected, and returns an initial match indicator.

### 5. AI Matching & Transit Corridors
- **AI Matcher ([src/lib/ai-matcher.ts](src/lib/ai-matcher.ts)) & `/matches`:**
  - `evaluateMatchPair()` computes weighted convergence across Text Semantic (`30%`), Visual Color (`25%`), Category & Brand (`20%`), Timeline (`15%`), and `LOSTPATH` Corridor (`10%`), with dynamic weight renormalization if visual details are missing.
  - Includes live candidate pairs (`SHOWCASE_MATCH_PAIRS`), an Interactive Match Simulator (`POST /api/matches`), and a Double-Blind Ownership Challenge modal.
- **LOSTPATH Corridors ([src/lib/geo-corridor.ts](src/lib/geo-corridor.ts)) & `/corridors`:** Maps transit hubs and major flight/rail/highway corridors across India.

### 6. FINDNET Institutional Custody, Admin & Monitoring
- **FINDNET APIs (`/api/findnet/custody`, `/api/findnet/desks`, `/api/findnet/handover`, `/api/findnet/org`):** Backed by [src/lib/findnet.ts](src/lib/findnet.ts) and [src/lib/findnet-org.ts](src/lib/findnet-org.ts) for physical custody intake, locker management, handover verification, and partner organization onboarding.
- **Admin Command Centre (`/admin` -> `/api/admin`):** Backed by [src/lib/admin.ts](src/lib/admin.ts) for telemetry, moderation queue, RBAC management, DPDPA audit ledger, and emergency broadcasts.
- **Health, SEO & PWA (`/status`, `/api/health`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`):** Runtime diagnostics, search engine metadata, and PWA manifest.

---

## Project Structure

```text
Vastuu/
├── prisma/
│   └── schema.prisma              # PostgreSQL + PostGIS/pgvector schema
├── public/                        # Static icons and assets
├── src/
│   ├── middleware.ts              # NextAuth route protection & RBAC checks
│   ├── app/
│   │   ├── layout.tsx             # Root layout (SessionProvider, Navbar, Footer)
│   │   ├── page.tsx               # Homepage & recent item cards
│   │   ├── explore/               # Pan-India search grid & [id] item details
│   │   ├── matches/               # AI matching center & simulator
│   │   ├── corridors/             # LOSTPATH transit corridor explorer
│   │   ├── reports/               # /reports/lost and /reports/found forms
│   │   ├── findnet/               # Institutional hubs, /desk terminal, /org onboarding
│   │   ├── auth/                  # /login, /register, /forgot-password
│   │   ├── profile/               # Authenticated user dashboard & settings
│   │   ├── admin/                 # Platform Admin Command Centre
│   │   ├── authority/             # Law enforcement / institutional authority portal
│   │   ├── safety/                # Safety & Zero-PII guidelines
│   │   ├── status/                # System telemetry & operational status
│   │   └── api/                   # REST endpoints (auth, search, reports, matches, findnet, admin, health)
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   ├── common/                # Logo, Motion primitives, LanguageSwitcher, NotificationBell, VoiceSearchModal
│   │   ├── corridors/             # LostPathCorridorExplorer
│   │   ├── providers/             # NextAuth SessionProvider wrapper
│   │   └── ui/                    # Reusable UI controls (Button, Badge, Input, etc.)
│   └── lib/
│       ├── auth.ts                # NextAuth config & DEMO_ACCOUNTS
│       ├── auth-store.ts          # Fallback user store (globalThis + .vastuu-local-users.json)
│       ├── prisma.ts              # Prisma client singleton
│       ├── registry.ts            # Pan-India item seed & full-text/geo search
│       ├── ai-matcher.ts          # Multimodal match scoring engine
│       ├── geo-corridor.ts        # Transit hubs & Haversine/corridor math
│       ├── multilingual.ts        # Cross-lingual search query expansion
│       ├── findnet.ts             # Custody desk & handover service
│       ├── findnet-org.ts         # Partner onboarding & analytics
│       ├── admin.ts               # Moderation, RBAC & DPDPA audit store
│       ├── roles.ts               # Role definitions & permission helpers
│       └── trust-safety.ts        # Flagging & verification helpers
├── next.config.mjs
├── package.json
└── README.md
```

---

## Quick Start & Installation

### Prerequisites
- Node.js `v20+`
- npm `v10+`
- PostgreSQL (optional — the app automatically runs with resilient in-memory and local JSON stores if `DATABASE_URL` is not configured)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables (Optional for Local Preview)
Copy `.env.example` to `.env.local` if you want to connect PostgreSQL or customize secrets:
```bash
cp .env.example .env.local
```

### 3. Generate Prisma Client
```bash
npm run db:generate
```
*(If using a PostgreSQL database, also run `npm run db:push`.)*

### 4. Run the Application
Development mode (hot reload):
```bash
npm run dev
```

Or production mode:
```bash
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Accounts (Pre-Seeded for Testing)

You can sign in directly at `/auth/login` with any of these pre-seeded role accounts, or create your own account at `/auth/register`:

| Role | Email | Password |
| :--- | :--- | :--- |
| Citizen (`USER`) | `user@vastuu.in` | `User@2026` |
| Finder (`FINDER`) | `finder@vastuu.in` | `Finder@2026` |
| Transit Desk Staff (`FINDNET_STAFF`) | `staff@findnet.in` | `Staff@2026` |
| Hub Admin (`FINDNET_ADMIN`) | `admin@findnet.in` | `Admin@2026` |
| Platform Admin (`PLATFORM_ADMIN`) | `superadmin@vastuu.in` | `Super@2026` |

---

## Scripts Reference

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server on port 3000 |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the compiled Next.js production server |
| `npm run lint` | Runs Next.js ESLint validation |
| `npm run format` | Runs Prettier code formatting |
| `npm run db:generate` | Generates the Prisma ORM client |
| `npm run db:push` | Pushes Prisma schema changes to PostgreSQL |
| `npm run db:studio` | Opens Prisma Studio database UI |

---

## Implementation Roadmap

- [x] **Phase 1: Existing Project Audit and Technical Foundation**
- [x] **Phase 2: Premium Public Website and Product Experience**
- [x] **Phase 3: Authentication, Profiles and Permissions**
- [x] **Phase 4: Lost and Found Reporting System**
- [x] **Phase 5: Universal Pan-India Search and Discovery**
- [x] **Phase 6: AI Matching and Visual Discovery**
- [x] **Phase 7: User Dashboard, Saved Searches and Notifications**
- [x] **Phase 8: Claims, Trust, Messaging and Recovery**
- [x] **Phase 9: Multilingual Search, Voice and LOSTPATH**
- [x] **Phase 10: FINDNET Organization Platform**
- [x] **Phase 11: Admin Command Centre and Platform Safety**
- [x] **Phase 12: Quality, Security, Deployment and Launch Readiness**

---

## Deploying to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/BandiPranayKumar/vastuu)

This repository includes a 1-click Render Blueprint ([render.yaml](render.yaml)) connected to `https://github.com/BandiPranayKumar/vastuu`:

1. Click the **Deploy to Render** button above (or go to [Render Dashboard](https://dashboard.render.com/) -> **New +** -> **Blueprint** and select `BandiPranayKumar/vastuu`).
2. Render builds automatically from [render.yaml](render.yaml):
   - **Build Command:** `npm install --include=dev && npx prisma generate && npm run build`
   - **Start Command:** `npm run start`
   - **Health Check Path:** `/api/health`
3. Environment variables:
   - `NEXTAUTH_SECRET`: auto-generated by Render
   - `NEXTAUTH_URL`: automatically populated from Render's `RENDER_EXTERNAL_URL` at runtime
   - `DATABASE_URL` *(optional)*: leave unset to use built-in fallback registries, or connect a Render PostgreSQL instance and run `npx prisma db push`.

---

## License
Proprietary — All rights reserved by VASTUU Technologies.
