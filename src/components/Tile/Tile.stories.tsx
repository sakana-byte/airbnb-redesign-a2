/* @ds-generated 1ca81258cb91ba3a — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tile (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tile } from "./Tile";

const meta = {
  title: "Components/Tile",
  component: Tile,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { children: "16 semantic tokens", details: "Role tokens that point to primitives. Components reference only this tier.", variant: "base", disabled: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["base", "clickable", "selectable", "expandable", "property"] },
    disabled: { control: "boolean" },
    selected: { control: "boolean" },
    property: { control: "inline-radio", options: ["house", "apartment", "guesthouse", "hotel"] },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: { variant: "base" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Clickable: Story = {
  args: { variant: "clickable" },
};

export const Selectable: Story = {
  args: { variant: "selectable" },
};

export const Expandable: Story = {
  args: { variant: "expandable" },
  /* Top-anchored (padded) instead of centered, and a fixed story width that can
     shrink on narrow screens: opening the details must grow the tile downward only,
     without re-centering or widening the header. */
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ width: 480, maxWidth: "100%" }}><Story /></div>],
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toHaveAttribute("aria-disabled", "true");
  },
};

export const Selected: Story = { args: { defaultSelected: true } };

/** Every Figma variant side by side, to compare with Figma — Variant. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["base","clickable","selectable","expandable"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Tile {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
};

/** Figma "Property Type" (234:2853) — Default state, property="house". */
export const Property: Story = {
  args: { variant: "property", property: "house" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tile");
    await expect(tile).toHaveAttribute("role", "checkbox");
    await expect(tile).toHaveAttribute("aria-checked", "false");
    await expect(tile).toHaveTextContent("House");
    await expect(tile.querySelector("svg")).toBeInTheDocument();
  },
};

/** All four Figma icon types (234:3911) at the source 32×32 icon size. */
export const PropertyTypes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      {(["house", "apartment", "guesthouse", "hotel"] as const).map((property) => (
        <Tile key={property} {...args} variant="property" property={property} />
      ))}
    </div>
  ),
};

/** Figma State=Selected (234:2849): surface background + dark border, no checkmark. */
export const PropertySelected: Story = {
  args: { variant: "property", defaultSelected: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tile");
    await expect(tile).toHaveAttribute("aria-checked", "true");
    await expect(tile.querySelector(".ds-tile__check")).not.toBeInTheDocument();
  },
};

/** Real click toggles selection and fires the callback (uncontrolled). */
export const PropertySelection: Story = {
  args: { variant: "property", property: "apartment", onSelectedChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tile");
    await expect(tile).toHaveTextContent("Apartment");
    await expect(tile).toHaveAttribute("aria-checked", "false");
    await userEvent.click(tile);
    await expect(tile).toHaveAttribute("aria-checked", "true");
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await userEvent.click(tile);
    await expect(tile).toHaveAttribute("aria-checked", "false");
    await expect(args.onSelectedChange).toHaveBeenCalledWith(false);
  },
};

/** Real keyboard: Tab-reachable root, Space toggles like a checkbox (APG). */
export const PropertyKeyboard: Story = {
  args: { variant: "property", onSelectedChange: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tile");
    tile.focus();
    await expect(tile).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(tile).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(" ");
    await expect(tile).toHaveAttribute("aria-checked", "false");
  },
};

/** Disabled: no Figma specimen — starter behavior kept, click must not toggle or fire. */
export const PropertyDisabled: Story = {
  args: { variant: "property", disabled: true, onSelectedChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tile");
    await expect(tile).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(tile);
    await expect(tile).toHaveAttribute("aria-checked", "false");
    await expect(args.onSelectedChange).not.toHaveBeenCalled();
  },
};

/* Figma 의 State variant(hover, active, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
