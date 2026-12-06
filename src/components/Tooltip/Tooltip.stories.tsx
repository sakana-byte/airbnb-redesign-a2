/* @ds-generated 53de22f1e3512004 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tooltip (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tooltip } from "./Tooltip";

const SOURCE_BODY =
  "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.";
const SOURCE_TITLE = "Title";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 360 } },
  },
  args: { label: SOURCE_BODY, align: "top", color: "white" },
  argTypes: {
    align: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    color: { control: "inline-radio", options: ["white", "black"] },
    label: { control: "text" },
    title: { control: "text" },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 235:2881 — State=Top, Title=Off, Color=White. */
export const TopWhite: Story = {
  args: { align: "top", color: "white", label: SOURCE_BODY },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tooltip")).toBeInTheDocument();
  },
};

/** Figma 235:3288 — State=Top, Title=Off, Color=Black. */
export const TopBlack: Story = {
  args: { align: "top", color: "black", label: SOURCE_BODY },
};

/** Figma 235:3174 — State=Top, Title=On, Color=White. */
export const TopWithTitle: Story = {
  args: { align: "top", color: "white", title: SOURCE_TITLE, label: SOURCE_BODY },
};

/** Figma 235:3324 — State=Top, Title=On, Color=Black. */
export const TopWithTitleBlack: Story = {
  args: { align: "top", color: "black", title: SOURCE_TITLE, label: SOURCE_BODY },
};

/** Clicking the close (clear) button hides the card and calls onClose. */
export const CloseOnClick: Story = {
  args: { align: "top", color: "white", label: SOURCE_BODY, onClose: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await expect(canvas.queryByTestId("ds-tooltip")).not.toBeInTheDocument();
  },
};

/** The close button is reachable with Tab and works with the keyboard. */
export const CloseByKeyboard: Story = {
  args: { align: "top", color: "white", label: SOURCE_BODY, onClose: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const close = canvas.getByRole("button", { name: "Close" });
    await userEvent.tab();
    await expect(close).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await expect(canvas.queryByTestId("ds-tooltip")).not.toBeInTheDocument();
  },
};

/** Every Figma variant side by side, at source copy and dimensions — State × Title × Color. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 32 }}>
      {(["top", "bottom", "left", "right"] as const).map((align) =>
        ([undefined, SOURCE_TITLE] as const).map((title) =>
          (["white", "black"] as const).map((color) => (
            <Tooltip key={`${align}-${title ?? "off"}-${color}`} {...args} align={align} title={title} color={color} />
          )),
        ),
      )}
    </div>
  ),
};

/* Figma 의 State/Title/Color 변형은 지속 상태라서 prop 이고 story 로 고정한다.
   hover/active/focus 는 Figma 에 변형이 없고, 닫기만 실제 이벤트(click/keyboard)로 검증한다. */
