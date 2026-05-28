/**
 * @deepdimension/tokens — build pipeline
 *
 * Reads the canonical W3C DTCG token file at `00-foundation/tokens.json`
 * and emits:
 *   - dist/tokens.css      — :root CSS custom properties (framework-agnostic)
 *   - dist/tailwind.css    — Tailwind v4 import + @theme primitives
 *   - dist/typography.css  — .text-* utility classes (composite typography)
 *   - dist/index.js        — JS object map of every token
 *   - dist/index.d.ts      — declarations for the JS object
 *   - dist/tokens.json     — verbatim copy of the source for downstream tools
 *
 * Naming matches DESIGN.md:
 *   color.teal.500            → --color-teal-500
 *   color.status.success-500  → --color-success-500   (drops the "status" segment)
 *   color.semantic.bg.default → --bg-default          (drops "color.semantic")
 *   space.5                   → --space-5
 *   easing.standard           → --easing-standard     (wrapped as cubic-bezier(...))
 */

import StyleDictionary from "style-dictionary";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgDir = resolve(__dirname, "..");
const rootDir = resolve(pkgDir, "../..");
const sourceTokens = resolve(rootDir, "00-foundation/tokens.json");
const distDir = resolve(pkgDir, "dist");
const fontsSrcDir = resolve(rootDir, "brand/fonts");
const fontsDistDir = resolve(distDir, "fonts");

mkdirSync(distDir, { recursive: true });
mkdirSync(fontsDistDir, { recursive: true });
copyFileSync(sourceTokens, resolve(distDir, "tokens.json"));

// ---------- Brand fonts ----------
// Copy .ttf files out of brand/fonts/ into dist/fonts/ with web-safe names,
// then emit fonts.css with @font-face declarations for both families.

const weightNames = [
  ["1Thin", 100, "Thin"],
  ["2ExtraLight", 200, "ExtraLight"],
  ["3Light", 300, "Light"],
  ["4Regular", 400, "Regular"],
  ["5Medium", 500, "Medium"],
  ["6SemiBold", 600, "SemiBold"],
  ["7Bold", 700, "Bold"],
  ["8ExtraBold", 800, "ExtraBold"],
  ["9Black", 900, "Black"],
];

const fontFamilies = [
  {
    family: "Freesentation",
    aliases: [],
    sourceDir: "Freesentation-2.001",
    sourcePrefix: "Freesentation-",
    destPrefix: "Freesentation-",
  },
  {
    family: "에이투지체",
    aliases: ["A2GCH"],
    sourceDir: "에이투지체-ttf-v1.001",
    sourcePrefix: "에이투지체-",
    destPrefix: "A2GCH-",
  },
];

const fontFaceBlocks = [];
for (const f of fontFamilies) {
  for (const [srcSuffix, weight, destSuffix] of weightNames) {
    const sourceFile = resolve(
      fontsSrcDir,
      f.sourceDir,
      `${f.sourcePrefix}${srcSuffix}.ttf`,
    );
    const destFileName = `${f.destPrefix}${destSuffix}.ttf`;
    const destFile = resolve(fontsDistDir, destFileName);
    copyFileSync(sourceFile, destFile);

    for (const family of [f.family, ...f.aliases]) {
      fontFaceBlocks.push(
        [
          `@font-face {`,
          `  font-family: '${family}';`,
          `  font-style: normal;`,
          `  font-weight: ${weight};`,
          `  font-display: swap;`,
          `  src: url('./fonts/${destFileName}') format('truetype');`,
          `}`,
        ].join("\n"),
      );
    }
  }
}

writeFileSync(
  resolve(distDir, "fonts.css"),
  [
    "/* @deepdimension/tokens — brand fonts",
    " * Auto-generated @font-face declarations for Freesentation (body) and",
    " * 에이투지체 (display, aliased as A2GCH for Latin selectors). */",
    "",
    ...fontFaceBlocks,
    "",
  ].join("\n"),
);

// ---------- Custom transforms ----------

StyleDictionary.registerTransform({
  name: "name/dd",
  type: "name",
  transform: (token) => {
    const [head, second, ...rest] = token.path;
    if (head === "color" && second === "semantic") {
      // color.semantic.bg.default → bg-default
      return rest.join("-");
    }
    if (head === "color" && second === "status") {
      // color.status.success-500 → color-success-500
      return ["color", ...rest].join("-");
    }
    return token.path.join("-");
  },
});

StyleDictionary.registerTransform({
  name: "cubicBezier/css",
  type: "value",
  filter: (token) => token.$type === "cubicBezier",
  transform: (token) => {
    const v = token.original?.$value ?? token.$value ?? token.value;
    if (Array.isArray(v)) return `cubic-bezier(${v.join(", ")})`;
    return v;
  },
});

const cssTransforms = [
  "attribute/cti",
  "name/dd",
  "cubicBezier/css",
  "time/seconds",
  "size/rem",
  "color/css",
];

// ---------- Custom formats ----------

// Tailwind v4 expects design tokens inside @theme {} so it can generate utilities.
// We emit primitives only — Tailwind would create ugly `bg-bg-default` utilities
// from semantic --bg-default, so semantic vars live in tokens.css and apps reach
// for them via `bg-[var(--bg-default)]` or @apply.
StyleDictionary.registerFormat({
  name: "css/tailwind-v4",
  format: ({ dictionary }) => {
    const themeLines = dictionary.allTokens
      .filter(
        (t) =>
          t.$type !== "typography" &&
          !t.path.includes("semantic"),
      )
      .map((t) => `  --${t.name}: ${t.$value ?? t.value};`);
    return [
      "/* @deepdimension/tokens — Tailwind v4 entry",
      " * Imports Tailwind core, our raw token vars, then registers primitives",
      " * in @theme so utilities like bg-teal-500 / p-5 / rounded-md are emitted.",
      " * Apps using Tailwind v4 should import THIS file (not tokens.css). */",
      "",
      '@import "tailwindcss";',
      '@import "./tokens.css";',
      "",
      "@theme {",
      ...themeLines,
      "}",
      "",
    ].join("\n");
  },
});

// Typography composite tokens → utility classes.
// Read `token.original.$value` because the css/font-shorthand transform
// in StyleDictionary's CSS transformGroup rewrites $value into a single string.
StyleDictionary.registerFormat({
  name: "css/typography-utilities",
  format: ({ dictionary }) => {
    const typographyTokens = dictionary.allTokens.filter(
      (t) => t.$type === "typography",
    );

    const resolveRef = (val) => {
      if (typeof val !== "string") return val;
      const match = val.match(/^\{([^}]+)\}$/);
      if (!match) return val;
      const path = match[1].split(".");
      let node = dictionary.tokens;
      for (const seg of path) {
        if (!node || typeof node !== "object") return val;
        node = node[seg];
      }
      return node?.$value ?? node?.value ?? val;
    };

    const blocks = typographyTokens.map((t) => {
      const v = t.original?.$value ?? t.original?.value ?? t.$value ?? t.value;
      const className = `.text-${t.path[t.path.length - 1]}`;
      const decls = [
        `font-family: ${resolveRef(v.fontFamily)};`,
        `font-size: ${v.fontSize};`,
        `font-weight: ${resolveRef(v.fontWeight)};`,
        `line-height: ${v.lineHeight};`,
      ];
      if (v.letterSpacing) decls.push(`letter-spacing: ${v.letterSpacing};`);
      return `${className} {\n  ${decls.join("\n  ")}\n}`;
    });

    return [
      "/* @deepdimension/tokens — typography utility classes",
      " * Auto-generated from text.* composite tokens. */",
      "",
      ...blocks,
      "",
    ].join("\n");
  },
});

// JS object map: a single nested object you can import in TS.
StyleDictionary.registerFormat({
  name: "javascript/nested-object",
  format: ({ dictionary }) => {
    const json = JSON.stringify(dictionary.tokens, null, 2);
    return `/** Auto-generated from 00-foundation/tokens.json. Do not edit. */\nexport const tokens = ${json};\nexport default tokens;\n`;
  },
});

StyleDictionary.registerFormat({
  name: "typescript/nested-object-dts",
  format: ({ dictionary }) => {
    const json = JSON.stringify(dictionary.tokens, null, 2);
    return `/** Auto-generated from 00-foundation/tokens.json. Do not edit. */\nexport declare const tokens: ${json};\nexport default tokens;\n`;
  },
});

// ---------- Build ----------

const sd = new StyleDictionary({
  source: [sourceTokens],
  log: { verbosity: "default" },
  platforms: {
    css: {
      transforms: cssTransforms,
      buildPath: `${distDir}/`,
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: { outputReferences: true },
          filter: (t) => t.$type !== "typography",
        },
      ],
    },
    tailwind: {
      transforms: cssTransforms,
      buildPath: `${distDir}/`,
      files: [{ destination: "tailwind.css", format: "css/tailwind-v4" }],
    },
    typography: {
      transforms: cssTransforms,
      buildPath: `${distDir}/`,
      files: [
        { destination: "typography.css", format: "css/typography-utilities" },
      ],
    },
    js: {
      transformGroup: "js",
      buildPath: `${distDir}/`,
      files: [
        { destination: "index.js", format: "javascript/nested-object" },
        { destination: "index.d.ts", format: "typescript/nested-object-dts" },
      ],
    },
  },
});

await sd.hasInitialized;
await sd.buildAllPlatforms();

// Prepend @font-face imports and append typography utilities so a single
// `@import "@deepdimension/tokens/css"` covers fonts, vars, and utilities.
const tokensCssPath = resolve(distDir, "tokens.css");
const typographyCssPath = resolve(distDir, "typography.css");
const tokensCss = readFileSync(tokensCssPath, "utf8");
const typographyCss = readFileSync(typographyCssPath, "utf8");
writeFileSync(
  tokensCssPath,
  `@import "./fonts.css";\n\n${tokensCss}\n${typographyCss}`,
);

console.log("\n✓ @deepdimension/tokens built");
console.log(`  source: ${sourceTokens}`);
console.log(`  output: ${distDir}`);
