import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { fn, userEvent, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "./Icon";
import type { IconName, IconSize, IconTone, IconProps } from "./Icon";

const names: IconName[] = ["add", "close", "search", "earth", "menu", "profile", "redirect"];
const sizes: IconSize[] = ["sm", "md", "lg"];
const tones: IconTone[] = ["inherit", "default", "secondary"];
const rootRef = createRef<SVGSVGElement>();
const onClick = fn();
const onDisabledClick = fn();

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "add" },
  argTypes: {
    name: { control: "inline-radio", options: names },
    size: { control: "inline-radio", options: sizes },
    tone: { control: "inline-radio", options: tones },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Local assertions that throw an Error on failure instead of using @storybook/test's `expect`.
 * The interactive Storybook preview runs the Instrumenter, which wraps every `expect` matcher and tries
 * to redefine a non-configurable `not` getter (TypeError: Cannot redefine property: not). Throwing a plain
 * Error gives the same pass/fail signal in both the preview and the headless test runner (ai:verify).
 */
function assertEqual(actual: unknown, expected: unknown, message: string) {
  if (!Object.is(actual, expected)) {
    throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}
function assertClose(actual: number, expected: number, tolerance: number, message: string) {
  if (!(Math.abs(actual - expected) < tolerance)) {
    throw new Error(`${message}: expected ${expected} (±${tolerance}), got ${actual}`);
  }
}
function assertAttr(el: Element, attr: string, value: string, message: string) {
  const got = el.getAttribute(attr);
  if (got !== value) throw new Error(`${message}: expected ${attr}="${value}", got ${got === null ? "(absent)" : `"${got}"`}`);
}
function assertNoAttr(el: Element, attr: string, message: string) {
  const got = el.getAttribute(attr);
  if (got !== null) throw new Error(`${message}: expected no ${attr}, got "${got}"`);
}
function assertCount(list: ArrayLike<unknown>, count: number, message: string) {
  if (list.length !== count) throw new Error(`${message}: expected ${count}, got ${list.length}`);
}
function assertAccessibleName(el: Element, name: string, message: string) {
  const got = el.getAttribute("aria-label");
  if (got !== name) throw new Error(`${message}: expected accessible name "${name}", got ${got === null ? "(none)" : `"${got}"`}`);
}
function assertCalls(mock: { mock: { calls: unknown[] } }, count: number, message: string) {
  if (mock.mock.calls.length !== count) throw new Error(`${message}: expected ${count} calls, got ${mock.mock.calls.length}`);
}
function assertThrows(render: () => unknown, messagePart: string, message: string) {
  let caught: unknown = null;
  try { render(); } catch (error) { caught = error; }
  if (!(caught instanceof Error)) throw new Error(`${message}: expected an Error, got ${JSON.stringify(caught)}`);
  if (!caught.message.includes(messagePart)) throw new Error(`${message}: expected message to include "${messagePart}", got "${caught.message}"`);
}
function assertNoThrow(render: () => unknown, message: string) {
  try { render(); } catch (error) { throw new Error(`${message}: expected no throw, got "${(error as Error).message}"`); }
}

type ShapeAttrs = Record<string, string>;

/**
 * Exact original geometry per approved name (Icon plan revision 3, §7).
 * add/close/search: repository originals, viewBox 0 0 16 16.
 * earth: my-assets/icons/earth.svg · menu: my-assets/icons/menu.svg (14 × 10, ratio kept)
 * profile: my-assets/icons/typeprofile.svg · redirect: my-assets/icons/typeredirect.svg
 */
const assetSpec: Record<IconName, {
  viewBox: string;
  paths: ShapeAttrs[];
  circles: ShapeAttrs[];
  ellipses: ShapeAttrs[];
  lines: ShapeAttrs[];
  pathsHaveNoFillAttr?: true;
}> = {
  add: {
    viewBox: "0 0 16 16",
    paths: [{ d: "M8 3v10M3 8h10", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", fill: "none" }],
    circles: [], ellipses: [], lines: [],
  },
  close: {
    viewBox: "0 0 16 16",
    paths: [{ d: "M4 4l8 8M12 4l-8 8", stroke: "currentColor", "stroke-width": "1.5", fill: "none", "stroke-linecap": "round" }],
    circles: [], ellipses: [], lines: [],
  },
  search: {
    viewBox: "0 0 16 16",
    paths: [{ d: "M10.5 10.5L14 14", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }],
    circles: [{ cx: "7", cy: "7", r: "4.5", stroke: "currentColor", "stroke-width": "1.5", fill: "none" }],
    ellipses: [], lines: [], pathsHaveNoFillAttr: true,
  },
  earth: {
    viewBox: "0 0 18 18",
    paths: [],
    circles: [{ cx: "8.75", cy: "8.75", r: "8", stroke: "currentColor", "stroke-width": "1.5", fill: "none" }],
    ellipses: [{ cx: "8.75", cy: "8.75", rx: "3", ry: "8", stroke: "currentColor", "stroke-width": "1.5", fill: "none" }],
    lines: [{ x1: "0.75", y1: "9", x2: "16.75", y2: "9", stroke: "currentColor", "stroke-width": "1.5", fill: "none" }],
  },
  menu: {
    viewBox: "0 0 14 10",
    paths: [], circles: [], ellipses: [],
    lines: [
      { x1: "6.55671e-08", y1: "0.75", x2: "14", y2: "0.750001", stroke: "currentColor", "stroke-width": "1.5", fill: "none" },
      { x1: "6.55671e-08", y1: "4.75", x2: "14", y2: "4.75", stroke: "currentColor", "stroke-width": "1.5", fill: "none" },
      { x1: "6.55671e-08", y1: "8.75", x2: "14", y2: "8.75", stroke: "currentColor", "stroke-width": "1.5", fill: "none" },
    ],
  },
  profile: {
    viewBox: "0 0 24 24",
    paths: [
      {
        d: "M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",
        stroke: "currentColor", "stroke-width": "1.5", fill: "none",
      },
      {
        d: "M19.8451 19.215C18.6601 17.1075 16.6501 15.54 14.2501 14.9175V14.3775C15.5926 13.5975 16.5001 12.1575 16.5001 10.5C16.5001 8.0175 14.4826 6 12.0001 6C9.51756 6 7.50006 8.0175 7.50006 10.5C7.50006 12.165 8.40756 13.605 9.75006 14.3775V14.9175C7.38006 15.5325 5.37756 17.07 4.18506 19.1475",
        stroke: "currentColor", "stroke-width": "1.5", fill: "none",
      },
    ],
    circles: [], ellipses: [], lines: [],
  },
  redirect: {
    viewBox: "0 0 24 24",
    paths: [{
      d: "M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21",
      stroke: "currentColor", "stroke-width": "1.5", fill: "none",
    }],
    circles: [], ellipses: [], lines: [],
  },
};

/** Checks the approved original's geometry and ARIA, and the standalone size and color worked out from tokens. */
function checkIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  const spec = assetSpec[name];
  assertAttr(element, "viewBox", spec.viewBox, `${name} viewBox`);
  assertAttr(element, "fill", "currentColor", `${name} root fill`);
  assertAttr(element, "focusable", "false", `${name} focusable`);
  assertNoAttr(element, "tabindex", `${name} tabindex`);
  assertNoAttr(element, "transform", `${name} root transform`);
  if (decorative) {
    assertAttr(element, "aria-hidden", "true", `${name} decorative aria-hidden`);
    assertNoAttr(element, "role", `${name} decorative role`);
    assertNoAttr(element, "aria-label", `${name} decorative aria-label`);
  } else {
    assertNoAttr(element, "aria-hidden", `${name} meaningful aria-hidden`);
    assertAttr(element, "role", "img", `${name} meaningful role`);
    assertAccessibleName(element, label!, `${name} meaningful accessible name`);
  }
  for (const [selector, expected] of [
    ["path", spec.paths], ["circle", spec.circles], ["ellipse", spec.ellipses], ["line", spec.lines],
  ] as const) {
    const nodes = Array.from(element.querySelectorAll(selector));
    assertCount(nodes, expected.length, `${name} <${selector}> count`);
    for (const [index, node] of nodes.entries()) {
      const attrs = expected[index]!;
      for (const [attr, value] of Object.entries(attrs)) assertAttr(node, attr, value, `${name} <${selector}>[${index}] ${attr}`);
      if (!("stroke-linecap" in attrs)) assertNoAttr(node, "stroke-linecap", `${name} <${selector}>[${index}] stroke-linecap`);
      if (selector === "path" && spec.pathsHaveNoFillAttr) assertNoAttr(node, "fill", `${name} <${selector}>[${index}] fill`);
      assertNoAttr(node, "transform", `${name} <${selector}>[${index}] transform`);
    }
  }
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const spacing = parseFloat(actual.getPropertyValue("--spacing"));
  const expectedSize = spacing * { sm: 3, md: 4, lg: 5 }[size];
  // Absorb browser sub-pixel rounding (fractional zoom / device-pixel ratio); the CSS box is still the token size.
  assertClose(parseFloat(actual.width), expectedSize, 0.05, `${name}/${size} width`);
  assertClose(parseFloat(actual.height), expectedSize, 0.05, `${name}/${size} height`);
  const probe = element.ownerDocument.createElement("span");
  probe.style.color = tone === "inherit" ? "inherit" : `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    assertEqual(actual.color, win.getComputedStyle(probe).color, `${name}/${tone} color`);
    assertEqual(
      win.getComputedStyle(element.ownerDocument.body).backgroundColor,
      win.getComputedStyle(probe).backgroundColor,
      `${name} canvas background`,
    );
  }
  finally { probe.remove(); }
}

export const Default: Story = {
  render: (args) => <Icon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-icon") as unknown as SVGSVGElement;
    assertEqual(rootRef.current, element, "ref points to the root SVG");
    checkIcon(element, args);
    if (args.decorative !== false) assertEqual(canvas.queryByRole("img"), null, "decorative icon is not exposed as img");
  },
};

export const Close: Story = {
  args: { name: "close" },
  play: async ({ args, canvasElement }) => {
    checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Search: Story = {
  args: { name: "search" },
  play: async ({ args, canvasElement }) => {
    checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Assets: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {names.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    assertCount(elements, names.length, "Assets renders every name");
    for (const [index, name] of names.entries()) checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
  },
};

export const Sizes: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <Icon key={size} {...args} size={size} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, size] of sizes.entries()) checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, size });
  },
};

export const Tones: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", color: "var(--color-text-secondary)" }}>
    {tones.map((tone) => <Icon key={tone} {...args} tone={tone} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, tone] of tones.entries()) checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, tone });
  },
};

export const Meaningful: Story = {
  args: { name: "search", decorative: false, label: "Search" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    checkIcon(element, args);
  },
};

/** 7 names × 3 sizes × 3 tones × 2 modes (decorative / meaningful) = 126 combinations. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
    {names.flatMap((name) => sizes.flatMap((size) => tones.flatMap((tone) => [true, false].map((decorative) => (
      <div key={`${name}-${size}-${tone}-${decorative}`}>
        <Icon name={name} size={size} tone={tone} decorative={decorative} label={decorative ? undefined : `${name} ${size} ${tone}`} />
        {` ${name} / ${size} / ${tone} / ${decorative ? "decorative" : "meaningful"}`}
      </div>
    )))))}
  </div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-icon");
    const combinations = names.length * sizes.length * tones.length;
    assertCount(elements, combinations * 2, "Matrix renders every combination");
    assertCount(canvas.getAllByRole("img"), combinations, "Matrix exposes every meaningful icon as img");
    let index = 0;
    for (const name of names) for (const size of sizes) for (const tone of tones) for (const decorative of [true, false]) {
      checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size, tone, decorative, label: decorative ? undefined : `${name} ${size} ${tone}` });
    }
  },
};

/** Wrong input is checked in an isolated server render, so no error screen is left on the normal canvas. */
export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="add" />,
  play: async ({ canvasElement }) => {
    checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "add" });
    const invalidNames = ["missing", "toString", "__proto__"];
    for (const name of invalidNames) {
      assertThrows(() => renderToStaticMarkup(<Icon name={name as IconName} />), "name is not registered", `unregistered name "${name}"`);
    }
    for (const label of [undefined, "", "   "]) {
      assertThrows(
        () => renderToStaticMarkup(<Icon name="search" decorative={false} label={label} />),
        "non-empty label",
        `meaningful mode with label ${JSON.stringify(label)}`,
      );
    }
    assertThrows(() => renderToStaticMarkup(<Icon name="add" label="중복 이름" />), "label in decorative mode", "label in decorative mode");
    assertNoThrow(() => renderToStaticMarkup(<Icon name="close" decorative={false} label="닫기" />), "valid meaningful icon");
  },
};

/** Uses only the existing public IconButton API. The slot size and color, click, Tab and disabled belong to the parent. */
export const WithIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <IconButton key={size} size={size} label={`Search ${size}`} icon={<Icon name="search" />} onClick={onClick} />)}
    <IconButton disabled label="Search (disabled)" icon={<Icon name="search" />} onClick={onDisabledClick} />
    <IconButton label="Next action" icon={<Icon name="add" />} onClick={onClick} />
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    assertCount(buttons, 5, "five IconButtons");
    assertEqual(canvas.queryByRole("img"), null, "decorative icons are not exposed as img");
    for (const [index, button] of buttons.entries()) {
      const svg = button.querySelector("svg")!;
      const slot = svg.parentElement!;
      const win = button.ownerDocument.defaultView!;
      const expectedSize = parseFloat(win.getComputedStyle(button).getPropertyValue("--spacing")) * (index === 2 ? 5 : 4);
      assertClose(parseFloat(win.getComputedStyle(svg).width), expectedSize, 0.05, `button[${index}] icon width`);
      assertClose(parseFloat(win.getComputedStyle(svg).height), expectedSize, 0.05, `button[${index}] icon height`);
      assertClose(svg.getBoundingClientRect().width, slot.getBoundingClientRect().width, 0.5, `button[${index}] icon fills slot`);
      assertEqual(win.getComputedStyle(svg).color, win.getComputedStyle(button).color, `button[${index}] icon color`);
      assertAccessibleName(button, button.getAttribute("aria-label")!, `button[${index}] accessible name`);
      assertAttr(svg, "aria-hidden", "true", `button[${index}] icon aria-hidden`);
      assertNoAttr(svg, "tabindex", `button[${index}] icon tabindex`);
      await userEvent.click(button);
    }
    assertCalls(onClick, 4, "enabled buttons call onClick");
    assertCalls(onDisabledClick, 0, "disabled button does not call onClick");
    if (!(buttons[3] as HTMLButtonElement).disabled) throw new Error("button[3] expected disabled");
    buttons[0]!.focus();
    await userEvent.tab();
    assertEqual(canvasElement.ownerDocument.activeElement, buttons[1], "Tab moves to button[1]");
    await userEvent.tab();
    assertEqual(canvasElement.ownerDocument.activeElement, buttons[2], "Tab moves to button[2]");
    await userEvent.tab();
    assertEqual(canvasElement.ownerDocument.activeElement, buttons[4], "Tab skips the disabled button[3]");
  },
};
