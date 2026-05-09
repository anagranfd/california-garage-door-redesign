# California Garage Door Repair — Redesign Submission

## Design Specification

---

**Evgeniy — Test Task for SynthEcho**

Vercel build: https://california-garage-door-redesign.vercel.app/
Live Figma preview: https://dark-perch-45762816.figma.site/
Figma design: https://www.figma.com/design/jjJi3pGgn20h3cJ3Azb7ux/Syntecho---Home-Task---Garage-Door-Repair?node-id=0-1&t=N0s5bzrp8PXJUScS-1
Github repo: https://github.com/anagranfd/california-garage-door-redesign

---

### Overview

**Project:** California Garage Door Repair — Header, Hero, Footer Redesign
**Scope:** Desktop (1440px), Tablet (768px), Mobile (375px)
**Framework:** React 19 + Tailwind CSS v4
**Icon Library:** Lucide React 0.546.0
**Font:** Plus Jakarta Sans (Google Fonts), fallback: Inter, system-ui, sans-serif

---

### 01. Color Tokens

All colors are defined as CSS Custom Properties. In Figma, these correspond to Variables in the `Colors` collection.

#### Brand Colors

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#1D4ED8` | Primary CTAs, links, active states, focus rings |
| `--color-primary-dark` | `#1E3A8A` | Hover state of primary buttons |
| `--color-primary-light` | `#60A5FA` | Tints, decorative accents |
| `--color-accent` | `#F97316` | Accent highlights, icon tints |
| `--color-accent-dark` | `#EA580C` | Hover state of accent elements |

#### Dark / Navy

| Token | Hex | Usage |
|---|---|---|
| `--color-navy` | `#0F172A` | Primary text color, dark backgrounds |
| `--color-navy-light` | `#1E293B` | Secondary dark backgrounds, hover states |

#### Semantic / Action

| Token | Hex | Usage |
|---|---|---|
| `--color-cta-red` | `#D32F2F` | Phone CTA button, emergency indicators |
| `--color-cta-red-dark` | `#B71C1C` | Hover state of CTA red button |
| `--color-green` | `#22C55E` | Success indicators, trust checkmarks |
| `--color-yellow` | `#EAB308` | Star ratings |

#### Neutral Scale (Slate)

| Token | Hex | Usage |
|---|---|---|
| `--color-slate-50` | `#F8FAFC` | Section backgrounds (light) |
| `--color-slate-100` | `#F1F5F9` | Card backgrounds, subtle dividers |
| `--color-slate-200` | `#E2E8F0` | Borders, dividers |
| `--color-slate-300` | `#CBD5E1` | Disabled states, placeholder text |
| `--color-slate-400` | `#94A3B8` | Secondary labels, icons (inactive) |
| `--color-slate-500` | `#64748B` | Body copy (secondary) |
| `--color-slate-600` | `#475569` | Body copy (primary) |

---

### 02. Typography

**Typeface:** Plus Jakarta Sans (weights: 400, 500, 600, 700, 800, 900)
**Fallback stack:** `"Inter", ui-sans-serif, system-ui, sans-serif`

| Level | Size (Desktop) | Size (Mobile) | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|
| H1 — Hero Title | 60px | 36px | 900 | 0.9 | −0.03em | Main hero headline |
| H2 — Section Title | 56px | 32px | 900 | 64px | −0.03em | Section headings |
| H3 — Card / Subsection | 44px | 28px | 900 | 52px | −0.03em | Service headings, card titles |
| H4 — Medium Heading | 24px | 20px | 900 | 36px | −0.03em | Sub-section labels |
| Body Large | 20px | 18px | 600 | 28px | — | Lead paragraphs |
| Body Default | 18px | 16px | 500 | 32px | — | Standard body copy |
| Body Small | 14px | 14px | 700 | 20px | — | Captions, disclaimers |
| Label — Section | 12px | 12px | 900 | 1 | 0.3em | Uppercase section labels |
| Label — Micro | 10px | 10px | 900 | 1 | 0.15em | Badge text, license numbers |
| Nav Link | 12px | 12px | 900 | 1 | 0.2em | Navigation items |

**Implementation note:** H1 uses `text-wrap: balance` on mobile to prevent single-word orphans. All headings use `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` for Plus Jakarta Sans optical corrections.

---

### 03. Spacing System

Base unit: **4px**. All spacing values are multiples of 4.

| Token | Value | Typical Use |
|---|---|---|
| `spacing-4xs` | 4px | Icon-to-label gap |
| `spacing-3xs` | 8px | Badge internal padding |
| `spacing-2xs` | 12px | Tight element spacing |
| `spacing-xs` | 16px | List item gap, form field gap |
| `spacing-sm` | 20px | Card internal padding (small) |
| `spacing-md` | 24px | Card gap, section internal |
| `spacing-lg` | 32px | Card padding (standard) |
| `spacing-xl` | 40px | Button padding horizontal |
| `spacing-2xl` | 48px | Section padding (top/bottom) |
| `spacing-3xl` | 64px | Section gap (between sections) |
| `spacing-4xl` | 80px | Hero vertical padding |
| `spacing-5xl` | 96px | Major section padding |

---

### 04. Border Radius

| Token | Value | Used For |
|---|---|---|
| `radius-xs` | 8px | Small badges, tags |
| `radius-sm` | 12px | Small buttons, input fields |
| `radius-md` | 16px | Medium buttons |
| `radius-lg` | 20px | Cards (small) |
| `radius-xl` | 24px | Cards (standard), FAQ items |
| `radius-2xl` | 32px | Testimonial cards |
| `radius-3xl` | 40px | Feature cards, step cards |
| `radius-hero` | 48–64px | Hero content cards, location cards |
| `radius-full` | 9999px | Avatars, pill badges |

---

### 05. Shadows

| Token | CSS Value | Used For |
|---|---|---|
| `shadow-sm` | `0 1px 3px rgba(0,0,0,0.05)` | Subtle card border |
| `shadow-card` | `0 10px 40px rgba(0,0,0,0.08), 0 4px 20px rgba(0,0,0,0.06)` | Feature/service cards |
| `shadow-card-hover` | `0 25px 60px rgba(0,0,0,0.12), 0 15px 30px rgba(0,0,0,0.08)` | Cards on hover |
| `shadow-btn-primary` | `0 10px 25px rgba(29,78,216,0.30)` | Primary blue buttons |
| `shadow-btn-cta` | `0 10px 25px rgba(127,29,29,0.20)` | Red CTA buttons |
| `shadow-elevated` | `0 25px 50px rgba(0,0,0,0.15)` | Hero cards, modals |
| `shadow-premium` | `0 10px 40px -10px rgba(0,0,0,0.08), 0 4px 20px -8px rgba(0,0,0,0.06)` | Section containers |

---

### 06. Breakpoints

| Name | Width | Tailwind Prefix | Notes |
|---|---|---|---|
| Mobile | 375px | — (default) | Single column, hamburger nav |
| Small | 640px | `sm:` | Two-column grids begin |
| Tablet | 768px | `md:` | Navigation shows, hero splits |
| Desktop | 1024px | `lg:` | Full multi-column layouts |
| Wide | 1280px | `xl:` | Max container width |
| Max container | 1280px | `.container` | `max-width: 80rem; mx-auto` |

---

### 07. Component Specifications

#### 07.1 Button

All buttons use `font-family: Plus Jakarta Sans`, `font-weight: 900`, `border: none`, `cursor: pointer`, `transition: all 0.3s`. Hover = `scale(1.05)`, Active = `scale(0.95)`.

| Variant | Background | Text | Shadow | Border Radius | Padding | Font Size |
|---|---|---|---|---|---|---|
| CTA (Large) | `#D32F2F` | `#FFFFFF` | `shadow-btn-cta` | 24px | 18px 40px | 18px |
| Primary (Large) | `#1D4ED8` | `#FFFFFF` | `shadow-btn-primary` | 24px | 18px 40px | 18px |
| Dark (Large) | `#0F172A` | `#FFFFFF` | shadow-navy/20 | 24px | 18px 40px | 18px |
| Ghost (on dark) | `rgba(255,255,255,0.1)` | `#FFFFFF` | — | 24px | 18px 40px | 18px |
| Primary (Medium) | `#1D4ED8` | `#FFFFFF` | `shadow-btn-primary` | 16px | 14px 28px | 14px |
| Outline (Medium) | transparent | `#0F172A` | — | 16px | 14px 28px | 14px |

**Hover states:**
- CTA: background → `#B71C1C`
- Primary: background → `#1E3A8A`
- Dark: background → `#1E293B`
- Ghost: background → `rgba(255,255,255,0.2)`

**CTA button with phone icon:** Phone icon (Lucide `Phone`, 24×24) + space + label text. Icon is left of text.

---

#### 07.2 Header — Desktop

**Layout:** `sticky top-0 z-50`, height: 68px, `backdrop-filter: blur(16px)`, background: `rgba(255,255,255,0.95)`, `border-bottom: 1px solid #E2E8F0`.

**Three-zone Flexbox:** `display: flex; justify-content: space-between; align-items: center; padding: 0 40px; max-width: 1280px; margin: 0 auto`.

| Zone | Contents | Alignment |
|---|---|---|
| Left | Logo SVG (`/wp-content/uploads/2021/09/logo.svg`) | flex-start |
| Center | Nav links: Home, About Us, Services (dropdown trigger), Contact, Blog, Areas | center |
| Right | Phone number text (CTA Red) + "Call Now" button (CTA Red, Medium) | flex-end, gap: 16px |

**Nav link style:** `font-size: 12px; font-weight: 900; letter-spacing: 0.2em; text-transform: uppercase; color: #0F172A`. Hover: `color: #1D4ED8`. Active: underline `2px solid #1D4ED8`, offset 6px.

**Phone in header:** `font-size: 18px; font-weight: 900; color: #D32F2F`. Clicking initiates `tel:3232825111`.

**Scroll behavior:** On scroll >0px, header gains `box-shadow: 0 1px 3px rgba(0,0,0,0.05)`.

---

#### 07.3 Header — Mobile

**Layout:** `sticky top-0 z-50`, height: 64px, `backdrop-filter: blur(16px)`, same border as desktop.

**Two-zone Flexbox:** `display: flex; justify-content: space-between; align-items: center; padding: 0 20px`.

| Zone | Contents |
|---|---|
| Left | Logo SVG |
| Right | Phone number (CTA Red, tappable `tel:`) + Hamburger icon (`Menu`, 24×24) |

**Mobile menu (open state):** Full-screen overlay, `position: fixed; inset: 0; background: #0F172A; z-index: 100`. Nav links stacked vertically, 32px apart, 40px font, 900 weight, white. Close icon top-right. CTA button at bottom: "Call Now: (323) 282-5111".

---

#### 07.4 Hero Section — Desktop

**Layout:** `min-height: 880px; position: relative; overflow: hidden`. Background: dark navy overlay (`rgba(15,23,42,0.7)`) over a photographic background image (garage/technician). Padding: `160px 0 80px`.

**Content container:** `max-width: 1280px; margin: 0 auto; padding: 0 40px`. Two-column grid: content left (60% width), visual/form right (40% width).

**Left column content (top to bottom):**

1. **Section label:** `"LICENSED & TRUSTED SINCE 2006"` — 12px, 900, uppercase, 0.3em letter-spacing, `color: rgba(255,255,255,0.6)`, margin-bottom: 16px.

2. **H1:** `"Fast Garage Door Repair Across California — 24/7"` — 60px, 900, line-height 0.9, letter-spacing −0.03em, `color: #FFFFFF`, margin-bottom: 24px.

3. **Subheadline (Body Large):** `"Licensed & insured technicians. Same-day dispatch across all of California."` — 20px, 600, `color: rgba(255,255,255,0.8)`, margin-bottom: 32px.

4. **Trust bar (horizontal flex, gap: 24px, flex-wrap: wrap):** Items: `⚡ Same-Day`, `🛡️ CSLB #1077353`, `⭐ Google Rated`, `✅ $2M Insured`, `🔧 20 Years`. Each item: icon (16px) + label (12px, 700, uppercase, 0.1em letter-spacing, `color: rgba(255,255,255,0.9)`). Separated by `|` dividers (`opacity: 0.3`). Margin-bottom: 40px.

5. **CTA row (flex, gap: 16px):**
   - Primary: CTA Button Large (red) — `"📞 Call Now: (323) 282-5111"` — `href="tel:3232825111"`
   - Secondary: Ghost Button Large — `"Get Free Estimate"` — links to `/form-page`

6. **Rating badges row (flex, gap: 16px, margin-top: 32px):**
   - Google badge: Google logo SVG + star rating display
   - Yelp badge: Yelp logo SVG + star rating display

---

#### 07.5 Hero Section — Mobile

**Layout:** `min-height: 600px; position: relative`. Same background treatment. Padding: `120px 20px 60px`. Single column.

**Content order (top to bottom):**
1. Section label (same as desktop, smaller)
2. H1: 36px → 44px (at sm: breakpoint), same weight
3. Subheadline: 18px, margin-bottom: 24px
4. Trust bar: wraps to 2 columns of 2–3 items each
5. CTA buttons: stacked column, full-width
6. Rating badges: side by side, centered

---

#### 07.6 Trust Badge Component

**Anatomy:** `display: flex; align-items: center; gap: 12px`. Icon container (40×40px, `border-radius: 12px`, `background: rgba(29,78,216,0.1)`), icon inside (Lucide, 20×20, `color: #1D4ED8`). Text group: label (10px, 900, uppercase, 0.15em, `#94A3B8`) + value (14px, 700, `#0F172A`).

**Variants:**
- Light background: as above
- Dark background: icon background `rgba(255,255,255,0.1)`, label `rgba(255,255,255,0.6)`, value `#FFFFFF`

---

#### 07.7 Footer — Desktop

**Background:** `#0F172A` (Navy). Padding: `80px 0 0`. Border-top: none.

**Main footer body:** `max-width: 1280px; margin: 0 auto; padding: 0 40px`. Four-column CSS Grid: `grid-template-columns: 2fr 1fr 1fr 1fr; gap: 64px`.

| Column | Content |
|---|---|
| Col 1 (2fr) — Company | Logo SVG (white filter) + tagline (16px, 500, `rgba(255,255,255,0.6)`, max-width: 280px) + social link: Facebook icon + "Facebook" |
| Col 2 — Services | Column header: "Services" (12px, 900, uppercase, 0.3em, `#94A3B8`) + list of 8 service links (14px, 500, `rgba(255,255,255,0.7)`, hover: `#FFFFFF`) |
| Col 3 — Service Areas | Column header: "Service Areas" (same style) + list of 7 California regions |
| Col 4 — Contact | Column header: "Contact" (same style) + phone: `(323) 282-5111` (20px, 900, `#D32F2F`) + hours: `Mon–Sun 7am–9pm` + emergency: `24/7 Emergency Available` + license: `CSLB #1077353` |

**Footer bottom bar:** `border-top: 1px solid rgba(255,255,255,0.1); margin-top: 64px; padding: 24px 40px`. Flex row, justify-between.

| Left | Right |
|---|---|
| `© 2025 California Garage Door Repair. All rights reserved.` (12px, 500, `rgba(255,255,255,0.5)`) | Links: Privacy Policy · Terms · Sitemap (same size, hover: white) |

---

#### 07.8 Footer — Mobile

**Layout:** Single column, padding: `48px 20px 0`. Stacked order:

1. Logo + tagline + social link
2. "Quick Links" accordion or visible list (Services, Areas)
3. Contact block: phone (large, tappable) + hours + license
4. Bottom bar: copyright + policy links (stacked, centered)

Gap between sections: 40px.

---

### 08. Icon Library Reference

All icons from **Lucide React v0.546.0**. Default: `size={24}`, `strokeWidth={2}`. Import example: `import { Phone } from "lucide-react"`.

| Icon Name | Lucide Component | Use In Design |
|---|---|---|
| Phone | `Phone` | CTA buttons, header, footer |
| Lightning / Urgency | `Zap` | "Same-Day" trust badge |
| Shield Checkmark | `ShieldCheck` | "Licensed & Insured" badge |
| Clock | `Clock` | "24/7" and hours indicators |
| Truck | `Truck` | "Fully Stocked Vehicles" badge |
| File Text | `FileText` | "Written Estimate" step |
| Check Circle | `CheckCircle2` | Trust checkmarks |
| Star (filled) | `Star` (fill current) | Rating displays |
| Arrow Right | `ArrowRight` | CTA secondary links |
| Chevron Down | `ChevronDown` | Nav dropdowns, FAQ accordion |
| Chevron Right | `ChevronRight` | Breadcrumbs, list links |
| Map Pin | `MapPin` | Service area indicators |
| Wrench | `Wrench` | Service category icons |
| Settings | `Settings` | Opener / mechanical services |
| Play (filled) | `Play` (fill) | Testimonial video overlays |
| Menu | `Menu` | Mobile hamburger |
| X / Close | `X` | Mobile menu close |
| Calendar | `Calendar` | Booking form date picker |
| Facebook | `Facebook` | Social link in footer |

---

### 09. Animation & Interaction

| Element | Interaction | CSS |
|---|---|---|
| All buttons | Hover scale up | `transition: all 0.3s; hover: scale(1.05)` |
| All buttons | Active press | `active: scale(0.95)` |
| Service cards | Hover elevation | box-shadow transition, 0.4s |
| Feature card icons | Hover scale | `transition: transform 0.3s; hover: scale(1.1)` |
| Nav links | Hover color | `transition: color 0.3s` |
| Header | On scroll | box-shadow appears, 0.3s transition |
| Hero section label | On mount | AOS: `translateY(30px) → (0)`, 0.8s, cubic-bezier(0.16, 1, 0.3, 1) |
| City marquee | Continuous | `animation: scroll 40s linear infinite; pause on hover` |
| FAQ accordion | Toggle open/close | Height transition + icon rotate 180° |

**AOS (Animate On Scroll) pattern:** `[data-aos]` elements start at `opacity: 0; transform: translateY(30px)`. On enter viewport: `opacity: 1; transform: translateY(0)`. Duration: 0.8s. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.

---

### 10. Form Specification

**Fields (in order):**
1. Service dropdown — options: Garage Door Repair, New Garage Door Installation, Gate Repair, New Gate Installation, Commercial Roll-Up Repair, New Commercial Roll-Up
2. Preferred Date — date input with calendar icon
3. Time From / Time To — two side-by-side time inputs
4. Full Name — text input
5. Phone — tel input
6. Email — email input
7. Full Address — text input

**Input style:** `border-radius: 12px; border: 1px solid #E2E8F0; padding: 16px 24px; font-size: 14px; font-weight: 700; color: #0F172A`. Focus: `border-color: #1D4ED8; box-shadow: 0 0 0 2px rgba(29,78,216,0.2); outline: none`.

**Submit button:** Full-width CTA red, large size, label: `"SEND REQUEST"`. Uppercase, 24px.

**Legal line below button:** `"Protected by reCAPTCHA & Privacy Policy"` — 10px, 700, uppercase, 0.15em, centered, `#94A3B8`.

**Desktop layout:** 2-column grid for Date + Time row, then 2-column for Name + Phone, then full-width Email and Address. On mobile: all single column.

---

### 11. Real Content Reference

| Element | Content |
|---|---|
| Company name | California Garage Door Repair |
| Phone | (323) 282-5111 |
| License | CA CSLB License #1077353 |
| Insurance | $2M general liability + workers' comp |
| Founded | 2006 (20 years of experience) |
| Repairs completed | 10,000+ |
| Emergency | 24/7, including weekends and holidays |
| Response time | From 1 hour in most CA cities |
| Estimate | Free, no obligation |
| Guarantee | Lifetime limited warranty on new installations |
| Compliance | DASMA and ANSI standards |
| Facebook | facebook.com/californiagaragedoorrepairla |
| Hours (standard) | 7:00 AM – 9:00 PM, 7 days/week |

---

*Specification prepared by Evgeniy — SynthEcho Test Task submission.*
