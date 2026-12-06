import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SleepAreas } from "./SleepAreas";

const meta = {
  title: "Components/SleepAreas",
  component: SleepAreas,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: { default: "white" },
  },
  args: { type: "single" },
  argTypes: {
    type: { control: "inline-radio", options: ["single", "queen"] },
  },
} satisfies Meta<typeof SleepAreas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { type: "single" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-sleep-areas")).toBeInTheDocument();
  },
};

export const Queen: Story = {
  args: { type: "queen" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-sleep-areas")).toBeInTheDocument();
  },
};

/** Both Figma variants of the SleepAreas set (234:3680) side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {(["single", "queen"] as const).map((type) => (
        <SleepAreas key={type} {...args} type={type} />
      ))}
    </div>
  ),
};
