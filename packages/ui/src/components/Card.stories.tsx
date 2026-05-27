import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";
import { Button } from "./Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  parameters: { layout: "centered" },
  argTypes: {
    elevation: { control: "select", options: ["flat", "rest", "raised"] },
    interactive: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Basic: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>딥디멘션 디자인 시스템</CardTitle>
        <CardDescription>
          모든 제품의 단일 진실 공급원(SSoT)을 제공합니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-[22px]">
          Foundation, Components, Patterns, Guidelines의 4계층으로 구성되어
          있습니다.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary" size="sm">
          자세히 보기
        </Button>
        <Button variant="ghost" size="sm">
          취소
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive: Story = {
  args: { interactive: true, tabIndex: 0 },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Hover me</CardTitle>
        <CardDescription>마우스를 올리면 shadow가 들어옵니다.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const Elevations: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Card elevation="flat">
        <CardTitle>Flat</CardTitle>
        <CardDescription>shadow 없음</CardDescription>
      </Card>
      <Card elevation="rest">
        <CardTitle>Rest</CardTitle>
        <CardDescription>shadow-1 (기본 카드)</CardDescription>
      </Card>
      <Card elevation="raised">
        <CardTitle>Raised</CardTitle>
        <CardDescription>shadow-3 (강조 카드)</CardDescription>
      </Card>
    </div>
  ),
};
