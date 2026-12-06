/* @ds-generated a3b9136399559781 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: TextInput (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
// 승인된 TextInput 계획(revision 1)의 Figma Inputs 세트 208:2159(40변형) 기준으로 수동 갱신 —
// Card.stories.tsx 선례처럼 승인 세트 기준 유지. 카피는 facts 원문 그대로, 데모 폭은 원본 520px.
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { TextInput } from "./TextInput";

const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=208-2159&m=dev";

/* Figma Icon=on 변형의 "Calendar today"(207:1522) 원본 SVG — geometry/fill 그대로. */
function CalendarTodayIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13.333 2.00008H12.6663V0.666748H11.333V2.00008H4.66634V0.666748H3.33301V2.00008H2.66634C1.93301 2.00008 1.33301 2.60008 1.33301 3.33341V14.0001C1.33301 14.7334 1.93301 15.3334 2.66634 15.3334H13.333C14.0663 15.3334 14.6663 14.7334 14.6663 14.0001V3.33341C14.6663 2.60008 14.0663 2.00008 13.333 2.00008ZM13.333 14.0001H2.66634V5.33342H13.333V14.0001Z"
        fill="#222222"
      />
    </svg>
  );
}

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    label: "Label",
    placeholder: "Placeholder text",
    helperText: "Optional helper text",
    size: "md",
    invalid: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
    invalid: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 520 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/* 208:2065 — State=Default, Status=Default, Label=on, Helper Text=on, Icon=on */
export const Default: Story = {
  args: { icon: <CalendarTodayIcon /> },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-textinput");
    await expect(root).toBeInTheDocument();
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAttribute("aria-describedby", expect.stringContaining("help"));
    /* 라벨 클릭 → input 포커스 (htmlFor) */
    const label = root.querySelector("label");
    await expect(label).not.toBeNull();
    await userEvent.click(label as HTMLLabelElement);
    await expect(input).toHaveFocus();
  },
};

/* 208:2061 — State=Default, Status=Default, Label=off, Helper Text=off, Icon=off */
export const Bare: Story = {
  args: { label: undefined, helperText: undefined },
};

/* 208:2067/208:2068 — Label=off/on × Icon 조합 */
export const NoLabelWithHelper: Story = {
  args: { label: undefined },
};

export const WithIcon: Story = {
  args: { icon: <CalendarTodayIcon /> },
};

/* 208:2060 — State=Default, Status=Error, Label=on, Helper Text=on(Error message), Icon=on.
   Focus/Hover/Filled는 story로 고정하지 않는다 — CSS 의사클래스가 처리(계획 §5). */
export const Invalid: Story = {
  args: { invalid: true, errorMessage: "Error message", icon: <CalendarTodayIcon /> },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAttribute("aria-describedby", expect.stringContaining("help"));
    await expect(canvas.getByText("Error message")).toBeInTheDocument();
  },
};

/* 208:2138 — Filled+Error: errorMessage가 없으면 회색 helper text가 남는다(계획 Q-05). */
export const InvalidWithHelperOnly: Story = {
  args: { invalid: true, helperText: "Optional helper text" },
};

/* 208:2140 — Filled: 값 입력은 native 동작. typing → onChange + 값 텍스트 #222222. */
export const Typing: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.type(input, "Filling the input with real text");
    await expect(input).toHaveValue("Filling the input with real text");
    await expect(meta.args.onChange).toHaveBeenCalled();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("textbox")).toBeDisabled();
  },
};

/* size는 Figma 변형이 아니다 — 기존 API 유지(계획 Q-01). */
export const Sm: Story = { args: { size: "sm" } };
export const Lg: Story = { args: { size: "lg" } };

/** 휴지 상태 조합 매트릭스(Label × Helper × Icon × Status) — Figma 원본과 대조용.
    hover/focus/filled는 실제 상호작용 상태라 여기 고정하지 않는다. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: "grid", gap: 24, width: 520 }}>
      <TextInput label="Label" placeholder="Placeholder text" helperText="Optional helper text" />
      <TextInput label="Label" placeholder="Placeholder text" helperText="Optional helper text" icon={<CalendarTodayIcon />} />
      <TextInput label="Label" placeholder="Placeholder text" icon={<CalendarTodayIcon />} />
      <TextInput placeholder="Placeholder text" />
      <TextInput placeholder="Placeholder text" icon={<CalendarTodayIcon />} />
      <TextInput placeholder="Placeholder text" helperText="Optional helper text" icon={<CalendarTodayIcon />} />
      <TextInput
        label="Label"
        placeholder="Placeholder text"
        invalid
        errorMessage="Error message"
        icon={<CalendarTodayIcon />}
      />
      <TextInput label="Label" placeholder="Placeholder text" invalid errorMessage="Error message" />
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, filled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:focus-within)와 native 값/캐럿이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
