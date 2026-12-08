# Design applied

What this file is: the record of which design rules actually shaped this page, and
where each one lives in the code. It is written after the build so every line number
can be checked against the source. Copy is pinned to the attached source HTML; nothing
in this document introduces a new claim, customer or number.

Stack: React 19, Vite+ (`vp`), TypeScript, Tailwind v4 (utilities only), shadcn-compatible
structure (`components.json`, `src/components/ui`, `src/lib/utils.ts`), local WOFF2 fonts,
local SVG artwork. No remote images.

Final state: static Hallmark lint is clean on `src` and `dist`; the rendered tier is
`0 FAIL, 0 REFLEX, 0 WARN, 2 NOTE`. No waivers are used. The two notes are source-copy
lengths, explained in §8.

---

## 1. Pinned decisions that override a pack

The design-system search returned a generic SaaS system: trust blue `#2563EB`,
Calistoga + Inter, a blue primary with an orange CTA. The attached source is warm
paper, ink and one ember signal with a serif display face. Two rules decide the
conflict:

- impeccable, *The brief wins* (`design-system/impeccable/SKILL.src.md`): honor a
  pinned palette even when it conflicts with a generated pattern.
- ui-ux-pro-max's own master file says page-level rules override the master.

So the generated palette and type pairing were rejected and recorded in `SDD.md`
(design-system section). What was kept from that pack: the 4/8/16/24/32/48/64
spacing scale, the three-step radius ladder, and the section anatomy. Those survive
as tokens in `src/index.css:57-60` (`--gap-col`, `--radius-control`, `--radius-card`,
`--radius-field`).

Token sources kept in the repo: `design-system/emberai/MASTER.md`,
`design-system/emberai/tokens.css`, `design-system/emberai/tokens.json`.

---

## 2. Hallmark: the gates that shaped the build

The stamp is the first non-empty line of the CSS and carries the page's posture, nav,
footer, hero and signature (`src/index.css:1-5`). The production bundle keeps the same
stamp as line 1 because the bundler would otherwise drop it: `scripts/stamp-build.mjs`
prepends it to every built stylesheet, and `build.cssMinify: false` in
`vite.config.ts:35-37` preserves the inline critical block in `index.html`.

| Gate | Requirement | Where it is met |
|---|---|---|
| 20 | Stamp on the first CSS line | `src/index.css:1`, `src/styles/sections.css:1`, restamped by `scripts/stamp-build.mjs:1-20` |
| 24b | 4px spacing rhythm | All section padding/margins normalized to 4px steps; shared rhythm tokens `src/index.css:57,69-71`; section values `src/styles/sections.css:123-141,217-241` |
| 37 | At most three font families | Fraunces, Instrument Sans, IBM Plex Mono declared once at `src/index.css:61-63` |
| 47a | No faux browser chrome | The invoice preview is an invoice record, not a window: `.invoice-record` / `.record-bar` / `.record-brand` / `.record-path` at `src/index.css:410-441`, markup in `src/components/InvoicePreview.tsx:8-16` |
| 48 | No colour literals outside tokens | Card hairline and dark-band edge lifted to `--rule-card` / `--paper-edge` (`src/index.css:55-56`) and consumed at `src/styles/sections.css:16,75,160` |
| 26 / 26b | Visible focus and a press state | Global ring `src/index.css:124-128` and `index.html:28-32`; press `src/index.css:216-217`; disabled `src/index.css:219-223` |
| 34 | `overflow-x: clip` on html and body | `src/index.css:82,90` plus the pre-paint inline rule `index.html:24-27` |
| 10a | No `transition: all` | Every transition names its property, e.g. `src/index.css:187,210,323` |
| 44c | The hero fills its screen, and only its screen | `src/index.css:365` (`min-height: calc(100svh - var(--header-h))`), symmetric padding at `:369`, centered grid at `:371-373` |
| 79 | No dead band between hero content and the fold | Same two rules, plus the taller visual: invoice body padding at `src/index.css:444`, row rhythm at `:490` |
| 58 | About 80 words on the first screen | Not reachable without changing source copy; recorded as a note, not a waiver (§8) |

The rendered geometry that closes 44c/79: hero `81 → 900px` at 1440×900 (exactly the
fold), invoice record `511px` tall, copy column vertically centred. Before the fix the
hero ended at 688px with a 212px dead band.

---

## 3. impeccable: craft floor

Taken from `design-system/impeccable/reference/craft-floor.md`, applied as follows.

- **Contrast** (`skill-color-verify-contrast`): secondary text is `--muted #6f665b`,
  measured at 5.13:1 on paper and 4.67:1 on raised, so 13px notes and footer text pass
  4.5:1. Token at `src/index.css:46`; used by `.hero-note`, `.studio-foot`,
  `.close-note`, `.record-path`.
- **Depth** (`skill-color-no-glow-halo`): one shadow, offset with soft blur, no
  zero-offset halo: `--shadow-window` at `src/index.css:68`.
- **Spacing** (`skill-layout-spacing-rhythm`): one column gap token `--gap-col`
  (`src/index.css:57`) used by hero, studio head, close and footer; tight groups inside
  cards, generous separation between sections.
- **Type** (`skill-typo-floor`): display tracking stays above the floor (`-0.032em` on
  `h1` at `src/index.css:379`, `-0.036em` in the helix), headings use
  `text-wrap: balance` (`src/index.css:144,378`; `src/styles/sections.css:134,194`),
  body copy uses `text-wrap: pretty` (`src/index.css:148`), figures use
  `font-variant-numeric: tabular-nums` (`src/index.css:456,469,499`;
  `src/styles/sections.css:176`).
- **Motion** (`skill-motion-floor`): two authored moments only, both supplied
  components (§6). Easing and duration tokens at `src/index.css:64-67`
  (`cubic-bezier(0.22, 1, 0.36, 1)`), no scattered section fades; the entrance is a
  single load sequence at `src/index.css:554-573`.
- **States** (`skill-floor-shipping`): hover on nav, login, buttons and cards; press on
  buttons; disabled styling; keyboard focus everywhere. Loading, error and empty states
  do not exist on this surface: there is no form, request or list to fill.
- **Browser surfaces** (`skill-craft-browser-surfaces`): selection colour
  (`src/index.css:102-105`), focus ring, tabular numerals, underline offsets on inline
  links. Scrollbar and caret are left at platform defaults on purpose: this is a long
  document and the native scrollbar is the honest affordance.
- **Copy** (`skill-copy-design-material`): every visible sentence is in the pinned
  source; the only authored strings are structural (mono path, "1/6" step counters).
- **Coverage** (`skill-floor-brief-coverage`): all source sections are present, with the
  nav anchors resolving to real targets (`SDD.md`, anchor table).

---

## 4. taste-skill: house rules and page plan

From `design-system/taste-skill/SKILL.md`:

- **Rule 2, every visual renders**: verified by `scripts/qa.mjs` (55/55 images at
  320-768, 87/87 at 1024-1440) and by the band coverage measurement in §7.
- **Rule 4, equal left and right edges**: one `--wrap` and one `--gutter`
  (`src/index.css:70-71`); the 1180px content box is centred, so both edges land on the
  same line at every width.
- **Rule 5, hover and press**: buttons lift 1px on hover and press down 1px on click
  (`src/index.css:216-221`), nav and footer links change colour, and the studio plates
  (a decorative band) are deliberately not given hover lift, because they are not links.
- **Rule 9, addresses**: the closing action is `mailto:hello@emberai.example`
  (`src/components/Close.tsx`), a `.example` address rather than a real one.
- **Page plan**: software kind, so a dealt hero and a product-led middle. Navigation has
  six links and one ember action; footer is an oversized mast over two link groups
  (`src/components/Footer.tsx`, `src/styles/sections.css:217-241`).

Deliberate exception, recorded rather than hidden: rule 3's one-or-two-screens section
height is broken by the trail section (five screens, `src/components/HelixSection.tsx:8-9`)
because the client supplied a pinned scroll-driven hero and asked for it in that slot.
The hero itself is exactly one screen, and the studio section is 859px at 1440.

---

## 5. unslop: the direction

From `design-system/unslop/SKILL.md`:

- **One bright element**: the ember field with the invoice helix is the one saturated
  surface; everything else is paper, ink and hairline rules. The invoice record in the
  hero is the second, quieter object.
- **Quiet chrome**: header and footer use tinted neutrals; a single ember primary action
  per view (`src/index.css:180-210`).
- **A clear idea**: the page shows one invoice moving from sent to paid, not a dashboard
  tour. The trail is the spine of the content (`src/data/invoice.ts`, `src/data/helix.ts`).
- **Text on calm space**: the hero headline sits in the paper column, never over the
  invoice artwork (`src/components/Hero.tsx:4-20`, grid at `src/index.css:369-373`).
- **Real product, real material**: INV-0142, Costa Design Studio, $2,480.00, Dec 1/8/10/15,
  $1,800/$560/$120 — all from the source. No stock photography; the artwork is generated
  locally by `scripts/generate-art.mjs`.
- **Signature**: the ember flame replaces the check on the paid row
  (`src/components/InvoicePreview.tsx:52-56`, `src/index.css:532-541`) and reappears in
  the wordmark.
- **Do not**: no emoji, no dead `#` anchors, no invented logos or metrics. QA checks all
  three (`scripts/qa.mjs`).

---

## 6. The two supplied motion components

### Helix ribbon (`src/components/ui/helix-ribbon-hero.tsx`)

Used for "Every invoice, followed through". Adaptations, all visible in
`src/components/HelixSection.tsx:8-23`:

- The component's internal portfolio nav is not rendered; the heading is an `h2` with
  `id="trail-title"` and the section is labelled "Invoice trail".
- Type is the page's Fraunces; the portrait art is the invoice seal; six invoice-state
  panels carry source facts as captions ("Sent, Dec 1", "Reminder, Dec 8", "Paid, Dec 10",
  "Due Dec 15", "Costa Design Studio", "$2,480.00").
- `autoPlay={false}`, `screens={4}`, `height="100svh"`, so the sequence is driven by the
  reader's scroll, not a timer.
- The section wrapper is a `div` (`src/components/HelixSection.tsx:6`), so the component's
  own `<section>` is the only landmark.

Two behavioural fixes came out of the visual pass:

1. **The mid-sequence hole.** With the original phase map the ribbon left at p≈0.42 and
   the card grid only arrived at p≈0.53, leaving a nearly blank ember screen (measured
   4% ink at 1440, 6% at 375 at the 50% sample). The phases now overlap:
   `helix: [0.02, 0.54]`, `grid: [0.38, 0.48]`, `gridScroll: [0.64, 0.92]`
   (`helix-ribbon-hero.tsx:66-73`). A 41-step scroll sweep now bottoms out at 16.5% ink
   in the transition, and the composition is continuous.
2. **Reduced motion.** The calm path used to fade the headline out at 20% and fade cards
   in at 42%, a blank screen for reduced-motion readers. Reduced motion now gets one
   static screen: no pinned run (`helix-ribbon-hero.tsx:609`), heading, portrait and bio
   stay visible, cards stay hidden (`:469`). Verified with an emulated
   `prefers-reduced-motion: reduce` page: section height 900px, h2/portrait/bio opacity 1,
   zero visible cards.

Text is still real text, the heading has an `aria-label`, and the animated card grid is
`aria-hidden`, so the sequence is decorative while the words remain readable.

### Tilted grid (`src/components/ui/tilted-grid-hero.tsx`)

Used for the curved band in "From the studio to the screen"
(`src/components/StudioSection.tsx:15-27`): six 16:9 studio artifacts, `speed={5}`,
`tileHeight={30}`, `curve={72}`, `fade={14}`, decorative (`aria-hidden="true"`), with the
source caption line beneath. The row is built from 16 flat facets per tile (geometry at
`tilted-grid-hero.tsx:16-77`), so the bend is real perspective rather than a CSS mask.

Two adaptations: theme utilities were replaced with page classes `.tile-face`,
`.tile-start`, `.tile-end` (`src/index.css:664-673`) so no Tailwind palette leaks into the
bundle; and all six artwork grounds were unified to `--card` (`scripts/generate-art.mjs`,
studio entries) so each plate reads against the `--raised` band instead of disappearing
into it.

---

## 7. Verification record

| Check | Result |
|---|---|
| `tsc -b --noEmit` | pass |
| `bun run build` | pass; CSS 22.7 kB (5.0 kB gzip), JS 280 kB (89 kB gzip) |
| Static Hallmark, `src` + `index.html` | 0 FAIL, 0 REFLEX, 0 WARN, 1 NOTE |
| Static Hallmark, `dist` | clean: 0 FAIL, 0 REFLEX, 0 WARN across 2 files |
| Rendered Hallmark (`--render`, built preview) | 0 FAIL, 0 REFLEX, 0 WARN, 2 NOTE |
| `scripts/qa.mjs` at 320/390/768/1024/1280/1440 | no console errors, no overflow, no dead anchors, all images load |
| Helix scroll sweep, 41 samples at 1440 and 375 | no blank frame; minimum mid-sequence ink 16.5% |
| Helix captions at 1440/1024/375 | 0px overflow; each caption fits its card |
| Studio band coverage, 1440 | plates cover 99.3% / 94.3% / 88.3% of left/centre/right thirds; 99% / 98% / 85% of top/middle/bottom rows |
| Studio foot at 1024/1440 | one line; stacks to two lines at 375 without clipping |

---

## 8. Open items and honest limits

- **The two notes are copy length, not layout.** The hero paragraph is 21 words and the
  first screen carries 85 words, both from the pinned source. The page cannot shorten
  them without editing the client's copy, so they are recorded as notes. No waiver was
  filed, because a waiver would suggest a design exception where the real constraint is
  the brief.
- **No waivers at all.** Every reflex finding was fixed in the layout or the component.
- **Reduced motion changes the shape of the trail**, not just its speed: one screen
  instead of a five-screen pin. That is deliberate; a pinned empty scroll is worse than a
  shorter section.
- **The studio band is a timed loop.** It pauses under `prefers-reduced-motion` and is
  decorative, but it is an auto-moving element, which taste-skill rule 5 would normally
  exclude. It is kept because the curved row was the supplied component for this section.
- **Not checked by machine**: whether the helix feels right at speed, and whether the
  curve of the studio band reads as a cylinder rather than a flat row. Those need a human
  eye on a real display.

---

## 9. Motion libraries added after the first build (second pass)

The first build used only the two supplied components and plain CSS. The brief asked for real
Motion, GSAP and Lenis, so these were added and are used in code:

- **Motion (`motion/react`)**: `src/components/SplitText.tsx` letter-by-letter reveal inside a word
  mask on the three page headlines (hero h1, studio h2, closing h2); `src/components/Reveal.tsx`
  fade-and-rise on the hero invoice mock. Both respect `prefers-reduced-motion`.
- **Lenis + GSAP ScrollTrigger**: `src/lib/smooth.ts` smooth scroll wired to the GSAP ticker, and a
  scrubbed parallax on elements marked `data-parallax` (hero invoice mock). Disabled under reduced motion.
- `src/components/ConceptBadge.tsx`: the bottom-left "Concept Preview - Designed by Wellyson" badge.
- Build fix: public asset paths in TS data now use `./art/...` so the page works from a GitHub Pages sub-path.

## 10. Third pass: UI UX Pro Max actually driving the look (v2)

Ran `design-system/ui-ux-pro-max/scripts/search.py --design-system` for "invoicing SaaS fintech". Its output was applied:
- **Style: Glassmorphism** (backdrop blur 10-20px, 1px light border, layered depth): glass header, glass invoice card, floating glass chips (Motion float loop), glass feature cards.
- **Pattern: Hero + Features + CTA**: added the missing Features section ("Three jobs, handled", copy only from the existing brief).
- **Accent/CTA kept ember orange** (#c2410c / #EA580C family), light mode only (the tool says avoid dark for this product).
- Depth: three blurred ember/amber/rose orbs with GSAP parallax at different speeds, dot grid mask.
- Checklist items applied: SVG icons (lucide, no emoji), cursor/hover transitions 220-420ms, reduced-motion respected, 375/768/1024/1440 checked.
- Not applied: the tool suggested Calistoga/Inter fonts; kept Fraunces + Instrument Sans (already self-hosted).
- Bug fix: Helix headline measured at 100px but rendered at ~40px; Fraunces optical-size axis made mobile text 19% wider, so the portrait overlapped the headline and line 2 was clipped. Fixed with font-optical-sizing:none.

## 11. Fourth pass (v3): the reel's method, applied for real

Source: Wellyson's reel. It shows (a) a design-taste skill with "AI TELLS - FORBIDDEN PATTERNS", (b) `transition: linear 200ms` replaced by `spring(stiffness 150, damping 9)`, (c) a Figma MCP step.
- (a) is `design-taste-frontend` (Leonxlnx/taste-skill, section 7 "The 100 AI Tells"). (b) is Emil Kowalski's `emil-design-eng`. Both SKILL files are in `design-system-skills/`.
- Forbidden patterns removed from v2: the 3 equal feature cards (now a 2-column zig-zag list with divide lines, no card grid); neon/mesh glow orbs (now one flat tinted panel); the serif display face on a software UI (Fraunces replaced by Geist + Geist Mono, self-hosted); the oversized H1 (4.6vw, was 6vw); icon tiles (Phosphor icons, one weight).
- Springs, no linear/eased tweens: every entrance (`Reveal`, `SplitText`, feature rows) uses `{type:"spring", stiffness:150, damping:12-14}`; buttons use `whileHover y:-2` and `whileTap scale:.97` springs (`MotionLink`); no `scale(0)` starts.
- Not done: the Figma MCP step (no Figma file or MCP access in this environment).
- Fixes: badge moved to bottom-centre (it covered the helix bio text); the helix art's serif text switched to sans to match.
