---
name: styling-tokens
description: Style UI in this project with the correct brand/palette and font tokens instead of hardcoded hex or arbitrary values. Use whenever adding colors, backgrounds, rings, or fonts to a component.
---

# Styling tokens

Colors and fonts are defined once in the `@theme` block of
[src/index.css](../../../src/index.css) (Tailwind v4). Use the token utilities —
do **not** hardcode hex values or `bg-[#...]` arbitrary classes.

## Brand colors

| Token            | Hex       | Utilities                                        |
|------------------|-----------|--------------------------------------------------|
| `brand`          | `#40826d` | `bg-brand` `text-brand` `ring-brand`             |
| `brand-light`    | `#7fb3a0` | `bg-brand-light` …                               |
| `brand-dark`     | `#2f6152` | `bg-brand-dark` …                                |

## Site palette

| Token       | Hex       | Utilities                       |
|-------------|-----------|---------------------------------|
| `platinum`  | `#e5e4e2` | `bg-platinum` …                 |
| `sage`      | `#5f8575` | `bg-sage` `text-sage` `ring-sage` |
| `sage-dark` | `#4c6b5e` | `bg-sage-dark` …                |
| `cream`     | `#f9f6ee` | `bg-cream` …                    |
| `almond`    | `#eaddca` | `bg-almond` …                   |

## Fonts

- `font-franklin` → "ITC Franklin Gothic LT Pro" (Medium/500). The default
  display face; apply it on section wrappers, matching existing components.
- `font-axiforma` → "Axiforma" (Regular/400 + Bold/700). Alternative face —
  usable where a cleaner geometric sans is wanted.

Both `@font-face` files live in `public/fonts/` and both are tokens in the
`@theme` block of `index.css`. Use the utilities (`font-franklin`,
`font-axiforma`) — don't set `font-family` inline.

## Rules

- Prefer a token utility over any hex. `bg-brand`, not `bg-[#40826d]`.
- A few older files still use `bg-[#E5E4E2]` — that's `bg-platinum`; use the token
  in new/edited code.
- Neutral greys (slate-*) and black/white opacities (`text-white/70`,
  `ring-white/25`) are fine as-is — they're structural, not brand colors.
- Need a new brand color? Add it to the `@theme` block in `index.css` so it
  becomes a token, then use the utility. Don't inline it.
