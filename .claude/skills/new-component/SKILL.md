---
name: new-component
description: Create a new React component or section in this project following its conventions. Use whenever adding a component, section, or page. Covers file placement, Tailwind brand tokens, Turkish comments, inline SVG icons, and motion.
---

# New component

Conventions for adding a React component to this Vite + React 19 project.

## Where files go

- `src/components/` — reusable UI (`Header`, `Footer`, `ProductCard`, …).
- `src/pages/` — full pages composed from components (`Home`).
- `src/hooks/` — data/logic hooks (`useProducts`).
- `src/api/` — data access (`products.js`). See the `add-product-data` skill.
- `src/utils/` — pure helpers.

## Conventions

- **Default export**, function component, PascalCase filename matching the name.
- **Comments are in Turkish**, matching the whole codebase. Add a short comment
  above the component saying what it is, and above non-obvious blocks.
- **Styling** uses Tailwind v4 with the project's brand tokens (`bg-brand`,
  `text-sage`, `bg-cream`, `font-franklin`, …). See the `styling-tokens` skill —
  never hardcode hex.
- **Icons** are inline `<svg>` with `stroke="currentColor"` — there is **no icon
  library**. Follow the `NavIcon`/`SocialIcon` pattern (icon paths in an object,
  a small wrapper component) as in
  [Header.jsx](../../../src/components/Header.jsx).
- **Sections** wrap in `<section id="…" className="… py-24 font-franklin">` and
  center content with `<div className="mx-auto max-w-7xl px-6">`, matching
  existing sections.
- **Animation** uses Framer Motion via the shared variants — see the
  `add-animation` skill. New scroll-in sections should reveal with
  `whileInView` + `viewport`.

## After creating

- Wire it into its parent (usually [src/pages/Home.jsx](../../../src/pages/Home.jsx)).
- Run `npm run lint` and `npm run build` to confirm it's clean.
