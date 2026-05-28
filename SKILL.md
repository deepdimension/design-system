---
name: deepdimension-design-system
description: Use this skill when designing or implementing UI for DeepDimension (딥디멘션). Korean-first, teal-led, friendly Toss-leaning aesthetic. Apply whenever you produce visual designs, write React components for DeepDimension products, or generate documents/screens consumed by their teams.
version: 0.1.0
---

# DeepDimension Design System — Skill File

This file tells any Claude (Design, Code, API) **how to use** the system defined in [`DESIGN.md`](./DESIGN.md). The DESIGN.md is the *what*; this is the *how*.

If you're working in this repo, prefer existing patterns over inventing new ones. If you're generating new screens, follow §"Generating a screen" below.

---

## Identity in one line

> A Korean **3D / AI visual-solution** company (tagline: *3D AI Visual Solution*) using teal as primary, coral as a single accent, generous radii and soft shadows, Korean-first typography (에이투지체 display + Freesentation body), comfortable density. Grounded · Considered · Approachable.

Visual-solution context matters: outputs should read as **technically confident** (precise, calibrated, premium) before they read as friendly. Tossish softness is fine; cute is not.

If you can't recall a value, **read the token name** — it usually tells you the answer (`--bg-default`, `--text-strong`, `--action-primary`).

---

## Core operating rules

These are the rules that, if violated, will produce off-brand output:

1. **Semantic tokens only in components.** Never write `var(--color-teal-500)` in a component. Use `var(--action-primary)`, `var(--text-strong)`, `var(--bg-subtle)`, etc. Primitives are for the token system itself.
2. **One coral element per view.** Coral is the accent — CTA, badge, highlight, or focus indicator. Pick one. If you find yourself reaching for coral twice on a screen, the second one is wrong.
3. **Korean is the default reader.** Treat 한글 layout, line-height, and font choice as first-class. Left-align Korean body text. Use 에이투지체 for display, Freesentation for body. Both load via `@deepdimension/tokens/css`.
4. **Pick from the scale, don't invent.** Type scale, spacing, radii, shadows — all come from tokens.json. If a value isn't in the table, change the table (with a reason) or use the nearest token.
5. **Every interactive surface defines five states.** default · hover · active · focus · disabled. Loading and error where relevant. Missing states are bugs.
6. **WCAG AA is non-negotiable.** 4.5:1 body text contrast, 3:1 large text. Visible focus ring on every keyboard-reachable element. We ship the 2-stop `--shadow-focus` ring for this purpose — use it.
7. **Soft over sharp.** Tossish radii (md=10, lg=16, xl=24), soft multi-step shadows, gentle easing. Avoid hard 0/2px radii or razor borders unless intentional.

---

## Stack snapshot

| Layer | Tech |
|---|---|
| Tokens | W3C DTCG `00-foundation/tokens.json` → Style Dictionary v4 → `@deepdimension/tokens` |
| Styles | Tailwind CSS v4 (`@theme` from tokens) + CSS custom properties for semantic tokens |
| Components | React 19 + CVA + Radix Slot primitives (`@deepdimension/ui`) |
| Bundling | tsup (ESM-only) |
| Catalog | Storybook 10 (`apps/docs`) |
| Apps | Next.js 15 (planned: `apps/website`) |

Token build emits four CSS targets in `packages/tokens/dist/`:
- `tokens.css` — all `:root` vars + typography utilities, framework-agnostic
- `tailwind.css` — `@import "tailwindcss"` + `@theme` primitives (for Tailwind apps)
- `typography.css` — `.text-*` utility classes only
- `fonts.css` — `@font-face` for both brand families

---

## Generating a component

When asked to add a new component:

1. **Find the nearest existing component** and use it as a template. Don't invent a new style language. The closest analogs:
   - Action surface (filled, with hover/active) → start from `Button`
   - Form control (border, focus, disabled, error) → start from `Input`
   - Container surface (border + shadow + interactive lift) → start from `Card`
   - Status indicator (pill, status palette, optional dot) → start from `Badge`
2. **List the semantic tokens it consumes** (`--bg-*`, `--text-*`, `--border-*`, `--action-*`). Never reach for primitives.
3. **Variants via CVA**, types exported via `VariantProps<typeof xxxVariants>`. Default variant + default size in `defaultVariants`.
4. **Polymorphic root via `asChild` + `@radix-ui/react-slot`** when the component might wrap a link, button, or arbitrary element.
5. **Filled variants get inset top highlight**: `shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10)]`. This is the brand surface signature.
6. **Press feedback** on interactive controls: `active:scale-[0.97]` + emphasis easing.
7. **Focus ring**: `focus-visible:shadow-[var(--shadow-focus)]`. The 2-stop ring is already in the token.
8. **Add a `*.stories.tsx`** with at least: one story per variant, one Sizes story, one Disabled/Error story, one AllVariants overview.
9. **Add the export to `packages/ui/src/index.ts`.**

Skeleton:

```tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const xVariants = cva(
  ["...base classes..."].join(" "),
  {
    variants: { variant: { /* ... */ }, size: { /* ... */ } },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface XProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof xVariants> {}

export const X = React.forwardRef<HTMLElement, XProps>(({ className, variant, size, ...props }, ref) => (
  <element ref={ref} className={cn(xVariants({ variant, size }), className)} {...props} />
));
X.displayName = "X";

export { xVariants };
```

---

## Generating a screen / page

1. **Decide the archetype**: marketing · dashboard · form · detail. Density and rhythm differ.
2. **One H1, one primary CTA, at most one coral element** per view.
3. **Grid**: 12 columns, max-width 1200px desktop, generous gutters (`--space-7` desktop, `--space-5` mobile).
4. **Vertical rhythm**: section break = `--space-8` or `--space-10`. Card-to-card = `--space-5`. Inside-card = `--space-5` or `--space-7`.
5. **Korean copy first**, then English where dual-language is needed. Verify 에이투지체 loads — fall back to Pretendard if hosting context doesn't bundle the font.
6. **Mobile (`< md`) before desktop**. Display sizes step down one tier below `md`. Container becomes full-bleed with 16px padding.
7. **Verify a11y** before declaring done: keyboard reach, contrast, focus ring visible against the surface beneath.

---

## Generating imagery / illustration prompts

- **Photography brief**: soft daylight, muted teal cast, considered composition. No generic stock office shots, no overly saturated subjects.
- **Illustration brief**: geometric, two-tone (teal + coral on neutral), no gradient soup, sharp edges with rounded joins.
- **Iconography brief**: 1.5px stroke, rounded joins, 24×24 base grid. Match the corner softness of the rest of the system.

---

## Quick reference — most-reached tokens

| Intent | Token |
|---|---|
| Page background | `--bg-default` |
| Card / section surface | `--bg-subtle` |
| Hover surface, input bg | `--bg-muted` |
| Headline color | `--text-strong` |
| Body color | `--text-default` |
| Secondary / caption | `--text-muted` |
| Brand inline emphasis | `--text-brand` |
| Primary CTA fill | `--action-primary` (+ `-hover`, `-active`) |
| Accent CTA fill | `--action-accent` |
| Default border | `--border-default` |
| Subtle separator | `--border-subtle` |
| Focus ring | `--shadow-focus` |
| Resting card shadow | `--shadow-1` |
| Hover card shadow | `--shadow-3` |
| Modal shadow | `--shadow-5` |
| Default radius (buttons, inputs) | `--radius-md` (10px) |
| Card radius | `--radius-lg` (16px) |
| Modal radius | `--radius-xl` (24px) |
| Spring transition | `var(--duration-base) var(--easing-emphasis)` |

---

## Common mistakes to refuse

- ❌ "Make the success button green." → Status colors are for *status*. Use `accent` or `primary` for action.
- ❌ "Use a 6px radius for the card." → Pick from the scale (`--radius-lg` = 16px). If you really need 6, change the token.
- ❌ "Make the body text Pretendard." → Pretendard is a fallback, not a brand. Use `--font-family-body` (Freesentation).
- ❌ "Add a gradient background to the whole page." → Brand surfaces are largely flat. Gradients live on primary/accent CTAs only.
- ❌ "Add a second coral element here." → One per view. Promote the existing coral to whichever surface needs the strongest call.
- ❌ "Use Tailwind's default `bg-blue-500`." → Our palette is teal/coral/gray/status. Tailwind blue doesn't exist in this system.

---

## When unsure, ask

Before generating, ask the human:

- Marketing site, in-product UI, or internal tool? *(drives density & polish)*
- Korean-only, English-only, or bilingual? *(drives font fallback + line-height)*
- What status is being communicated, if any? *(drives status palette usage)*
- One-off page or part of a flow? *(drives component-reuse vs. ad-hoc layout)*
- Light mode only, or do we need dark? *(v0.1 ships light only; dark is a planned expansion)*

If the answer to any of these is unclear and you proceed anyway, you will produce off-brand output.

---

*v0.1 — Aligned with `DESIGN.md` v0.1. Update both files together when the system evolves.*
