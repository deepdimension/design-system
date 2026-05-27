# @deepdimension/tokens

DeepDimension Design System tokens, generated from the canonical [`00-foundation/tokens.json`](../../00-foundation/tokens.json).

## Outputs

| Output | Path | Use |
|---|---|---|
| CSS variables | `dist/tokens.css` | Global stylesheet. Imported once at the app root. |
| Tailwind preset | `dist/tailwind.js` | `import preset from '@deepdimension/tokens/tailwind'` |
| TypeScript types | `dist/index.d.ts` | Type-safe token references in TSX |
| JSON snapshot | `src/tokens.json` | Source of truth, mirrored from `00-foundation/tokens.json` |

## Build

```bash
pnpm --filter @deepdimension/tokens run build
```

The build reads `../../00-foundation/tokens.json` (W3C Design Tokens Format) and writes everything in `dist/`.

## Design decisions

- Source of truth lives at `00-foundation/tokens.json` so designers/docs see the same file as engineers.
- Primitive tokens (`teal-500`, `space-5`) emit as `--color-teal-500`, `--space-5`.
- Semantic tokens (`bg-default`, `text-strong`) emit as `--bg-default`, `--text-strong`.
- Tailwind preset maps semantic tokens to color/spacing/etc. so authors write `bg-default`, `text-strong` directly.
