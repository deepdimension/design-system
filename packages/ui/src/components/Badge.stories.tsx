import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  args: { children: "Badge" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "neutral",
        "brand",
        "accent",
        "success",
        "warning",
        "error",
        "info",
        "solid",
      ],
    },
    size: { control: "select", options: ["sm", "md"] },
    dot: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Neutral: Story = { args: { variant: "neutral" } };
export const Brand: Story = { args: { variant: "brand", children: "Brand" } };
export const Accent: Story = { args: { variant: "accent", children: "New" } };
export const Success: Story = {
  args: { variant: "success", children: "활성", dot: true },
};
export const Warning: Story = {
  args: { variant: "warning", children: "검토 필요", dot: true },
};
export const Error: Story = {
  args: { variant: "error", children: "실패", dot: true },
};
export const Info: Story = {
  args: { variant: "info", children: "베타", dot: true },
};
export const Solid: Story = { args: { variant: "solid", children: "HOT" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="brand">Brand</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="success" dot>
        Success
      </Badge>
      <Badge variant="warning" dot>
        Warning
      </Badge>
      <Badge variant="error" dot>
        Error
      </Badge>
      <Badge variant="info" dot>
        Info
      </Badge>
      <Badge variant="solid">HOT</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge variant="brand" size="sm">
        Small
      </Badge>
      <Badge variant="brand" size="md">
        Medium
      </Badge>
    </div>
  ),
};
