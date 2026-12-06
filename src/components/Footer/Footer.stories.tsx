import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Footer } from "./Footer";

// 승인된 Footer 계획(revision 1)의 Figma 세트 477:5157(1변형) 기준 —
// 카피는 facts 원문 그대로, 치수는 원본 1:1(계획 §5·§10).
const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=477-5157&m=dev";

const meta = {
  title: "Components/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Static footer band with #F7F7F7 background. Owns the entire footer structure: heading, tabs, destination links, Support/Hosting/Airbnb columns, and copyright row. No clickable elements, no focusable elements.",
      },
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 정적 푸터 확정(계획 §2): 인터랙티브 자식 없음 + Tab으로 포커스되지 않음. */
async function expectStaticFooter(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const footer = canvas.getByTestId("ds-footer");
  await expect(footer.querySelectorAll("a, button, input, [tabindex]").length).toBe(0);
  await userEvent.tab();
  await expect(footer.contains(document.activeElement)).toBe(false);
}

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    await expectStaticFooter(canvasElement);
  },
};

export const CustomContent: Story = {
  args: {
    heading: "Explore more stays",
    tabs: ["All", "Cabins", "Beach"],
    destinations: [
      { city: "Seoul", type: "Apartment rentals" },
      { city: "Busan", type: "House rentals" },
    ],
    supportLinks: ["Help", "Safety"],
    hostingLinks: ["List your place"],
    airbnbLinks: ["About"],
    copyright: "© 2026 Test, Inc.",
    legalLinks: ["Privacy"],
    locale: "한국어",
    currency: "₩ KRW",
  },
  play: async ({ canvasElement }) => {
    await expectStaticFooter(canvasElement);
  },
};
