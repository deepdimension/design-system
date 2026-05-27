import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  parameters: { layout: "centered" },
  args: {
    placeholder: "이메일을 입력하세요",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Input {...args} size="sm" placeholder="Small" />
      <Input {...args} size="md" placeholder="Medium" />
      <Input {...args} size="lg" placeholder="Large" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "비활성 필드" },
};

export const Error: Story = {
  args: { "aria-invalid": true, defaultValue: "잘못된 입력" },
};

export const WithLabel: Story = {
  render: () => (
    <label className="flex flex-col gap-2">
      <span className="text-[14px] font-medium text-[var(--text-default)]">
        이메일
      </span>
      <Input type="email" placeholder="hello@deepdimension.kr" />
    </label>
  ),
};
