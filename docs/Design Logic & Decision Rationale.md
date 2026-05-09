# California Garage Door Repair — Redesign Submission

## DOCUMENT 1: Design Logic & Decision Rationale

---

**Evgeniy — Test Task for SynthEcho**

Vercel build: https://california-garage-door-redesign.vercel.app/
Live Figma preview: https://dark-perch-45762816.figma.site/
Figma design: https://www.figma.com/design/jjJi3pGgn20h3cJ3Azb7ux/Syntecho---Home-Task---Garage-Door-Repair?node-id=0-1&t=N0s5bzrp8PXJUScS-1
Github repo: https://github.com/anagranfd/california-garage-door-redesign

---

### 1. What Was Improved

**Navigation.** The original site had two overloaded dropdowns: a Services menu with 11 items (garage + gate services) and an Areas of Coverage dropdown, sitting alongside five top-level links. On a service business site where most visitors arrive from a search and need a phone number or a form, this level of navigation is friction, not help. The redesign collapses all of this into four anchor links — Home, About, Services, Locations — pointing to on-page sections. The phone number moves to a contextual position (visible at wide desktop widths), and a persistent "GET ESTIMATE" button replaces the idea of a separate Contact page as the primary conversion path. On mobile, the hamburger menu opens a slide-down overlay where the bottom element is a full-width phone CTA button — because on a phone, the phone number is the destination, not a menu item.

The header itself was redesigned from a flat sticky bar to a floating pill (border-radius: 32px) with a glassmorphism effect. It sits 24px from the top, separated from the page content, and transitions from transparent to a white-background state after 20px of scroll. This is a deliberate aesthetic choice: the original header felt bolted to the top of the page; the redesigned one feels like a floating control panel that follows the user.

**Hero section.** The original hero had the headline "Garage Door Repair Across California (Statewide 24/7 & Same-Day)" — the parenthetical turned the H1 into a run-on sentence. The trust signals were presented as a flat bullet list alongside floating badge images (a "licensed" icon, a "15% off" icon, a Yelp badge, a Google badge) with no visual hierarchy between them. The CTA was a standard text button.

The redesign restructures the hero as a card — dark navy background with a photo overlay and gradient — giving the first screen a sense of depth and containment it previously lacked. The headline becomes "Fast Garage Door Repair Across California" with the word "California" rendered in italic primary blue, creating typographic emphasis without adding words. The trust signals move into a four-item checkmark list (24/7 Emergency Response, Same-Day Major CA City Dispatch, CSLB Licensed #1077353, Fully Stocked Service Units) — checkmarks read faster and feel more concrete than bullet points. The primary CTA becomes a red 68px-height button that shows the phone number itself, "(323) 282-5111", not just the word "Call." A secondary ghost-style button — "Get Free Estimate" — handles the non-emergency visitor. Below the hero card, a trust row presents two specific, verified facts: "GUARANTEED / Licensed & Insured (#1077353)" and "4.9 Rating / 1,200+ Reviews."

**Surfacing key USPs.** The original page buried its four main differentiators (24/7 availability, 1-hour response, fully stocked trucks, transparent pricing) inside the Company Overview section as a scrollable bullet list. A visitor who left at or near the fold never saw them. The redesign adds a dedicated Feature Cards section immediately below the hero — four cards in a grid, each with an icon, a heading, and a two-sentence description — pulling these arguments above the first scroll.

**Services section.** The original listed eight garage door services and three gate services as sequential text blocks. The redesign consolidates these into six service categories presented in alternating image-text layout — each with a floating UI badge, a tag, an icon, and a description. This alternating rhythm is more visually engaging and gives each service enough space to feel like a distinct offering rather than an item in a list.

**Three new sections with no equivalent in the original.** First, a California Climate Problems carousel — four interactive cards (Coastal Corrosion, Central Valley Heat Stress, Bay Area Fog, Wildfire Soot) each with a before/after drag comparison slider showing real problem-to-solution pairs. Second, a How It Works process section — four numbered step cards with a connecting horizontal line at desktop width. Third, a Locations section built as seven interactive region tabs (Southern California, Bay Area, Sacramento, Central Valley, Central Coast, Northern California, Eastern CA) with city lists, county lists, and crossfade background images per region.

**Footer.** The original footer had a dark background and three sparse columns: Services, Company (four links), and Contacts (phone, hours, license). There was no email address. The redesign switches to a white background, expands the brand column to include a company tagline, a contact block (email: support@californiagaragerepair.com, phone, license, emergency hours), and a Facebook link. Service areas appear as a scrollable tag cloud of 14 city names. The legal bar at the bottom adds four legal links (Legal Agreements, Privacy Policy, Terms & Conditions, Cookies Declaration) and the disclaimer that the company operates as both a direct provider and referral network.

---

### 2. How the New Design Increases Trust and Conversion

**The phone number is the primary CTA, not a link to a form.** For garage door emergencies — which represent the majority of search intent ("garage door stuck," "spring broken," "car trapped") — the shortest possible funnel is a phone call. The original hero had a phone number styled as a button label. The redesign makes the number itself the button label: "(323) 282-5111" in large white text on a red 68px button. On mobile, tapping this initiates `tel:` directly. There is no intermediate step.

**Specific numbers outperform generic claims.** The original page used language like "20 years of garage door expertise" and "CSLB-licensed and insured technicians" without specifics attached. The redesign places "4.9 Rating / 1,200+ Reviews" in the hero trust row and "10,000+ Repairs Completed" as a floating badge on the About section image. Numbers with decimal precision and exact counts feel verified rather than marketed.

**The trust checklist reads differently than bullet points.** In the original, selling points appeared as a bulleted list — the same visual format used for grocery lists and meeting agendas. The redesign uses checkmarks (✓) with bold labels. Psychologically, checkmarks imply items that have been verified or completed, which aligns with what a customer needs to believe: that this company has already proven each of these things.

**The California Climate Problems section answers a question most service sites ignore.** A homeowner in San Diego with a corroding door or a Bakersfield homeowner with heat-damaged panels doesn't want generic reassurance — they want evidence that the company understands their specific situation. Four before/after drag sliders, each labeled with a real California region and a specific climate problem (salt air, triple-digit heat, marine fog, wildfire soot), provide that evidence visually and interactively. No other section of the redesign does more to establish regional expertise.

**The process section pre-empts the main objection.** The number one reason people hesitate to call a service company is fear of being pressured or surprised by the price. Step 03 of the How It Works section reads: "Review the estimate and decide. No pressure, say yes or walk away happily." This language directly addresses the objection before the visitor has a chance to form it. The original site mentioned a transparent estimate in passing within the Company Overview body text; in the redesign, it is a named, numbered step with its own card.

**The form section builds trust at the exact moment of commitment.** The left column of the contact form — visible while the user is looking at the form fields — contains the emergency dispatch phone number, the 5.0 rating display, the license badge (#1077353), and the 60-minute dispatch claim. This is not decoration: it answers the "can I trust these people with my home?" question at the precise moment the visitor is deciding whether to submit their information.

---

### 3. What to Consider When Transferring to Code with AI Tools

**The floating pill header requires a specific CSS pattern.** The navbar is `position: fixed; top: 24px; left: 50%; transform: translateX(-50%); border-radius: 32px; backdrop-filter: blur(16px)`. The scroll state transition (transparent → `background: white; box-shadow: ...`) is driven by a JavaScript scroll event listener checking `window.scrollY > 20`. When prompting an AI tool to build this, specify both the CSS structure and the scroll behavior separately — combining them in one prompt often results in the scroll logic being omitted.

**The before/after drag slider is the most technically complex element.** Section 8 (California Climate Problems) contains a click-and-drag comparison slider on each card. This requires mouse and touch event handling: `mousedown/touchstart` sets a dragging flag, `mousemove/touchmove` updates a CSS `clip-path` or absolute-positioned divider element, `mouseup/touchend` clears the flag. When prompting for this component, describe it as a standalone reusable component called `BeforeAfterSlider` that accepts `beforeSrc` and `afterSrc` props. Do not fold it into the carousel prompt — build and test it separately first.

**The location tabs use per-region state.** Section 11 has seven tabs; the active tab controls which city list, county list, and background image are displayed. In React, this is a single `activeRegion` state variable in the parent component with a crossfade transition on the content area using CSS `opacity` and `transition: opacity 0.3s`. Specify "crossfade, not slide" when prompting, otherwise AI tools default to transform-based transitions that look wrong here.

**The brand ticker requires duplicated content for a seamless loop.** The animation (`animation: scroll 40s linear infinite`) moves a flex container to the left. When the container reaches its halfway point, it should appear identical to the starting position — this only works if the brand name array is rendered twice in sequence with no gap. Prompt as: "render the brand list array twice inside a single `div`, set `animation-play-state: paused` on hover."

**The footer is white, not dark.** Service-company sites almost universally use dark footers, and AI tools default to this assumption. The redesigned footer has `background: white`, `border-top: 1px solid #F1F5F9`, and dark text. State this explicitly in the prompt to avoid the model applying a dark background that doesn't match the Figma design.

**All sections use a scroll-reveal animation.** Elements with `[data-aos]` start at `opacity: 0; transform: translateY(30px)` and transition to `opacity: 1; transform: translateY(0)` when they enter the viewport. This is implemented with `IntersectionObserver` — when the observed element crosses the threshold, the class `aos-init` is added, which triggers the CSS transition (duration 0.8s, easing `cubic-bezier(0.16, 1, 0.3, 1)`). Specify `IntersectionObserver` explicitly; avoid the `aos` npm library since it adds unnecessary weight and the behavior here is simple enough to implement natively.

**Token-first approach eliminates color guessing.** All semantic colors are CSS Custom Properties defined in `@layer theme`: `--color-primary: #1D4ED8`, `--color-navy: #0F172A`, `--color-cta-red: #D32F2F`. Providing these token names in prompts — "use `var(--color-cta-red)` for the phone button" — prevents the AI from selecting an approximate red that doesn't match. The same applies to the Tailwind theme layer where these are registered as `--color-primary`, `--color-accent`, and `--color-navy`.

**Icon names are exact.** All icons are from Lucide React. The icons used in this design are: `Phone`, `Zap`, `ShieldCheck`, `Clock`, `Truck`, `FileText`, `CheckCircle2`, `Star`, `ArrowRight`, `ChevronDown`, `ChevronRight`, `MapPin`, `Wrench`, `Settings`, `Play`, `Menu`, `X`, `Calendar`, `Facebook`, `Layers`, `Lock`. Providing the exact component names in prompts prevents the AI from substituting similar-looking but differently-named alternatives.

---

*Prepared by Evgeniy — SynthEcho Test Task submission.*
