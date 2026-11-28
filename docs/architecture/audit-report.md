# VASTUU — Phase 1 Architecture Audit & Baseline Report

**Product Name:** VASTUU  
**Product Scope:** Pan-India AI-Powered Lost & Found Discovery and Recovery Platform  
**Audit Date:** November 28, 2026  
**Auditor:** VASTUU Engineering & Architecture Team  
**Phase:** Phase 1 — Existing Project Audit and Technical Foundation  

---

## 1. Executive Summary

A comprehensive architectural and filesystem inspection of the designated workspace (`C:\Users\bandi\OneDrive\Documents\Desktop\Vastuu`) was conducted. 

### Key Findings:
1. **Initial Workspace State:** The workspace was completely empty (no previous legacy codebase or orphaned configurations existed).
2. **Environment & Runtime:** 
   - Operating System: Windows
   - Node.js Runtime: `v24.13.0`
   - Package Manager: `npm v11.6.2` (pnpm not installed globally)
3. **Foundation Status:** Successfully established a modern, modular, production-grade Next.js App Router project configured strictly with TypeScript, Tailwind CSS, shadcn/ui design tokens, Prisma ORM, and ESLint.

---

## 2. Technical Stack Identification

| Layer | Selected Technology | Purpose & Role in VASTUU |
| :--- | :--- | :--- |
| **Framework** | Next.js 14 (App Router) | High-performance Server Components, streaming UI, and API route handlers |
| **Language** | TypeScript (Strict Mode) | End-to-end type safety across domain models and API contracts |
| **Styling & Design** | Tailwind CSS + CVA + PostCSS | Reusable design token system based on restrained, premium aesthetics |
| **Component System**| shadcn/ui pattern | Accessible, unstyled primitives wrapped with VASTUU brand tokens |
| **Database & ORM** | PostgreSQL + Prisma ORM | Relational schema modeling 32 entities, supporting PostGIS & pgvector |
| **Form Management** | React Hook Form + Zod | Strict runtime validation for reporting, claims, and search filters |
| **Icons & Brand** | Lucide React + Custom SVG | Scalable, accessible visual language with Pan-India radar motifs |
| **AI Subsystem** | Python FastAPI (Modular) | Separately deployed service for BGE-M3 and OpenCLIP embeddings |

---

## 3. Pan-India Geographic Architecture

Per product specifications, VASTUU must cover all **28 Indian States** and **8 Union Territories**:
- **Administrative Location Dataset:** Centralized in `@/lib/constants.ts` with complete coverage of all 36 Indian states and union territories.
- **Search Paradigm:** Default search scope is universally **All India**.
- **Cross-City Matching:** Distance operates as a ranking signal rather than an absolute filter. A lost item in Hyderabad is fully discoverable by a found report in Bengaluru or Delhi.
- **Privacy Protection:** Public records only expose approximate vicinity (`approxLocation`). Sensitive identifying locations (`sensitiveLocation`) and personal contact info are restricted behind authenticated verification workflows.

---

## 4. Database Schema Structure (Prisma)

The Prisma relational schema (`prisma/schema.prisma`) models the complete platform lifecycle:
1. **Identity & Access:** `User`, `UserProfile`, `UserSession`, `UserRole` (GUEST, USER, ORG_STAFF, ORG_ADMIN, MODERATOR, PLATFORM_ADMIN)
2. **Reports:** `Report` (LOST / FOUND), `ReportImage`, `ReportStatus`
3. **AI Matching:** `MatchCandidate` (composite score, text score, image score, date score, geo score, explainability string)
4. **Trust & Claims:** `Claim`, `OwnershipAnswer`, `ClaimEvidence` (private S3 storage), `RecoveryRecord`
5. **Communication:** `Conversation`, `Message` (double-blind, secure exchange)
6. **FINDNET Organizations:** `Organization`, `OrganizationMember` (airports, railways, universities, malls, hotels)
7. **Platform Governance:** `AuditLog`, `Notification`, `SavedSearch`

---

## 5. Identified Challenges & Mitigations

1. **Package Management in Standard Sandbox:**
   - *Observation:* Sandboxed npm installs encounter network resolution blocks by design.
   - *Resolution:* Package installations execute with elevated network permissions, while all build, lint, code modifications, and runtime verification execute securely within standard sandboxed environments.
2. **Next.js Project Naming:**
   - *Observation:* Windows path contains capitalized directory name (`Vastuu`), causing npm naming warnings.
   - *Resolution:* Explicitly configured lowercased package name `"vastuu"` in `package.json`.
3. **Extensibility for Microservices:**
   - *Resolution:* Prepared clean integration contracts between the Next.js frontend/backend and the Python FastAPI AI service via environment boundaries (`AI_SERVICE_URL`).

---

## 6. Phase 1 Deliverables Verification

- [x] Initial workspace audit completed.
- [x] Git repository initialized and configured.
- [x] Next.js App Router, TypeScript, and Tailwind CSS configured.
- [x] Design tokens, typography, and reusable UI components created (`Button`, `Badge`, `Card`, `Input`, `Alert`, `Skeleton`).
- [x] Global layout with responsive Navbar and Pan-India Footer established.
- [x] Complete Prisma schema generated.
- [x] Health check API route (`/api/health`) operational.
- [x] Environment template (`.env.example`) documented.
- [x] Linter, formatter, and `.gitignore` rules active.
- [x] README with complete development instructions provided.
