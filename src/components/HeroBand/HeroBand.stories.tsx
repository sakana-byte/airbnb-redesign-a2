import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { HeroBand } from "./HeroBand";

const meta = {
  title: "Components/HeroBand",
  component: HeroBand,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "white" },
  },
  args: {},
} satisfies Meta<typeof HeroBand>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma base state 459:2271 (HeroBand=Default, 1440×323) — defaults render the source copy exactly
 * (with the student-approved "Experience" spelling fix, plan Q-09). Static display (Q-08). */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const band = canvas.getByTestId("ds-hero-band");
    await expect(band).toBeInTheDocument();
    // Figma 기본 문구 + 철자 수정(Q-09): "Expreience"가 아니라 "Experience".
    await expect(band).toHaveTextContent("Start Your Trip with Airbnb");
    await expect(band).toHaveTextContent("Experience");
    await expect(band.textContent).not.toContain("Expreience");
    // 사진 5장(my-assets/images/typeall…typeservices, Q-03)과 검색 pill 필드 4개.
    const imgs = band.querySelectorAll<HTMLImageElement>("img");
    await expect(imgs).toHaveLength(5);
    await expect(band.querySelectorAll(".ds-hero-band__search-field")).toHaveLength(4);
    // Static display (Q-08): nothing inside the band is focusable or clickable.
    await expect(band.querySelectorAll("a, button, input, [tabindex]")).toHaveLength(0);
    // 썸네일(rev 2, Q-13): 선택 탭(0)과 비선택 탭(1–4) 모두에서 사진 5장이
    // object-fit: contain 으로 자기 프레임(content box)을 정확히 채운다 — 크롭·넘침 없음.
    // clientWidth는 정수로 반올림돼 브라우저 확대/축소·DPR에서 어긋나므로,
    // 프레임의 실제 content box(getBoundingClientRect − border)와 소수 허용 0.5 미만으로 비교한다.
    for (const img of Array.from(imgs)) {
      const style = window.getComputedStyle(img);
      await expect(style.objectFit).toBe("contain");
      const frame = img.parentElement as HTMLElement;
      const frameStyle = window.getComputedStyle(frame);
      const frameRect = frame.getBoundingClientRect();
      const contentWidth =
        frameRect.width - parseFloat(frameStyle.borderLeftWidth) - parseFloat(frameStyle.borderRightWidth);
      const contentHeight =
        frameRect.height - parseFloat(frameStyle.borderTopWidth) - parseFloat(frameStyle.borderBottomWidth);
      const rect = img.getBoundingClientRect();
      await expect(Math.abs(rect.width - contentWidth)).toBeLessThan(0.5);
      await expect(Math.abs(rect.height - contentHeight)).toBeLessThan(0.5);
    }
    // 선택 탭과 비선택 탭의 프레임 구분 확인: 탭 0만 선택 modifier를 갖는다.
    const tabs = Array.from(band.querySelectorAll(".ds-hero-band__tab"));
    await expect(tabs).toHaveLength(5);
    await expect(tabs.filter((tab) => tab.className.includes("ds-hero-band__tab--selected"))).toHaveLength(1);
    await expect(tabs[0]?.className ?? "").toContain("ds-hero-band__tab--selected");
    for (const tab of tabs.slice(1)) {
      await expect(tab.className).not.toContain("ds-hero-band__tab--selected");
    }
  },
};

/** Same band with the text props overridden (heading / tabLabels / fields, plan §8). */
export const CustomText: Story = {
  args: {
    heading: "Plan your next escape",
    tabLabels: ["Everything", "Stays", "Rooms", "Adventures", "Help"],
    fields: [
      { label: "Where", hint: "Pick a place" },
      { label: "Arrive", hint: "Choose a date" },
      { label: "Depart", hint: "Choose a date" },
      { label: "Guests", hint: "How many?" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const band = canvas.getByTestId("ds-hero-band");
    await expect(band).toHaveTextContent("Plan your next escape");
    await expect(band).toHaveTextContent("Adventures");
    await expect(band).toHaveTextContent("How many?");
    // 구조는 동일: 사진 5장, 필드 4개, 정적.
    await expect(band.querySelectorAll("img")).toHaveLength(5);
    await expect(band.querySelectorAll(".ds-hero-band__search-field")).toHaveLength(4);
    await expect(band.querySelectorAll("a, button, input, [tabindex]")).toHaveLength(0);
  },
};
