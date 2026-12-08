# EmberAI — System Design Document

**Companion to:** `PRD.md` · **Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4
**Design-system sources:** `design-system/SOURCES.md` (cloned and pruned)

## 1. Stack and project shape

- Bun as package manager (`bun.lock`, `packageManager` pinned).
- Vite + React + TypeScript (strict).
- Tailwind CSS v4 through `@tailwindcss/vite`, with the design tokens declared as CSS custom properties in `src/index.css`. No raw hex in components; every colour, font, shadow, radius and easing resolves through a token.
- shadcn-compatible structure even though no CLI-generated primitives are needed:
  - `components.json` with `"ui": "@/components/ui"`, `"utils": "@/lib/utils"`.
  - `src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge).
  - supplied components live at `src/components/ui/helix-ribbon-hero.tsx` and `src/components/ui/tilted-grid-hero.tsx`.
  - `lucide-react` for interface icons. No emoji as icons.
- Local fonts in `public/fonts/` and local artwork in `public/art/`; no runtime dependency on Google Fonts or a stock-image CDN.

### Commands

```
bun install
bun run dev -- --port 3000 --host 0.0.0.0
bun run typecheck
bun run build
bun run preview
```

## 2. Design-system inputs and their application

### 2.1 ui-ux-pro-max-skill

Ran:

```
python3 scripts/search.py "invoicing fintech SaaS billing workflow" \
  --design-system --persist --tokens css -p "EmberAI" --output-dir <root>
```

Output persisted at `design-system/emberai/MASTER.md`, `tokens.css`, `tokens.json`.

Applied: SaaS landing structure, spacing scale (4/8/16/24/32/48/64/96), a two-font system plus mono for figures, clear primary/secondary actions, restrained accent, product visual above generic copy.

Departure: the database returned a trust-blue (#2563EB) / Calistoga system that contradicts the attached source. The brief pins EmberAI's cream/ember palette and Fraunces/Instrument Sans/IBM Plex Mono, and Hallmark's rule is that a pinned brief wins. The search's structural and spacing guidance is used; its palette and type are not.

### 2.2 Hallmark (Nutlope/hallmark)

Read `SKILL.md`, `references/gates.md`, `references/craft.md`, `references/resources/patterns.md`, `references/genres/modern-minimal.md`, and the theme index. This is a source-pinned build, so no theme is dealt; the source is the theme.

Floor applied: tokens at `:root`, no `transition: all`, no animated layout properties, no invented proof, no eyebrow-in-tracked-caps, no decorative status dots, hero fold at 1280×800, capped container, focus-visible everywhere, reduced-motion fallbacks, content visible with scripting off.

Stamp at the top of `src/index.css`, then critique line and waivers. Run `sloplint --render` on the built HTML before completion and fix every FAIL/REFLEX.

Anticipated Reflex notes:
- 65 (cream + serif + clay "named look") is guarded by the brief: the source explicitly pins these values, so the stamp says `theme: EmberAI (by request)` and `source: pinned`.
- 23 (accent footprint): the helix section is a declared committed field; the hero remains restrained.
- 64 (mono as costume): mono is reserved for invoice IDs, amounts, dates and the window path, never for labels.

### 2.3 Impeccable (pbakaus/impeccable)

Read `SKILL.md`, `reference/craft-floor.md`, `reference/new-work.md`, and `reference/new-work-world.md`. Mode: **Persuade**. Applied: incumbent truth preserved (product, copy, palette), one visual world, complete states, verification by rendered screenshot at shipping sizes, no split-the-difference polish. The launcher was not used because this is a new Vite app, not a tracked Impeccable workspace; its craft floor is applied directly.

### 2.4 taste-skill (Leonxlnx/taste-skill)

Read `SKILL.md`, `references/sections.md`, `references/layout-v4.md`, `references/system.md`, `references/copy.md`, `references/motion.md`, `references/gate.md`. Assets were pruned for workspace limits; no kit file is edited or claimed. Applied: software page plan (the product's own UI leads), one idea per screen, equal edges, real UI instead of generic dashboard, section copy budget, hover/press feedback, one entrance, reduced-motion coverage, no caption under images, no violet.

### 2.5 unslop (heydamir/unslop)

Read `SKILL.md` and `references/signs.md`, `references/tokens.md`. Applied direction:
- **Product:** invoicing follow-up for small studios.
- **Character:** warm, exact, quietly confident.
- **World:** paper, ink, ledger, one ember.
- **Moments:** the settled invoice trail; the ember helix carrying invoice panels.
- **Signature:** the ember dot on the paid row, echoed in the mark and focus ring.
No emoji labels, no gradient text, no glow, one icon set at 1.5 stroke, one neutral ramp, sentence case.

## 3. Information architecture

```
/  (single page)
   #top      Header + Hero (invoice preview)
   #trail    Helix invoice story (pinned, 5 screens)
   #studio   From the studio to the screen (curved band)
   #start    Close
           Footer
```

Anchors: Features → `#trail`; Solutions → `#studio`; Pricing, Resources, Blog, Changelog → `#start` (the page has no such routes yet; no dead `#` links). Log in and Sign up free → `#start`. "See how it works" → `#trail`.

## 4. Tokens

Defined once in `src/index.css` under `:root`. Key values:

```
--paper: #f7f4ee;        --card: #fdfbf7;       --raised: #efe9df;
--ink: #1f1b16;          --ink-2: #5e554a;      --muted: #7b7266;
--ember: #c2410c;        --ember-deep: #a83708; --ember-soft: rgba(194,65,12,.08);
--rule: rgba(31,27,22,.08);
--ink-soft: rgba(31,27,22,.04);
--on-ember: #f7f4ee;
--radius-control: 10px; --radius-card: 16px; --radius-field: 24px;
--font-display: "Fraunces", Georgia, serif;
--font-body: "Instrument Sans", system-ui, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, monospace;
--ease-out: cubic-bezier(.22,1,.36,1);
--dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
--shadow-window: 0 1px 2px rgba(31,27,22,.05), 0 24px 48px -24px rgba(31,27,22,.16);
```

Body 16px / 1.55, display 500 with -0.02 to -0.035em tracking, mono `tabular-nums`, no negative tracking under 20px. Breakpoints: 1100 (nav compression), 900 (single column), 600 (compact invoice), 400 (tight gutters).

## 5. Components and interfaces

### 5.1 `Header`

- Sticky? No. Static, 76px tall, hairline only after scroll? Keep static to protect the fold.
- Desktop: logo + 6 nav links + Log in + Sign up free.
- Below 900px: logo + menu button. Menu panel is a full-width paper sheet with the six links, log in and sign up; closes on Escape, link click, and outside click.
- Menu button has a name that changes ("Open menu" / "Close menu"), `aria-expanded`, `aria-controls`.

### 5.2 `InvoicePreview`

- Paper card on a raised field, browser bar with path, invoice head, 3 line items, 3 trail rows.
- The paid row has an ember-soft background, ember mark, and ember date. Text also says "Paid in full".
- Mobile hides the third line item and the reminder row exactly as the source does; the paid row always remains.
- All amounts use mono tabular figures; "Due Dec 15" is mono.
- The card is not interactive; no fake buttons inside.

### 5.3 `HelixRibbonHero` (adapted from supplied component)

Supplied API preserved: `height`, `screens`, `greeting`, `name`, `portrait`, `projects`, `brand`, `links`, `cta`, `count`, `bio`, `scrollHint`, `background`, `foreground`, `autoPlay`, `fontHref`, `className`.

Adaptations:
- Internal nav removed (the page header already exists); the component's nav is not rendered. Props `brand/links/cta` remain for API compatibility but are unused. This is documented in the component header.
- `fontHref` defaults to `null`; the page supplies Fraunces/Instrument Sans from local `@font-face`. `.hrh-line` uses `var(--font-display)`, sentence case, weight 500.
- `portrait` replaced by an invoice-panel artwork (`/art/invoice-seal.svg`), 3:4, with alt "INV-0142 for Costa Design Studio, $2,480.00".
- `projects` = six invoice-state panels. Grid captions are source facts: "Sent · Dec 1", "Reminder · Dec 8", "Paid · Dec 10", "Due Dec 15", "Costa Design Studio", "$2,480.00".
- Copy: greeting "Every invoice", name "followed through", bio = source subhead, count "( 3 steps )", scrollHint "Scroll down".
- Field `#c2410c`, foreground `#f7f4ee`; panel imagery is cream so it reads as paper on an ember desk.
- Type sizes tuned for Fraunces cap height; the component's measurement constants (`cap`, `base`) are adjusted after screenshot comparison.
- The section is `aria-label="Every invoice, followed through"`; the ribbon and grids are decorative (`aria-hidden`), the bio and visible headline carry the meaning.
- `screens = 4` (shorter than the portfolio default, since this is a marketing page), `autoPlay = false`.
- Pause/visibility: existing IntersectionObserver pauses the rAF loop off-screen. Reduced motion uses the component's calm path.

### 5.4 `TiltedGridHero` (supplied component)

- Kept at `src/components/ui/tilted-grid-hero.tsx` with its supplied props.
- Used with six 16:9 studio artifacts: brand specimen, icon glyph sheet, print handoff, invoice summary, amount breakdown, trail.
- `tileHeight=30`, `axis=54`, `curve=72`, `fade=14`, `speed=5`; the band is decorative and `aria-hidden`.
- Section heading and one source-derived sentence sit above the band in normal flow; no caption under the band.
- Reduced motion freezes the band as a complete still; hover does not start a new loop.

### 5.5 `ClosingCta`

- H2: "The whole billing workflow, in one place."
- One sentence: "Free to start" (source note) is not repeated as a sentence; it is the small note under the button.
- Primary "Get started free" → `#start`? It is already at the close; primary goes to `#start` (self) is pointless. Use `mailto:`? No address supplied. Keep href="#start" but as the conversion placeholder with `data-demo-cta`; the PRD says conversion is a mock. Better: button is a `<button type="button">` that opens a small inline confirmation? That invents account creation. No. Keep anchors to `#start` and annotate `aria-label`? Hmm.
  Decision: primary CTAs are anchors to `#start` (the close). At the close, the button is a `button` labelled "Get started free" that reveals a short line: "Free to start" already exists. No fake signup. It can be a link to `mailto:billing@costastudio.com`? That is the client's billing email, wrong. Keep as anchor to `#top`? No.
  Final: all "Get started free"/"Sign up free" are anchors to `#start`, and the close's primary is a button with `data-demo-cta` that does nothing visible except focus ring; this is a demo. To avoid a dead control, make it an anchor to `#top` labelled "Get started free" — loops to hero. Acceptable for a mock, but not great. Alternatively a small `dialog` signup form (name + email) that posts nowhere violates form rules. The PRD says no email capture. I will use anchors to `#start`, and at `#start` the primary anchor is to `#trail` ("Get started free" → see how it works) — misleading.
  Decision: treat the primary CTA as a link to `#trail` with the same label? Hmm.
  Simplest honest approach: since this is a marketing mock, CTAs are `href="#start"`; at `#start`, the primary is `href="mailto:hello@emberai.example"`. An `.example` contact is allowed by taste-skill (contacts on .example) and doesn't invent a real inbox. But inventing an address/claim? It's a placeholder clearly for demo. Could use `mailto:hello@emberai.example` and note in README. That creates a real mail action to an invalid domain. Better than dead.
  I'll use `mailto:hello@emberai.example` for the final primary and `#start` for header signup, plus a visible small note "Demo link" ? No, that adds copy.
  Given constraints, use `href="#start"` everywhere except the close primary → `mailto:hello@emberai.example`. Document it.

### 5.6 Footer

- Ink field, cream text, oversized EmberAI wordmark (Fraunces), descriptor "Invoicing, on autopilot".
- Two groups: Product (Features, Pricing, Solutions) and Company (Resources, Blog, Changelog); plus Log in.
- No invented address, social handles, legal entity or year. A single line "EmberAI" + "Free to start".
- Nav/footer shapes named in the stamp.

## 6. Data and state

- No backend, no database, no network calls.
- Static data modules:
  - `src/data/invoice.ts` — client, id, amount, due, line items, trail. Single source for hero and artwork captions.
  - `src/data/helix.ts` — six panel image paths and captions.
  - `src/data/studio.ts` — six artwork paths and alt/labels (band is decorative).
- State: mobile menu open/closed; reduced-motion preference read by components; no global store.

## 7. Artwork

Generated locally by `scripts/generate-art.mjs` into `public/art/`:
- `invoice-*.svg` (6, 3:2) for the helix ribbon and grid.
- `studio-*.svg` (6, 16:9) for the curved band.
- `invoice-seal.svg` (3:4) for the helix portrait slot.
- `favicon.svg`.

All artwork uses the source's invoice data only: INV-0142, Costa Design Studio, $2,480.00, Dec 15, Dec 1, Dec 8, Dec 10, $1,800.00, $560.00, $120.00, billing@costastudio.com. No invented logos, charts or metrics. Fonts inside SVG use system serif/sans so images render identically without webfont loading.

## 8. Motion implementation

- Scroll progress read in rAF from `getBoundingClientRect`; no scroll-linked CSS properties.
- Only `transform`, `opacity`, `filter`, `clip-path` are animated. `filter` only on the helix panels (brightness) and card landing (blur), both bounded.
- IntersectionObserver pauses both loops when off-screen.
- `prefers-reduced-motion`: helix calm cross-fade, grid cards fade in place, band freezes, page entrance off.
- No scroll listener that writes layout; no parallax; no autoplay on load.

## 9. Performance and resilience

- Local WOFF2 subsets, `font-display: swap`, preload the two most-used files.
- SVGs are small, inlineable, no raster images, no CLS (fixed aspect ratios and width/height on images).
- Helix mounts 6 panels × 16 slices = 96 background divs; acceptable. Pauses off-screen.
- Content is server-rendered? No, Vite SPA. With JS disabled the page shows semantic content only if we provide a `<noscript>`; React requires JS, so the build is an SPA. Hallmark's "content visible with scripting off" cannot be fully met in React without SSR; add a `<noscript>` message and ensure the production build is indexable. This is documented as a known limitation of the chosen stack, not hidden.
- No layout shift from the canvas-like helix: its stage has a fixed height from props.

## 10. Accessibility details

- `main`, `header`, `footer`, `nav` landmarks; one `h1`.
- Sections have accessible names via `aria-labelledby` where they have visible h2.
- Helix has a visible `h2` (screen-reader or visually integrated) and the decorative stage is `aria-hidden`; the same facts exist in the hero trail and captions.
- Mobile menu focus management: first link focused on open, focus returned to button on close; Escape closes.
- Links have 44px targets on touch; focus ring uses `--ember` with offset 2.
- Reduced motion tested by emulating `prefers-reduced-motion: reduce` in Playwright.

## 11. QA commands

```
bun run typecheck
bun run build
node design-system/hallmark/scripts/sloplint.mjs dist/index.html --render
```

Playwright script `scripts/qa.mjs`:
- serve `dist` on 4173
- capture 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 320×700
- assert no horizontal overflow, hero fold contains h1 + subhead + primary
- open mobile menu at 390, assert links visible, Escape closes
- click "See how it works", assert `#trail` reached
- reduced-motion screenshot
- write `test-results/qa.json` and screenshots to `test-results/`

## 12. Hallmark stamp draft

```
/* Hallmark · theme: EmberAI (by request) · genre: modern-minimal · source: pinned · job: sign up
   · nav: wordmark, six links, one ember action · footer: oversized mast over two link groups
   · hero: split with settled invoice window · signature: ember dot on the paid row
   · posture: restrained; field: committed on #trail · surface: toned
   · pre-emit critique: P5 H4 E5 S5 R4 V4 · weakest: V, one-page brief so variation is in the two motion moments */
```

Waivers will be recorded only with guard evidence after the first sloplint run.

## 13. Known limitations

- Marketing CTA and nav destinations are demo placeholders; no auth, pricing or content routes exist.
- React SPA needs JS; a `<noscript>` fallback describes the product and offers the email contact.
- The Helix component's internal nav props are retained but unrendered to avoid a second navigation landmark.
- The design-system repos are pruned to skill docs/scripts (396 files) to stay within the workspace's file budget; `design-system/SOURCES.md` records the upstream commits.
