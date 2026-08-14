@AGENTS.md

# Project Guide — Client Landing Page

## Context
- High-value client landing page. Design fidelity is non-negotiable.
- `/designs` — one reference image per section. Build to match, not to interpret.
- `/public/images` — section background assets. Use as-is; don't regenerate or restyle.

## Before writing any code
1. Open every image in `/designs` and list out the sections in order, with their layout, copy, and color/typography cues.
2. Check `.claude/skills` for anything relevant (design tokens, animation patterns, accessibility rules) and apply it — don't rediscover conventions that already exist.
3. Confirm the stack (framework, styling approach, animation libs) and record it here if it isn't already fixed, so later sections stay consistent.

## Stack (fixed — don't swap per section)
- **Next.js 16.3** App Router, React 19.2, TypeScript. `cacheComponents` + `partialPrefetching` on.
- **Bun** is the package manager. `bun add`, `bun run dev`, never npm/yarn/pnpm.
- **Tailwind v4**, CSS-first. Tokens live in `@theme` in `app/globals.css` — no `tailwind.config.ts`.
- **Three.js** via `@react-three/fiber` + `@react-three/drei`. R3F 9 pins React `>=19 <19.3` — check that ceiling before bumping React.
- **motion** for scroll-linked reveals and section transitions. **lenis** for smooth scroll.
- **Phosphor** for icons: import from `@phosphor-icons/react/ssr`, not the root. The root entry uses `useContext` and forces a client boundary; `/ssr` renders in Server Components. Hand-build SVGs only for dividers/decorative work Phosphor doesn't cover.
- `clsx` + `tailwind-merge` for conditional classes. Prettier sorts Tailwind classes on save.

## Type
- **Instrument Serif** (display) + **Instrument Sans** (body), both via `next/font/google`, exposed as `font-serif` / `font-sans`.
- The serif is 400-only. Every serif use in the designs is regular weight — if a heading seems to need bold, it's the wrong reading of the design.
- Headings pair upright + true italic on the accent word ("*Momentum*", "*of work*", "*teammate*", "*No surprises*"). Use real `italic`, never a synthesised slant.
- The `/designs` images are AI-generated mockups; their body text is generic grotesque mush with no identifiable typeface. Match the *character* — quiet sans, serif carries the personality — not the pixels.

## Color
- Tokens in `app/globals.css` `@theme`, sampled from `/designs` (median for solid fills, 5th-percentile-darkest for text strokes) — not eyeballed. Don't re-pick them by eye.
- Two dark families, each with a text tone and a *darker* fill tone: `ink`/`ink-surface` (near-black) and `accent`/`accent-surface` (forest green). The design uses near-black for the nav pill and green for CTAs — that distinction is deliberate, don't collapse it.
- `surface` sits **lighter** than `ground`; cards lift off the page rather than recede. Borders are near-invisible (~6% darker than surface) — reach for the lift, not a hard rule.
- The six mockups drift in warmth (#f9f8f5 → #f2eeea) because they're separately generated. Tokens use the mean; treat any per-image difference as noise, not intent.
- Light-only. None of the designs have a dark variant — don't invent one.

## Build order — one step at a time, don't skip ahead
1. Scaffold: project structure, base config, design tokens (colors/fonts/spacing pulled from the design images).
2. Build one section's static layout first — responsive, matching the design pixel-for-pixel — before any animation.
3. Add that section's Three.js/SVG motion only after the static version is approved.
4. Repeat steps 2–3 for each remaining section, in design order.
5. Wire up cross-section scroll transitions last, once every section works independently.
6. Final pass: performance, accessibility, responsiveness audit across all sections together.

Section-specific assets (scenes, SVGs) live next to that section, not in a shared folder by default. Promote to `/shared` only once something is actually reused.

## Three.js
- Use it where it earns its cost: section-to-section transitions, ambient background motion, hero interactivity. Static decorative shapes go in SVG/CSS, not a WebGL canvas.
- Lazy-load/code-split scenes so they don't block first paint.
- Dispose geometries/materials and cancel animation frames on unmount.
- Respect `prefers-reduced-motion` with a static fallback.
- One canvas per transition/section — avoid stacking multiple live WebGL contexts.

## Custom SVG
- Hand-build SVGs for icons/dividers/decorative elements not covered by `/public/images`.
- Keep them lean: proper `viewBox`, minimal nesting, `currentColor` where a themeable stroke/fill makes sense.

## Code style
- One component per file, one folder per section.
- Comments are single-line and explain *why*, not what: `// Rotates icon on scroll`, not a restatement of the code. No block comments.
- No abstraction until it's needed twice — don't pre-build a generic `Section` wrapper for a single use case.
- Name components after the design's own section names.
- Any number derived from `Math.sin/cos/tan/pow/exp` that ends up in server-rendered markup must go through `stable()` in `shared/stageGeometry.ts` first. Those functions aren't required to be correctly rounded, so Node and the browser can disagree in the last bit and React reports a hydration mismatch. Client-only scenes (`ssr: false`) are exempt; stage-geometry modules and every `*Fallback` are not.

## Verify before moving to the next section
- Background image loads correctly and is optimized.
- No console errors/warnings.
- Basic keyboard/screen-reader check on interactive elements.

## Definition of done
- All sections match their designs at all target breakpoints.
- Transitions are smooth, don't jank on scroll, and degrade gracefully without JS/WebGL.



