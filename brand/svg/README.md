# brand/svg

SVG brand assets ready for use in code.

## Files

| File | Use |
|---|---|
| `mark-placeholder.svg` | Isometric D mark — **placeholder**. The PDF original is a 3D gradient mark that's difficult to reproduce by hand. Replace with the production SVG exported from Illustrator/Figma when available. |
| `wordmark-en-horizontal.svg` | D + DEEP DIMENSION + tagline, side-by-side. Default for navbars and headers. |
| `wordmark-en-stacked.svg` | D above, DEEP DIMENSION + tagline below. For social profiles, share cards. |
| `wordmark-ko-horizontal.svg` | D + 딥 디멘션 + tagline (Korean), side-by-side. |
| `wordmark-ko-stacked.svg` | D above, 딥 디멘션 + tagline below. |

## Replacing the placeholder D

The placeholder mark approximates the real D with three gradient faces (front/top/side). It is **not** pixel-perfect against the brand PDF. To replace:

1. Open `brand/logo.pdf` in Illustrator or Figma.
2. Export as SVG (Optimized, outline strokes if applicable).
3. Save as `brand/svg/mark.svg`.
4. Update the React `<Logo>` component (`packages/ui/src/components/Logo.tsx`) to import the new asset, and delete or rename the placeholder.

## Fonts in SVG

These SVGs reference `에이투지체 (A2GCH)` and `Freesentation` directly in `font-family`. They render correctly in any environment where those fonts are loaded — e.g. our Storybook, the website app, or anywhere that imports `@deepdimension/tokens/css`.

For environments without the brand fonts (e.g. raw SVG opened in a browser standalone), the fallback chain degrades to system sans-serif. If you need pixel-stable wordmarks, convert the text to paths in Illustrator/Figma and re-export.
