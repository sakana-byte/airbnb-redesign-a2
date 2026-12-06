import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Review } from "./Review";

// 승인된 Review 계획(revision 1)의 Figma 세트 234:2300(2변형) 기준 —
// 카피는 facts 원문 그대로, 치수는 원본 1:1(계획 §5·§10).
const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2300&m=dev";

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Static display block: one guest review (avatar placeholder, name, date, body) or a list of category rating bars. Not clickable, no focusable elements.",
      },
    },
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["review", "review-scale"],
    },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 정적 부품 확정(계획 §2): 인터랙티브 자식 없음 + Tab으로 포커스되지 않음. */
async function expectStaticBlock(canvasElement: HTMLElement) {
  const review = within(canvasElement).getByTestId("ds-review");
  await expect(review.querySelectorAll("a, button, input, [tabindex]").length).toBe(0);
  await userEvent.tab();
  await expect(review).not.toHaveFocus();
  await expect(review.contains(document.activeElement)).toBe(false);
}

/** 223:1533 type=Review · 567×102 — facts 원본 카피, 아바타 원 노출. */
export const ReviewVariant: Story = {
  name: "Review",
  args: {
    type: "review",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectStaticBlock(canvasElement);
    await expect(canvas.getByText("Hanna")).toBeInTheDocument();
    await expect(canvas.getByText("January 2023")).toBeInTheDocument();
    await expect(
      canvas.getByText(
        "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
      ),
    ).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll(".ds-review__avatar-svg").length).toBe(1);
    await expect(canvasElement.querySelectorAll(".ds-review__row").length).toBe(0);
  },
};

/** 225:1585 type=Review Scale · 309×196 — facts 원본 6행, 아바타 없음, 채움 = value/5. */
export const ReviewScale: Story = {
  name: "Review Scale",
  args: {
    type: "review-scale",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectStaticBlock(canvasElement);
    for (const label of [
      "Cleanliness",
      "Accuracy",
      "Communication",
      "Location",
      "Check-in",
      "Value",
    ]) {
      await expect(canvas.getByText(label)).toBeInTheDocument();
    }
    await expect(canvas.getAllByText("4.8").length).toBe(6);
    await expect(canvasElement.querySelectorAll(".ds-review__avatar-svg").length).toBe(0);
    const fills = canvasElement.querySelectorAll<HTMLElement>(".ds-review__bar-fill");
    await expect(fills.length).toBe(6);
    for (const fill of Array.from(fills)) {
      // facts: 트랙 104px 중 100px = 4.8/5 = 96%
      await expect(fill.style.width).toBe("96%");
    }
    // facts: 트랙 끝 → 점수 시작 간격 12px가 여섯 행 모두 동일 (gap-[12px], 104+12+19=135)
    const rows = canvasElement.querySelectorAll<HTMLElement>(".ds-review__row");
    await expect(rows.length).toBe(6);
    for (const row of Array.from(rows)) {
      const bar = row.querySelector<HTMLElement>(".ds-review__bar");
      const score = row.querySelector<HTMLElement>(".ds-review__score");
      await expect(bar).toBeTruthy();
      await expect(score).toBeTruthy();
      const gap = score!.getBoundingClientRect().left - bar!.getBoundingClientRect().right;
      await expect(Math.round(gap)).toBe(12);
    }
  },
};
