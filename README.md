<div align="center">

<img src=".github/readme/01-hero.svg" alt="DeepDimension Design System (3DS) — 3D AI Visual Solution" width="100%" />

<p>
  <a href="./DESIGN.md"><img src="https://img.shields.io/badge/DESIGN.md-source%20of%20truth-23545b?style=flat-square" alt="DESIGN.md"/></a>
  <a href="./SKILL.md"><img src="https://img.shields.io/badge/SKILL.md-how%20to%20use-297376?style=flat-square" alt="SKILL.md"/></a>
  <a href="./CONTRIBUTING.md"><img src="https://img.shields.io/badge/CONTRIBUTING-how%20to%20add-5c9396?style=flat-square" alt="CONTRIBUTING.md"/></a>
  <img src="https://img.shields.io/badge/version-0.1.0-ff6b5e?style=flat-square" alt="v0.1.0"/>
  <img src="https://img.shields.io/badge/status-Foundation%20locked-1fa363?style=flat-square" alt="status"/>
</p>

</div>

---

<div align="center">

<img src=".github/readme/00-style-guide-banner.png" alt="DeepDimension Design System — style guide overview" width="100%" />

</div>

---

## What this is

**3DS** is the design system that every DeepDimension surface — product, marketing, internal tools — is built from. It is **one decision per concept**, exposed as tokens, enforced by components, and documented end-to-end in [`DESIGN.md`](./DESIGN.md).

> Korean **3D / AI visual-solution** company. Teal as primary, coral as a single accent, generous radii, soft shadows, Korean-first typography. **Grounded · Considered · Approachable** — a serious product that doesn't feel cold.

| | |
|---|---|
| **Brand** | DeepDimension (딥디멘션) |
| **Tagline** | 3D AI VISUAL SOLUTION |
| **Stack** | React 19 · Tailwind v4 · CVA · Radix Slot · tsup · Storybook 10 |
| **Tokens** | W3C DTCG → Style Dictionary v4 → `@deepdimension/tokens` |
| **Type** | 에이투지체 (display) + Freesentation (body) — bundled under `brand/fonts/` |
| **Catalog** | Storybook at `apps/docs` (`pnpm run docs`) |

---

## The model — primitive · semantic · component

Components never reach for hex codes. They reach for **roles**. That's the only rule the system really enforces — every other decision flows from it.

<img src=".github/readme/02-semantic-flow.svg" alt="Primitive → Semantic → Component" width="100%" />

- **Primitive** (`--color-teal-500`, `#23545b`) — the raw value. Only the token files reference these.
- **Semantic** (`--action-primary`) — the role: *primary CTA / brand action*. Components reference only this layer.
- **Component** — composes semantic tokens into a surface. Re-themes follow from remapping the middle column, never from rewriting the right one.

---

## Color · Teal — Brand Primary

The system is **teal-led**. The 500 stop (`#23545b`) is the brand anchor and the default `--action-primary`. The ramp gives us hover/active without choosing new colors at the component layer.

<img src=".github/readme/03-color-teal.svg" alt="Teal scale and semantic mappings" width="100%" />

## Color · Coral — Brand Accent

Coral is the *one* accent. It only earns its keep when used **at most once per view** — the CTA you want chosen, the badge you want noticed. The moment a screen has two corals, the second one is wrong.

<img src=".github/readme/04-color-coral.svg" alt="Coral scale and usage rule" width="100%" />

## Color · Neutral

Twelve grays do nearly all of the system's heavy lifting — every page background, border, body color, and inverse surface comes from this ramp. Mapped to `--bg-*`, `--border-*`, and `--text-*`.

<img src=".github/readme/05-color-neutral.svg" alt="Neutral scale and semantic mappings" width="100%" />

## Color · Status

Status colors **mean status**. They never appear as decoration. Each state has three stops (100 / 500 / 700 → surface / default / strong) for backgrounds, foregrounds, and emphasis.

<img src=".github/readme/06-color-status.svg" alt="Status palette — success, warning, error, info" width="100%" />

---

## Typography

Two families, both bundled with the system. **에이투지체** carries display weight and Korean character. **Freesentation** handles every line of UI text. Body copy is always left-aligned for Korean readers; negative tracking is only used on display sizes.

<img src=".github/readme/07-typography.svg" alt="Type scale from display-1 down to caption-2" width="100%" />

**Google Fonts substitutes** when the bundled families aren't available: `Pretendard` → `Noto Sans KR` (display 700–900) · `Pretendard` → `Inter` (body 400–600). Full table in [`DESIGN.md §3`](./DESIGN.md#3-typography-rules).

---

## Spacing

A 4px base with an exponential bias — small values give us tight inset, large values give us hero gaps. Every gap a designer picks should be from this scale; anything off-scale is a bug.

<img src=".github/readme/08-spacing.svg" alt="Spacing scale from space-0 to space-14 with rhythm guide" width="100%" />

---

## Radius

Tossish — slightly rounder than enterprise defaults to feel softer and more approachable without losing structure. **`--radius-md` (10)** is the default for buttons and inputs, **`--radius-lg` (16)** for cards, **`--radius-xl` (24)** for modals.

<img src=".github/readme/09-radius.svg" alt="Radius scale from none to full" width="100%" />

---

## Elevation · shadow

Shadows are warm-cool, derived from a teal-black (`rgba(13, 39, 44, …)`). Borders and spacing do most of the hierarchy work — shadow only earns its place when something genuinely floats.

<img src=".github/readme/10-shadow.svg" alt="Shadow ladder from flat to spotlight, plus focus ring" width="100%" />

---

## Motion

Five durations, five easings. Defaults: **`--duration-base` (250ms)** and **`--easing-standard`**. The accent easing (`--easing-emphasis`) is the one that bows out the most — it belongs on moments that need to *land*, not on routine state changes.

<img src=".github/readme/11-motion.svg" alt="Duration bars and easing curves" width="100%" />

---

## Component — Button

Six variants, three sizes. Filled variants ship an inset `rgba(255,255,255,.10)` highlight on top of every surface — that's the brand's signature edge, and you'll see it across the system.

<img src=".github/readme/12-button-variants.svg" alt="Button variants — primary, accent, secondary, tertiary, destructive, ghost" width="100%" />

Every interactive surface defines five states. Missing any of them counts as a bug.

<img src=".github/readme/13-button-states.svg" alt="Button states — default, hover, active, focus, disabled" width="100%" />

---

## Component — Input

40px default height. Brand border + 2-stop `--shadow-focus` on focus. Error state replaces the border with `--color-error-500` and shows helper text from `--color-error-700`.

<img src=".github/readme/14-input-states.svg" alt="Input states — default, focus, valid, error, disabled, with prefix" width="100%" />

---

## Component — Card

Three lives: resting (`--shadow-1`), interactive (lifts to `--shadow-3` on hover), and inverse (dark surfaces invert text and border). The accent card shows the legal place coral can live on a card.

<img src=".github/readme/15-card.svg" alt="Card variants — resting, hover, inverse" width="100%" />

---

## Component — Badge

Pill radius. Caption-1 size, weight 500. Status badges use the surface/foreground pair from the matching status stop; brand and accent badges follow the same construction.

<img src=".github/readme/16-badge.svg" alt="Badge variants — dot, solid, brand, count" width="100%" />

---

## Component — Modal

`--radius-xl` (24) · `--shadow-5` · overlay `rgba(13, 39, 44, .5)`. Widths: **480 / 640 / 800**. Destructive modals pair an outlined cancel with a destructive primary — destructive intent is the only place `error-500` lives on a button.

<img src=".github/readme/17-modal.svg" alt="Modal — destructive dialog example" width="100%" />

---

## In practice — one composed screen

Everything above, put together. One coral CTA. One focus state. One inverse strip. The same tokens everywhere.

<img src=".github/readme/18-screen.svg" alt="A composed DeepDimension landing screen" width="100%" />

---

## Do's &amp; Don'ts

<img src=".github/readme/19-dos-donts.svg" alt="Do's and don'ts — coral restraint and focus ring" width="100%" />

The full list lives in [`DESIGN.md §7`](./DESIGN.md#7-dos-and-donts). The short version:

- ✅ Reference **semantic** tokens, not primitives.
- ✅ **One coral element** per view. Pick which one earns it.
- ✅ Define **all five states** for every interactive surface.
- ✅ Maintain **WCAG AA** contrast and a visible focus ring everywhere.
- ❌ Never introduce off-scale radius / spacing / shadow values.
- ❌ Never use coral as a background fill on large surfaces.
- ❌ Never right-align Korean body copy.

---

## Quick start

```bash
pnpm install
pnpm build         # build @deepdimension/tokens + @deepdimension/ui
pnpm run docs      # open Storybook on http://localhost:6006
```

```tsx
// In any React app
import "@deepdimension/tokens/css";        // CSS variables + typography utilities
import "@deepdimension/tokens/fonts.css";  // 에이투지체 + Freesentation @font-face
import { Button, Card, Logo } from "@deepdimension/ui";

export default function Hero() {
  return (
    <Card className="p-7">
      <Logo lang="en" layout="horizontal" height={48} />
      <h1 className="text-title-1 mt-5">Make 3D visible.</h1>
      <p className="text-body-1 mt-3 text-[color:var(--text-default)]">
        DeepDimension turns volumetric data into interfaces people actually use.
      </p>
      <div className="mt-7 flex gap-3">
        <Button variant="accent" size="lg">Start free trial</Button>
        <Button variant="secondary" size="lg">Watch demo</Button>
      </div>
    </Card>
  );
}
```

---

## Repository map

```
00-foundation/        Tokens — color · type · spacing · radius · shadow · motion
  tokens/             Per-token markdown (the long-form notes)
  tokens.json         W3C DTCG source — Style Dictionary input
  preview.html        Browser-renderable preview of every token

10-components/        Component specs (per-component MD)
20-patterns/          Composite patterns (forms, navigation, empty states)
30-guidelines/        A11y, content, motion guidelines
90-meta/              Principles + meta docs

brand/
  fonts/              에이투지체 + Freesentation
  logo_png/           Production brand lockups

packages/
  tokens/             @deepdimension/tokens — CSS vars · Tailwind theme · fonts.css
  ui/                 @deepdimension/ui — React components (Button, Card, Logo, …)

apps/
  docs/               Storybook catalog

DESIGN.md             Source of truth (Claude Design ingests this)
SKILL.md              How any Claude should use the system
CONTRIBUTING.md       How to add a token or component
```

---

## Where to go next

- **Designing a screen?** → [`SKILL.md`](./SKILL.md) — operating rules + screen-generation recipe.
- **Reading the system end-to-end?** → [`DESIGN.md`](./DESIGN.md) — the canonical 9-section spec.
- **Adding a token or component?** → [`CONTRIBUTING.md`](./CONTRIBUTING.md).
- **Browsing variants in the browser?** → `pnpm run docs`.
- **Foundation deep dive?** → [`00-foundation/README.md`](./00-foundation/README.md).

---

<div align="center">

<sub>Made by DeepDimension · 딥디멘션 · 3D AI VISUAL SOLUTION</sub>

</div>
