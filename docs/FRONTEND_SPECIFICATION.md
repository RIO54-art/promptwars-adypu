# Frontend Design & User Experience Specification

**Project:** CensusSaathi  
**Design Lead:** Senior UI/UX Specialist & Accessibility Architect  
**Aesthetic Vision:** Premium Civic Clarity — Deep Navy/Slate Foundation, Warm Amber/Emerald Accents, Glassmorphic Accents & Floating Oval Navigation  
**Document Version:** 1.0.0  

---

## 1. Design System & Visual Foundation

CensusSaathi blends modern, high-trust civic accessibility with refined visual elegance. The interface avoids bureaucratic clutter, using generous whitespace, intuitive card hierarchies, tactile feedback, and subtle depth to make census completion feel welcoming and dignified.

### 1.1 Color Palette & Semantic Tokens

```
/* Primary Theme Palette */
--background-dark:       #0A0E17;  /* Deep Midnight Indigo (Dark Canvas) */
--background-light:      #F8FAFC;  /* Crisp Slate White (Light Canvas) */
--surface-dark:          #121826;  /* Elevated Indigo Slate */
--surface-border-dark:   #1E293B;  /* Muted Slate Border */
--surface-light:         #FFFFFF;  /* Pure White Surface */
--surface-border-light:  #E2E8F0;  /* Soft Border */

/* Accent & Civic Status Colors */
--accent-primary:        #2563EB;  /* Civic Blue (Action / Focus / Trust) */
--accent-secondary:      #0D9488;  /* Teal / Emerald (Accuracy / Success / Verified) */
--accent-amber:          #F59E0B;  /* Warm Saffron / Amber (Review Alert / Pending) */
--accent-rose:           #E11D48;  /* Crimson (Error / High Severity) */
--accent-violet:         #7C3AED;  /* AI Intelligence Aura */

/* Text Hierarchy */
--text-primary-dark:     #F8FAFC;  /* 98% Contrast on Dark */
--text-secondary-dark:   #94A3B8;  /* Muted Guidance */
--text-primary-light:    #0F172A;  /* Deep Slate Text */
--text-secondary-light:  #475569;  /* Secondary Label */
```

### 1.2 Contrast & Readability Ratios
- Normal text maintains a minimum contrast ratio of **4.5:1** against backgrounds (WCAG 2.1 Level AA).
- Large headers and bold interactive controls maintain at least **3.0:1**.
- Important state indicators (e.g. Consistency alerts, Error borders) never rely solely on color; they are always accompanied by descriptive text, distinct icons, and ARIA labels.

---

## 2. Typography Hierarchy

The typographic stack supports Latin and Devanagari script seamlessly:

- **Primary Font Family:** `Inter`, `system-ui`, `-apple-system`, `sans-serif`
- **Indic / Devanagari Fallback:** `Noto Sans Devanagari`, `Hind`, `Mukta`
- **Scale:**
  - **Display Hero:** `36px` / `2.25rem` — Bold (700) (Mobile: `28px` / `1.75rem`)
  - **Section Heading (H1):** `28px` / `1.75rem` — SemiBold (600)
  - **Card Title (H2):** `20px` / `1.25rem` — Medium (500)
  - **Subheading (H3):** `16px` / `1.0rem` — Medium (500)
  - **Body Text:** `15px` / `0.9375rem` — Regular (400), `1.6` line-height
  - **Helper / Tooltip Text:** `13px` / `0.8125rem` — Regular (400)
  - **Badges / Buttons:** `14px` / `0.875rem` — Medium (500) / SemiBold (600)

---

## 3. Navigation System: Animated Floating Oval Bar

### 3.1 Desktop Navigation
- A floating pill-shaped (oval) glassmorphic navigation bar centered at the top of the viewport.
- Contains:
  1. **Brand Identity:** CensusSaathi logo with tricolor civic dot.
  2. **Nav Links:** *Understand*, *Guided Census*, *Community Voice*, *Community Pulse*.
  3. **Right Controls:** Language Selector Button (with active language badge e.g. "हिन्दी"), Network Status indicator, and Auth Profile button.
- Floating design uses `backdrop-blur-md bg-slate-900/80 border border-slate-700/50 shadow-2xl rounded-full px-6 py-3`.

### 3.2 Mobile Navigation
- **Top Bar:** Compact header with brand logo, Language Switcher quick-tap button, and Offline Status pill.
- **Bottom Navigation Bar:** Floating bottom pill with 4 primary touch icons:
  - 🏠 Home / Understand
  - 📝 Census Form
  - 📢 Community Voice
  - 📊 Pulse Insights

---

## 4. Core UI Component Specifications

### 4.1 Language Selection Dialog (`LanguageModal.tsx`)
- **Trigger:** Auto-opens on first visit if no language is saved in `localStorage`; also accessible at any time from top navigation.
- **Languages Rendered:**
  - English (`English`)
  - Hindi (`हिन्दी - Hindi`)
  - Marathi (`मराठी - Marathi`)
- **Accessibility:** Traps keyboard focus, announces language switch to screen readers (`aria-live="polite"`), and responds to `Escape` key.

### 4.2 Multi-Step Guided Census Wizard (`CensusWizard.tsx`)
- **Step 1: Dwelling & Location:** State, District, Village/Ward, Dwelling Material (Pucca/Semi-Pucca/Kutcha), Water & Power Access.
- **Step 2: Household Size & Head:** Total household members count, Head of Household details.
- **Step 3: Member Demographics Roster:** Dynamic member list where users add cards for each family member (Name, Age, Gender, Education, Occupation, Relationship).
- **Step 4: Accuracy & Consistency Review:** Evaluates entire household structure and displays respectful accuracy alerts.
- **Step 5: Final Confirmation & Receipt:** Cryptographic integrity signature, downloadable/printable summary receipt.

### 4.3 AI Terminology & Guidance Drawer (`AIGuideDrawer.tsx`)
- Slide-over or popover panel displaying clear, plain-language explanations of census questions.
- Includes "Ask AI for explanation" input where citizens can ask questions in Hindi, Marathi, or English.
- Always displays explicit badge: *"AI Assistant — Read-only guidance to help you understand questions"*.

### 4.4 Accuracy Assistant Banner (`ConsistencyBanner.tsx`)
- Appears when potential discrepancies are detected (e.g. household size mismatch or infant education).
- **Styling:** Warm amber border (`border-amber-500/30`), subtle amber surface, info icon.
- **Tone:** Respectful and constructive:
  - *Good:* "Please review: You indicated a household size of 4, but 5 members are listed in the roster."
  - *Forbidden:* "Your data is invalid/fake."

### 4.5 Community Voice Form & Upload (`ReportForm.tsx`, `SecureUpload.tsx`)
- Multi-category picker: 🛣️ Roads, 💧 Water, 🧹 Sanitation, 💡 Streetlights, ⚡ Power, 🏗️ Public Infrastructure.
- Photo attachment with drag-and-drop, instant thumbnail preview, file-size counter (<5MB), and EXIF stripping status badge.
- Instant AI classification preview showing predicted category and duplicate cluster indicator.

### 4.6 Community Pulse Dashboard (`PulseHeatmap.tsx`, `ReportCard.tsx`)
- Aggregated community metrics: Total Reports, Top Issues by Ward, Verification Status.
- Filterable by Category, Ward/District, and Date.
- Zero citizen PII displayed: reports show anonymized reference, timestamp, photo, and civic status badge.

---

## 5. System UX States

| State | Visual Treatment | Interactive Behavior | Screen Reader Announcement |
| :--- | :--- | :--- | :--- |
| **Loading** | Shimmer skeleton cards + accessible spinner | Disables duplicate action buttons | `aria-busy="true"`, `aria-live="polite"` ("Loading census data...") |
| **Empty State** | Friendly civic illustration + informative prompt + primary CTA | Directs user to create a report or start form | "No community reports found for this area. Click submit to report an issue." |
| **Offline State** | Amber floating status pill: "Offline Mode — Changes saved locally" | Seamless local editing; queue syncs when online | "You are currently offline. Your work is safely stored on this device." |
| **Success State** | Emerald banner with checkmark and reference code badge | Option to download PDF/print receipt or view pulse | "Submission successful. Your reference code is CS-2026-X8B9." |
| **Error State** | Red-accented alert box with safe non-technical explanation | Clear "Try Again" or "Review Fields" action | "Submission could not be completed. Please review highlighted fields." |
| **Session Expired** | Non-disruptive modal with re-login form preserving active draft | Allows user to verify OTP and resume without data loss | "Your session has expired. Please enter OTP to continue." |
| **404 / Route Error** | Clean layout with "Page Not Found" and quick navigation buttons | Returns user to Home or Active Census Step | "Page not found. Return to dashboard." |

---

## 6. Accessibility & Inclusivity Standards

1. **Keyboard Navigation:** All interactive elements (inputs, select cards, tabs, modal buttons) are fully navigable via `Tab`, `Shift+Tab`, `Space`, `Enter`, and `Arrow` keys.
2. **Visible Focus Rings:** High-visibility double focus rings (`ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900`) ensure clarity for keyboard navigators.
3. **Touch Target Size:** Minimum touch target size of **48px x 48px** for all mobile buttons, tabs, and form controls.
4. **Motion Sensitivity:** Respects `prefers-reduced-motion: reduce` media query by disabling parallax, smoothing, and non-essential transitions.
5. **Form Field Labeling:** Every input uses explicit `<label for="...">` associations, `aria-describedby` for helper text, and `aria-invalid` for field errors.
