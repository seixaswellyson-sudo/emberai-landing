# EmberAI — Product Requirements Document

**Status:** approved for build · **Owner:** EmberAI marketing · **Build date:** 8 Dec 2026
**Source of truth for copy:** attached `emberai-copy-source.html` (verbatim wording and numbers)

## 1. Product

EmberAI is invoicing software. It sends an invoice, reminds the client when it comes due, and marks it paid. The landing page sells one outcome: **“Get paid without chasing invoices.”**

The page is a marketing surface (Persuade mode), not the product UI. It must feel like a small, precise billing studio made it: warm paper, ink, one ember signal, real invoice detail rather than generic dashboard chrome.

## 2. Audience

- Independent designers, design studios and small creative teams who invoice a handful of clients each month.
- The buyer already sends invoices; the pain is the follow-up, the “did they see it?” and the manual marking of paid.
- Context: desktop at work, phone between client calls. Low patience for generic AI/SaaS claims; high sensitivity to craft because they sell design themselves.
- The demo account in the source is **Costa Design Studio**, invoice **INV-0142** for brand identity, icon set and print handoff. We design for that world without implying Costa Design Studio is a real customer or logo.

## 3. Job to be done

> “Show me that the whole billing follow-up happens without me, and let me start free.”

Primary action: **Get started free**. Secondary action: **See how it works** (scrolls to the invoice trail). Conversion is a mock in this build: no account, payment or backend is created.

## 4. Success criteria

1. The hero headline, sentence and primary action are visible at 1280×800 without scrolling.
2. A visitor can explain the product from the first two screens: sends invoices → reminds → marks paid.
3. The invoice preview reads as real product UI with the exact source data.
4. The two supplied motion components are integrated, legible and useful rather than pasted demos.
5. No invented customer, logo, testimonial, metric, price or claim.
6. Passes TypeScript, production build, browser checks at 1440/1024/768/390/320, and Hallmark `sloplint --render` with zero Floor failures.

## 5. Copy contract

### 5.1 Verbatim from source (must not change)

- Product name **EmberAI**; eyebrow **Invoicing, on autopilot**.
- H1 **Get paid without chasing invoices**.
- Subhead **EmberAI sends your invoices, reminds clients when they come due and marks them paid. The whole billing workflow, in one place.**
- Actions **Get started free**, **See how it works**; note **Free to start**.
- Nav **Features, Pricing, Solutions, Resources, Blog, Changelog**; **Log in**; **Sign up free**.
- Invoice **INV-0142**, **Costa Design Studio**, **$2,480.00**, **Due Dec 15**.
- Lines **Brand identity, phase 2 · $1,800.00**, **Icon set, 24 glyphs · $560.00**, **Print handoff files · $120.00**.
- Trail **Sent to billing@costastudio.com · Dec 1**, **Reminder sent, 7 days before due date · Dec 8**, **Paid in full, marked paid automatically · Dec 10**.
- Window path **emberai.app/invoices/INV-0142**.

### 5.2 New wording permitted (labels and descriptions only, no new claims)

- Section headings: **Every invoice, followed through**, **From the studio to the screen**, and the closing reuse **The whole billing workflow, in one place.**
- Short interface labels: **Send**, **Remind**, **Mark paid**, **Invoice trail**, **Scroll down**, captions using only source dates and amounts.
- Footer descriptor reuses **Invoicing, on autopilot**.

### 5.3 Never

No new customer names, logos, counts, percentages, time savings, uptime, pricing, plan names, reviews, ratings, integrations, security claims, AI model claims, or “trusted by” language. No stock photos presented as EmberAI customers.

## 6. Page structure

| # | Section | Purpose | Content source |
|---|---|---|---|
| 0 | Header | Identity, navigation, sign-up | Source |
| 1 | Hero + invoice preview | State the outcome; show the invoice settling | Source |
| 2 | Helix invoice story | Turn one invoice into a scroll-driven ribbon; prove the follow-up happened | Adapted supplied `HelixRibbonHero`, source data only |
| 3 | From the studio to the screen | Show the studio work behind the invoice on a curved band; connect the work to the bill | Adapted supplied `TiltedGridHero`, source line items |
| 4 | Close | Repeat the promise and the free start | Source sentences |
| 5 | Footer | Quiet close, navigation, descriptor | Source |

The source has no pricing, testimonial, logo wall or feature grid. We do **not** invent them. Nav links to sections that exist; Pricing / Resources / Blog / Changelog point to the close until those pages exist.

## 7. Design direction

**Character:** warm, exact, quietly confident. An accounts ledger kept by someone with taste.
**World:** paper, ink, rubber stamps, a single ember on the paid row. Not neon fintech, not purple AI.
**Signature:** the invoice trail where the final row is paid and marked automatically, with the ember dot. It appears in the hero and is echoed by the helix.

### Tokens (pinned by source)

| Role | Value |
|---|---|
| Paper | `#f7f4ee` |
| Card | `#fdfbf7` |
| Raised | `#efe9df` |
| Ink | `#1f1b16` |
| Ink 2 | `#5e554a` |
| Muted | `#7b7266` |
| Ember | `#c2410c` |
| Ember deep | `#a83708` |
| Ember soft | `rgba(194, 65, 12, 0.08)` |
| Hairline | `rgba(31, 27, 22, 0.08)` |

**Type:** Fraunces 400/500 for display, Instrument Sans 400/500/600 for body and labels, IBM Plex Mono 400/500 for figures, invoice IDs and dates only. Locally hosted WOFF2. Base body 16px (raised from the source's 15px for readability); body measure 34rem; display clamp 40–64px in the hero, larger only in the supplied motion section.

**Layout:** 1180px capped container, 24px gutters, 12-column mental model; hero split 44/56. Sections alternate paper and ink/ember fields. One radius family: 10px controls, 16px windows/cards, 24px section fields.

**Posture:** restrained. Ember is a signal: the paid row, primary action, focus ring, one full-bleed field in the helix moment (declared committed for that field only). No gradients as decoration, no glow, no glass.

## 8. Motion plan

| Moment | Behaviour | Reduced motion |
|---|---|---|
| Page entrance | One 420ms fade + 10px rise, 60ms stagger, hero only | End state immediately |
| Invoice trail | Static "settled" state; no looping pulse. Paid row carries the ember tint. | Same |
| Helix story | Scroll-pinned 5 screens: headline lines split, invoice ribbon rises and spins, six tiles land in a grid. Driven by scroll progress, requestAnimationFrame, IntersectionObserver pause. | Fade in place, no ribbon motion |
| Curved studio band | Continuous horizontal orbit of studio artwork, pauses on hover/focus, stops under reduced motion | Frozen, complete still |
| Controls | 120ms press, 150–220ms colour/surface hover; transform + opacity only | Colour changes only |
| Focus | Instant 2px ember ring, never animated | Same |

No `transition: all`, no animated width/height/top/left, no parallax, no scroll-jacking, no autoplay carousel.

## 9. Components

- `Header` — wordmark, desktop nav, log in, sign up, accessible mobile menu.
- `InvoicePreview` — browser window, invoice head, line items, trail rows; responsive line hiding.
- `EmberMark` — the flame glyph used as logo/favicon.
- `SectionLabel` — small sentence-case label with rule, no tracked caps.
- `HelixRibbonHero` — adapted supplied component: split headline, invoice-panel ribbon, closing captioned grid. Internal nav removed; bio/hint kept; ember field.
- `TiltedGridHero` — supplied component, used for the studio band; decorative band is `aria-hidden`; heading and sentence sit above, not over the band.
- `ClosingCta` — h2, primary/secondary, free note.
- `Footer` — oversized wordmark, two link groups, descriptor.

## 10. Accessibility

- Semantic landmarks, one h1, ordered headings.
- Skip link first; visible focus rings; 44px minimum targets.
- Mobile menu: `aria-expanded`, `aria-controls`, Escape closes, focus stays usable.
- Invoice trail is a list; status conveyed by text as well as colour.
- Supplied motion sections: `prefers-reduced-motion` fallbacks, no essential information only inside motion.
- Contrast targets: 4.5:1 body, 3:1 large text and controls.
- Decorative artwork has empty alt / aria-hidden; meaningful marks have names.

## 11. QA plan

1. `bun run typecheck` and `bun run build`.
2. Serve production build; Playwright screenshots at 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 320×700.
3. Check: hero fold, no horizontal overflow, no text overlap, mobile menu, anchor scrolling, two CTA destinations, reduced-motion renders, ribbon and band visible.
4. Run `node design-system/hallmark/scripts/sloplint.mjs dist/index.html --render` (or `--url`) and fix every FAIL; resolve every REFLEX by fix or recorded waiver.
5. Keyboard pass: skip link, nav, menu, buttons, footer; focus visible.
6. Copy audit against §5, including exact punctuation and figures.
7. Report what was checked and what remains visual/manual.

## 12. Non-goals

Real authentication, payments, backend invoicing, analytics, CMS, blog/changelog routes, pricing page, dark mode, i18n, email capture. Links for those routes are placeholders or anchored to existing sections.
