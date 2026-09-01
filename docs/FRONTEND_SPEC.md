# FRONTEND DESIGN & UI SPECIFICATION — CENSUSSAATHI

> **Document Version:** 1.0.0  
> **Visual Identity:** Cinematic, Immersive, Premium Glassmorphic 3D  
> **Status:** Approved

---

## 1. Visual Direction & Aesthetic Principles

CensusSaathi adopts a **high-end, cinematic, dark-themed glassmorphism** aesthetic inspired by modern Three.js landing pages (Kage & Sylva).

- **Core Aesthetic:** Dark slate atmospheric background (`#0B0F19`), subtle volumetric particle depth, translucent frosted glass containers (`backdrop-blur-xl`), radiant gradients (Teal, Amber, Cyan, Emerald), and smooth micro-interactions.
- **Visual Priority:** Atmospheric depth behind content while maintaining **100% WCAG AA text legibility and accessibility**.

---

## 2. Color Palette & Tokens

| Token Name | Hex Code / Value | Usage |
|---|---|---|
| `--bg-base` | `#070A12` / `slate-950` | Primary page background |
| `--bg-card` | `rgba(15, 23, 42, 0.75)` | Frosted glass cards |
| `--border-glass` | `rgba(51, 65, 85, 0.6)` | Glass borders |
| `--accent-teal` | `#14B8A6` (`teal-500`) | Primary CTA, active accents |
| `--accent-amber` | `#F59E0B` (`amber-500`) | Highlight & warning pills |
| `--accent-blue` | `#3B82F6` (`blue-500`) | Primary interactive buttons |
| `--accent-emerald`| `#10B981` (`emerald-500`) | Offline/Online status, success |
| `--text-primary` | `#F8FAFC` (`slate-50`) | Primary headlines & titles |
| `--text-secondary` | `#94A3B8` (`slate-400`) | Body copy & subtext |

---

## 3. Premium Oval Navigation Bar

### Specs & Behavior
- **Shape & Position:** Centered, floating, oval/pill shaped (`rounded-full`), positioned at `top-4` on desktop and `bottom-3` on mobile.
- **Glassmorphic Surface:** `bg-slate-900/85 backdrop-blur-xl border border-slate-700/60 shadow-2xl`.
- **Active Section Indicator:** Smooth pill highlight around active link with subtle glow transition (`bg-blue-600/25 border-blue-500/40 text-blue-300`).
- **Interactive Controls:**
  - **Brand Logo:** CS pill with animated live status pulse.
  - **Language Selector Pill:** Trigger opening the multilingual selection modal (English, हिन्दी, मराठी).
  - **Network Status Pill:** Real-time online/offline indicator (IndexedDB status).
  - **Auth Trigger:** Quick access to authentication / profile.

---

## 4. Cinematic Three.js Background & Particles

- **Scene Concept:** Volumetric particle grid with subtle floating wave movement and atmospheric lighting reacting dynamically to pointer movement and scroll.
- **Layering & Depth:** Canvas rendered at `position: fixed; inset: 0; z-index: 0; pointer-events: none;`.
- **Accessibility & Performance Rules:**
  - Respects `prefers-reduced-motion`: pauses particle displacement when enabled.
  - Device DPR capped at 2.0 to prevent GPU throttling.
  - Context cleanup on unmount (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`).

---

## 5. Responsive Rules & Touch Interaction

- **Breakpoints:**
  - Mobile: `< 640px` (Full screen stack, floating bottom navigation bar).
  - Tablet: `640px - 1024px` (2-column layout, compact nav).
  - Desktop: `> 1024px` (Hero 3D presentation, top oval navbar, multi-column grid).
- **Touch & Focus:** Minimum touch target size `48px x 48px`. Focus rings explicitly visible (`focus:ring-2 focus:ring-blue-500`).

---

## 6. Typography & Accessibility Rules

- **Font Family:** Inter / System UI with high legibility fallbacks.
- **Contrast Standard:** Meets WCAG 2.1 AA ratio (minimum 4.5:1 for body text, 3:1 for large headers).
- **Screen Reader Support:** Full ARIA role descriptors (`role="navigation"`, `aria-expanded`, `aria-label`). Keyboard navigation supported for all modals, forms, and tabs.
