---
name: add-animation
description: Add or change animations in this project. Use whenever a task mentions animation, motion, fade, reveal, scroll-trigger, stagger, hover/tap transitions, or Framer Motion. Enforces the shared variants in src/motion.js instead of ad-hoc CSS.
---

# Adding animations

All motion in this project uses **Framer Motion** (`framer-motion` is already a
dependency). Transform/opacity animations go through Framer Motion — never
re-implement them with raw CSS transitions or `IntersectionObserver`.

## Use the shared variants

The single source of truth is [src/motion.js](../../../src/motion.js). Import
from there rather than defining new variants inline:

- `fadeInUp`, `fadeInLeft`, `fadeInRight` — a single element revealing.
- `staggerContainer` — reveals children in sequence (0.12s apart).
- `staggerContainerTight` — tighter sequence (0.08s) for card grids / strips.
- `viewport` — the shared `whileInView` config (`once: true`, triggers slightly early).

## Patterns

**Scroll-triggered reveal** — element fades in when scrolled into view:

```jsx
import { motion } from "framer-motion";
import { fadeInUp, viewport } from "../motion";

<motion.div variants={fadeInUp} initial="hidden" whileInView="show" viewport={viewport}>
  …
</motion.div>
```

**Staggered reveal** — parent orchestrates, children just declare a variant:

```jsx
<motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={viewport}>
  <motion.h2 variants={fadeInUp}>…</motion.h2>
  <motion.p  variants={fadeInUp}>…</motion.p>
</motion.div>
```

**Hover / tap** on interactive elements — spring, not linear:

```jsx
<motion.button
  whileHover={{ scale: 1.04 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
>
```

## Rules

- **On-mount** reveals (e.g. the hero) use `initial="hidden" animate="show"`.
  **On-scroll** reveals use `initial="hidden" whileInView="show" viewport={viewport}`.
- Keep pure **color / filter / drop-shadow** hovers as Tailwind CSS classes
  (`transition-colors`, `hover:bg-...`). Only transform/opacity goes to Framer.
- Do **not** add per-component `prefers-reduced-motion` checks. The app is
  wrapped in `<MotionConfig reducedMotion="user">` in
  [src/App.jsx](../../../src/App.jsx), which disables transforms automatically.
- If you need a new reveal style, add a variant to `src/motion.js` and reuse it —
  don't scatter one-off variant objects across components.
