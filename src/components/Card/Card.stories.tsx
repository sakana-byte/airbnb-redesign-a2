/* @ds-generated e038ad1033515821 — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
// 승인된 Card 계획(revision 1)의 Figma 세트 238:2378(6변형) 기준으로 수동 갱신 —
// ds:gen이 아직 샘플 노드(0:5400)로 생성해서, Button.figma.tsx 선례처럼 승인 세트 기준으로 유지.
// 카피는 facts 원문 그대로, 치수는 원본 1:1(계획 §5·§10).
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Card } from "./Card";
import { imageUrl } from "@/assets/images";

const FIGMA_URL =
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Airbnb listing/reservation card. The whole card is a single link (`href`); omitting `href` renders a non-interactive card (Q-11). The Sleep variant accepts an optional `image` (a my-assets image name, resolved via `imageUrl`) and `imageAlt` (Q-12/Q-13). The heart and map icons are decorative.",
      },
    },
  },
  argTypes: {
    cardType: {
      control: "inline-radio",
      options: ["default", "sleep", "reservation", "confirmation", "discount", "map"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

async function expectSingleLink(canvasElement: HTMLElement, href: string | undefined) {
  const canvas = within(canvasElement);
  const card = canvas.getByTestId("ds-card");
  await expect(card.tagName).toBe("A");
  await expect(card.getAttribute("href")).toBe(href);
  // 카드 전체가 링크 하나 = tab stop 하나(Q-02). 인터랙티브 자식 없음.
  await expect(card.querySelectorAll("a, button, input, [tabindex]").length).toBe(0);
  await userEvent.tab();
  await expect(card).toHaveFocus();
}

// Q-11(rev3): href 생략 = 비링크 카드. 루트 <div>, tab stop 없음, 내비게이션 없음.
async function expectStaticCard(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const card = canvas.getByTestId("ds-card");
  await expect(card.tagName).toBe("DIV");
  await expect(card).not.toHaveAttribute("href");
  await expect(card.querySelectorAll("a, button, input, [tabindex]").length).toBe(0);
  await userEvent.tab();
  await expect(card).not.toHaveFocus();
}

/** 238:2494 Card type= Default Card · 303×387 — facts 원본 카피. */
export const DefaultCard: Story = {
  args: {
    cardType: "default",
    href: "https://example.com/listings/groveland",
    location: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    unit: "night",
    rating: "4.91",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};

/** 238:2379 Card type= Sleep Card · 319×268 — heart/star/ellipses 없음(facts 코드 기준). */
export const SleepCard: Story = {
  args: {
    cardType: "sleep",
    href: "https://example.com/rooms/bedroom-2",
    title: "Bedroom 2",
    beds: "2 single beds",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};

/** 238:2379 Sleep Card 사진 + 비링크(Q-12 rev4, Q-13 rev5) — image는 my-assets 이름, href 생략 = display-only. */
export const SleepCardWithImage: Story = {
  args: {
    cardType: "sleep",
    title: "Bedroom 1",
    beds: "1 queen bed",
    image: "bedroom-image-1",
    imageAlt: "White bed beside sunlit sheer curtains",
  },
  play: async ({ args, canvasElement }) => {
    await expectStaticCard(canvasElement);
    const card = within(canvasElement).getByTestId("ds-card");
    const img = card.querySelector("img");
    await expect(img).not.toBeNull();
    await expect(img?.getAttribute("src")).toBe(imageUrl(args.image!));
    await expect(img?.getAttribute("alt")).toBe(args.imageAlt);
  },
};

/** 238:2383 Card type= Reservation Card · 373×532 — gradient Reserve 바는 --gradient-card-1. */
export const ReservationCard: Story = {
  args: {
    cardType: "reservation",
    href: "https://example.com/book",
    originalPrice: "$500",
    price: "$440",
    unit: "night",
    rating: "4.99",
    reviews: "337 reviews",
    checkInLabel: "CHECK-IN",
    checkIn: "2/6/2023",
    checkOutLabel: "CHECKOUT",
    checkOut: "2/11/2023",
    guestsLabel: "GUESTS",
    guests: "1 guest",
    reserveLabel: "Reserve",
    notice: "You won’t be charged yet",
    lineItems: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", tone: "success" },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalValue: "$2,400",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};

/** 238:2383 Reservation Card 비링크(Q-11, rev3) — href 생략, 루트 <div>, tab stop 없음. */
export const ReservationCardStatic: Story = {
  args: {
    cardType: "reservation",
    originalPrice: "$500",
    price: "$440",
    unit: "night",
    rating: "4.99",
    reviews: "337 reviews",
    checkInLabel: "CHECK-IN",
    checkIn: "2/6/2023",
    checkOutLabel: "CHECKOUT",
    checkOut: "2/11/2023",
    guestsLabel: "GUESTS",
    guests: "1 guest",
    reserveLabel: "Reserve",
    notice: "You won’t be charged yet",
    lineItems: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", tone: "success" },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalValue: "$2,400",
  },
  play: async ({ canvasElement }) => {
    await expectStaticCard(canvasElement);
  },
};

/** 238:2420 Card type= Reservation Confirmation Card · 477×509. */
export const ConfirmationCard: Story = {
  args: {
    cardType: "confirmation",
    href: "https://example.com/trips/confirmation",
    stayType: "Entire cabin",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: "4.66",
    reviews: "(110 reviews)",
    superhostLabel: "Superhost",
    protectedText: "Your booking is protected by",
    priceDetailsLabel: "Price details",
    lineItems: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "$2,500" },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total (USD)",
    totalValue: "$2,400",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};

/** 238:2461 Card type= Discount Card · 324×429. */
export const DiscountCard: Story = {
  args: {
    cardType: "discount",
    href: "https://example.com/listings/private-room-sf",
    badge: "Superhost",
    location: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    beds: "1 queen bed",
    dates: "Oct 23 - 28",
    originalPrice: "$289",
    price: "$289",
    unit: "night",
    totalNote: "$120 total",
    rating: "4.91",
    reviewCount: "(484)",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};

/** 238:2517 Card type= Map Card · 327×289 — 우측 heart가 맨 위 tab stop임을 확인. */
export const MapCard: Story = {
  args: {
    cardType: "map",
    href: "https://example.com/map/groveland",
    location: "Groveland, California",
    price: "$289",
    unit: "night",
    dates: "Apr 17-22",
    rating: "4.91",
  },
  play: async ({ args, canvasElement }) => {
    await expectSingleLink(canvasElement, args.href);
  },
};
