# Northveil

A landing page concept for a fictional AI workspace — built to a set of design
references, with WebGL centrepieces and scroll- and cursor-driven motion.

![Northveil hero](public/sc.png)

## Stack

- **Next.js 16** (App Router) · React 19 · TypeScript
- **Tailwind v4**, CSS-first — tokens live in `@theme`, there is no config file
- **Three.js** via React Three Fiber for the orbs, ripples and hero water
- **motion** for scroll-linked transforms, **lenis** for smooth scroll
- **Bun** as the package manager

## Getting started

Requires Node 20.9+ and [Bun](https://bun.sh).

```bash
bun install
bun run dev      # http://localhost:3000
```

```bash
bun run build    # production build
bun run lint
```

## Structure

```
app/          routes, layout, global CSS and design tokens
sections/     one folder per page section, with its own scene and fallback
shared/       geometry, hooks and the pearl orb reused across sections
components/   navbar, logo mark, smooth scroll
designs/      the reference images each section was built against
```

Each section owns its own 3D scene and static fallback. Scenes are code-split,
mount ahead of the viewport, and pause their frameloop once out of it.

## Notes

- Every scene has a non-WebGL fallback and is skipped entirely under
  `prefers-reduced-motion`. All copy is server-rendered — nothing waits on an
  observer to become readable.
- Layers that must line up (3D meshes, SVG leader lines, HTML labels) derive
  from one geometry module per section rather than each guessing its own radii.
- Numbers headed for server-rendered markup pass through `stable()` first;
  `Math.sin`/`cos`/`pow` are not required to be correctly rounded, so Node and
  the browser can disagree in the last bit and React reports a hydration
  mismatch.

The design references in `designs/` are AI-generated mockups used as a target,
not production assets.
