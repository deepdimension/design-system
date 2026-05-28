import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, Section, Code } from "./_helpers";

const meta: Meta = {
  title: "Foundations/Spacing",
  parameters: { layout: "fullscreen", docs: { disable: true } },
};

export default meta;
type Story = StoryObj;

const SPACING = [
  ["space-0", "0"],
  ["space-1", "2px"],
  ["space-2", "4px"],
  ["space-3", "8px"],
  ["space-4", "12px"],
  ["space-5", "16px"],
  ["space-6", "20px"],
  ["space-7", "24px"],
  ["space-8", "32px"],
  ["space-9", "40px"],
  ["space-10", "48px"],
  ["space-11", "64px"],
  ["space-12", "80px"],
  ["space-13", "96px"],
  ["space-14", "128px"],
] as const;

export const Scale: Story = {
  render: () => (
    <Page
      eyebrow="Foundation"
      title="Spacing"
      intro="4px base, exponential bias. Use --space-3 for tight stacks, --space-5/7 as defaults, --space-8+ for section rhythm."
    >
      <Section title="Scale">
        <div className="flex flex-col gap-3">
          {SPACING.map(([name, value]) => (
            <div
              key={name}
              className="grid grid-cols-[140px_120px_1fr] items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-default)] px-4 py-3"
            >
              <Code>{`--${name}`}</Code>
              <span className="font-mono text-[12px] text-[var(--text-muted)]">
                {value}
              </span>
              <div
                className="h-3 bg-[var(--color-teal-500)] rounded-[2px]"
                style={{ width: `var(--${name})`, minWidth: "1px" }}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Rhythm"
        description="Three intents share the same scale. Pick by where the spacing lives."
      >
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 bg-[var(--bg-default)]">
            <h3 className="text-heading-2 text-[var(--text-strong)] mb-2">
              Inset
            </h3>
            <p className="text-body-2 text-[var(--text-muted)]">
              Container padding. 5/7/8.
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 bg-[var(--bg-default)]">
            <h3 className="text-heading-2 text-[var(--text-strong)] mb-2">
              Stack
            </h3>
            <p className="text-body-2 text-[var(--text-muted)]">
              Between siblings. 3/5/8.
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 bg-[var(--bg-default)]">
            <h3 className="text-heading-2 text-[var(--text-strong)] mb-2">
              Inline
            </h3>
            <p className="text-body-2 text-[var(--text-muted)]">
              Between inline items. 2/3.
            </p>
          </div>
        </div>
      </Section>
    </Page>
  ),
};
