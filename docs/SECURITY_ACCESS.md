# SECURITY & ACCESS SPECIFICATION — CENSUSSAATHI

> **Document Version:** 1.0.0  
> **Target Platform:** CensusSaathi (PromptWars × ADYPU Hackathon)  
> **Status:** Production / Approved

---

## 1. Authentication & Session Security

CensusSaathi uses a 2-step verification system based on mobile number and single-use 6-digit OTPs.

- **Primary Auth Mode:** Mobile OTP verification with fallback to bcrypt-hashed password authentication.
- **OTP Generation & Lifetime:**
  - Cryptographically secure 6-digit numeric OTP generation (`crypto.getRandomValues`).
  - 5-minute strict expiration window per issued OTP.
  - Single-use policy: OTP tokens are invalidated immediately upon successful verification or max failed attempts.
- **Password Security:**
  - Hashing using `bcryptjs` with salt rounds set to 10+.
- **Session Tokens:**
  - Signed JSON Web Tokens (JWT) / encrypted state payload via `jose` library.
  - HTTP-only, Secure, SameSite=Strict cookie storage for authentication state.

---

## 2. Rate Limiting Architecture

To prevent brute force, credential stuffing, and Denial of Service (DoS), CensusSaathi implements configurable sliding-window rate limiting.

### Endpoint Limits
- **OTP Request (`/api/auth/otp-request`):**
  - Limit: Max 3 requests per 5 minutes per IP / phone number.
  - Cooldown: 60 seconds mandatory between consecutive requests.
- **OTP Verification (`/api/auth/otp-verify`):**
  - Limit: Max 5 failed attempts per OTP code window.
  - Exceeding limit invalidates the active OTP code immediately.
- **Login / Register (`/api/auth/login`, `/api/auth/register`):**
  - Limit: 5 requests per 15-minute window per IP.
  - Backoff: Exponential penalty delay on consecutive failures. No permanent account locks.
- **Public Endpoints (`/api/ai/*`, `/api/community-voice/*`):**
  - Moderate limit: 30 requests per minute per IP.

### Configuration
All rate-limiting thresholds are centrally stored in `src/lib/security/rateLimit.ts` and environment variables. Hardcoded thresholds scattered across code are strictly prohibited.

---

## 3. Input Validation & Schema Enforcement

- Every incoming payload at the API boundary is validated using strict **Zod** schemas (`src/lib/validation/schemas.ts`).
- **Validation Criteria:**
  - Type checking (string, number, array, boolean).
  - String length bounds (min/max).
  - Format verification (Regex for phone numbers, postal codes, dates).
  - Enum value matching for dropdown options.
- **Boundary Enforcement:** Frontend validation is provided for user UX, but server-side Zod validation is mandatory and authoritative. Invalid payloads return `400 Bad Request` with structured error descriptions.

---

## 4. User Roles & Data Access Rules

| Role | Permissions | Access Boundary |
|---|---|---|
| **Anonymous Citizen** | Read public pages, run AI explanations, fill offline census draft, register | Local storage / public APIs |
| **Verified Citizen** | Submit census form, receive cryptographic receipt, report community issues | Own household census data & community reports |
| **District Administrator / Auditor** | View aggregated Community Pulse heatmaps, view anonymized cluster stats | Anonymized aggregated data only |

### Data Access Boundaries
- **Household Data Privacy:** Census responses are linked only to an anonymized Household GUID and cryptographic SHA-256 receipt hash.
- **Community Voice Anonymity:** Photo uploads have EXIF device metadata automatically stripped on upload. Citizen names/numbers are never exposed on public pulse maps.

---

## 5. File Upload Security

- **Allowed File Types:** Image formats strictly checked via binary MIME inspection (`image/jpeg`, `image/png`, `image/webp`). Extension-only validation is rejected.
- **Max File Size:** 5 MB limit per photo upload.
- **Content Inspection:** File buffer inspected before saving to memory/disk. Executable extensions (`.exe`, `.php`, `.js`, `.sh`, `.html`) are rejected.
- **Storage:** Uploaded files stored in isolated storage (`/public/uploads` or temporary blob store) with non-executable permissions.

---

## 6. Secrets & Environment Management

- **Zero Hardcoded Secrets:** No secrets, API keys, tokens, or credentials allowed in client bundles or public code.
- **Environment Variables:** All operational keys (`JWT_SECRET`, `AI_API_KEY`) loaded strictly via `process.env`.
- **Git Hygiene:** `.env`, `.env.local`, `node_modules`, and build caches included in `.gitignore`.

---

## 7. Error Handling & Leakage Prevention

- Stack traces, internal file paths, raw SQL/database error logs, and framework tracebacks are trapped server-side.
- Client responses contain safe, sanitized messages (e.g. `"Invalid verification code"`, `"Rate limit exceeded. Please try again in 60 seconds."`).
