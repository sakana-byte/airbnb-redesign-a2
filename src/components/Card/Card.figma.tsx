/* @ds-generated f9ec3549b58bec5f — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
// 승인된 Card 계획(revision 3)의 Figma 세트 238:2378(6변형)로 앵커를 갱신함 — ds:gen이 아직
// 샘플 노드(0:5400)로 생성해서, Button.figma.tsx 선례처럼 승인 세트 기준으로 수동 유지(G11).
// 텍스트 prop은 Figma facts 원본 카피로 고정(별도 Figma text 매핑 근거 없음).
// rev3(Q-11): Reservation 예시는 비링크(href 생략) — Detail 예약 패널 사용 형태.
import figma from "@figma/code-connect";
import { Card } from "./Card";

const FILE = "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-";

// Card type= Default Card — 238:2494
figma.connect(Card, `${FILE}?node-id=238-2494&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="default"
      href="https://example.com/listings/groveland"
      location="Groveland, California"
      subtitle="Yosemite National Park"
      dates="Oct 23 - 28"
      price="$289"
      unit="night"
      rating="4.91"
    />
  ),
});

// Card type= Sleep Card — 238:2379
// rev5(Q-13): image는 my-assets 그림 이름(확장자 제외) — 컴포넌트가 imageUrl로 해석.
figma.connect(Card, `${FILE}?node-id=238-2379&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="sleep"
      href="https://example.com/rooms/bedroom-2"
      title="Bedroom 2"
      beds="2 single beds"
      image="bedroom-image-1"
      imageAlt="White bed beside sunlit sheer curtains"
    />
  ),
});

// Card type= Reservation Card — 238:2383
figma.connect(Card, `${FILE}?node-id=238-2383&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="reservation"
      originalPrice="$500"
      price="$440"
      unit="night"
      rating="4.99"
      reviews="337 reviews"
      checkInLabel="CHECK-IN"
      checkIn="2/6/2023"
      checkOutLabel="CHECKOUT"
      checkOut="2/11/2023"
      guestsLabel="GUESTS"
      guests="1 guest"
      reserveLabel="Reserve"
      notice="You won’t be charged yet"
      lineItems={[
        { label: "500 x 5 nights", value: "$2,500" },
        { label: "Long stay discount", value: "-$300", tone: "success" },
        { label: "Cleaning fee", value: "$200" },
        { label: "Service fee", value: "$0" },
      ]}
      totalLabel="Total before taxes"
      totalValue="$2,400"
    />
  ),
});

// Card type= Reservation Confirmation Card — 238:2420
figma.connect(Card, `${FILE}?node-id=238-2420&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="confirmation"
      href="https://example.com/trips/confirmation"
      stayType="Entire cabin"
      title="Glacier Pines Cabin (New Hot Tub Installed!)"
      rating="4.66"
      reviews="(110 reviews)"
      superhostLabel="Superhost"
      protectedText="Your booking is protected by"
      priceDetailsLabel="Price details"
      lineItems={[
        { label: "500 x 5 nights", value: "$2,500" },
        { label: "Long stay discount", value: "$2,500" },
        { label: "Cleaning fee", value: "$200" },
        { label: "Service fee", value: "$0" },
      ]}
      totalLabel="Total (USD)"
      totalValue="$2,400"
    />
  ),
});

// Card type= Discount Card — 238:2461
figma.connect(Card, `${FILE}?node-id=238-2461&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="discount"
      href="https://example.com/listings/private-room-sf"
      badge="Superhost"
      location="Private room in San Francisco"
      subtitle="Private Room & Balcony-Connected..."
      beds="1 queen bed"
      dates="Oct 23 - 28"
      originalPrice="$289"
      price="$289"
      unit="night"
      totalNote="$120 total"
      rating="4.91"
      reviewCount="(484)"
    />
  ),
});

// Card type= Map Card — 238:2517
figma.connect(Card, `${FILE}?node-id=238-2517&m=dev`, {
  props: {},
  example: () => (
    <Card
      cardType="map"
      href="https://example.com/map/groveland"
      location="Groveland, California"
      price="$289"
      unit="night"
      dates="Apr 17-22"
      rating="4.91"
    />
  ),
});
