# Contributing to DeepDimension Design System

Thank you for contributing to the DeepDimension Design System (3DS). This document explains how to propose changes safely.

> If you're new here, read [`DESIGN.md`](./DESIGN.md) first (the *what*) and [`SKILL.md`](./SKILL.md) (the *how*) before opening a PR.

---

## Ground rules

- **The system is a product.** Treat it that way. Breaking changes hurt downstream apps.
- **Don't add tokens to fit one screen.** If a value isn't in the table, ask first whether the screen should be redesigned to fit the scale.
- **All design tokens flow from `00-foundation/tokens.json`.** That file is the single source of truth. Edit it, then rebuild — never hand-edit the CSS in `dist/`.
- **Components consume semantic tokens only.** See SKILL.md §"Core operating rules" #1.
- **One coral element per view, one H1 per view.** Always.

---

## Repo layout

```
design-system/
├── DESIGN.md                  # Canonical spec (Claude Design ingests this)
├── SKILL.md                   # How to use the system (LLM-facing skill file)
├── 00-foundation/             # Token source + per-token markdown notes
│   ├── tokens.json            # W3C DTCG source of truth
│   └── tokens/                # Human-readable notes per category
├── 10-components/             # Per-component design notes (text-only)
├── 20-patterns/               # Cross-component patterns
├── 30-guidelines/             # A11y, content, contribution rules
├── 90-meta/                   # Principles, governance, decisions
├── brand/                     # Source brand assets (fonts, PDF logos)
├── packages/
│   ├── tokens/                # Token build pipeline → @deepdimension/tokens
│   └── ui/                    # React component library → @deepdimension/ui
└── apps/
    └── docs/                  # Storybook catalog
```

---

## Common workflows

### Adding or changing a token

1. Edit `00-foundation/tokens.json`.
2. If the change affects DESIGN.md (color names, radius scale, type scale), update DESIGN.md in the same PR.
3. Run `pnpm build:tokens`. Verify the diff in `packages/tokens/dist/tokens.css`.
4. If a component visibly changes, capture before/after in the PR description.

### Adding a new component

1. Follow SKILL.md §"Generating a component" — start from the nearest existing component.
2. Place it at `packages/ui/src/components/<Name>.tsx`.
3. Place stories at `packages/ui/src/components/<Name>.stories.tsx`. At minimum: one story per variant + a Sizes story + an AllVariants overview.
4. Export from `packages/ui/src/index.ts`.
5. Run `pnpm --filter @deepdimension/ui typecheck` and `pnpm --filter @deepdimension/ui build`.
6. Boot Storybook (`pnpm --filter docs dev`) and confirm the component renders correctly across all defined states.

### Adding a foundations catalog story

1. Place at `packages/ui/src/foundations/<Name>.stories.tsx`.
2. Use `_helpers.tsx` (`<Page>`, `<Section>`, `<Code>`, `<Swatch>`) for layout consistency.
3. Reference tokens through CSS custom properties (`var(--bg-default)`) — never hard-code hex.

### Changing the visual language

These changes are wide-blast — always raise an issue first to discuss:

- Changing the type scale (font size, weight, line-height)
- Changing the spacing scale
- Changing radii or shadow ramps
- Renaming a semantic token
- Adding or removing a color palette tier

---

## Local development

```bash
# install
pnpm install

# build tokens once
pnpm build:tokens

# build the UI library
pnpm build:ui

# run the Storybook catalog
pnpm --filter docs dev          # http://localhost:6006

# typecheck everything
pnpm typecheck
```

The token build is a hard dependency for the UI package — if you change tokens.json, run `pnpm build:tokens` before building UI.

---

## Pull request checklist

- [ ] Tokens changed? `pnpm build:tokens` succeeds and diff matches intent.
- [ ] Components changed? `pnpm --filter @deepdimension/ui typecheck` passes.
- [ ] Stories added/updated for any visible change.
- [ ] DESIGN.md updated if naming, scale, or rules changed.
- [ ] SKILL.md updated if the *how* of using the system changed.
- [ ] Screenshots in the PR description for visual changes (before/after where useful).
- [ ] WCAG AA contrast verified for new colors / interactive surfaces.
- [ ] Focus state visible and uses `--shadow-focus`.

---

## Versioning

We follow semantic versioning at the package level.

- **Major** (`x.0.0`): Breaking changes to token names, removed components, changed component APIs.
- **Minor** (`0.x.0`): New components, new tokens, new variants, additive prop changes.
- **Patch** (`0.0.x`): Bug fixes, visual polish that does not change the public API.

> v0.x is pre-stable; minor releases may include breaking changes until v1.0.

---

## Code style

- TypeScript strict mode; no `any` unless commented.
- Use `cn()` for class composition; never string-concatenate variants.
- Tailwind utilities live inside the component file. We do not maintain a separate CSS module per component.
- File names follow the component name in PascalCase (`Badge.tsx`, `Badge.stories.tsx`).

---

## Questions

Open an issue tagged `question` or `discussion`. For internal team members, ping the design-system channel.
