import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { AccountMenu } from "./AccountMenu";

/* AccountMenu stories — 승인된 계획(docs/plans/components/AccountMenu.md rev1) 기준.
   유일 변형 "Drop down / Open"(237:2184)을 원본 치수/카피로 렌더하고,
   항목 5개의 onSelect 콜백과 menuitem 화살표 이동을 play 로 검사한다.
   패널은 불투명 흰색 — 스토리 배경은 그림자가 보이는 Storybook 기본(밝은) 배경을 쓴다(§6). */

const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=237-2184&m=dev";

const meta = {
  title: "Components/AccountMenu",
  component: AccountMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Airbnb account menu panel (Figma \"Drop down / Open\"): five fixed items — Sign up (semibold), Log in, a divider, Host your home, Host an experience, Help. Each item is a real button firing onSelect(itemId). The panel is the open state itself; opening/closing, Escape and outside-click are owned by the component that renders it (Navigation). Arrow-key movement between items follows the WAI-ARIA menu pattern.",
      },
    },
  },
} satisfies Meta<typeof AccountMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 237:2184 Drop down / Open · 243×254 — 항목 5개 클릭이 각 id로 onSelect 를 부르는지 검사. */
export const Open: Story = {
  args: {
    onSelect: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByTestId("ds-account-menu");
    await expect(menu).toHaveAttribute("role", "menu");

    const items = menu.querySelectorAll('[role="menuitem"]');
    await expect(items.length).toBe(5);

    const expected: Array<[string, string]> = [
      ["Sign up", "sign-up"],
      ["Log in", "log-in"],
      ["Host your home", "host-home"],
      ["Host an experience", "host-experience"],
      ["Help", "help"],
    ];
    for (const [i, [label, id]] of expected.entries()) {
      const item = canvas.getByRole("menuitem", { name: label });
      await userEvent.click(item);
      await expect(args.onSelect).toHaveBeenNthCalledWith(i + 1, id);
    }
    await expect(args.onSelect).toHaveBeenCalledTimes(5);
  },
};

/** 화살표 키 roving focus — Sign up 에서 ArrowDown/ArrowUp/Home/End 이동(OverflowMenu 채택 패턴). */
export const KeyboardMovement: Story = {
  args: {
    onSelect: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const signUp = canvas.getByRole("menuitem", { name: "Sign up" });
    const logIn = canvas.getByRole("menuitem", { name: "Log in" });
    const help = canvas.getByRole("menuitem", { name: "Help" });

    // menuitem 은 tabIndex=-1 — Tab 으로 들어가지 않고 여는 쪽이 포커스를 준다(Navigation play 참조).
    signUp.focus();
    await expect(signUp).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect(logIn).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect(signUp).toHaveFocus();

    await userEvent.keyboard("{End}");
    await expect(help).toHaveFocus();

    await userEvent.keyboard("{Home}");
    await expect(signUp).toHaveFocus();

    // Enter 는 native button 클릭 → onSelect("sign-up")
    await userEvent.keyboard("{Enter}");
  },
};
