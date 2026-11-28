# VASTUU — Target Architecture Blueprint

## 1. High-Level System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Web & Mobile Responsive)"]
        Browser["Next.js App Router UI\n(SSR + React Server Components)"]
    end

    subgraph AppServer ["Application Backend (Next.js Node.js Layer)"]
        API["Route Handlers (/api/*)\nZod Validation & Server Actions"]
        AuthModule["Auth & RBAC (6 Roles)"]
        ReportModule["Lost & Found Reporting System"]
        SearchOrch["Search Orchestration Engine"]
        ClaimModule["VASTUU Trust & Handover Engine"]
        OrgModule["FINDNET Organization Management"]
        AdminModule["Command Centre & Moderation"]
    end

    subgraph DataLayer ["Data & Storage Layer"]
        Postgres[(PostgreSQL\nRelational Schema)]
        PGVector[(pgvector Extension\nVector Storage)]
        PostGIS[(PostGIS Extension\nGeospatial Queries)]
        RedisCache[(Redis\nBullMQ Queues & Caching)]
        S3Storage[(S3 Object Storage\nPublic Thumbnails & Encrypted Evidence)]
    end

    subgraph AIService ["AI Subsystem (Python FastAPI)"]
        FastAPIApp["FastAPI Service (/ai/*)"]
        BGEM3["BGE-M3 Multilingual Embedding Engine"]
        OpenCLIP["OpenCLIP Visual Embedding Engine"]
        Reranker["Multimodal Candidate Reranker & Explainer"]
    end

    Browser -->|HTTPS / JSON| API
    API --> AuthModule
    API --> ReportModule
    API --> SearchOrch
    API --> ClaimModule
    API --> OrgModule
    API --> AdminModule

    ReportModule --> Postgres
    SearchOrch --> Postgres
    SearchOrch --> PostGIS
    SearchOrch --> PGVector
    
    ReportModule -->|Queue Job| RedisCache
    RedisCache -->|Background Task| FastAPIApp
    FastAPIApp --> BGEM3
    FastAPIApp --> OpenCLIP
    FastAPIApp --> Reranker
    FastAPIApp -->|Store Embeddings & Matches| Postgres
    
    ClaimModule --> S3Storage
```

## 2. Security Boundaries & Zero-PII Policy

1. **Public Search Results:**
   - Never display exact sensitive location.
   - Never display phone numbers, emails, or personal identification.
   - Only display item title, category, description preview, approximate vicinity, and event date.
2. **Double-Blind Verification (VASTUU Trust):**
   - Private ownership questions and serial number hashes are validated server-side.
   - Evidence files uploaded to private S3 buckets are accessible only via short-lived, signed expiring URLs for authorized reviewers.
3. **Role-Based Access Control:**
   - 6 discrete roles: Guest, User, Org Staff, Org Admin, Moderator, Platform Admin.
   - Enforced server-side in route handlers.
