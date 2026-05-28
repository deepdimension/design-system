import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, Section, Code } from "./_helpers";

const meta: Meta = {
  title: "Foundations/Radius",
  parameters: { layout: "fullscreen", docs: { disable: true } },
};

export default meta;
type Story = StoryObj;

const RADIUS = [
  ["radius-none", "0", "edges"],
  ["radius-xs", "4px", "tags in dense rows"],
  ["radius-sm", "6px", "small chips"],
  ["radius-md", "10px", "default — buttons, inputs"],
  ["radius-lg", "16px", "cards, panels"],
  ["radius-xl", "24px", "modals, hero surfaces"],
  ["radius-2xl", "32px", "feature cards"],
  ["radius-full", "9999px", "avatar, pill"],
] as const;

export const Scale: Story = {
  render: () => (
    <Page
      eyebrow="Foundation"
      title="Radius"
      intro="Tossish — slightly rounder than enterprise defaults to feel softer and more approachable while staying structured."
    >
      <Section title="Scale">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
          {RADIUS.map(([name, value, use]) => (
            <div
              key={name}
              className="flex flex-col items-center gap-3 p-5 border border-[var(--border-subtle)] bg-[var(--bg-default)] rounded-[var(--radius-md)]"
            >
              <div
                className="w-20 h-20 bg-[linear-gradient(180deg,#2a626a_0%,var(--color-teal-500)_100%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10)]"
                style={{ borderRadius: `var(--${name})` }}
              />
              <div className="flex flex-col items-center gap-0.5">
                <Code>{`--${name}`}</Code>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {value}
                </span>
                <span className="text-[11px] text-[var(--text-muted)] text-center">
                  {use}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
