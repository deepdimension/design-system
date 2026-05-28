import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo";

const meta: Meta<typeof Logo> = {
  title: "Brand/Logo",
  component: Logo,
  parameters: { layout: "centered" },
  argTypes: {
    lang: { control: "select", options: ["en", "ko"] },
    layout: { control: "select", options: ["horizontal", "stacked"] },
    height: { control: { type: "range", min: 24, max: 240, step: 4 } },
  },
  args: { lang: "en", layout: "horizontal", height: 80 },
};

export default meta;
type Story = StoryObj<typeof Logo>;

export const EnglishHorizontal: Story = { args: { lang: "en", layout: "horizontal" } };
export const EnglishStacked: Story = { args: { lang: "en", layout: "stacked", height: 200 } };
export const KoreanHorizontal: Story = { args: { lang: "ko", layout: "horizontal" } };
export const KoreanStacked: Story = { args: { lang: "ko", layout: "stacked", height: 200 } };

export const AllVariants: StoryObj = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-2 gap-12 p-12 items-center">
      <div className="flex flex-col items-center gap-2">
        <Logo lang="en" layout="horizontal" height={80} />
        <span className="text-[11px] text-[var(--text-muted)]">EN · Horizontal</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Logo lang="en" layout="stacked" height={180} />
        <span className="text-[11px] text-[var(--text-muted)]">EN · Stacked</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Logo lang="ko" layout="horizontal" height={80} />
        <span className="text-[11px] text-[var(--text-muted)]">KO · Horizontal</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Logo lang="ko" layout="stacked" height={180} />
        <span className="text-[11px] text-[var(--text-muted)]">KO · Stacked</span>
      </div>
    </div>
  ),
};

export const SizeRamp: StoryObj = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      <Logo height={28} />
      <Logo height={40} />
      <Logo height={56} />
      <Logo height={80} />
      <Logo height={120} />
    </div>
  ),
};

export const InNavbar: StoryObj = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="w-full bg-[var(--bg-default)] border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto h-16 px-8 flex items-center justify-between">
        <Logo lang="en" layout="horizontal" height={36} />
        <nav className="flex items-center gap-6 text-sm text-[var(--text-default)]">
          <a className="hover:text-[var(--text-brand)] cursor-pointer">Products</a>
          <a className="hover:text-[var(--text-brand)] cursor-pointer">Solutions</a>
          <a className="hover:text-[var(--text-brand)] cursor-pointer">About</a>
          <button
            type="button"
            className="h-10 px-4 rounded-[var(--radius-md)] bg-[linear-gradient(180deg,#2a626a_0%,var(--action-primary)_100%)] text-white text-sm font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10)]"
          >
            Get Started
          </button>
        </nav>
      </div>
    </div>
  ),
};
