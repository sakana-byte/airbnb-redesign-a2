import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SleepCard } from "./SleepCard";

const meta = {
  title: "Components/SleepCard",
  component: SleepCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: { default: "white" },
  },
  args: {},
  argTypes: {
    bedType: { control: "inline-radio", options: ["single", "queen"] },
  },
} satisfies Meta<typeof SleepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma base state 234:3666 — defaults render the source copy exactly. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-sleep-card");
    await expect(card).toBeInTheDocument();
    // Nested part identity: the real SleepAreas renders inside the composite root.
    await expect(within(card).getByTestId("ds-sleep-areas")).toBeInTheDocument();
    // Static display (Q-02): nothing inside the card is focusable.
    await expect(card.querySelectorAll("a, button, input, [tabindex]")).toHaveLength(0);
  },
};

/** Same card with the Single Bed icon from the SleepAreas set. */
export const SingleBed: Story = {
  args: { title: "Bedroom 2", beds: "1 single bed", bedType: "single" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-sleep-card");
    await expect(within(card).getByTestId("ds-sleep-areas")).toBeInTheDocument();
  },
};
