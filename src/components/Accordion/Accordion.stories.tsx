/* @ds-generated dae051d58547f532 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Accordion (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Accordion } from "./Accordion";
import { Link } from "../Link";

/* Figma 208:3237 base width is 628px; a fixed wrapper keeps a single accordion
   from resizing/shifting when an item opens, and top alignment keeps headers in place. */
const figmaFrame: Decorator = (Story) => (
  <div style={{ width: 628, maxWidth: "100%" }}>
    <Story />
  </div>
);

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: { items: [{"id":"a","title":"What are the three tiers?","content":"Hexcode → Primitive → Semantic. Developers use Semantic only."},{"id":"b","title":"When a tier is missing","content":"Whatever exists is used; missing tiers are generated."},{"id":"c","title":"How are guesses marked?","content":"Every value carries its source, confidence and reason.","disabled":true}], size: "md", align: "start", disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sm: Story = {
  args: { size: "sm" },
  decorators: [figmaFrame],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-accordion")).toBeInTheDocument();
  },
};

export const Md: Story = {
  args: { size: "md" },
  decorators: [figmaFrame],
};

export const Lg: Story = {
  args: { size: "lg" },
  decorators: [figmaFrame],
};

export const Disabled: Story = {
  args: { disabled: true, onClick: fn() },
  decorators: [figmaFrame],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: /three tiers/i });
    await expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma State=Closed → Open → Closed: 실제 클릭으로 열림/닫힘과 콜백을 확인한다. */
export const OpenClose: Story = {
  args: { align: "end", onClick: fn() },
  decorators: [figmaFrame],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: /three tiers/i });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

/** Every Figma variant side by side, to compare with Figma — Size × Align.
    학생 요청(2026-11-30)으로 Matrix story만 고침 — 부품 코드/CSS는 그대로.
    하나의 grid가 두 열 트랙(1fr 1fr)을 공유 → 두 열은 항상 같은 너비이고, 한 열의 아이템을
    열어서 그 내용이 더 넓은 너비를 필요로 하면 두 열이 같은 만큼 함께 넓어지고 닫으면 함께 돌아간다.
    grid item은 두 개뿐(각 열은 자기 accordion을 세로로 쌓는 flex)이고 alignItems start →
    한 열이 열릴 때 세로로 자라는 것은 그 열뿐이고, 다른 열의 header는 제자리에 머물러 있다.
    maxWidth 100% 는 canvas 밖으로 넘치지 않게만 막는다 — 그 안에서도 두 트랙은 1fr 1fr 이라
    항상 같은 너비이고, 넓은 쪽이 필요로 하는 만큼 두 열이 함께 넓어진다. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    const sizes = ["sm", "md", "lg"] as const;
    const columnStyle: CSSProperties = {
      display: "flex",
      flexDirection: "column",
      rowGap: 16,
      minWidth: 0,
    };
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          width: "max-content",
          maxWidth: "100%",
          columnGap: 12,
          alignItems: "start",
        }}
      >
        <div data-testid="ds-accordion-matrix-column" style={columnStyle}>
          {sizes.map((size) => (
            <Accordion key={`start-${size}`} {...args} size={size} align="start" />
          ))}
        </div>
        <div data-testid="ds-accordion-matrix-column" style={columnStyle}>
          {sizes.map((size) => (
            <Accordion key={`end-${size}`} {...args} size={size} align="end" />
          ))}
        </div>
      </div>
    );
  },
  /* 1) 둘 다 닫힘 → 같은 너비 · 2) 왼쪽 열림 → 두 열 함께 넓어지고 오른쪽은 닫힘 유지,
     오른쪽 header 제자리 · 3) 왼쪽 닫힘 → 원래 너비 · 4) 오른쪽 열림 → 반대쪽도 같다.
     세로로는 자기 열만 자라는지 높이로 확인한다. */
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [leftColumn, rightColumn] = canvas.getAllByTestId("ds-accordion-matrix-column");
    if (!leftColumn || !rightColumn) throw new Error("Matrix story needs two column wrappers");
    const left = within(leftColumn).getAllByTestId("ds-accordion");
    const right = within(rightColumn).getAllByTestId("ds-accordion");
    const [leftFirst, leftSecond] = left;
    const [rightFirst, rightSecond] = right;
    if (!leftFirst || !leftSecond || !rightFirst || !rightSecond) {
      throw new Error("Matrix story needs three accordions in each column");
    }

    const width = (element: HTMLElement) => Math.round(element.getBoundingClientRect().width);
    const height = (element: HTMLElement) => Math.round(element.getBoundingClientRect().height);
    const top = (element: HTMLElement) => Math.round(element.getBoundingClientRect().top);
    const widths = (elements: HTMLElement[]) => elements.map(width);

    const leftTrigger = within(leftFirst).getAllByRole("button")[0]!;
    const rightTrigger = within(rightFirst).getAllByRole("button")[0]!;

    /* 1) both collapsed — the two columns have the same width */
    await expect(leftTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(rightTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(widths(left)).toEqual(widths(right));
    const baseWidth = width(leftFirst);
    const baseLeftHeight = height(leftColumn);
    const baseRightHeight = height(rightColumn);
    const baseRightSecondTop = top(rightSecond);

    /* 2) open the left item — both columns share the width, the right column does not move */
    const rightWidthBefore = width(rightFirst);
    await userEvent.click(leftTrigger);
    await expect(leftTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(widths(left)).toEqual(widths(right));
    /* 두 열이 "같은 만큼" 넓어졌는지 — 왼쪽의 증가량 = 오른쪽의 증가량 */
    await expect(width(leftFirst) - baseWidth).toBe(width(rightFirst) - rightWidthBefore);
    await expect(width(leftFirst)).toBeGreaterThanOrEqual(baseWidth);
    await expect(rightTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(height(leftColumn)).toBeGreaterThan(baseLeftHeight);
    await expect(height(rightColumn)).toBe(baseRightHeight);
    await expect(top(rightSecond)).toBe(baseRightSecondTop);

    /* 3) close the left item — both columns return to the original width */
    await userEvent.click(leftTrigger);
    await expect(leftTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(width(leftFirst)).toBe(baseWidth);
    await expect(widths(left)).toEqual(widths(right));
    await expect(height(leftColumn)).toBe(baseLeftHeight);

    /* 4) open the right item — the same in reverse */
    const leftWidthBefore = width(leftFirst);
    await userEvent.click(rightTrigger);
    await expect(rightTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(widths(left)).toEqual(widths(right));
    await expect(width(rightFirst) - baseWidth).toBe(width(leftFirst) - leftWidthBefore);
    await expect(width(leftFirst)).toBeGreaterThanOrEqual(baseWidth);
    await expect(leftTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(height(rightColumn)).toBeGreaterThan(baseRightHeight);
    await expect(height(leftColumn)).toBe(baseLeftHeight);

    await userEvent.click(rightTrigger);
    await expect(rightTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(width(leftFirst)).toBe(baseWidth);
    await expect(widths(left)).toEqual(widths(right));
  },
};

/** Figma 35:1850 "FAQ / Desktop" (1440×806) — 승인된 plan rev2 구성:
    Accordion 인스턴스 6개(238:2727 open + closed 5개, gap 24, 각 628px) + Link variant="inline" 2개.
    helpCenterHref·airCoverHref 는 Controls 에서 수정 가능한 story args. */
export const FaqDesktop: StoryObj<{ helpCenterHref: string; airCoverHref: string }> = {
  /* docs.source "dynamic" (react-element-to-jsx-string) 은 커스텀 args + render 안에서
     items[].content 같은 객체/배열 prop 에 중첩된 React 요소를 포맷하다 스택 오버플로 —
     "code" 는 실제 story 소스를 그대로 보여주고 이 버그를 타지 않는다 (bisect 로 확인). */
  parameters: { layout: "fullscreen", docs: { source: { type: "code" } } },
  args: {
    helpCenterHref: "https://www.airbnb.com/help",
    airCoverHref: "https://www.airbnb.com/aircover",
  },
  argTypes: {
    helpCenterHref: { control: "text" },
    airCoverHref: { control: "text" },
  },
  render: ({ helpCenterHref, airCoverHref }) => (
    <div
      style={{
        position: "relative",
        width: 1440,
        height: 806,
        overflow: "hidden",
        background: "var(--color-surface)",
        fontFamily: "var(--font-sans)",
        color: "var(--color-text)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 64,
          paddingTop: 32,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
          wordBreak: "break-word",
        }}
      >
        <div style={{ width: 298, fontSize: 64, fontWeight: 510, lineHeight: "normal", whiteSpace: "pre" }}>
          {"Your\nquestions,\nanswered"}
        </div>
        <p style={{ margin: 0, width: 334, fontSize: 22 }}>
          <span style={{ fontWeight: 274.315, whiteSpace: "pre" }}>
            {"Can't find what you're looking for?\nVisit our "}
          </span>
          <Link variant="inline" href={helpCenterHref}>Help Center</Link>
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          left: "calc(50% + 10px)",
          top: 97,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 628 }}>
          <Accordion
            defaultOpen={["aircover"]}
            items={[
              {
                id: "aircover",
                title: "What is AirCover?",
                content: (
                  <>
                    <p style={{ margin: 0 }}>
                      AirCover is comprehensive protection included for free with every booking. It includes
                      protection from Host cancellations, listing inaccuracies, and other issues like trouble
                      checking in, as well as a 24-hour safety line.
                    </p>
                    <p style={{ margin: 0 }}>{"\u200B"}</p>
                    <Link variant="inline" href={airCoverHref}>
                      Learn more about how AirCover protects your booking
                    </Link>
                  </>
                ),
              },
            ]}
          />
        </div>
        {["238:2735", "238:2770", "238:2777", "238:2784", "238:2791"].map((nodeId) => (
          <div key={nodeId} style={{ width: 628 }}>
            <Accordion items={[{ id: nodeId, title: "What is AirCover?", content: "" }]} />
          </div>
        ))}
      </div>
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, expanded)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
