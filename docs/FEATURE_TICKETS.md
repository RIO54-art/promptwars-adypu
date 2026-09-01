# Implementation Feature Tickets

**Project:** CensusSaathi  
**Status:** Ready for Phase 2 Implementation  
**Prioritization Standard:**  
- **P0 (Critical / Blocker):** Core user journey, data safety, authentication, offline storage, primary forms, and accessibility.  
- **P1 (High Priority):** AI assistants, consistency engine, community voice reporting, pulse dashboard, rate limiting.  
- **P2 (Polish & Refinement):** Advanced animations, receipt PDF download, extended language dictionaries, audit views.  

---

## Sprint 1: Project Scaffolding & Core Foundations

### Ticket T-001: Full-Stack Project Scaffolding & Setup
- **Feature:** Application Scaffolding & Configuration
- **Priority:** P0
- **Dependencies:** None
- **Description:** Initialize full-stack Next.js 15 (or Vite + React + Express) with TypeScript, Tailwind CSS, Lucide icons, and core configuration (`tsconfig.json`, `tailwind.config.ts`, `next.config.ts`).
- **Acceptance Criteria:**
  1. Development server builds and starts cleanly with zero TypeScript errors.
  2. Tailwind CSS compiles with primary/surface dark and light theme tokens.
  3. Strict linting rules and path aliases (`@/*`) configured and functioning.

---

### Ticket T-002: Multilingual Infrastructure & Language Modal
- **Feature:** Multilingual Experience & Language Switcher
- **Priority:** P0
- **Dependencies:** T-001
- **Description:** Implement an i18n context provider with complete, verified dictionary files for English (`en.json`), Hindi (`hi.json`), and Marathi (`mr.json`). Build an accessible, keyboard-trappable `LanguageModal` that triggers on first load and persists user selection in `localStorage`.
- **Acceptance Criteria:**
  1. Modal opens automatically if no language is stored in `localStorage`.
  2. Language changes immediately across all UI text without page reloads.
  3. All supported languages have complete dictionary keys with zero missing placeholder tokens.
  4. Fully accessible with `aria-live` announcements and Escape key dismiss.

---

### Ticket T-003: SQLite Database Client & Schema Migrations
- **Feature:** Data Persistence Layer
- **Priority:** P0
- **Dependencies:** T-001
- **Description:** Set up SQLite database client with automated table initialization for `users`, `otp_verifications`, `census_submissions`, `household_members`, `community_reports`, and `audit_logs`.
- **Acceptance Criteria:**
  1. Database file initializes reliably on startup with foreign key constraints enabled.
  2. All tables created matching the schema specified in `TECHNICAL_ARCHITECTURE.md`.
  3. Query helper functions provide typed results with error handling.

---

## Sprint 2: Authentication, Security & 2-Step OTP

### Ticket T-004: User Authentication & Argon2 Password Security
- **Feature:** User Registration & Login Endpoints
- **Priority:** P0
- **Dependencies:** T-003
- **Description:** Build `/api/auth/register` and `/api/auth/login` handlers with Zod schema validation, Argon2/bcrypt password hashing, and anti-enumeration safeguards.
- **Acceptance Criteria:**
  1. Validates phone number format (`^[6-9]\d{9}$`) and password strength.
  2. Hashes passwords securely; never logs or stores plaintext passwords.
  3. Returns generic messages on invalid credentials to prevent phone number harvesting.

---

### Ticket T-005: 2-Step OTP Verification Engine
- **Feature:** 2-Step Verification Workflow
- **Priority:** P0
- **Dependencies:** T-004
- **Description:** Implement `/api/auth/otp-request` and `/api/auth/otp-verify` with 5-minute single-use expiry, 3-attempt throttling, 60s resend cooldown, and rate limiting.
- **Acceptance Criteria:**
  1. OTPs are cryptographically generated and stored as hashed values.
  2. Token expires after 300 seconds and is invalidated immediately on first successful use.
  3. Three failed attempts immediately invalidate the token.
  4. Returns `HttpOnly`, `Secure` JWT session cookie upon valid OTP clearance.

---

### Ticket T-006: Tiered Rate Limiting & Input Validation Layer
- **Feature:** Security Hardening Middleware
- **Priority:** P0
- **Dependencies:** T-004, T-005
- **Description:** Implement in-memory sliding-window rate limiting middleware for auth, OTP, AI, and submission endpoints. Create centralized Zod validation error formatter.
- **Acceptance Criteria:**
  1. Exceeding limits returns HTTP 429 with appropriate `Retry-After` headers.
  2. Invalid payloads return HTTP 400 with sanitized validation messages.
  3. Global error handler masks internal database errors from client responses.

---

## Sprint 3: Guided Census Workflow & Offline Resilience

### Ticket T-007: Offline Storage Adapter & Sync Queue
- **Feature:** Offline & Low-Network Engine
- **Priority:** P0
- **Dependencies:** T-001
- **Description:** Build IndexedDB storage wrapper (`indexedDb.ts`) and background sync queue (`syncQueue.ts`) with `useNetworkStatus` hook and floating `OfflineBanner` indicator.
- **Acceptance Criteria:**
  1. Changes in census forms auto-save to IndexedDB on every keystroke.
  2. Form draft seamlessly restores after page refresh or simulated browser restart.
  3. `OfflineBanner` alerts user when network drops and displays sync progress upon reconnection.
  4. Submissions created offline are queued and replayed idempotently with unique UUID keys.

---

### Ticket T-008: Multi-Step Guided Census Form
- **Feature:** Census Form Wizard
- **Priority:** P0
- **Dependencies:** T-002, T-007
- **Description:** Create multi-step wizard:
  - Step 1: Dwelling & Location (State, District, Village, Dwelling type, Water, Power)
  - Step 2: Household Size & Head Details
  - Step 3: Household Members Roster (Dynamic member cards: Name, Age, Gender, Education, Occupation)
  - Step 4: Consistency & Verification
- **Acceptance Criteria:**
  1. Smooth step navigation with validation gates at each transition.
  2. Dynamic member roster supports adding, editing, and removing members.
  3. Form inputs use accessible labels, touch targets >= 48px, and keyboard navigation.

---

### Ticket T-009: AI Census Guide (Question Explainer)
- **Feature:** AI Terminology Explainer
- **Priority:** P1
- **Dependencies:** T-008
- **Description:** Build `AIGuideDrawer` and `/api/ai/explain` endpoint powered by Gemini API (with deterministic offline rule fallback) to explain complex census terminology in English, Hindi, and Marathi.
- **Acceptance Criteria:**
  1. Plain-language, culturally relevant explanations provided in the user's selected language.
  2. Read-only consultative behavior: never alters or modifies user form inputs.
  3. Deterministic local knowledge fallback activates if AI endpoint is offline or times out.

---

### Ticket T-010: Accuracy Assistant & Consistency Review Engine
- **Feature:** Census Demographic Consistency Checker
- **Priority:** P1
- **Dependencies:** T-008
- **Description:** Implement rule-based and AI-powered demographic consistency analyzer (`/api/census/validate`) checking for age-education discrepancies, household size mismatches, and marital status anomalies.
- **Acceptance Criteria:**
  1. Flags anomalies with respectful, non-accusatory suggestions ("Please review this answer").
  2. Never accuses users of lying or falsifying data.
  3. Does not block submission if user explicitly re-confirms unusual legitimate edge cases.

---

### Ticket T-011: Submission Cryptographic Verification & Digital Receipt
- **Feature:** Submission Finalization & Receipt
- **Priority:** P0
- **Dependencies:** T-008, T-010
- **Description:** Implement `/api/census/submit` and `/census/receipt/:referenceCode` generating SHA-256 integrity hash, unique tracking reference (e.g. `CS-2026-X8B9`), and printable summary receipt.
- **Acceptance Criteria:**
  1. Saves household and member records atomically in SQLite.
  2. Generates immutable SHA-256 hash stored with record.
  3. Displays clean, printable confirmation receipt with reference code and QR summary.

---

## Sprint 4: Community Voice & Community Pulse

### Ticket T-012: Community Voice Problem Reporting Form
- **Feature:** Civic Issue Reporting
- **Priority:** P1
- **Dependencies:** T-002, T-007
- **Description:** Create `/community-voice` form allowing citizens to report local civic issues (Roads, Water, Sanitation, Streetlights, Power, Infrastructure) with location, title, and description.
- **Acceptance Criteria:**
  1. Validates inputs strictly with Zod schemas.
  2. Supports optional location selection/tagging.
  3. Integrates with offline draft saving.

---

### Ticket T-013: Secure Photo Upload & EXIF Sanitization
- **Feature:** Photo Evidence Upload
- **Priority:** P1
- **Dependencies:** T-012
- **Description:** Build `/api/community-voice/upload` endpoint and `SecureUpload` component with 5MB limit, magic-byte MIME validation, and EXIF metadata stripping.
- **Acceptance Criteria:**
  1. Rejects non-image files and spoofed extensions using binary signature inspection.
  2. Strips EXIF metadata before saving to sandboxed directory with randomized UUID filename.
  3. Shows accessible thumbnail preview with file size indicator.

---

### Ticket T-014: AI Report Categorization & Duplicate Clustering
- **Feature:** AI Issue Categorization & Deduplication
- **Priority:** P1
- **Dependencies:** T-012, T-013
- **Description:** Implement `/api/ai/classify-report` to classify issue categories, assign severity scores, and detect duplicate complaints in the same locality.
- **Acceptance Criteria:**
  1. Predicts accurate civic category from unstructured text description.
  2. Clusters semantically similar reports in the same ward/locality.
  3. Never makes false promises of government intervention; transparently displays report counts.

---

### Ticket T-015: Community Pulse Dashboard & Visual Analytics
- **Feature:** Aggregated Civic Insights Dashboard
- **Priority:** P1
- **Dependencies:** T-014
- **Description:** Build `/community-voice/pulse` dashboard displaying aggregated issue counts, category distribution charts, recent anonymized reports, and civic status badges.
- **Acceptance Criteria:**
  1. Completely preserves citizen privacy: zero reporter names or phone numbers displayed.
  2. Displays real-time aggregated metrics and category breakdown.
  3. Filterable by category, ward, and status.

---

## Sprint 5: UI Polish, Navigation & Judge Experience

### Ticket T-016: Animated Floating Oval Navigation & Responsive Shell
- **Feature:** Original Civic Visual Shell
- **Priority:** P1
- **Dependencies:** T-001, T-002
- **Description:** Create floating oval navigation bar with glassmorphic depth, smooth transitions, brand tricolor accent, language trigger, and mobile bottom bar.
- **Acceptance Criteria:**
  1. Sticky, floating pill design centered on desktop viewports.
  2. Adaptive mobile bottom navigation bar with 48px touch targets.
  3. Smooth hover and active route indicator animations conforming to `prefers-reduced-motion`.

---

### Ticket T-017: End-to-End Judge Walkthrough & Demo Sandbox
- **Feature:** Judge Testability & Showcase Tour
- **Priority:** P1
- **Dependencies:** T-001 through T-016
- **Description:** Provide an interactive demo mode / guided tour for hackathon judges allowing 1-click exploration of all 11 evaluation milestones (Language switch -> Understand -> 2-Step Auth -> Guided Form -> AI Guide -> Consistency Review -> Offline Sync -> Community Voice -> AI Deduplication -> Community Pulse -> Digital Receipt).
- **Acceptance Criteria:**
  1. Seamless judge flow testable within 3 minutes without manual setup friction.
  2. Clear visual cues demonstrating real offline resilience and AI reasoning.
  3. Complete documentation and test instructions provided in `README.md`.
