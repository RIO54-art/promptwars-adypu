# CensusSaathi (जनगणना साथी)

> **Official Civic Innovation Hackathon Prototype — PromptWars ADYPU 2026**  
> *Empowering Every Citizen, Hearing Every Community.*

---

## 🌟 Overview & Purpose

**CensusSaathi** is an accessible, offline-first, multilingual civic companion engineered to transform national census participation and neighborhood empowerment. It solves real-world demographic friction points through:

1. **Multilingual Inclusion:** Instant switching across **English**, **Hindi (हिन्दी)**, and **Marathi (मराठी)** with complete, human-verified terminology.
2. **AI Census Terminology Guide:** Contextual, on-demand plain-language explanations of complex questions and classifications (Pucca vs. Kutcha houses, Head of Household, Primary Occupation).
3. **Demographic Accuracy Assistant:** Respectful, non-accusatory consistency checks that prevent accidental errors (e.g. member count mismatches, infant educational degree anomalies) before submission.
4. **Offline-First Resilience:** Seamless form filling with zero mobile network. IndexedDB automatically persists every keystroke locally, and an idempotent background sync queue transmits data upon reconnection.
5. **Community Voice & Community Pulse:** Allows citizens to report local civic issues (Roads, Water, Sanitation, Streetlights, Power, Infrastructure) with photo attachments, automated EXIF privacy sanitization, and AI duplicate clustering into anonymized neighborhood heatmaps.
6. **2-Step Security & Trust Layer:** Single-use OTPs with 5-minute expiry, 3-attempt throttling, 60s cooldowns, Argon2/scrypt password hashing, and SHA-256 cryptographic submission receipts.

---

## 🚀 Quick Start & Local Execution

### Prerequisites
- Node.js `v18+` or `v20+` or `v22+`
- npm `9+`

### Installation & Launch

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Open browser at:
http://localhost:3000
```

### Production Build & Linting

```bash
# Build optimized production bundle
npm run build

# Run linting checks
npm run lint
```

---

## 🧭 Judge & Evaluator 11-Step Interactive Showcase Tour

To experience the complete product journey in under 3 minutes:

1. **Language Experience:** Open `http://localhost:3000`. The Language Modal auto-triggers on first load. Switch to **हिन्दी** or **मराठी** and observe instant UI localization across all headers, buttons, and badges.
2. **Civic Understanding:** Visit `/understand` to explore why Census data shapes local schools, hospitals, and democratic representation.
3. **2-Step Secure Authentication:** Navigate to `/auth/login` or `/auth/register`. Enter your phone number and observe the rate-limited, single-use 6-digit OTP verification screen.
4. **Guided Census Experience:** Go to `/census`. Experience the 4-step wizard (Dwelling & Location, Household Roster, Member Demographics, Consistency Review).
5. **AI Census Terminology Guide:** In Step 1 or Step 2, click *"Explain Pucca vs Kutcha"* or click the top-right **AI Census Guide** button to receive plain-language explanations in your active language.
6. **Accuracy Assistant & Consistency Checking:** In Step 2, set Total Members = 3, but in Step 3 add only 1 member. Navigate to Step 4 to see the Accuracy Assistant highlight the discrepancy constructively.
7. **Offline-First Resilience:** Disconnect your internet (or toggle Offline mode in DevTools Network tab). Type in form fields, refresh the page, and observe that all draft inputs are safely preserved in IndexedDB.
8. **Cryptographic Receipt:** Complete Step 4 and submit to receive an anonymized reference code (e.g. `CS-2026-X8B9`) and SHA-256 integrity hash.
9. **Community Voice Reporting:** Click *"Report an Issue"* or go to `/community-voice`. Choose a category (e.g. `Water Supply`), enter a description, and upload a sample photo. Notice the EXIF privacy badge.
10. **AI Issue Classification & Duplicate Detection:** Notice how the AI classifies severity and clusters similar neighborhood complaints.
11. **Community Pulse Dashboard:** Navigate to `/community-voice/pulse` to view live aggregated charts, category distribution bars, and recent anonymized civic complaints.

---

## 🛡️ Security, Privacy & Ethical Guardrails

- **NO Fake Aadhaar / Government APIs:** No simulation of unauthorized statutory biometric endpoints or fake UIDAI gateways.
- **NO Aadhaar Number Collection:** Zero collection, storage, or processing of government identity card scans or Aadhaar numbers.
- **Identity vs. Household Separation:** Verifying an account holder's identity is strictly decoupled from proving household membership.
- **Privacy Minimization:** EXIF device/camera metadata is stripped from all photo uploads; Community Pulse never publishes citizen names or contact numbers.
- **Respectful AI Guidance:** AI consistency feedback is strictly framed as constructive inquiry ("Please verify this detail") and never as an accusation of dishonesty.

---

## 📁 Repository Architecture & Documentation

- [`docs/PRODUCTION_PAGE_AUDIT.md`](./docs/PRODUCTION_PAGE_AUDIT.md) — 30-point page and capability audit table with file-level evidence and required actions.
- [`docs/PRD.md`](./docs/PRD.md) — Complete Product Requirements Document detailing problem statement, user personas, MVP scope, and user flows.
- [`docs/TECHNICAL_ARCHITECTURE.md`](./docs/TECHNICAL_ARCHITECTURE.md) — Tech stack, SQLite database schema, API route specifications, and offline sync diagrams.
- [`docs/SECURITY_AND_ACCESS.md`](./docs/SECURITY_AND_ACCESS.md) — Authentication, 2-step OTP verification, sliding-window rate limiting, and OWASP threat mitigations.
- [`docs/FRONTEND_SPECIFICATION.md`](./docs/FRONTEND_SPECIFICATION.md) — Design system tokens, floating oval navbar spec, typography, and WCAG AA accessibility rules.
- [`docs/FEATURE_TICKETS.md`](./docs/FEATURE_TICKETS.md) — 17 prioritized sprint feature tickets with acceptance criteria and dependencies.

---

## 👥 Authors & Acknowledgments

- **Hackathon:** PromptWars ADYPU 2026
- **Architecture & Engineering:** Senior Full-Stack, Security, Accessibility & AI Systems Lead
