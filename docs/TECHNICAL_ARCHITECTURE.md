# Technical Architecture Document

**Project:** CensusSaathi  
**Author:** Full-Stack & Systems Architecture Lead  
**Document Version:** 1.0.0  
**Target Environment:** Node.js v22+ / Next.js Full-Stack (App Router) or Vite React + Express / SQLite / Tailwind CSS  

---

## 1. Technology Stack Selection & Rationale

| Layer | Selected Technology | Version | Rationale |
| :--- | :--- | :--- | :--- |
| **Framework / Runtime** | Next.js (App Router) with React | 15.x / 19.x | Full-stack unified server actions / API route handlers, built-in SSR/SSG for fast initial load, strict TypeScript typing, seamless edge/server execution. |
| **Language** | TypeScript | 5.x | Strict compile-time type safety across database schemas, API payloads, validation rules, and UI components. |
| **Styling & Design System** | Tailwind CSS + Lucide React | 3.4+ / latest | Utility-first, responsive, accessible contrast classes, dark/light theme tokens, and lightweight SVG icons. |
| **Data Persistence** | SQLite (via `better-sqlite3` or `Prisma` / `Drizzle`) | 3.x | Lightweight, zero-external-service dependency, ACID-compliant file-based storage perfectly suited for rapid local execution and hackathon portability. |
| **Client-side Storage** | IndexedDB via `idb-keyval` / `localforage` | 2.x | High-capacity offline draft storage for multi-page census forms and staged community voice reports. |
| **Validation Layer** | Zod | 3.23+ | Universal schema declaration and validation shared seamlessly across client forms and server API routes. |
| **AI Integration** | Google Gemini API (with deterministic fallback engine) | Gemini 1.5 Flash / 2.0 Flash SDK | Fast, cost-efficient, multilingual reasoning for question explanation, consistency anomaly detection, and report clustering. |
| **Security & Auth** | `jose` (JWT), `argon2` / `bcryptjs`, Rate-limiting store | Latest | Secure token signing, high-entropy password hashing, and configurable sliding-window rate limiters. |

---

## 2. System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Browser / Mobile PWA"]
        UI[UI Components & Oval Navigation]
        I18N[Multilingual i18n Context]
        OfflineEngine[Offline Storage Adapter / IndexedDB]
        NetHook[useNetworkStatus Hook]
        SyncWorker[Background Sync & Retry Queue]
    end

    subgraph Server["Next.js Server / API Handlers"]
        RateLimiter[Tiered Rate Limiter Middleware]
        AuthGuard[Session & OTP Auth Guard]
        ZodValidator[Zod Input Validation Layer]
        
        subgraph Endpoints["API Endpoints"]
            AuthAPI["/api/auth (Login, Register, OTP)"]
            CensusAPI["/api/census (Draft, Validate, Submit)"]
            AIAPI["/api/ai (Guide Explainer, Accuracy Check)"]
            VoiceAPI["/api/community-voice (Report, Classify, Pulse)"]
        end

        subgraph CoreServices["Backend Services"]
            AIService[AI Reasoning & Embeddings Service]
            RuleEngine[Deterministic Consistency Engine]
            Sanitizer[File Sanitization & EXIF Stripper]
            DBAdapter[Database Access Layer]
        end
    end

    subgraph Storage["Persistence & External Services"]
        SQLiteDB[(SQLite Database)]
        LocalUploads[(Sandboxed File Storage)]
        GeminiAPI[Google Gemini AI Service]
    end

    UI --> I18N
    UI --> OfflineEngine
    UI --> NetHook
    OfflineEngine --> SyncWorker
    SyncWorker --> RateLimiter

    UI --> RateLimiter
    RateLimiter --> AuthGuard
    AuthGuard --> ZodValidator
    ZodValidator --> Endpoints

    CensusAPI --> RuleEngine
    CensusAPI --> DBAdapter
    AIAPI --> AIService
    AIService --> GeminiAPI
    VoiceAPI --> Sanitizer
    VoiceAPI --> AIService
    VoiceAPI --> DBAdapter
    Sanitizer --> LocalUploads
    DBAdapter --> SQLiteDB
```

---

## 3. Directory & File Structure

```
c:\Users\Anup\promptwars-adypu\
├── docs/                             # Architecture, PRD, Security & Audit Specs
│   ├── PRODUCTION_PAGE_AUDIT.md
│   ├── PRD.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── SECURITY_AND_ACCESS.md
│   ├── FRONTEND_SPECIFICATION.md
│   └── FEATURE_TICKETS.md
├── src/
│   ├── app/                          # Next.js App Router Pages & Layouts
│   │   ├── layout.tsx                # Root layout with Theme & i18n providers
│   │   ├── page.tsx                  # Landing & Language selection hero
│   │   ├── understand/page.tsx       # "Understand the Census" civic overview
│   │   ├── census/                   # Guided Census Experience
│   │   │   ├── page.tsx              # Wizard container
│   │   │   ├── step-dwelling.tsx     # Step 1: Dwelling & Location
│   │   │   ├── step-household.tsx    # Step 2: Household Roster
│   │   │   ├── step-members.tsx      # Step 3: Member Demographics
│   │   │   ├── step-review.tsx       # Step 4: Consistency & Verification
│   │   │   └── receipt/page.tsx      # Submission Receipt View
│   │   ├── community-voice/          # Community Voice reporting
│   │   │   ├── page.tsx              # Problem report form
│   │   │   └── pulse/page.tsx        # Community Pulse dashboard
│   │   ├── auth/                     # Auth & 2-Step OTP flows
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── verify-otp/page.tsx
│   │   └── api/                      # Backend API Route Handlers
│   │       ├── auth/
│   │       │   ├── register/route.ts
│   │       │   ├── login/route.ts
│   │       │   ├── otp-request/route.ts
│   │       │   └── otp-verify/route.ts
│   │       ├── census/
│   │       │   ├── draft/route.ts
│   │       │   ├── validate/route.ts
│   │       │   └── submit/route.ts
│   │       ├── ai/
│   │       │   ├── explain/route.ts
│   │       │   ├── consistency-check/route.ts
│   │       │   └── classify-report/route.ts
│   │       └── community-voice/
│   │           ├── report/route.ts
│   │           ├── pulse/route.ts
│   │           └── upload/route.ts
│   ├── components/                   # Reusable UI Components
│   │   ├── navigation/
│   │   │   ├── OvalNavbar.tsx        # Animated floating oval navigation
│   │   │   └── LanguageModal.tsx     # Language Selection Dialog
│   │   ├── census/
│   │   │   ├── AIGuideDrawer.tsx     # AI Terminology Drawer
│   │   │   ├── ConsistencyBanner.tsx # Respectful validation warning
│   │   │   └── MemberCard.tsx        # Dynamic household member card
│   │   ├── community/
│   │   │   ├── ReportCard.tsx        # Community issue report card
│   │   │   ├── PulseHeatmap.tsx      # Aggregated category chart/map
│   │   │   └── SecureUpload.tsx      # Photo upload with preview & validation
│   │   ├── common/
│   │   │   ├── OfflineBanner.tsx     # Connectivity status indicator
│   │   │   ├── SkeletonLoader.tsx    # Accessible loading state
│   │   │   ├── StatusBadge.tsx       # Reusable status indicator
│   │   │   └── ErrorBoundary.tsx     # Graceful error catcher
│   ├── lib/                          # Core Utilities & Services
│   │   ├── db/
│   │   │   ├── client.ts             # SQLite connection & schema initialization
│   │   │   └── queries.ts            # Typed database queries
│   │   ├── auth/
│   │   │   ├── password.ts           # Argon2/bcrypt hashing
│   │   │   ├── session.ts            # JWT token creation & verification
│   │   │   └── otp.ts                # OTP generation & verification logic
│   │   ├── ai/
│   │   │   ├── gemini.ts             # Gemini SDK wrapper
│   │   │   ├── explainer.ts          # Census terminology prompt templates
│   │   │   ├── consistency.ts        # Demographic anomaly reasoning
│   │   │   └── clustering.ts         # Duplicate issue classification
│   │   ├── offline/
│   │   │   ├── indexedDb.ts          # IndexedDB draft storage wrapper
│   │   │   └── syncQueue.ts          # Idempotent queue with retry logic
│   │   ├── security/
│   │   │   ├── rateLimiter.ts        # Sliding window rate limiter
│   │   │   ├── fileSanitizer.ts      # Magic bytes check & EXIF stripper
│   │   │   └── auditLogger.ts        # Anonymized audit logging
│   │   ├── i18n/
│   │   │   ├── context.tsx           # Language context provider
│   │   │   ├── en.json               # English dictionary
│   │   │   ├── hi.json               # Hindi dictionary (हिन्दी)
│   │   │   └── mr.json               # Marathi dictionary (मराठी)
│   │   └── validation/
│   │       ├── censusSchema.ts       # Zod schemas for Census forms
│   │       ├── authSchema.ts         # Zod schemas for Auth & OTP
│   │       └── reportSchema.ts       # Zod schemas for Community Voice
│   └── types/                        # Global TypeScript Interfaces
│       ├── census.ts
│       ├── user.ts
│       ├── community.ts
│       └── i18n.ts
├── public/                           # Static assets, icons, fonts
│   ├── uploads/                      # Sandboxed user upload destination
│   └── locales/                      # Static localization files
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## 4. Database Schema Structure (SQLite)

```sql
-- Users Table (Identity Verification Layer)
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    phone_number TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'CITIZEN', -- 'CITIZEN', 'ENUMERATOR', 'MODERATOR'
    is_phone_verified INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- OTP Verifications (2-Step Verification)
CREATE TABLE otp_verifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    purpose TEXT NOT NULL, -- 'REGISTRATION', 'LOGIN', 'SUBMISSION_CONFIRM'
    attempts_remaining INTEGER NOT NULL DEFAULT 3,
    expires_at DATETIME NOT NULL,
    is_consumed INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Census Submissions (Household Verification & Demographics)
CREATE TABLE census_submissions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    reference_code TEXT UNIQUE NOT NULL, -- Anonymized public tracking code (e.g. CS-2026-X8B9)
    state TEXT NOT NULL,
    district TEXT NOT NULL,
    sub_district TEXT NOT NULL,
    village_town TEXT NOT NULL,
    ward_or_pin TEXT NOT NULL,
    dwelling_type TEXT NOT NULL, -- 'PUCCA', 'SEMI_PUCCA', 'KUTCHA'
    ownership_status TEXT NOT NULL, -- 'OWNED', 'RENTED', 'OTHER'
    drinking_water_source TEXT NOT NULL,
    electricity_access INTEGER NOT NULL, -- 0 or 1
    sanitation_facility TEXT NOT NULL,
    total_household_members INTEGER NOT NULL,
    submission_status TEXT NOT NULL DEFAULT 'SUBMITTED', -- 'DRAFT', 'SUBMITTED', 'VERIFIED'
    submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    submission_hash TEXT NOT NULL, -- SHA-256 integrity hash of full household payload
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Household Members (Individual Demographic Roster)
CREATE TABLE household_members (
    id TEXT PRIMARY KEY,
    submission_id TEXT NOT NULL,
    member_index INTEGER NOT NULL,
    full_name TEXT NOT NULL,
    relationship_to_head TEXT NOT NULL,
    gender TEXT NOT NULL, -- 'MALE', 'FEMALE', 'TRANSGENDER', 'OTHER'
    age INTEGER NOT NULL,
    marital_status TEXT NOT NULL,
    literacy_status TEXT NOT NULL,
    education_level TEXT NOT NULL,
    primary_occupation TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (submission_id) REFERENCES census_submissions(id) ON DELETE CASCADE
);

-- Community Voice Reports
CREATE TABLE community_reports (
    id TEXT PRIMARY KEY,
    user_id TEXT, -- Nullable for privacy preservation / optional attribution
    category TEXT NOT NULL, -- 'ROADS', 'WATER', 'SANITATION', 'STREETLIGHTS', 'POWER', 'INFRASTRUCTURE'
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    state TEXT NOT NULL,
    district TEXT NOT NULL,
    locality TEXT NOT NULL,
    latitude REAL,
    longitude REAL,
    image_url TEXT,
    ai_cluster_id TEXT, -- Grouping ID for detected duplicate complaints
    ai_severity_score REAL DEFAULT 0.5,
    status TEXT NOT NULL DEFAULT 'OPEN', -- 'OPEN', 'AGGREGATED', 'RESOLVED'
    upvotes_count INTEGER NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Audit Logs (Tamper-evident Security Trail)
CREATE TABLE audit_logs (
    id TEXT PRIMARY KEY,
    event_type TEXT NOT NULL, -- 'AUTH_SUCCESS', 'AUTH_FAILED', 'OTP_SENT', 'CENSUS_SUBMIT', 'RATE_LIMIT_HIT'
    actor_id TEXT,
    ip_hash TEXT NOT NULL, -- Anonymized SHA-256 hash of client IP
    user_agent TEXT,
    metadata_json TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. API Endpoints Specification

### Authentication & 2-Step Verification
- `POST /api/auth/register` — Registers user, validates payload with Zod, hashes password, triggers OTP.
- `POST /api/auth/login` — Verifies credentials, generates session token/cookie upon OTP clearance.
- `POST /api/auth/otp-request` — Issues rate-limited single-use OTP with 5m expiry.
- `POST /api/auth/otp-verify` — Verifies OTP hash, decrements remaining attempts, invalidates code on success.
- `POST /api/auth/logout` — Invalidates active session.

### Census Data & Accuracy
- `POST /api/census/draft` — Persists or updates encrypted server draft (for multi-device resumption).
- `POST /api/census/validate` — Executes both deterministic rule validation and AI consistency analysis on form payload.
- `POST /api/census/submit` — Final submission with cryptographic hash generation and reference code issuance.
- `GET /api/census/receipt/:referenceCode` — Fetches anonymized submission receipt.

### AI Assistance Services
- `POST /api/ai/explain` — Explains census question terminology in plain English, Hindi, or Marathi without altering form data.
- `POST /api/ai/consistency-check` — Evaluates household demographic combinations and provides constructive review suggestions.
- `POST /api/ai/classify-report` — Categorizes civic report text, extracts tags, and detects semantic duplicates against existing neighborhood reports.

### Community Voice & Pulse
- `POST /api/community-voice/upload` — Secure photo upload endpoint with magic-byte validation and EXIF sanitization.
- `POST /api/community-voice/report` — Submits a civic issue report, triggers AI clustering, and links to geographic cluster.
- `GET /api/community-voice/pulse` — Returns aggregated, anonymized civic issue metrics, trends, and category heatmaps by district.

---

## 6. AI Architecture & Privacy Safeguards

```mermaid
flowchart LR
    UserQuestion[User Terminology Query / Draft Form] --> PrivacyFilter[1. PII Stripper & Privacy Filter]
    PrivacyFilter --> CacheCheck[2. Local Rule / Knowledge Cache]
    CacheCheck -- Cache Hit --> ImmediateResponse[Fast Deterministic Response]
    CacheCheck -- Cache Miss --> LLMAdapter[3. Gemini AI Flash Adapter]
    LLMAdapter --> Guardrail[4. Non-Accusatory Safety Filter]
    Guardrail --> ClientDisplay[Display in Drawer / Banner]
```

### Privacy & Guardrails:
1. **PII Masking:** Before sending any prompt to the Gemini API, all personal names, phone numbers, and exact street addresses are stripped or replaced with anonymized tokens.
2. **Read-Only Assistance:** The AI is strictly read-only and consultative. It has zero capability to alter, fill, or overwrite any official census field.
3. **Respectful Tone Guard:** AI consistency feedback is strictly framed as constructive inquiry ("Please verify if household size includes infants") and never as an accusation of dishonesty.
4. **Deterministic Fallback:** If the external AI API is unreachable or times out, the local rule-based engine immediately provides structured terminology explanations and validation rules without blocking the user.

---

## 7. Offline & Low-Network Architecture

```mermaid
stateDiagram-v2
    [*] --> FormInput: User Enters Data
    FormInput --> LocalSave: Every Keystroke
    LocalSave --> IndexedDB: Persist Draft
    
    state NetworkCheck <<choice>>
    IndexedDB --> NetworkCheck: User Clicks "Next" or "Submit"
    
    NetworkCheck --> OnlineServer: Online (200 OK)
    NetworkCheck --> OfflineQueue: Offline / Timeout
    
    OnlineServer --> [*]: Success & Confirm
    OfflineQueue --> SyncManager: Staged in Local Queue
    SyncManager --> NetworkListener: Listen for 'online' event
    NetworkListener --> OnlineServer: Replay with Idempotency Key
```

- **IndexedDB Auto-Save:** Every field value is saved immediately to IndexedDB key `census_draft_v1`.
- **Offline Mode Detection:** `window.addEventListener('online' / 'offline')` coupled with periodic lightweight health pings to `/api/health`.
- **Sync Queue:** Pending submissions are tagged with a client-generated UUID `idempotencyKey` and stored in `pending_sync_queue`. When connectivity is restored, the queue replays requests sequentially with exponential backoff.

---

## 8. Security Architecture & Threat Model

1. **Sliding-Window Rate Limiting:**
   - Login: 5 requests per 15 minutes per IP.
   - OTP Generation: 3 requests per 10 minutes per phone number.
   - Census Submission: 10 requests per hour per authenticated session.
   - AI Assistance: 30 requests per minute per IP.
2. **Input Validation:** Every endpoint validates input strictly using Zod schemas with regex constraints, type checks, and bounded length limits.
3. **File Upload Hardening:**
   - Max file size: 5 MB.
   - Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`.
   - Magic byte header inspection (verifying real binary signatures rather than trusting client extensions).
   - Automated EXIF metadata stripping (eliminating GPS coordinates and camera serial numbers from raw image blobs unless opted-in for civic location).
   - Sandboxed file storage outside web execution roots.
4. **Error Masking:** Global API middleware catches all exceptions, logs detailed traces internally, and returns uniform `{ error: "An unexpected error occurred. Please try again." }` without exposing SQL or stack trace details.
