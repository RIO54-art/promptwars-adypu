# Production Page & Capability Audit

**Project:** CensusSaathi (PromptWars ADYPU Hackathon)  
**Repository:** `c:\Users\Anup\promptwars-adypu`  
**Audit Date:** September 1, 2026  
**Auditor:** Senior Full-Stack Engineer, Security Engineer, Accessibility Specialist & AI Architect  

---

## Audit Overview & Baseline Evidence

- **Repository Root:** `c:\Users\Anup\promptwars-adypu`
- **Git Commit:** `3c08e75bb7594b77881480ba35602d9b511247e5` (Initial commit from `https://github.com/RIO54-art/promptwars-adypu.git`)
- **Files Present:** `.git/`, `README.md` (3 lines: `# promptwars-adypu\nPromptWars ADYPU Hackathon Project\n`)
- **Runtime Environment:** 
  - Host OS: Windows 11 with PowerShell & WSL2 (Ubuntu Linux)
  - Installed Toolchains: Node.js `v22.22.1`, npm `9.2.0`, Python `3.14.4` (in WSL environment); `winget`, `tar`, `git` available natively.
- **Current Application State:** The repository is currently a bare initialization repository. No code, framework scaffolding, backend servers, routing, database models, authentication routines, or UI components exist yet.

---

## Comprehensive Capability & Page Audit Table

| Category | Page or state | Status | Evidence | Applicability reason | Required action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Language Experience** | Language Selection Dialog / Modal | APPLICABLE_MISSING | No frontend files exist in repository (`c:\Users\Anup\promptwars-adypu`). Only `README.md` found. | First interaction point required by PRD to allow citizens to select their preferred language before entering Census flow. | Implement an accessible, keyboard-trappable language selection modal supporting verified languages (English, Hindi, Marathi, etc.) with persistent preference storage in `localStorage` and dynamic UI translation context. |
| **Language Experience** | Multilingual Content & Translation Dictionary | APPLICABLE_MISSING | No `locales/`, `i18n.js`, or JSON translation dictionaries exist. | Mandatory for non-English speakers across Indian states to understand Census terminology. | Create structured i18n translation tables for UI keys, question glossaries, help tooltips, and validation feedback. Avoid machine-translated placeholders. |
| **Onboarding & Education** | Census Understanding / Why It Matters Page | APPLICABLE_MISSING | No route `/understand` or educational components found. | Citizens need clear, transparent context on why Census data is collected, how it empowers public policy, and how privacy is preserved. | Build a visual, interactive onboarding overview explaining Census purpose, civic benefits, and privacy guarantees with accessible infographics. |
| **Authentication & Trust** | User Registration & Verification | APPLICABLE_MISSING | No auth endpoints, controllers, or database schemas exist in repository. | Citizens and field enumerators need verified, secure accounts to submit, draft, and track submissions safely. | Build registration form with input validation (Zod schema), password hashing (Argon2/bcrypt), and account creation endpoints. |
| **Authentication & Trust** | 2-Step Verification (OTP Screen) | APPLICABLE_MISSING | No OTP verification service, database table, or UI route exists. | Prevents fake account creation and unauthorized access. Provides the second verification factor. | Implement a secure 2-step verification flow with single-use OTPs, expiration timestamps (5 mins), 3-attempt limits, 60s resend cooldown, and rate limiting. |
| **Authentication & Trust** | Login & Session Management | APPLICABLE_MISSING | No session store, JWT logic, or login UI exists. | Authenticated users need secure session resumption and access control. | Implement login with rate-limited endpoints, HTTP-only secure cookies / signed JWT tokens, and session expiry handling. |
| **Identity & Household** | Identity Verification Separation | APPLICABLE_MISSING | No identity verification boundary defined in code. | Core product principle: Identity Verification must NEVER be conflated with or claimed as Household Verification. | Architect distinct verification stages: Account Identity Verification (citizen authentication) vs. Household Composition Verification (address/household members review). |
| **Identity & Household** | Aadhaar Integration Boundary | NOT_APPLICABLE | No official UIDAI/government API credentials, SDKs, or authorized gateway access exist in repository. | UIDAI integration requires official statutory clearance and licensed AUA/KUA gateway. Inventing fake Aadhaar APIs or collecting Aadhaar numbers violates security & legal standards. | Maintain strict architectural boundary: do NOT collect Aadhaar numbers or fake Aadhaar verification. Include pluggable identity provider interface for future statutory integration. |
| **Guided Census Form** | Household Information Step | APPLICABLE_MISSING | No form components or data schemas exist. | Essential core data collection step for household size, housing type, amenities, and location. | Create multi-step guided wizard with step progress indicator, field-level validation, and auto-save. |
| **Guided Census Form** | Household Members Step | APPLICABLE_MISSING | No member collection components exist. | Collects demographic information for each household member with age, gender, education, occupation, and relationship to head. | Build dynamic member list manager with individual member forms, relationship validation, and aggregate counts. |
| **Guided Census Form** | AI Census Guide (Terminology & Question Explainer) | APPLICABLE_MISSING | No AI endpoints or explainer UI components exist. | Citizens often struggle with complex census terminology (e.g., "pucca vs. kutcha house", "economic activity", "tenure status"). | Build an accessible AI drawer/tooltip that delivers plain-language explanations and cultural context for every census question without altering form inputs. |
| **Guided Census Form** | Accuracy Assistant (Consistency Review) | APPLICABLE_MISSING | No consistency engine or validation review screen exists. | Flags accidental inconsistencies (e.g., household size < children count; infant having tertiary education) respectfully. | Implement client-side and server-side rule-based + AI consistency checking with a respectful "Review your answers" dialog. |
| **Guided Census Form** | Verification & Final Confirmation Page | APPLICABLE_MISSING | No summary/confirmation screen exists. | Allows users to review all household and member data before generating irreversible submission hash. | Build summary review page with data minimization review, digital acknowledgement signature, and submission trigger. |
| **Guided Census Form** | Submission Receipt & Tracking Page | APPLICABLE_MISSING | No receipt generator or reference lookup page exists. | Provides proof of participation with unique anonymized submission reference code. | Build receipt generator with printable/downloadable summary and QR/reference code verification. |
| **Low-Network & Offline** | Offline Detection & Status Indicator | APPLICABLE_MISSING | No `navigator.onLine` listeners or offline banner components exist. | Core requirement for Indian rural and intermittent urban connectivity scenarios. | Implement `useNetworkStatus` hook with an accessible offline notification banner, background sync queue, and connection health ping. |
| **Low-Network & Offline** | Local Draft Storage (IndexedDB/LocalStorage) | APPLICABLE_MISSING | No client-side storage persistence code exists. | Prevents loss of multi-page census form data when connectivity drops midway. | Build an offline-first storage adapter using IndexedDB to safely persist form drafts and pending community reports locally. |
| **Low-Network & Offline** | Background Sync & Retry Queue | APPLICABLE_MISSING | No sync workers or queue managers exist. | Transmits pending submissions and reports when connectivity is restored without duplicate submissions. | Build an idempotent sync engine that replays queued submissions with exponential backoff and explicit user feedback. |
| **Community Voice** | Problem Reporting Form (Category, Description, Location) | APPLICABLE_MISSING | No `/community-voice` routes, forms, or APIs exist. | Empowers citizens to report local infrastructure issues (roads, sanitation, water, power) alongside census demographic context. | Create a multi-category report creation form with input sanitization, geolocation tagging (optional/permission-based), and character limits. |
| **Community Voice** | Secure Photo Upload & Validation | APPLICABLE_MISSING | No file upload endpoints or storage handlers exist. | Enables visual proof for infrastructure reports while guarding against malicious files or EXIF PII leaks. | Implement secure file upload handler with magic-byte MIME validation, size limits (max 5MB), image compression, EXIF stripping, and sandboxed storage. |
| **Community Voice** | AI Report Classification & Duplicate Detection | APPLICABLE_MISSING | No AI classification models or clustering endpoints exist. | Aggregates repeated neighborhood complaints and categorizes unstructured text. | Build AI service to classify report categories, extract key issue entities, compute text embeddings, and detect semantic duplicates within geographic radius. |
| **Community Voice** | Community Pulse Dashboard (Aggregated Insights) | APPLICABLE_MISSING | No dashboard or aggregation queries exist. | Presents civic trend insights and heatmaps without exposing personal reporter identities. | Create a privacy-preserving aggregate dashboard showing issue categories, report volume clusters, status badges, and neighborhood trends. |
| **Security & Operations** | Rate Limiting Engine | APPLICABLE_MISSING | No rate limiting middleware exists. | Protects endpoints against brute-force attacks, OTP abuse, and denial-of-service. | Implement tiered in-memory / Redis-ready rate limiters for auth, OTP, submission, and AI endpoints. |
| **Security & Operations** | Input Validation & Sanitization Layer | APPLICABLE_MISSING | No validation schemas exist. | Prevents injection attacks (SQLi, XSS, NoSQLi) and malformed payloads. | Create comprehensive Zod validation schemas for all incoming HTTP request bodies, params, and query strings. |
| **Security & Operations** | Error Handling & Safe Error Masking | APPLICABLE_MISSING | No global error handler exists. | Prevents leaking stack traces, database schema details, or system paths to end users. | Build centralized error handler returning standardized, sanitized JSON errors to clients while logging full traces server-side. |
| **Security & Operations** | Audit Logging & PII Protection | APPLICABLE_MISSING | No audit logging mechanism exists. | Ensures traceability for sensitive actions while keeping PII out of plain log files. | Implement structured audit logging with automatic PII masking (masking phone, email, names) and tamper-evident event records. |
| **UX System States** | Global Loading State & Skeleton Loaders | APPLICABLE_MISSING | No UI skeleton components exist. | Communicates async activity during network latency or AI inference. | Create accessible skeleton loaders and spinner components with `aria-busy` and `aria-live`. |
| **UX System States** | Empty State Views | APPLICABLE_MISSING | No empty state components exist. | Guides users when no community reports or pending submissions are available. | Build informative empty state components with clear call-to-action triggers. |
| **UX System States** | Error Boundary & 404 / 403 / 500 Pages | APPLICABLE_MISSING | No error boundary or fallback error pages exist. | Gracefully handles unhandled exceptions and unauthorized access. | Implement React Error Boundaries and styled 404, 403, and 500 error viewports. |
| **UX System States** | Session Expired Modal | APPLICABLE_MISSING | No session timeout handlers exist. | Alerts users when their security token has expired and provides clean re-authentication without losing draft work. | Implement session monitor with re-auth modal preserving active form draft. |
| **Navigation & Visuals** | Responsive Shell & Animated Oval Navigation | APPLICABLE_MISSING | No shell, header, or nav component exists. | Delivers a modern, intuitive, accessible navigation experience across mobile and desktop. | Build an original responsive layout with sticky floating oval navigation bar, smooth transitions, and mobile bottom bar. |
| **Compliance & Legal** | Legal, Privacy & Civic Disclaimers | BLOCKED_BY_MISSING_INFORMATION | No legal documents or organizational metadata exist. | Explains hackathon context, civic data policies, and lack of statutory authority without making false claims. | Formulate transparent civic disclaimers explicitly clarifying project scope as a hackathon prototype, noting missing statutory entity information. |

---

## Audit Conclusions

1. **Clean Slate Baseline:** The repository contains zero legacy code or conflicting dependencies, giving us complete architectural freedom to implement a clean, production-grade Next.js/React full-stack architecture with zero technical debt.
2. **Key Architectural Focus Areas:**
   - Multilingual accessibility with instant client-side switching.
   - Offline-first IndexedDB persistence with resilient sync queues.
   - 2-factor OTP security model with strict rate-limiting and zero fake credentials.
   - Safe, non-intrusive AI assisting with terminology and validation checks.
   - Privacy-first Community Voice problem reporting with server-side file sanitization and semantic clustering.
