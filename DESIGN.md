# DeepDimension Design System (3DS) — DESIGN.md

> Source of truth for **Claude Design**. This file describes every decision in our brand and design system.
> When Claude Design ingests this file it will generate `colors_and_type.css`, `preview/`, `index.html`, and `SKILL.md` from the specs below.
>
> - **Brand:** DeepDimension (딥디멘션) — Korean **3D / AI visual-solution** company
> - **Tagline:** 3D AI VISUAL SOLUTION
> - **Repo:** `deepdimension/design-system`
> - **Target stack:** React + Tailwind + Next.js
> - **Version:** 0.1 (Foundation locked)

---

## 1. Visual Theme & Atmosphere

- **Mood:** Grounded · Considered · Approachable
- **Density:** Comfortable, slightly generous (Toss-leaning — favor whitespace over information density)
- **Personality:** A teal-led, structured system with a warm coral accent. Soft corners, soft shadows, gentle motion — a serious product that doesn't feel cold.

Think *Toss with a sharper structural backbone* — generous corner radii, soft multi-step shadows, deliberate whitespace, Korean-first typography, restrained color with **one expressive accent** that only shows up when it matters.

**One-sentence guidance to Claude:**
> Default to calm, structured, mostly-monochromatic layouts with generous radius and soft shadows. Use teal for trust and primary action, coral *only* for emphasis (CTAs, badges, highlights). Lean human, not industrial. Never rainbow.

---

## 2. Color Palette & Roles

All colors are exposed as CSS custom properties under `:root`. **Components must reference Semantic tokens, never primitives.**

### 2.1 Primitive — Teal (Brand Primary)

| Token | Value | Notes |
|---|---|---|
| `--color-teal-50`  | `#f0f6f7` | Pale Ice Blue |
| `--color-teal-100` | `#c1d9de` | |
| `--color-teal-200` | `#9ec1c6` | |
| `--color-teal-300` | `#5c9396` | Soft Seafoam |
| `--color-teal-400` | `#297376` | Dusty Turquoise |
| `--color-teal-500` | `#23545b` | **Transformative Teal — Brand Primary** |
| `--color-teal-600` | `#1d4951` | hover |
| `--color-teal-700` | `#174045` | active |
| `--color-teal-800` | `#093036` | |
| `--color-teal-900` | `#013137` | Midnight Teal |

### 2.2 Primitive — Coral (Brand Accent)

| Token | Value | Notes |
|---|---|---|
| `--color-coral-100` | `#ffe4e0` | |
| `--color-coral-300` | `#ffa89f` | |
| `--color-coral-500` | `#ff6b5e` | **Coral — Brand Accent** |
| `--color-coral-700` | `#d94b3f` | |
| `--color-coral-900` | `#8a2e25` | |

### 2.3 Primitive — Neutral

| Token | Value |
|---|---|
| `--color-gray-0`    | `#ffffff` |
| `--color-gray-50`   | `#f7f9fa` |
| `--color-gray-100`  | `#eef1f3` |
| `--color-gray-200`  | `#dde2e6` |
| `--color-gray-300`  | `#c2c9d0` |
| `--color-gray-400`  | `#9aa3ab` |
| `--color-gray-500`  | `#6b757e` |
| `--color-gray-600`  | `#4d5660` |
| `--color-gray-700`  | `#363d45` |
| `--color-gray-800`  | `#21262b` |
| `--color-gray-900`  | `#0f1316` |
| `--color-gray-1000` | `#000000` |

### 2.4 Primitive — Status

| Token | Value | Use |
|---|---|---|
| `--color-success-100` | `#d8f3e0` | success bg |
| `--color-success-500` | `#1fa363` | success default |
| `--color-success-700` | `#147547` | success strong |
| `--color-warning-100` | `#fff2cc` | warning bg |
| `--color-warning-500` | `#f5a623` | warning default |
| `--color-warning-700` | `#a86d0f` | warning strong |
| `--color-error-100`   | `#ffe1de` | error bg |
| `--color-error-500`   | `#e53935` | error default |
| `--color-error-700`   | `#a8201d` | error strong |
| `--color-info-100`    | `#d6ecfb` | info bg |
| `--color-info-500`    | `#2b8ee5` | info default |
| `--color-info-700`    | `#19609e` | info strong |

### 2.5 Semantic — Background

| Token | Maps to | Role |
|---|---|---|
| `--bg-default`       | `--color-gray-0`   | page background |
| `--bg-subtle`        | `--color-gray-50`  | section / card surface |
| `--bg-muted`         | `--color-gray-100` | inputs, hover surfaces |
| `--bg-brand-subtle`  | `--color-teal-50`  | brand-tinted callouts |
| `--bg-inverse`       | `--color-gray-900` | inverse / dark sections |

### 2.6 Semantic — Text

| Token | Maps to | Role |
|---|---|---|
| `--text-strong`   | `--color-gray-900` | headings |
| `--text-default`  | `--color-gray-700` | body |
| `--text-muted`    | `--color-gray-500` | secondary |
| `--text-disabled` | `--color-gray-400` | disabled |
| `--text-on-brand` | `--color-gray-0`   | text on teal / coral surfaces |
| `--text-brand`    | `--color-teal-500` | inline brand emphasis |
| `--text-accent`   | `--color-coral-500`| inline accent emphasis |

### 2.7 Semantic — Border

| Token | Maps to |
|---|---|
| `--border-subtle`  | `--color-gray-200` |
| `--border-default` | `--color-gray-300` |
| `--border-strong`  | `--color-gray-500` |
| `--border-brand`   | `--color-teal-500` |

### 2.8 Semantic — Action

| Token | Maps to | Role |
|---|---|---|
| `--action-primary`        | `--color-teal-500` | primary CTA |
| `--action-primary-hover`  | `--color-teal-600` | |
| `--action-primary-active` | `--color-teal-700` | |
| `--action-accent`         | `--color-coral-500`| accent CTA / highlight |
| `--action-accent-hover`   | `--color-coral-700`| |
| `--action-disabled-bg`    | `--color-gray-200` | |
| `--action-disabled-text`  | `--color-gray-400` | |

---

## 3. Typography Rules

### 3.1 Font Families

```css
--font-display: 에이투지체, A2GCH, system-ui, sans-serif;
--font-body:    Freesentation, system-ui, sans-serif;
--font-mono:    ui-monospace, SFMono-Regular, Menlo, monospace;
```

- **Display** (에이투지체): hero, page titles, marketing. 한글 임팩트 우선.
- **Body** (Freesentation): UI 본문, labels — all interface text.
- **Mono**: code, ids, technical readouts.

Bundled under `brand/fonts/`. Never substitute with a different display face — fall back to system sans if the file can't load.

**Google Fonts substitutes** (when the bundled families are unavailable):
- Display → `Pretendard`, `Noto Sans KR` (weights 700–900)
- Body → `Pretendard`, `Inter` (weights 400–600)

### 3.2 Weight Scale

| Token | Weight |
|---|---|
| `--fw-thin`       | 100 |
| `--fw-extralight` | 200 |
| `--fw-light`      | 300 |
| `--fw-regular`    | 400 |
| `--fw-medium`     | 500 |
| `--fw-semibold`   | 600 |
| `--fw-bold`       | 700 |
| `--fw-extrabold`  | 800 |
| `--fw-black`      | 900 |

### 3.3 Type Scale

Each style is a utility class. Components reference utilities, not raw values.

| Class | Font | Size / Line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `.text-display-1` | display | 56 / 64 | 800 | -1px   | Hero |
| `.text-display-2` | display | 48 / 56 | 800 | -1px   | Hero secondary |
| `.text-title-1`   | display | 32 / 40 | 700 | -0.5px | Page title |
| `.text-title-2`   | display | 24 / 32 | 700 | -0.3px | Section |
| `.text-title-3`   | display | 20 / 28 | 600 | —      | Subsection |
| `.text-heading-1` | body    | 18 / 26 | 600 | —      | Card title |
| `.text-heading-2` | body    | 16 / 24 | 600 | —      | Inline heading |
| `.text-body-1`    | body    | 16 / 26 | 400 | —      | Default body |
| `.text-body-2`    | body    | 14 / 22 | 400 | —      | Compact body |
| `.text-label-1`   | body    | 14 / 20 | 500 | —      | Form labels |
| `.text-label-2`   | body    | 13 / 18 | 500 | —      | Compact labels |
| `.text-caption-1` | body    | 12 / 16 | 400 | —      | Caption |
| `.text-caption-2` | body    | 11 / 14 | 400 | —      | Micro |

---

## 4. Component Stylings

Components consume **Semantic tokens only**. The specs below are the canonical patterns Claude should reproduce for any new component.

### 4.1 Button

- **Variants:** `primary` · `secondary` · `tertiary` · `accent` · `destructive` · `ghost`
- **Sizes:** `sm` (32h) · `md` (40h) · `lg` (48h)
- **Common:** radius `--radius-md`, font `.text-label-1`, focus ring `--shadow-focus`, transition `var(--duration-fast) var(--easing-standard)`.

| Variant | bg | text | border | hover | notes |
|---|---|---|---|---|---|
| primary | `--action-primary` | `--text-on-brand` | — | `--action-primary-hover` | default CTA |
| secondary | transparent | `--text-default` | `1px --border-default` | bg `--bg-muted` | neutral action |
| tertiary | transparent | `--text-brand` | — | bg `--bg-brand-subtle` | text button |
| accent | `--action-accent` | `--text-on-brand` | — | `--action-accent-hover` | **max one per view** |
| destructive | `--color-error-500` | `--text-on-brand` | — | `--color-error-700` | destructive only |
| ghost | transparent | `--text-default` | — | bg `--bg-muted` | toolbar / icon |

Disabled state (all variants): bg `--action-disabled-bg`, text `--action-disabled-text`, no hover, `cursor: not-allowed`.

### 4.2 Input

- height: 40px (md), 32px (sm), 48px (lg)
- bg: `--bg-default`
- border: `1px solid --border-default`
- radius: `--radius-md`
- padding: `0 var(--space-4)` (12px)
- font: `.text-body-2`
- placeholder color: `--text-muted`
- focus: border `--border-brand`, shadow `--shadow-focus`
- error: border `--color-error-500`, helper text `--color-error-700`
- disabled: bg `--bg-muted`, text `--text-disabled`

### 4.3 Card

- bg: `--bg-default`
- border: `1px solid --border-subtle`
- radius: `--radius-lg` (12px)
- padding: `--space-7` (24px)
- shadow: `--shadow-1` at rest; interactive cards lift to `--shadow-3` on hover

### 4.4 Navigation Bar

- bg: `--bg-default` with `border-bottom: 1px solid --border-subtle`
- height: 64px
- horizontal padding: `--space-8` (32px)
- layout: logo left · nav items center/right · primary CTA far right
- active link: color `--text-brand`, 2px underline in `--color-teal-500`

### 4.5 Badge / Tag

- radius: `--radius-full`
- padding: `var(--space-2) var(--space-4)` (4px / 12px)
- font: `.text-caption-1`, weight 500
- status variants follow status palette (`success-100` bg + `success-700` text, etc.)

### 4.6 Modal / Dialog

- bg: `--bg-default`
- radius: `--radius-xl` (16px)
- shadow: `--shadow-5`
- overlay: `rgba(13, 39, 44, 0.5)`
- padding: `--space-8` (32px)
- widths: 480px default · 640px medium · 800px large

---

## 5. Layout Principles

### 5.1 Spacing Scale (4px base, exponential bias)

| Token | px | | Token | px |
|---|---|---|---|---|
| `--space-0`  | 0  | | `--space-8`  | 32 |
| `--space-1`  | 2  | | `--space-9`  | 40 |
| `--space-2`  | 4  | | `--space-10` | 48 |
| `--space-3`  | 8  | | `--space-11` | 64 |
| `--space-4`  | 12 | | `--space-12` | 80 |
| `--space-5`  | 16 | | `--space-13` | 96 |
| `--space-6`  | 20 | | `--space-14` | 128 |
| `--space-7`  | 24 | | | |

**Application rhythm:**
- **Inset** (padding inside containers): `--space-5` / `--space-7` / `--space-8`.
- **Stack** (between siblings): `--space-3` (compact), `--space-5` (default), `--space-8` (section).
- **Inline** (between inline items): `--space-2` (tight), `--space-3` (default).

### 5.2 Grid

- 12 columns, max-width `1200px` on desktop
- Gutter: `--space-7` (24px) desktop · `--space-5` (16px) tablet · `--space-4` (12px) mobile
- Container padding: `--space-8` (32px) desktop · `--space-5` (16px) mobile

### 5.3 Radius

Tossish — slightly rounder than enterprise-default to feel softer and more approachable while staying structured.

| Token | Value | Use |
|---|---|---|
| `--radius-none` | 0       | edges |
| `--radius-xs`   | 4px     | tags inside dense rows |
| `--radius-sm`   | 6px     | small chips |
| `--radius-md`   | 10px    | **default — buttons, inputs** |
| `--radius-lg`   | 16px    | **cards, panels** |
| `--radius-xl`   | 24px    | modals, hero surfaces |
| `--radius-2xl`  | 32px    | feature cards, oversized CTAs |
| `--radius-full` | 9999px  | avatar, pill |

### 5.4 Motion

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 0ms     | state flip (no anim) |
| `--duration-fast`    | 150ms   | hover, focus, micro |
| `--duration-base`    | 250ms   | default transitions |
| `--duration-slow`    | 400ms   | enter / exit |
| `--duration-slower`  | 600ms   | hero transitions |

| Easing | Curve | Use |
|---|---|---|
| `--easing-linear`   | linear              | progress, scrub |
| `--easing-standard` | `cubic-bezier(.4,0,.2,1)` | default |
| `--easing-enter`    | `cubic-bezier(0,0,.2,1)`  | enter |
| `--easing-exit`     | `cubic-bezier(.4,0,1,1)`  | exit |
| `--easing-emphasis` | `cubic-bezier(.2,0,0,1)`  | emphasized |

---

## 6. Depth & Elevation

Shadows are subtle, warm-cool (rgba derived from teal-black `#0d272c`). Lean on borders + spacing first; reach for shadow only when surfaces actually float.

| Token | Value | Use |
|---|---|---|
| `--shadow-0` | `none` | flat |
| `--shadow-1` | `0 1px 2px rgba(13,39,44,.06), 0 1px 1px rgba(13,39,44,.04)` | resting card |
| `--shadow-2` | `0 2px 4px rgba(13,39,44,.08), 0 1px 2px rgba(13,39,44,.05)` | dropdown, tooltip |
| `--shadow-3` | `0 4px 8px rgba(13,39,44,.10), 0 2px 4px rgba(13,39,44,.06)` | hover card |
| `--shadow-4` | `0 8px 16px rgba(13,39,44,.12), 0 4px 8px rgba(13,39,44,.08)` | popover |
| `--shadow-5` | `0 16px 32px rgba(13,39,44,.16), 0 8px 16px rgba(13,39,44,.10)` | modal |
| `--shadow-6` | `0 24px 48px rgba(13,39,44,.20), 0 12px 24px rgba(13,39,44,.12)` | spotlight |
| `--shadow-focus` | `0 0 0 3px rgba(35,84,91,.30)` | a11y focus ring |

**Elevation hierarchy:** page < card < hover < dropdown < popover < modal < spotlight.

---

## 7. Do's and Don'ts

### Do

- ✅ Reference **Semantic** tokens in components (`--action-primary`), not primitives (`--color-teal-500`).
- ✅ Prefer **borders + spacing** over shadow for visual hierarchy. Shadows are reserved for actual elevation.
- ✅ Use **one coral element** per view (CTA, badge, or highlight — pick one).
- ✅ Keep the type scale strict — choose from the table, don't invent in-between sizes.
- ✅ Treat **Korean (한글) and Latin** with equal care. Use 에이투지체 for display Korean, fall back gracefully.
- ✅ Maintain **WCAG AA** contrast minimum (4.5:1 body, 3:1 large text). Verify teal-on-white and white-on-teal pairings.
- ✅ Define every interactive state explicitly: default · hover · active · focus · disabled.

### Don't

- ❌ Don't use primitive color tokens directly in component code.
- ❌ Don't mix multiple status colors (success + warning) in one component.
- ❌ Don't introduce new radii, spacing, or shadow values outside the tokens.
- ❌ Don't use coral as a background fill on large surfaces — it's an accent.
- ❌ Don't apply heavy shadow to flat surfaces. Cards rest at `--shadow-1`, not `--shadow-3`.
- ❌ Don't use the rainbow status palette as decoration — status colors mean *status*.
- ❌ Don't apply `letter-spacing` on body text. Negative tracking only on display / title sizes.
- ❌ Don't right-align body copy in Korean. Left-align is the rule.

---

## 8. Responsive Behavior

### 8.1 Breakpoints (mobile-first)

| Name | min-width | Notes |
|---|---|---|
| `sm`  | 640px  | large phone |
| `md`  | 768px  | tablet portrait |
| `lg`  | 1024px | tablet landscape, small desktop |
| `xl`  | 1280px | desktop |
| `2xl` | 1536px | large desktop |

Base styles target ≤640px. Use min-width media queries to scale up.

### 8.2 Touch targets

- Minimum **44×44px** hit area on touch devices (HIG / WCAG).
- Buttons step from `sm` (32h) → `md` (40h) below the `md` breakpoint.

### 8.3 Type at breakpoints

- Display sizes step down one level below `md` (display-1 → display-2, title-1 → title-2).
- Body and label sizes are device-invariant.

### 8.4 Container behavior

- `< md`: full-bleed container with `--space-5` (16px) horizontal padding.
- `≥ md`: container caps at `1200px`, centered, with `--space-8` (32px) horizontal padding.

### 8.5 Density

- Components remain "comfortable" density at all breakpoints. v0.1 does **not** ship a "compact" mode.

---

## 9. Agent Prompt Guide

This section is the seed for the agent skill Claude Design will emit as `SKILL.md`. It tells Claude how to *use* the system above.

### 9.1 System priming (paste into the agent context)

> You are designing for **DeepDimension (딥디멘션)**, a Korean tech brand.
> Default mood: grounded, considered, confident. Teal-led monochrome with a
> single coral accent per view. Use the tokens defined in this DESIGN.md.
> Components must consume **Semantic** tokens, never primitives. The product
> ships in Korean first; treat 한글 typography as a first-class concern.
> Target stack: React + Tailwind + Next.js. Accessibility is non-negotiable (WCAG AA).

### 9.2 When generating a new component

1. List the Semantic tokens it needs (action / text / bg / border).
2. Find the closest existing pattern in §4 and extend it. Don't invent a new style language.
3. Define every state: default · hover · active · focus · disabled · (loading) · (error).
4. Ship one Storybook story per variant and per state.
5. Verify a11y: keyboard reachable, visible focus ring, contrast ratios pass, ARIA roles correct.

### 9.3 When generating a new screen

1. Decide the page archetype: marketing · dashboard · form · detail.
2. Pick a grid (§5.2) and vertical rhythm (§5.1 stack tokens).
3. Constraints: one coral element, one H1, one primary CTA per view.
4. Korean-first copy; ensure 에이투지체 loads with Pretendard fallback.
5. Verify mobile (`< md`) before declaring done.

### 9.4 When generating brand-aligned imagery

- **Photography:** soft daylight, muted teal cast, considered composition. No generic stock office shots.
- **Illustration:** geometric, two-tone (teal + coral on neutral). No gradient soup.
- **Iconography:** 1.5px stroke, rounded joins, 24×24 base grid.

### 9.5 What to ask before generating

If unclear, ask:
- Marketing site, in-product UI, or internal tool? (drives density)
- Korean or English primary? (drives font fallback strategy)
- What status, if any, is being communicated? (drives status palette use)
- Is this a one-off page or part of a flow? (drives component reuse)

---

*v0.1 — Foundation tokens locked. Component library and SKILL.md to be bootstrapped via Claude Design and committed back to this repo.*
