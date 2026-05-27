# @deepdimension/ui

DeepDimension React component library. Built on Tailwind CSS v4, Radix UI primitives, and CVA.

## Install

```bash
pnpm add @deepdimension/ui @deepdimension/tokens
```

Import the token CSS once at your app root:

```ts
import "@deepdimension/tokens/css";
import "@deepdimension/ui/styles.css";
```

## Conventions

- Components consume **semantic** tokens only (`bg-default`, `text-strong`, `action-primary`). Never reach for primitives like `teal-500`.
- Every component defines explicit states: default · hover · active · focus · disabled (· loading · error where relevant).
- Variants are managed via `class-variance-authority` (CVA).
- Composition uses `@radix-ui/react-slot` for `asChild` patterns.

See `DESIGN.md` at the repo root for the canonical token table and component specs.
