import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Callout } from "./Callout";

// 승인된 Callout 계획(revision 1)의 Figma 세트 235:2641(2변형) 기준 —
// 카피는 facts 원문 그대로, 치수는 원본 1:1(계획 §5·§10).
const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Static informational callout card. Not clickable, no focusable elements; the rare-find icon is decorative.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["property-highlight", "cancelation"],
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 정적 카드 확정(계획 §2): 인터랙티브 자식 없음 + Tab으로 포커스되지 않음. */
async function expectStaticCard(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const callout = canvas.getByTestId("ds-callout");
  await expect(callout.querySelectorAll("a, button, input, [tabindex]").length).toBe(0);
  await userEvent.tab();
  await expect(callout).not.toHaveFocus();
  await expect(callout.contains(document.activeElement)).toBe(false);
}

/** 235:2640 Property 1=Property Highlight · 349×86 — facts 원본 카피, 아이콘 노출. */
export const PropertyHighlight: Story = {
  args: {
    variant: "property-highlight",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectStaticCard(canvasElement);
    await expect(canvas.getByText("This is a rare find.")).toBeInTheDocument();
    await expect(
      canvas.getByText("Hope’s place on Airbnb is usually fully booked."),
    ).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll(".ds-callout__icon-svg").length).toBe(1);
  },
};

/** 235:2639 Property 1=Cancelation · 361×165 — facts 원본 카피, 아이콘 없음. */
export const Cancelation: Story = {
  args: {
    variant: "cancelation",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectStaticCard(canvasElement);
    await expect(canvas.getByText("Your reservation")).toBeInTheDocument();
    await expect(canvas.getByText("CANCELED")).toBeInTheDocument();
    await expect(canvas.getByText("tiny house, tiny farm")).toBeInTheDocument();
    await expect(canvas.getByText("Reservation code: XMPQKAPZ6D")).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll(".ds-callout__icon-svg").length).toBe(0);
  },
};
