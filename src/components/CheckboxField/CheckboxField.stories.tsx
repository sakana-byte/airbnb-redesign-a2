import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { CheckboxField } from "./CheckboxField";

/* size="small" + description 은 쓰지 않는다(문서 규칙, plan rev 2 Q-05):
   Figma 에 Small + Sub Text variant 가 없으므로 story 로도 만들지 않는다. */

const meta = {
  title: "Components/CheckboxField",
  component: CheckboxField,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    label: "Shared room",
    description: "A sleeping space and common areas that may be shared with others",
    onChange: fn(),
  },
  argTypes: {
    size: { control: "radio", options: ["medium", "small"] },
    label: { control: "text" },
    description: { control: "text" },
    invalid: { control: "boolean" },
    indeterminate: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof CheckboxField>;

export default meta;
type Story = StoryObj<typeof meta>;

/* 208:3816 — Medium, Sub Text=On */
export const MediumWithDescription: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox-field");
    await expect(root).toBeInTheDocument();
    /* 중첩 kit 부품이 복사 마크업이 아니라 실제 Checkbox 로 렌더된다 */
    await expect(within(root).getByTestId("ds-checkbox")).toBeInTheDocument();
    await expect(canvas.getByRole("checkbox")).toHaveAttribute(
      "aria-describedby",
      expect.stringContaining("description"),
    );
  },
};

/* 208:4023 — Medium, Sub Text=Off */
export const MediumNoDescription: Story = {
  args: { description: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("checkbox")).not.toHaveAttribute("aria-describedby");
  },
};

/* 213:1757 — Small, Sub Text=Off */
export const Small: Story = {
  args: { size: "small", description: undefined },
};

/* 자식 상자 클릭 → CheckboxField 의 onChange */
export const ClickChildCallsOnChange: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox");
    await userEvent.click(input);
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(input).toBeChecked();
  },
};

/* label 클릭도 토글된다 */
export const LabelClickToggles: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox");
    await userEvent.click(canvas.getByText(String(args.label)));
    await expect(input).toBeChecked();
  },
};

/* Figma Focus(208:3873) — Tab 으로 중첩 input 에 포커스, Checkbox 의 링이 보인다.
   :focus-visible 는 브라우저 키보드 휴리스틱에, outline 계산값은 브라우저 줌에 따라
   달라질 수 있어 매칭될 때만 링 존재를 확인한다. 정확한 2px/2px 값은 ai:verify 가 검증한다. */
export const FocusRingWithKeyboard: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    const input = canvas.getByRole("checkbox");
    await expect(input).toHaveFocus();
    if (input.matches(":focus-visible")) {
      const styles = getComputedStyle(input);
      await expect(styles.outlineStyle).toBe("solid");
      await expect(parseFloat(styles.outlineWidth)).toBeGreaterThan(0);
      await expect(parseFloat(styles.outlineOffset)).toBeGreaterThan(0);
    }
  },
};

/* disabled — 클릭해도 토글·콜백 없음 */
export const DisabledDoesNotCall: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox");
    await userEvent.click(input);
    await expect(args.onChange).not.toHaveBeenCalled();
    await expect(input).not.toBeChecked();
  },
};
