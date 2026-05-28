import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, Section, Code } from "./_helpers";

const meta: Meta = {
  title: "Foundations/Typography",
  parameters: { layout: "fullscreen", docs: { disable: true } },
};

export default meta;
type Story = StoryObj;

const SCALE = [
  ["display-1", "Hero 1", "56 / 64 · 800 · -1px", "에이투지체"],
  ["display-2", "Hero 2", "48 / 56 · 800 · -1px", "에이투지체"],
  ["title-1", "Page title", "32 / 40 · 700 · -0.5px", "에이투지체"],
  ["title-2", "Section title", "24 / 32 · 700 · -0.3px", "에이투지체"],
  ["title-3", "Subsection", "20 / 28 · 600", "에이투지체"],
  ["heading-1", "Card title", "18 / 26 · 600", "Freesentation"],
  ["heading-2", "Inline heading", "16 / 24 · 600", "Freesentation"],
  ["body-1", "Default body", "16 / 26 · 400", "Freesentation"],
  ["body-2", "Compact body", "14 / 22 · 400", "Freesentation"],
  ["label-1", "Form label", "14 / 20 · 500", "Freesentation"],
  ["label-2", "Compact label", "13 / 18 · 500", "Freesentation"],
  ["caption-1", "Caption", "12 / 16 · 400", "Freesentation"],
  ["caption-2", "Micro", "11 / 14 · 400", "Freesentation"],
] as const;

const SAMPLE_KO = "딥디멘션의 디자인 시스템";
const SAMPLE_EN = "DeepDimension Design System";

export const Scale: Story = {
  render: () => (
    <Page
      eyebrow="Foundation"
      title="Typography"
      intro="13-step type scale. Display sizes use 에이투지체 for Korean impact; body/UI uses Freesentation."
    >
      <Section title="Families">
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 flex flex-col gap-2 bg-[var(--bg-default)]">
            <Code>{`var(--font-family-display)`}</Code>
            <div
              style={{ fontFamily: "에이투지체, A2GCH, system-ui, sans-serif" }}
              className="text-[40px] leading-[48px] font-extrabold tracking-[-0.5px] text-[var(--text-strong)]"
            >
              {SAMPLE_KO}
            </div>
            <p className="text-[var(--text-muted)] text-sm">
              에이투지체 — Display, hero, marketing
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 flex flex-col gap-2 bg-[var(--bg-default)]">
            <Code>{`var(--font-family-body)`}</Code>
            <div
              style={{ fontFamily: "Freesentation, system-ui, sans-serif" }}
              className="text-[32px] leading-[40px] font-medium text-[var(--text-strong)]"
            >
              {SAMPLE_EN}
            </div>
            <p className="text-[var(--text-muted)] text-sm">
              Freesentation — Body, UI, labels
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Scale"
        description=".text-{name} utility classes are auto-generated from tokens.json."
      >
        <div className="flex flex-col divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] bg-[var(--bg-default)] overflow-hidden">
          {SCALE.map(([name, label, meta, family]) => (
            <div
              key={name}
              className="grid grid-cols-[180px_1fr_120px] items-baseline gap-6 px-6 py-5"
            >
              <div className="flex flex-col gap-1">
                <Code>{`.text-${name}`}</Code>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {family}
                </span>
              </div>
              <div className={`text-${name} text-[var(--text-strong)]`}>
                {label} · {SAMPLE_KO}
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)] justify-self-end">
                {meta}
              </span>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
