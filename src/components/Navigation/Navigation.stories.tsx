import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { Navigation } from "./Navigation";

/* Navigation stories — 승인된 계획(docs/plans/components/Navigation.md rev2) 기준.
   세 변형을 원본 치수/카피로 렌더하고, 각 버튼의 callback 이 실제 클릭으로 호출되는지 play 로 검사한다.
   main 은 1440 폭 시안이므로 그 폭의 컨테이너 안에서 렌더한다(Q-06: 부품은 컨테이너 폭을 채운다). */

const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2441&m=dev";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Airbnb navigation bar in three Figma variants: main (logo + search pill + login cluster), stays (collapsed search pill) and expanded (four-section search bar). Every control is a real button with its own click callback. In main, the avatar button also toggles the AccountMenu panel (arrow keys open it, Escape or an outside click closes it, and item picks arrive through onAccountMenuItemSelect).",
      },
    },
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["main", "stays", "expanded"],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 버튼 구조 공통 검사: 중첩 button 없음, pill 과 검색 원은 같은 부모 아래 sibling. */
async function expectSiblingControls(canvasElement: HTMLElement, pillName: RegExp) {
  const canvas = within(canvasElement);
  const root = canvas.getByTestId("ds-navigation");
  await expect(root.querySelectorAll("button button").length).toBe(0);
  const pill = canvas.getByRole("button", { name: pillName });
  const search = canvas.getByRole("button", { name: "Search" });
  await expect(pill.contains(search)).toBe(false);
  await expect(search.contains(pill)).toBe(false);
  await expect(pill.parentElement).toBe(search.parentElement);
  return { canvas, root, pill, search };
}

/** 8:297 Type= Main Navigation · 1440×81 — facts 원본 카피, 다섯 버튼 모두 클릭 검사. */
export const MainNavigation: Story = {
  args: {
    type: "main",
    onSearchClick: fn(),
    onSearchIconClick: fn(),
    onBecomeHostClick: fn(),
    onGlobeClick: fn(),
    onAccountClick: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: "1440px" }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvasElement }) => {
    const { canvas, pill, search } = await expectSiblingControls(canvasElement, /Anywhere/);
    const host = canvas.getByRole("button", { name: "Become a Host" });
    const globe = canvas.getByRole("button", { name: "Globe" });
    const account = canvas.getByRole("button", { name: "Account menu" });

    await expect(canvas.getByRole("img", { name: "Airbnb" })).toBeInTheDocument();

    // Tab 순서 = DOM 순서: pill → 검색 원 → Become a Host → globe → 계정.
    // 클릭 전에 검사한다 — 클릭 후에는 focus 가 이미 이동해 순서가 달라진다.
    await userEvent.tab();
    await expect(pill).toHaveFocus();
    await userEvent.tab();
    await expect(search).toHaveFocus();
    await userEvent.tab();
    await expect(host).toHaveFocus();
    await userEvent.tab();
    await expect(globe).toHaveFocus();
    await userEvent.tab();
    await expect(account).toHaveFocus();

    await userEvent.click(pill);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(search);
    await expect(args.onSearchIconClick).toHaveBeenCalledTimes(1);
    await userEvent.click(host);
    await expect(args.onBecomeHostClick).toHaveBeenCalledTimes(1);
    await userEvent.click(globe);
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
    await userEvent.click(account);
    await expect(args.onAccountClick).toHaveBeenCalledTimes(1);

    // 다른 버튼을 눌러도 나머지 callback 은 한 번씩만 호출된다.
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await expect(args.onSearchIconClick).toHaveBeenCalledTimes(1);
    await expect(args.onBecomeHostClick).toHaveBeenCalledTimes(1);
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
  },
};

/** 235:2440 Type= Stays Navigation · 352×48 — 접힌 검색 pill(그림자 생략, Q-05b). */
export const StaysNavigation: Story = {
  args: {
    type: "stays",
    onSearchClick: fn(),
    onSearchIconClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const { canvas, pill, search } = await expectSiblingControls(canvasElement, /Anywhere/);
    await expect(canvas.getByText("Add guests")).toHaveTextContent("Add guests");

    await userEvent.tab();
    await expect(pill).toHaveFocus();
    await userEvent.tab();
    await expect(search).toHaveFocus();

    await userEvent.click(pill);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(search);
    await expect(args.onSearchIconClick).toHaveBeenCalledTimes(1);
  },
};

/** 234:4360 Type= Expanded Stays Navigation · 743×63 — Where/Check-in/Check-out/Who + 48 검색 원. */
export const ExpandedStaysNavigation: Story = {
  args: {
    type: "expanded",
    onSearchClick: fn(),
    onSearchIconClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const { canvas, pill, search } = await expectSiblingControls(canvasElement, /Where/);
    for (const title of ["Where", "Check-in", "Check-out", "Who"]) {
      await expect(canvas.getByText(title)).toBeInTheDocument();
    }

    await userEvent.tab();
    await expect(pill).toHaveFocus();
    await userEvent.tab();
    await expect(search).toHaveFocus();

    await userEvent.click(pill);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(search);
    await expect(args.onSearchIconClick).toHaveBeenCalledTimes(1);
  },
};

/** 아바타 버튼 → AccountMenu 열림/닫힘 (AccountMenu 계획 rev1 Q-04, chosen in chat).
    Nested part identity: 메뉴는 Navigation 루트 안의 진짜 AccountMenu(data-testid)이고,
    항목 클릭이 복합 부품 콜백(onAccountMenuItemSelect)을 부른다. */
export const AccountMenuFromAvatar: Story = {
  args: {
    type: "main",
    onAccountClick: fn(),
    onAccountMenuItemSelect: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: "1440px" }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    const account = canvas.getByRole("button", { name: "Account menu" });

    // 기본은 닫힘.
    await expect(canvas.queryByTestId("ds-account-menu")).not.toBeInTheDocument();
    await expect(account).toHaveAttribute("aria-expanded", "false");
    await expect(account).toHaveAttribute("aria-haspopup", "menu");

    // 클릭 → onAccountClick + 열림, 메뉴는 Navigation 루트 안의 진짜 AccountMenu(testid)다.
    await userEvent.click(account);
    await expect(args.onAccountClick).toHaveBeenCalledTimes(1);
    await expect(account).toHaveAttribute("aria-expanded", "true");
    const menu = canvas.getByTestId("ds-account-menu");
    await expect(root.contains(menu)).toBe(true);
    let items = within(menu).getAllByRole("menuitem");
    await expect(items.length).toBe(5);
    await expect(items[0]).toHaveTextContent("Sign up");

    // 아바타 버튼에서 ArrowDown → 첫 항목 포커스(열릴 때 포커스는 rAF 뒤 — waitFor).
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(items[0]).toHaveFocus());

    // Escape → 닫힘 + 포커스가 아바타 버튼으로 복귀.
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByTestId("ds-account-menu")).not.toBeInTheDocument();
    await expect(account).toHaveFocus();

    // 다시 열고 마지막 항목 클릭 → onAccountMenuItemSelect("help") + 닫힘 + 포커스 복귀.
    await userEvent.click(account);
    items = within(canvas.getByTestId("ds-account-menu")).getAllByRole("menuitem");
    const help = items[items.length - 1];
    await expect(help).toHaveTextContent("Help");
    await userEvent.click(help!);
    await expect(args.onAccountMenuItemSelect).toHaveBeenCalledWith("help");
    await expect(args.onAccountMenuItemSelect).toHaveBeenCalledTimes(1);
    await expect(canvas.queryByTestId("ds-account-menu")).not.toBeInTheDocument();
    await expect(account).toHaveFocus();

    // ArrowUp → 열리고 마지막 항목 포커스; 밖 클릭 → 닫힘.
    await userEvent.keyboard("{ArrowUp}");
    items = within(canvas.getByTestId("ds-account-menu")).getAllByRole("menuitem");
    await waitFor(() => expect(items[items.length - 1]).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Become a Host" }));
    await expect(canvas.queryByTestId("ds-account-menu")).not.toBeInTheDocument();
  },
};
