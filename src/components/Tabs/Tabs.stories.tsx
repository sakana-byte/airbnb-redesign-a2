/* @ds-generated 7f8139407268b086 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tabs (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import type { CSSProperties } from "react";
import { Tabs } from "./Tabs";

/** Story shell: 일관된 너비(좁은 화면에서는 축소)라 패널이 바뀌어도 centered 레이아웃에서
    탭 행이 좌우로 밀리지 않는다. 탭 행은 항상 맨 위(flex-start)에 고정. */
const storyShell: CSSProperties = {
  width: "min(calc(100vw - 2rem), 34rem)",
  minHeight: "26rem",
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  justifyContent: "flex-start",
};

/** act(클릭/키보드) 전후로 tablist 위치·너비가 동일함을 검증한다. */
async function expectTabRowAnchored(root: HTMLElement, act: () => Promise<unknown>) {
  const row = root.querySelector('[role="tablist"]');
  expect(row).not.toBeNull();
  const before = row!.getBoundingClientRect().toJSON();
  await act();
  const after = row!.getBoundingClientRect().toJSON();
  expect({ after, before }).toEqual({ after: before, before });
}

/** 세 탭을 마우스·키보드로 모두 오간 뒤에도 행 위치가 처음과 같은지 검증한다. */
async function expectStableRowPosition(root: HTMLElement, tabs: HTMLButtonElement[]) {
  const row = root.querySelector('[role="tablist"]')!;
  const start = row.getBoundingClientRect().toJSON();

  await expectTabRowAnchored(root, () => userEvent.click(tabs[1]!));
  await expect(tabs[1]).toHaveAttribute("aria-selected", "true");

  tabs[1]!.focus();
  await expectTabRowAnchored(root, () => userEvent.keyboard("{ArrowRight}"));
  await expect(tabs[2]).toHaveAttribute("aria-selected", "true");
  await expectTabRowAnchored(root, () => userEvent.keyboard("{ArrowRight}"));
  await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  await expectTabRowAnchored(root, () => userEvent.click(tabs[2]!));
  await expect(tabs[2]).toHaveAttribute("aria-selected", "true");

  const end = row.getBoundingClientRect().toJSON();
  expect({ end, start }).toEqual({ end: start, start });
}

/** Figma 229:2214 "Dome" icon — 원본 geometry 그대로, 단색이라 currentColor. */
function DomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <path
        d="M22.2857 0V5.81657C23.3451 7.57371 23.9331 9.57429 23.994 11.6246L24 12V22.2857C24 22.7186 23.8371 23.1351 23.5431 23.4523C23.2483 23.7686 22.8454 23.9631 22.4143 23.9957L22.2857 24H1.71429C1.28143 24 0.864857 23.8371 0.547714 23.5423C0.230571 23.2483 0.0368573 22.8454 0.00428581 22.4143L0 22.2857V12C0 5.37257 5.37257 0 12 0C15.3583 0 18.3943 1.38 20.5714 3.60257V0H22.2857ZM12 1.71429C6.40714 1.71429 1.85657 6.17914 1.71771 11.7386L1.71429 12V22.2857H7.71429V13.7143H6V12H18V13.7143H16.2857V22.2857H22.2857V12C22.2857 6.31971 17.6803 1.71429 12 1.71429ZM14.5714 13.7143H9.42857V22.2857H14.5714V13.7143ZM12 7.71429C12.2271 7.71429 12.4457 7.80429 12.606 7.96543C12.7671 8.12571 12.8571 8.34429 12.8571 8.57143C12.8571 8.79857 12.7671 9.01714 12.606 9.17743C12.4457 9.33857 12.2271 9.42857 12 9.42857C11.7729 9.42857 11.5543 9.33857 11.394 9.17743C11.2329 9.01714 11.1429 8.79857 11.1429 8.57143C11.1429 8.34429 11.2329 8.12571 11.394 7.96543C11.5543 7.80429 11.7729 7.71429 12 7.71429Z"
        fill="currentColor"
      />
    </svg>
  );
}

const underlineItems = [
  { id: "dome", label: "Dome", icon: <DomeIcon />, content: "Selected tab with icon — Semibold label, 2px underline under the label." },
  { id: "stays", label: "Stays", content: "Text-only tab — Regular label, underline only when selected." },
  { id: "experiences", label: "Experiences", icon: <DomeIcon />, content: "Another icon tab." },
];

/** Figma 237:2219 — 두 개의 등폭 pill, 오른쪽이 선택됨. */
const pillItems = [
  { id: "dates", label: "Choose dates", content: "Add exact dates." },
  { id: "flexible", label: "I’m flexible", content: "Use a flexible date range." },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { items: [{"id":"overview","label":"Overview","content":"One panel per tab. Use the arrow keys to move between tabs."},{"id":"tokens","label":"Tokens","content":"References semantic tokens only."},{"id":"policy","label":"Policy","content":"Guards G1–G16 check this."}], variant: "line", size: "md", orientation: "horizontal" },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "contained", "underline", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  render: (args) => (
    <div style={storyShell}>
      <Tabs {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    await expect(root).toBeInTheDocument();
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

    // 마우스·키보드로 세 탭을 모두 오가도 탭 행은 제자리.
    await expectStableRowPosition(root, tabs);
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
  render: (args) => (
    <div style={storyShell}>
      <Tabs {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    await expect(root).toBeInTheDocument();
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

    await expectStableRowPosition(root, tabs);
  },
};

/** Figma 229:2214 — Line=On은 선택(aria-selected), State 축은 :hover/:active/:focus-visible. */
export const Underline: Story = {
  args: { variant: "underline", items: underlineItems, onTabChange: fn() },
  render: (args) => (
    <div style={storyShell}>
      <Tabs {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    await expect(root).toBeInTheDocument();

    // items는 이 story의 args(underlineItems) 순서대로: [아이콘 탭, 텍스트 탭, 아이콘 탭].
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const [first, second] = tabs;
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(second).toHaveAttribute("aria-selected", "false");

    // 아이콘 슬롯은 underline 변형에서 렌더된다 (장식 → aria-hidden).
    const icon = first?.querySelector(".ds-tabs__tab-icon");
    await expect(icon).toBeInTheDocument();
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(icon?.querySelector("svg")).toBeInTheDocument();
    await expect(second?.querySelector(".ds-tabs__tab-icon")).toBeNull();

    // 클릭 → 선택 이동 + onTabChange 콜백 + 탭 행 제자리.
    await expectTabRowAnchored(root, () => userEvent.click(second!));
    await expect(second).toHaveAttribute("aria-selected", "true");
    await expect(first).toHaveAttribute("aria-selected", "false");
    await expect(Underline.args?.onTabChange).toHaveBeenCalledWith(second?.id.replace(/^.*-t-/, ""));

    // 화살표 키 이동(roving tabindex) — 선택·포커스 이동 중에도 탭 행과 개별 탭 박스는 제자리.
    const box3 = tabs[2]!.querySelector(".ds-tabs__tab-box")!;
    const boxBefore = box3.getBoundingClientRect().toJSON();
    second?.focus();
    await expectTabRowAnchored(root, () => userEvent.keyboard("{ArrowRight}"));
    await expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    const boxAfter = box3.getBoundingClientRect().toJSON();
    expect({ boxAfter, boxBefore }).toEqual({ boxAfter: boxBefore, boxBefore });

    // 포커스 링 자리 예약 확인: 두꺼운 투명 border가 항상 존재한다.
    const view = canvasElement.ownerDocument.defaultView!;
    const borderWidth = parseFloat(view.getComputedStyle(box3).borderTopWidth);
    await expect(borderWidth).toBeGreaterThan(0);

    // 링 자체(:focus-visible inset shadow)는 브라우저의 focus-visible 휴리스틱에 따라
    // 프로그램 focus 후 매칭 여부가 달라질 수 있다 — 매칭될 때만 링 색을 검증한다.
    if (box3.matches(":focus-visible")) {
      await expect(view.getComputedStyle(box3).boxShadow).toMatch(/rgb\(34,\s*34,\s*34\)/);
    }
  },
};

/** Figma 237:2219 — 등폭 pill 트랙. 선택=흰 배경+그림자, 텍스트 색은 전 상태 동일. */
export const Pill: Story = {
  args: { variant: "pill", items: pillItems, defaultTab: "flexible", onTabChange: fn() },
  render: (args) => (
    <div style={storyShell}>
      <Tabs {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    await expect(root).toBeInTheDocument();
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const [dates, flexible] = tabs;
    const view = canvasElement.ownerDocument.defaultView!;

    // Figma Default: 오른쪽 pill 선택 — 흰 배경(surface-raised) + 그림자(shadow-md).
    await expect(flexible!).toHaveAttribute("aria-selected", "true");
    const selected = view.getComputedStyle(flexible!);
    await expect(selected.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(selected.boxShadow).not.toBe("none");
    await expect(view.getComputedStyle(root.querySelector('[role="tablist"]')!).backgroundColor).toBe("rgb(235, 235, 235)");

    // Hover 시각은 userEvent로 증명되지 않는다(CSS :hover) — play에서는 정적 선택 상태와
    // 동작/위치만 검증하고, hover·focus 링은 실제 포인터 검사로 별도 확인한다.

    // 마우스·키보드 선택 이동 — 등폭 pill이라 탭 행과 개별 pill 크기 불변.
    const row = root.querySelector('[role="tablist"]')!;
    const before = row.getBoundingClientRect().toJSON();
    const pillBefore = flexible!.getBoundingClientRect().toJSON();
    await userEvent.click(dates!);
    await expect(dates).toHaveAttribute("aria-selected", "true");
    await expect(Pill.args?.onTabChange).toHaveBeenCalledWith("dates");
    dates!.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(flexible).toHaveAttribute("aria-selected", "true");
    const after = row.getBoundingClientRect().toJSON();
    expect({ after, before }).toEqual({ after: before, before });
    const pillAfter = flexible!.getBoundingClientRect().toJSON();
    expect({ pillAfter, pillBefore }).toEqual({ pillAfter: pillBefore, pillBefore });

    // Focus 링: inset shadow는 layout을 바꾸지 않는다. 링 색은 focus-visible 매칭 시에만 검증
    // (브라우저 휴리스틱 — underline 스토리와 동일 정책).
    if (flexible!.matches(":focus-visible")) {
      await expect(view.getComputedStyle(flexible!).boxShadow).toMatch(/rgb\(34,\s*34,\s*34\)/);
    }
  },
};

/** Every Figma variant side by side, to compare with Figma — Variant × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ ...storyShell, display: "grid", gap: 16 }}>
      {(["line","contained","underline","pill"] as const).map((variant) => (
        // 탭 행을 위·왼쪽에 고정하고 칸 너비를 균등하게 → 패널 전환에도 셀이 밀리지 않는다.
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          {(["sm","md"] as const).map((size) => (
            <div key={size} style={{ flex: "1 1 0", minWidth: 0 }}>
              <Tabs {...args} variant={variant} size={size} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
