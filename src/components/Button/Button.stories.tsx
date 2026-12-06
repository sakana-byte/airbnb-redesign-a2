/* @ds-generated cef45bfdac824d6b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fireEvent, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "m", hasIcon: false, isLoading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    hasIcon: { control: "boolean" },
    isLoading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const spy = args.onClick as unknown as { mock: { calls: unknown[] } };
    const before = spy.mock.calls.length;
    await userEvent.click(button, { pointerEventsCheck: 0 });
    const after = spy.mock.calls.length;
    // isLoading/disabled이면 클릭이 발화하지 않는 것이 맞다(계획 Q-06) — 컨트롤 토글 후 play 재실행에도 통과.
    if (args.isLoading || args.disabled) {
      await expect(after).toBe(before);
    } else {
      await expect(after).toBe(before + 1);
    }
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

/** Figma 238:2203 (Secondary, Icon=On): hasIcon이 camera SVG를 라벨 앞에 렌더하는지 확인. */
export const SecondaryWithIcon: Story = {
  args: { variant: "secondary", hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button.querySelector("svg.ds-button__icon")).not.toBeNull();
    await expect(button).toHaveTextContent("Button");
  },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const HasIcon: Story = { args: { hasIcon: true } };

/** Figma State=Focus (238:2180/2237): 실제 Tab 키보드로 포커스 이동 후 링(box-shadow) 확인. */
export const Focus: Story = {
  args: { variant: "primary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const ring = window.getComputedStyle(button).boxShadow;
    await expect(ring).not.toBe("none");
  },
};

/** Figma State=Loading (238:2168 외): dots + aria-busy + native disabled, 클릭 미발화 (Q-06). */
export const Loading: Story = {
  args: { variant: "primary", isLoading: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toBeDisabled();
    const spy = args.onClick as unknown as { mock: { calls: unknown[] } };
    const before = spy.mock.calls.length;
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(spy.mock.calls.length).toBe(before);
  },
};

/** Figma State=Disabled (238:2186 외): native disabled, 클릭 미발화. */
export const Disabled: Story = {
  args: { variant: "primary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    const spy = args.onClick as unknown as { mock: { calls: unknown[] } };
    const before = spy.mock.calls.length;
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(spy.mock.calls.length).toBe(before);
  },
};

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary","secondary","outline","tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l","m","s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
  // 학생 보고 재현(2026-11-29): Tab으로 이동한 버튼에서 Enter와 Space가 모두 click을発화하는지 확인.
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-button");
    await expect(buttons.length).toBe(12);

    // 첫 버튼(primary l)으로 Tab 이동 → Enter 발화 확인
    await userEvent.tab();
    await expect(buttons[0]).toHaveFocus();

    // Enter pressed 피드백 (계획 rev3 Q-12): keydown 동안 클래스 존재, keyup 후 제거
    const first = buttons[0] as HTMLElement;
    fireEvent.keyDown(first, { key: "Enter" });
    await expect(first.classList.contains("ds-button--pressed")).toBe(true);
    fireEvent.keyUp(first, { key: "Enter" });
    await expect(first.classList.contains("ds-button--pressed")).toBe(false);

    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // 같은 버튼에서 Space 발화 확인
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    // Tab으로 다음 버튼(primary m)으로 이동 → Enter 발화 확인
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

/* Figma 의 State variant(hover, pressed, disabled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
