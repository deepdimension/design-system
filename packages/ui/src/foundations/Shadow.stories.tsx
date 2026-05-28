import type { Meta, StoryObj } from "@storybook/react-vite";
import { Page, Section, Code } from "./_helpers";

const meta: Meta = {
  title: "Foundations/Shadow",
  parameters: {
    layout: "fullscreen",
    docs: { disable: true },
    backgrounds: { default: "subtle" },
  },
};

export default meta;
type Story = StoryObj;

const SHADOWS = [
  ["shadow-0", "none", "flat"],
  ["shadow-1", "resting card"],
  ["shadow-2", "dropdown, tooltip"],
  ["shadow-3", "hover card"],
  ["shadow-4", "popover"],
  ["shadow-5", "modal"],
  ["shadow-6", "spotlight"],
] as const;

export const Scale: Story = {
  render: () => (
    <Page
      eyebrow="Foundation"
      title="Shadow & Elevation"
      intro="Subtle, warm-cool (rgba derived from teal-black #0d272c). Lean on borders + spacing first; reach for shadow only when surfaces actually float."
    >
      <Section title="Scale">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-8 p-4">
          {SHADOWS.map(([name, ...rest]) => {
            const use = rest[rest.length - 1];
            return (
              <div key={name} className="flex flex-col items-center gap-4">
                <div
                  className="w-full h-28 rounded-[var(--radius-lg)] bg-[var(--bg-default)] border border-[var(--border-subtle)]"
                  style={{ boxShadow: `var(--${name})` }}
                />
                <div className="flex flex-col items-center gap-0.5">
                  <Code>{`--${name}`}</Code>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {use}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title="Focus Ring"
        description="Signature 2-stop focus ring: inner 2px white gap + outer 3px teal halo for crisp separation against any background."
      >
        <div className="flex flex-wrap gap-8 p-8">
          <button
            type="button"
            className="h-10 px-5 rounded-[var(--radius-md)] bg-[linear-gradient(180deg,#2a626a_0%,var(--action-primary)_100%)] text-[var(--text-on-brand)] text-sm font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),var(--shadow-focus)] outline-none"
          >
            포커스 상태 (강제)
          </button>
        </div>
      </Section>
    </Page>
  ),
};
