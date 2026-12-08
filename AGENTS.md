# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## EmberAI landing page

- Copy is pinned to the attached `emberai-copy-source.html`; never rename the product or invent claims, customers, logos or figures. `PRD.md` §5 lists verbatim strings.
- Stack: React 19 + Vite (Vite+) + TypeScript + Tailwind v4. shadcn-compatible layout: `components.json`, `src/components/ui`, `src/lib/utils.ts`.
- Design tokens and the Hallmark stamp live at the top of `src/index.css`. Local fonts are in `public/fonts`; generated SVG artwork is in `public/art` (regenerate with `node scripts/generate-art.mjs`).
- The supplied Helix and Tilted Grid components are adapted at `src/components/ui/`; the Helix's internal nav is intentionally not rendered.
- QA: `bun run typecheck`, `bun run build`, `node scripts/qa.mjs` (needs the dev server on :3000). Playwright uses `/usr/bin/chromium-headless-shell` here.
- Design-system sources are pruned to docs/scripts; upstream commits are in `design-system/SOURCES.md`.
