# Security & Access Control Specification

**Project:** CensusSaathi  
**Author:** Principal Security Engineer & Systems Auditor  
**Document Version:** 1.0.0  

---

## 1. Authentication & Session Management

### 1.1 Credential Storage & Password Policy
- **Hashing Algorithm:** Passwords are never stored in plaintext. Passwords are salted and hashed using **Argon2id** (memory cost: 64MB, time cost: 3 iterations, parallelism: 4) or bcrypt (work factor: 12).
- **Password Constraints:**
  - Minimum 8 characters, maximum 64 characters.
  - Requires at least one uppercase letter, one lowercase letter, one numeric digit, and one special character.
- **Session Tokens:**
  - Authenticated sessions issue signed JSON Web Tokens (JWT) using the `HS256` or `EdDSA` algorithm.
  - Stored in `HttpOnly`, `Secure`, `SameSite=Strict` cookies with a 2-hour sliding lifetime to prevent client-side JavaScript access and mitigate XSS attacks.

---

## 2. Two-Step Verification (OTP Layer)

```mermaid
sequenceDiagram
    autonumber
    actor User as Citizen / User
    participant Client as Web App (Client)
    participant RateLimiter as Rate Limiter Guard
    participant Server as Auth Server
    participant OTPStore as SQLite OTP Store

    User->>Client: Request 2-Step OTP
    Client->>RateLimiter: POST /api/auth/otp-request { phone }
    RateLimiter-->>Client: 429 Too Many Requests (if exceeded)
    RateLimiter->>Server: Forward Valid Request
    Server->>Server: Generate Cryptographically Secure 6-Digit Code
    Server->>OTPStore: Store OTP Hash, 5m Expiry, 3 Attempts Max
    Server-->>Client: 200 OK (OTP Dispatched / Mock Gateway)
    
    User->>Client: Enter 6-Digit OTP
    Client->>Server: POST /api/auth/otp-verify { phone, code }
    Server->>OTPStore: Lookup Active Record & Decrement Attempts
    alt OTP Valid & Not Expired
        Server->>OTPStore: Mark is_consumed = 1
        Server-->>Client: 200 OK + Issue Session Token
    else Incorrect Code (Attempts Left > 0)
        Server-->>Client: 400 Bad Request ("Invalid code. X attempts remaining.")
    else Expired or 0 Attempts Left
        Server->>OTPStore: Invalidate Record
        Server-->>Client: 403 Forbidden ("Code expired or max attempts exceeded.")
    end
```

### 2.1 OTP Constraints & Defense-in-Depth
- **Single-Use Invalidation:** Upon successful verification, `is_consumed` is set to `1` and the record is rendered permanently invalid.
- **Strict Time Window:** OTPs expire exactly 300 seconds (5 minutes) after creation.
- **Attempt Throttling:** Maximum 3 verification attempts per OTP generation. If 3 failed attempts occur, the token is destroyed immediately.
- **Resend Cooldown:** Citizens must wait at least 60 seconds before requesting a new OTP.
- **Anti-Enumeration Responses:** Registration and password reset endpoints return generic messages ("If an account exists with this number, a verification code has been dispatched") to prevent phone number harvesting.
- **No Hard-Coded Codes:** No bypass backdoors or static mock OTPs exist in production code paths.

---

## 3. Roles, Permissions & Authorization Matrix

| Role | Scope & Description | Allowed Operations | Forbidden Operations |
| :--- | :--- | :--- | :--- |
| **Anonymous (Guest)** | Public visitor exploring the site | View landing page, read "Understand the Census" educational materials, test AI question explainer in demo sandbox, view public Community Pulse aggregate metrics. | Cannot submit official census forms, cannot view user profiles, cannot upload community reports. |
| **Verified Citizen** | Authenticated user with verified phone number | Submit & draft own household census form, review consistency alerts, view own submission receipts, submit community voice reports with photo evidence, upvote neighborhood issues. | Cannot view or modify census submissions of other households (IDOR protection), cannot delete or censor other users' community reports. |
| **Field Enumerator** | Authorized field volunteer assisting households | Create, draft, and submit census forms on behalf of surveyed households with explicit consent acknowledgement, offline queue submission. | Cannot access raw database tables, cannot alter submitted cryptographic hashes, cannot view aggregated reports outside their ward. |
| **Community Moderator** | Civic administrator reviewing local reports | Review reported community issues, merge duplicate clusters, mark civic issues as "Aggregated" or "Acknowledged". | Cannot view citizen identity records or link community reports to individual household census records. |

### 3.1 IDOR (Insecure Direct Object References) Prevention
- Every access to `/api/census/draft` or `/api/census/receipt/:referenceCode` strictly verifies that `session.userId === record.userId` or uses a non-guessable, cryptographically random reference token with zero sequential integer IDs.

---

## 4. Multi-Tiered Rate Limiting

| Endpoint Pattern | IP Limit | Account / Identifier Limit | Window | Action on Violation |
| :--- | :--- | :--- | :--- | :--- |
| `POST /api/auth/login` | 10 req | 5 failed attempts per phone | 15 mins | 429 Too Many Requests + 15 min exponential cooldown |
| `POST /api/auth/otp-request` | 5 req | 3 requests per phone | 10 mins | 429 with `Retry-After` header |
| `POST /api/auth/otp-verify` | 15 req | 3 attempts per OTP token | 5 mins | Token invalidated upon 3rd failure |
| `POST /api/census/*` | 60 req | 10 submissions per user | 1 hour | Temporary throttling |
| `POST /api/ai/*` | 30 req | 20 requests per user | 1 min | 429 with fallback to local rule explanations |
| `POST /api/community-voice/upload` | 10 req | 5 uploads per user | 10 mins | File upload rejection |
| Public Read Endpoints | 120 req | N/A | 1 min | IP throttling |

---

## 5. Strict Input Validation (Zod Schemas)

Every API route and frontend form is protected by strict Zod schema validation:
- **String Length Limits:** Names (2-100 chars), Descriptions (10-1000 chars), Addresses (5-200 chars).
- **Numeric Ranges:** Age (0-125), Household Count (1-30), Severity (0.0-1.0).
- **Enumerations:** Whitelisted values for `dwelling_type`, `gender`, `marital_status`, `category`.
- **Regex Restrictions:**
  - Phone: `^[6-9]\d{9}$` (standard 10-digit Indian mobile format).
  - PIN Code: `^[1-9][0-9]{5}$` (standard 6-digit Indian postal code).
- **Rejection Policy:** Requests containing unknown fields or malformed data types are rejected immediately with HTTP 400 and clean, non-leaking validation error messages.

---

## 6. Secrets & Environment Configuration

### 6.1 Secret Storage Rules
- All sensitive credentials (JWT secret keys, database encryption keys, Gemini API keys) are loaded exclusively via environment variables (`.env.local`).
- No secrets, API keys, or private tokens are committed to source control.
- `.gitignore` explicitly includes `.env`, `.env.local`, `.env.*.local`, and build artifacts.
- Client-facing environment variables are strictly limited to non-sensitive public configuration prefixed with `NEXT_PUBLIC_`.

---

## 7. File Upload Hardening & Storage

1. **Size Limit:** Strict 5 MB maximum upload limit enforced both at client and server request parsing layers.
2. **MIME Type & Magic Byte Verification:**
   - File extension alone is never trusted.
   - Server reads the initial file buffer bytes to verify true magic signatures:
     - JPEG: `FF D8 FF`
     - PNG: `89 50 4E 47 0D 0A 1A 0A`
     - WebP: `52 49 46 46 ... 57 45 42 50`
3. **EXIF Metadata Stripping:** Raw uploaded images are re-encoded through canvas / image processing pipelines to strip camera serial numbers, personal device metadata, and precise geolocation EXIF tags before saving to disk.
4. **Isolated Storage:** Files are stored with randomized UUID filenames (e.g. `report-e8a319f0.webp`) in an isolated public upload folder without executable permissions.

---

## 8. Data Minimization & PII Boundary

- **Identity Verification vs. Household Verification:** The system strictly separates account credentials from household census records. Verifying an account provides zero presumption of household membership.
- **No Aadhaar Collection:** The application does NOT collect, store, or process Aadhaar numbers, Aadhaar OTPs, or government identity scans.
- **Community Voice Anonymity:** When displaying civic reports on the public Community Pulse dashboard, reporter names and phone numbers are omitted entirely. Only aggregated categories, timestamps, and general ward locations are rendered.
- **Safe AI Prompts:** No PII is sent to external AI models. Terminology questions and consistency checks are processed either locally or with scrubbed demographic tokens (e.g., `{ age: 24, education: 'Tertiary', occupation: 'Teacher' }`).

---

## 9. Threat Model & Mitigations (OWASP / STRIDE)

| Threat Category | Potential Attack Vector | Applied Mitigation |
| :--- | :--- | :--- |
| **Spoofing** | Attacker impersonates legitimate citizen | 2-step verification with rate-limited OTP, secure Argon2 password hashing, and HttpOnly session cookies. |
| **Tampering** | Modifying submitted census data in transit | HTTPS TLS encryption, cryptographic SHA-256 submission integrity hashing. |
| **Repudiation** | Denying a census submission occurred | Anonymized audit logging of submission timestamps, client IP hash, and immutable reference codes. |
| **Information Disclosure** | Sensitive census data leaked via errors or logs | Centralized error masking returning generic messages, PII masking in all server-side logs. |
| **Denial of Service** | Flooding OTP or AI endpoints with automated scripts | Multi-tier sliding window rate limiters per IP and phone number, client-side re-CAPTCHA/turnstile readiness. |
| **Elevation of Privilege** | Citizen attempting to access moderator dashboard | Server-side role verification on all administrative routes; forbidden operations return HTTP 403. |
