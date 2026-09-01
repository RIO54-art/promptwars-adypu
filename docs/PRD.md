# Product Requirements Document (PRD)

**Project Name:** CensusSaathi (जनगणना साथी)  
**Hackathon:** PromptWars ADYPU  
**Author:** Product & Engineering Team  
**Status:** Architecture Ready & Proposed  

---

## 1. Problem Statement

National Census operations are vital for democratic representation, welfare resource allocation, and local infrastructure planning. However, existing paper-based or traditional digital census processes suffer from critical friction points:

1. **Complex Terminology & Confusion:** Ordinary citizens, especially in multilingual and rural communities, struggle with bureaucratic terms (e.g., housing tenure classifications, primary vs. marginal work, dwelling construction types).
2. **Data Inconsistencies & Accidental Errors:** Without real-time contextual guidance, respondents make inadvertent logical errors (e.g., household member age vs. education mismatches, children count exceeding household count), degrading census data reliability.
3. **Intermittent & Low Connectivity:** Large segments of the population live in areas with unstable or non-existent mobile internet, causing incomplete submissions and lost form data when conventional web forms fail.
4. **Disconnection Between Demographics & Civic Issues:** Citizens view census data collection as a passive government mandate with zero tangible feedback or opportunity to voice pressing local community infrastructure issues (e.g., broken roads, water shortages, failed streetlights).
5. **Privacy & Security Skepticism:** Citizens fear identity theft, misuse of personal data, or excessive surveillance if sensitive credentials are handled carelessly.

---

## 2. Target Users & Personas

- **Primary Persona: Rural & Urban Citizens (Respondents)**
  - *Context:* Wide spectrum of digital literacy, varying linguistic backgrounds (Hindi, Marathi, English), frequently using low-cost smartphones on 3G/4G networks with intermittent connectivity.
  - *Needs:* Simple language, voice-ready or visual question guidance, auto-saving drafts, clear assurances that personal data is protected, and an avenue to highlight neighborhood issues.

- **Secondary Persona: Community Enumerators / Field Volunteers**
  - *Context:* Assisting elderly or less digitally literate households to complete census questionnaires on shared or mobile devices.
  - *Needs:* Fast multi-member household entry, offline capability with queue-based auto-sync, robust consistency checking before final confirmation.

- **Tertiary Persona: Civic Planners / Community Observers**
  - *Context:* Reviewing aggregated community health, infrastructure pulse, and demographic distributions.
  - *Needs:* Anonymized, aggregated insight dashboards without access to personal identifiable information (PII).

---

## 3. Product Vision

**CensusSaathi** transforms the national census from an intimidating bureaucratic exercise into an empowering, accessible, and intelligent civic companion. By combining multilingual clarity, non-intrusive AI guidance, offline-resilient local persistence, and community-driven infrastructure reporting ("Community Voice"), CensusSaathi ensures that *every citizen counts, and every community is heard*.

---

## 4. Core Features

### 4.1 Multilingual-First Onboarding
- **Language Selection Modal:** Presented as the very first meaningful interaction.
- **Explicit Supported Languages:** English, Hindi (हिन्दी), and Marathi (मराठी), with genuine translations across UI labels, explanations, validation errors, and confirmation receipts.
- **Persistent Preference:** Selected language is saved locally and universally applied without page reloads.

### 4.2 Educational Portal ("Understand the Census")
- Interactive breakdown of why census data matters (schools, clinics, roads, disaster management).
- Clear privacy pledge detailing data minimization, zero external ad tracking, and cryptographic submission hashes.

### 4.3 Guided Census Experience & Household Verification
- **Step-by-step Wizard:**
  1. *Household Identification & Dwelling Profile:* Address/Area, ownership, dwelling material, water/sanitation access.
  2. *Household Composition:* Total members, head of household identification.
  3. *Individual Member Demographics:* Age, gender, education, occupation, relationship.
- **Identity Verification vs. Household Verification Separation:**
  - *Identity Verification:* Verifies the account holder's identity/credentials.
  - *Household Verification:* Verifies dwelling details and self-declared household members.
  - *Core Guardrail:* The system explicitly never claims that identity verification proves household membership.

### 4.4 Real-Time AI Assistance
- **AI Census Guide:** Contextual, on-demand plain-language explanations for complex questions (e.g., "What does 'Pucca House' mean in rural context?").
- **Accuracy Assistant (Consistency Review):** Respectful, real-time consistency checks flagging potential data anomalies (e.g., household size mismatch, age-education anomalies) with constructive prompts ("Please review this answer"). Never accuses the user of falsification.

### 4.5 Offline & Low-Network Resilience
- **Local Storage Engine:** IndexedDB / LocalStorage auto-save on every field keystroke and step transition.
- **Offline Mode Indicator:** Visual status badge showing connection state.
- **Idempotent Background Sync Queue:** Submissions created offline are safely queued and transmitted with exponential retry when network is restored.

### 4.6 2-Step Verification & Trust Layer
- **Account Security:** 2-step verification using single-use OTP with 5-minute expiry, 3-attempt lockout cooldown, and rate limiting.
- **Tamper-Evident Submissions:** Unique anonymized submission reference code generated upon final confirmation.

### 4.7 Community Voice & Community Pulse
- **Problem Reporting:** Citizens can report local civic issues (Roads, Water, Sanitation, Streetlights, Power, Public Infrastructure).
- **Secure Image Attachment:** Client-side preview, file type validation, EXIF metadata stripping, and sandboxed storage.
- **AI Issue Classification & Duplicate Clustering:** Automatic categorization and semantic duplicate detection to group related local complaints.
- **Community Pulse Dashboard:** Aggregated civic heatmaps and issue volume graphs showing neighborhood priorities without exposing reporter PII.

---

## 5. Minimum Viable Product (MVP) Scope

For the hackathon showcase, the MVP will deliver:
1. Modal-driven multilingual switcher (English, Hindi, Marathi) with instant localized UI updates.
2. Complete 4-step guided Census workflow (Location & Dwelling, Household Roster, Member Demographics, Summary Review).
3. Working AI Census Guide (Question & Terminology Explainer) and Rule/AI Accuracy Consistency Reviewer.
4. Offline resilience demonstration: auto-save to IndexedDB, offline banner detection, and sync queue.
5. Secure 2-step verification workflow with rate limiting and OTP retry limits.
6. Community Voice report creation with image validation, AI issue categorization, duplicate detection, and Community Pulse dashboard.
7. Original responsive interface with floating oval navigation, accessible form controls, and dark/light adaptive aesthetics.

---

## 6. User Journeys

### Journey A: Core Census Participation
```mermaid
flowchart LR
    A[1. Language Selection] --> B[2. Understand Context]
    B --> C[3. Account Auth & 2-Step OTP]
    C --> D[4. Dwelling & Location Form]
    D --> E[5. Household Roster Entry]
    E --> F[6. AI Consistency Review]
    F --> G[7. Final Confirmation]
    G --> H[8. Submission Receipt]
```

1. **Language Selection:** User opens app -> sees language dialog -> chooses Hindi/Marathi/English.
2. **Context & Auth:** Learns census purpose -> signs up/logs in -> receives and verifies single-use OTP.
3. **Data Entry:** Completes dwelling and household roster questions with real-time AI terminology assistance.
4. **Accuracy Check:** Accuracy Assistant reviews entered values, flags minor inconsistencies for user review.
5. **Submission:** User verifies summary, confirms submission, and receives a downloadable submission receipt with reference code.

### Journey B: Community Voice Problem Reporting & Insights
```mermaid
flowchart LR
    A[1. Open Community Voice] --> B[2. Select Category & Location]
    B --> C[3. Attach Photo & Describe]
    C --> D[4. AI Classification & Deduplication]
    D --> E[5. Submit Report]
    E --> F[6. View Community Pulse]
```

1. **Problem Selection:** User navigates to Community Voice -> selects category (e.g., "Water Supply").
2. **Evidence & Details:** Uploads photo (sanitized & validated) and provides brief description.
3. **AI Processing:** AI categorizes issue, tags severity indicators, and checks for existing nearby complaints.
4. **Aggregated Feedback:** Submission is recorded and reflected anonymously in the Community Pulse dashboard.

---

## 7. Success Metrics

1. **Data Completeness & Accuracy:** Zero unhandled logical contradictions in submitted forms.
2. **Zero Data Loss:** 100% draft recovery across page refreshes or simulated network disconnects.
3. **Accessibility:** 100% keyboard navigable, high-contrast compliance, full screen-reader ARIA labeling.
4. **AI Safety & Privacy:** 0% PII transmitted in AI inference requests; 100% non-accusatory guidance phrasing.
5. **Performance:** Under 1.5s initial load time; instantaneous language switching (<50ms).

---

## 8. What We Are NOT Building

To maintain strict ethical, legal, security, and hackathon boundaries, the following are explicitly out of scope:
- **NO Fake Aadhaar / Government APIs:** We will not build mock government endpoints that claim official UIDAI statutory backing or simulate unauthorized biometric verification.
- **NO Aadhaar Number / Card Collection:** No collection, parsing, or storage of Aadhaar numbers or government identity card scans.
- **NO False Promises of Government Action:** Community reports will display aggregation statistics ("14 citizens reported this issue in your ward"), never misleading promises ("Government has dispatched a repair crew").
- **NO Identity-Household Conflation:** The system will never assert that verifying an individual's identity proves their legal membership in a specified household.
- **NO Permanent Account Lockouts:** Rate limiters use exponential cooldowns and temporary backoffs, never permanent bricking.
- **NO Incomplete Machine-Translated Placeholders:** Supported languages (English, Hindi, Marathi) are verified and complete.
