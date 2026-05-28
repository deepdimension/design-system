import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, Section, Swatch } from "./_helpers";

const meta: Meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "fullscreen",
    docs: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

const TEAL = [
  ["color-teal-50", "#f0f6f7", "Pale Ice Blue"],
  ["color-teal-100", "#c1d9de"],
  ["color-teal-200", "#9ec1c6"],
  ["color-teal-300", "#5c9396", "Soft Seafoam"],
  ["color-teal-400", "#297376", "Dusty Turquoise"],
  ["color-teal-500", "#23545b", "Transformative Teal — Brand Primary"],
  ["color-teal-600", "#1d4951"],
  ["color-teal-700", "#174045"],
  ["color-teal-800", "#093036"],
  ["color-teal-900", "#013137", "Midnight Teal"],
] as const;

const CORAL = [
  ["color-coral-100", "#ffe4e0"],
  ["color-coral-300", "#ffa89f"],
  ["color-coral-500", "#ff6b5e", "Coral — Brand Accent"],
  ["color-coral-700", "#d94b3f"],
  ["color-coral-900", "#8a2e25"],
] as const;

const GRAY = [
  ["color-gray-0", "#ffffff"],
  ["color-gray-50", "#f7f9fa"],
  ["color-gray-100", "#eef1f3"],
  ["color-gray-200", "#dde2e6"],
  ["color-gray-300", "#c2c9d0"],
  ["color-gray-400", "#9aa3ab"],
  ["color-gray-500", "#6b757e"],
  ["color-gray-600", "#4d5660"],
  ["color-gray-700", "#363d45"],
  ["color-gray-800", "#21262b"],
  ["color-gray-900", "#0f1316"],
  ["color-gray-1000", "#000000"],
] as const;

const STATUS = [
  ["color-success-100", "#d8f3e0"],
  ["color-success-500", "#1fa363"],
  ["color-success-700", "#147547"],
  ["color-warning-100", "#fff2cc"],
  ["color-warning-500", "#f5a623"],
  ["color-warning-700", "#a86d0f"],
  ["color-error-100", "#ffe1de"],
  ["color-error-500", "#e53935"],
  ["color-error-700", "#a8201d"],
  ["color-info-100", "#d6ecfb"],
  ["color-info-500", "#2b8ee5"],
  ["color-info-700", "#19609e"],
] as const;

const SEMANTIC_BG = [
  ["bg-default", "page background"],
  ["bg-subtle", "section / card surface"],
  ["bg-muted", "inputs, hover surfaces"],
  ["bg-brand-subtle", "brand-tinted callouts"],
  ["bg-inverse", "inverse / dark sections"],
] as const;

const SEMANTIC_TEXT = [
  ["text-strong", "headings"],
  ["text-default", "body"],
  ["text-muted", "secondary"],
  ["text-disabled", "disabled"],
  ["text-brand", "inline brand emphasis"],
  ["text-accent", "inline accent emphasis"],
] as const;

const SEMANTIC_BORDER = [
  ["border-subtle"],
  ["border-default"],
  ["border-strong"],
  ["border-brand"],
] as const;

const SEMANTIC_ACTION = [
  ["action-primary", "primary CTA"],
  ["action-primary-hover"],
  ["action-primary-active"],
  ["action-accent", "accent CTA"],
  ["action-accent-hover"],
] as const;

const Grid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
    {children}
  </div>
);

export const Palette: Story = {
  render: () => (
    <Page
      eyebrow="Foundation"
      title="Colors"
      intro="Two-tier color system. Primitives carry hex values; semantic tokens map intent to primitive. Components always consume semantic tokens."
    >
      <Section
        title="Teal — Brand Primary"
        description="딥디멘션의 primary 색. teal-500이 브랜드 기준."
      >
        <Grid>
          {TEAL.map(([name, value, desc]) => (
            <Swatch
              key={name}
              name={name}
              value={value}
              description={desc}
            />
          ))}
        </Grid>
      </Section>

      <Section
        title="Coral — Brand Accent"
        description="강조용 보색. 절제해서 사용 (한 화면당 하나)."
      >
        <Grid>
          {CORAL.map(([name, value, desc]) => (
            <Swatch
              key={name}
              name={name}
              value={value}
              description={desc}
            />
          ))}
        </Grid>
      </Section>

      <Section title="Gray — Neutral Scale">
        <Grid>
          {GRAY.map(([name, value]) => (
            <Swatch key={name} name={name} value={value} />
          ))}
        </Grid>
      </Section>

      <Section title="Status — Functional Colors">
        <Grid>
          {STATUS.map(([name, value]) => (
            <Swatch key={name} name={name} value={value} />
          ))}
        </Grid>
      </Section>

      <Section
        title="Semantic — Background"
        description="UI 표면에 직접 적용. 컴포넌트는 항상 이 토큰을 통해 색을 참조."
      >
        <Grid>
          {SEMANTIC_BG.map(([name, desc]) => (
            <Swatch key={name} name={name} value={`var(--${name})`} description={desc} />
          ))}
        </Grid>
      </Section>

      <Section title="Semantic — Text">
        <Grid>
          {SEMANTIC_TEXT.map(([name, desc]) => (
            <Swatch key={name} name={name} value={`var(--${name})`} description={desc} />
          ))}
        </Grid>
      </Section>

      <Section title="Semantic — Border">
        <Grid>
          {SEMANTIC_BORDER.map(([name]) => (
            <Swatch key={name} name={name} value={`var(--${name})`} />
          ))}
        </Grid>
      </Section>

      <Section title="Semantic — Action">
        <Grid>
          {SEMANTIC_ACTION.map(([name, desc]) => (
            <Swatch key={name} name={name} value={`var(--${name})`} description={desc} />
          ))}
        </Grid>
      </Section>
    </Page>
  ),
};
