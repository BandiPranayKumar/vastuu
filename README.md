# VASTUU (वस्तु)
> **One India. One Network. Every Lost Item Deserves a Way Back.**

VASTUU is a Pan-India AI-powered lost and found discovery and recovery technology platform covering all 28 Indian States and 8 Union Territories.

---

## Core Product Modules

1. **VASTUU Core:** Nationwide searchable registry connecting lost and found reports.
2. **AI Discovery:** Multimodal text & visual matching engine with explainable ranking.
3. **LOSTPATH:** Journey-corridor discovery for trains, flights, buses, and highways.
4. **FINDNET:** Verified network for airports, metro stations, railways, colleges, and hotels.
5. **VASTUU Trust:** Private evidence claims, double-blind verification, and safe handovers.
6. **Command Centre:** Central operations, audit logging, and platform moderation.

---

## Quick Start & Installation

### Prerequisites
- Node.js `v20+` or `v24+`
- npm `v10+` or `v11+`
- PostgreSQL (with PostGIS and pgvector recommended)

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd Vastuu
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and configure your credentials:
```bash
cp .env.example .env
```

### 3. Generate Database Client
```bash
npm run db:generate
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Check System Health
Visit [http://localhost:3000/api/health](http://localhost:3000/api/health) for runtime health status and diagnostic data.

---

## Scripts Reference

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server on port 3000 |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs Next.js ESLint validation |
| `npm run format` | Runs Prettier code formatting |
| `npm run db:generate` | Generates the Prisma ORM client |
| `npm run db:push` | Pushes schema changes directly to the database |

---

## Implementation Roadmap

- [x] **Phase 1: Existing Project Audit and Technical Foundation**
- [ ] **Phase 2: Premium Public Website and Product Experience**
- [ ] **Phase 3: Authentication, Profiles and Permissions**
- [ ] **Phase 4: Lost and Found Reporting System**
- [ ] **Phase 5: Universal Pan-India Search and Discovery**
- [ ] **Phase 6: AI Matching and Visual Discovery**
- [ ] **Phase 7: User Dashboard, Saved Searches and Notifications**
- [ ] **Phase 8: Claims, Trust, Messaging and Recovery**
- [ ] **Phase 9: Multilingual Search, Voice and LOSTPATH**
- [x] **Phase 10: FINDNET Organization Platform**
- [x] **Phase 11: Admin Command Centre and Platform Safety**
- [ ] **Phase 12: Quality, Security, Deployment and Launch Readiness**

---

## License
Proprietary — All rights reserved by VASTUU Technologies.
