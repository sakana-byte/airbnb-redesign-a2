/* @ds-generated bdf1c6cef5079ffb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Link (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { href: "#", children: "Learn more about token tiers", variant: "default", size: "md", icon: false, disabled: false, external: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "inline", "legal"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    icon: { control: "boolean" },
    disabled: { control: "boolean" },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const Inline: Story = {
  args: { variant: "inline" },
};

/** Figma Type=Legal Link · Size=Small — #004CC4(--color-info), underlined. */
export const Legal: Story = {
  args: { variant: "legal", size: "sm", children: "Terms of Service" },
};

/** Figma Icon=On · Size=Medium · Type=Subtle Link — chevron after the label. */
export const WithIcon: Story = {
  args: { variant: "default", size: "md", icon: true, children: "Show more" },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).not.toHaveAttribute("href");
    await expect(link).toHaveAttribute("aria-disabled", "true");
  },
};

export const External: Story = { args: { external: true } };

/** Figma State=Focus is an event, not a prop: real Tab focus shows the 2px ring in the text color. */
export const FocusRing: Story = {
  args: { variant: "default", size: "md", children: "Cleaning fee" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link).toHaveStyle({ outlineColor: "rgb(34, 34, 34)" });
  },
};

/** Every Figma variant side by side, at the source copy, to compare with Figma — Type × Size × Icon. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <Link {...args} variant="default" size="sm">Show</Link>
      <Link {...args} variant="default" size="md">Cleaning fee</Link>
      <Link {...args} variant="default" size="md" icon>Show more</Link>
      <Link {...args} variant="legal" size="sm">Terms of Service</Link>
      <Link {...args} variant="inline">Learn more about token tiers</Link>
      <Link {...args} variant="default" size="md" disabled>Cleaning fee</Link>
      <Link {...args} variant="default" size="md" external>Cleaning fee</Link>
    </div>
  ),
};

/* Figma 의 State variant(hover, active, focus, visited)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
