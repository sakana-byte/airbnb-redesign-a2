<!-- @ds-generated 5084fae87a6aa799 — `pnpm ds:gen` 이 만든 파일입니다.
   Made from the real public exports, starter baseline and student review versions
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. -->
# Parts catalog

Schema: 1; Inventory: 989f6ed0bae91610d02124699721bff9021e1b40d87f16a59ed3dc143a125bbe; Tokens: 1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c

Look up parts: pnpm ds:catalog [part names...]. The command only reads the current code, starter baseline and student review records and works out the latest state.
An unchanged starter part can use its full public API and shipped states. A changed part is blocked until the student checks it with pnpm ds:review <Name>; that approval is valid only for the recorded props/states. If only token values change after a student review, behavior approval still counts and visuals become needs_review. Do not use failed, unreadable or stale parts.
Native attributes show what the type allows. They are not permission to override a part's look on a page. Auto check results are not_run in this version.
A default of unknown does not mean there is no value. Notes from the code do not replace usage examples or an accessibility review.
Starter baseline: scripts/starter-catalog-baseline.json. Release maintainers update it with pnpm ds:starter-baseline. Student review records: .ds/catalog-review.json (the generator only reads them).

## Accordion

Role: A stack of titled sections that open and close.
Import: `import { Accordion } from "@/components/Accordion"`
Source: `src/components/Accordion/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `size?: AccordionSize`; default: `"md"`; Figma: Size
- `align?: AccordionAlign`; default: `"end"`; Figma: Align — whether the expand marker goes before or after the title.
- `disabled?: boolean`; default: `false`; Figma: Disabled — turns off the whole accordion. To turn off just one item, use item.disabled.
- `items?: AccordionItem[]`; default: `[]`
- `single?: boolean`; default: `false`; Whether only one item can be open at a time. By default, several can be open at once.
- `defaultOpen?: string[]`; default: `[]`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type AccordionAlign = "start" | "end";
export interface AccordionItem { id: string; title: string; content: ReactNode; disabled?: boolean; }
export type AccordionSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A stack of titled sections that open and close.
> 
> Follows the WAI-ARIA accordion pattern. Each title is a **button**, so Enter and Space just work;
> only moving between titles is added on top (↑↓ Home End).
> `aria-expanded` and `aria-controls` tie each title to its panel.

Review scope: `[{"props":{"size":"sm","align":"start","disabled":false,"single":false},"states":["default","hover","focus"]},{"props":{"size":"md","align":"start","disabled":false,"single":false},"states":["default","hover","focus"]},{"props":{"size":"lg","align":"start","disabled":false,"single":false},"states":["default","hover","focus"]},{"props":{"size":"md","align":"start","disabled":true,"single":false},"states":["default","disabled"]},{"props":{"size":"md","align":"end","disabled":false,"single":false},"states":["default","hover","focus"]},{"props":{"size":"sm","align":"end","disabled":false,"single":false},"states":["default","hover","focus"]},{"props":{"size":"lg","align":"end","disabled":false,"single":false},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Sm, Md, Lg, Disabled, OpenClose, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, FaqDesktop; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-03T18:14:58.679Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=208-3237"}}`
Versions: `{"codeHash":"52b5701a1bb4d8ce283e8f2df368fb5f2eea9eacfb1d04d53f1ae217cc0ece46","cssHash":"ce85a16068720afa5f9a882e8c85bdaed64b5f79e6d21ea668bfd8a6a80f7b4c","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## AccountMenu

Role: (no role written)
Import: `import { AccountMenu } from "@/components/AccountMenu"`
Source: `src/components/AccountMenu/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `onSelect?: (itemId: AccountMenuItemId) => void`; default: `unknown`; event; 항목 클릭 — Figma 텍스트 5개(237:2178~2182)의 고정 id로 1회 호출.
- `className?: string`; default: `unknown`

Types:
````ts
export type AccountMenuItemId = "sign-up" | "log-in" | "host-home" | "host-experience" | "help";
````

Review scope: `[{"props":{},"states":["default","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Open, KeyboardMovement; appearance:true, keyboard:true; ","reviewedAt":"2026-11-30T12:23:58.335Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=237-2184"}}`
Versions: `{"codeHash":"9f789754aa17d799cb5499b9e6c1466f0bd837aa3b06c48e3ba7490eaf526b4d","cssHash":"197e7ae41856bd525b2fd9b69aac646ce6970f08e7e1d5128ab85813d86936a9","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Badge

Role: (no role written)
Import: `import { Badge } from "@/components/Badge"`
Source: `src/components/Badge/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `tone?: BadgeTone`; default: `"neutral"`; Figma: Tone
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";
````

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2","cssHash":"0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Breadcrumb

Role: A trail of links showing where the current page sits in the site.
Import: `import { Breadcrumb } from "@/components/Breadcrumb"`
Source: `src/components/Breadcrumb/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Breadcrumb in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: BreadcrumbSize`; default: `"md"`; Figma: Size
- `noTrailingSlash?: boolean`; default: `false`; Figma: NoTrailingSlash
- `items?: BreadcrumbItem[]`; default: `[]`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface BreadcrumbItem { label: string; href?: string; onSelect?: () => void; }
export type BreadcrumbSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> A trail of links showing where the current page sits in the site.
> 
> The last item is the **current page**, so it is not a link — it gets `aria-current="page"` and
> stays as plain text. A link that leads to the page you are already on confuses people.
> The separators are `aria-hidden`, so screen readers don't read out "slash".

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"baf7bb186c95d58e12abe25962c7906bc6a8679f721e4e337f33e8399c01f395","cssHash":"2b0963be8538847af24477ff79379f4b3b7f7a7874e58eb8d864ad806017b09d","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Button

Role: A button that runs the main action. Use only one Primary button per screen.
Import: `import { Button } from "@/components/Button"`
Source: `src/components/Button/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: ButtonVariant`; default: `"primary"`; Figma: Type
- `size?: ButtonSize`; default: `"m"`; Figma: Size — l = Full Width spec, s = Small spec (Button plan rev2 Q-05)
- `hasIcon?: boolean`; default: `false`; Figma: Has icon — secondary에서 camera 아이콘(16×16)을 라벨 앞에 표시
- `isLoading?: boolean`; default: `false`; Figma: State=Loading — 라벨 대신 3-dot SVG, native disabled + aria-busy (Q-06)
- `children?: ReactNode`; default: `unknown`

Native attributes: `ButtonHTMLAttributes<HTMLButtonElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type ButtonSize = "l" | "m" | "s";
export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
````

Review scope: `[{"props":{"variant":"primary","size":"m","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"m","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"m","hasIcon":true,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"outline","size":"m","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"tertiary","size":"m","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"m","hasIcon":true,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"m","hasIcon":false,"isLoading":true,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"m","hasIcon":false,"isLoading":false,"disabled":true,"type":"button"},"states":["default","disabled"]},{"props":{"variant":"primary","size":"l","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"s","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"l","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"s","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"outline","size":"l","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"outline","size":"s","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"tertiary","size":"l","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"tertiary","size":"s","hasIcon":false,"isLoading":false,"type":"button"},"states":["default","hover","active","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Primary, Secondary, SecondaryWithIcon, Outline, Tertiary, HasIcon, Focus, Loading, Disabled, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-11-29T13:13:59.945Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev"}}`
Versions: `{"codeHash":"9b004c4f3049461e548ee6f60504b1b2829a835b9c037aede2c3a0c0cae96384","cssHash":"def378e699010c374ee7c263fe3549de4577f7bcf32c470014bb7d1c480e9df4","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Callout

Role: (no role written)
Import: `import { Callout } from "@/components/Callout"`
Source: `src/components/Callout/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: "property-highlight" | "cancelation"`; default: `"property-highlight"`; Figma property "Property 1" — 변형 구조/기본 카피를 선택한다.
- `className?: string`; default: `unknown`
- `emphasis?: string`; default: `"This is a rare find."`; 본문 앞 semibold 강조 구절.
- `text?: string`; default: `"Hope’s place on Airbnb is usually fully booked."`; 강조 뒤 regular 본문.
- `title?: string`; default: `"Your reservation"`; 상단 제목(18sb).
- `status?: string`; default: `"CANCELED"`; 상태 라벨(12px/590, danger 색).
- `name?: string`; default: `"tiny house, tiny farm"`; 숙소명(16sb).
- `code?: string`; default: `"Reservation code: XMPQKAPZ6D"`; 예약 코드 행(12r).

Review scope: `[{"props":{"variant":"property-highlight"},"states":["default","static"]},{"props":{"variant":"cancelation"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: PropertyHighlight, Cancelation; appearance:true; ","reviewedAt":"2026-11-30T11:06:51.613Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev"}}`
Versions: `{"codeHash":"c6717a382e471df8f71e06121fee9ca102e4fbf921d4010314a2f88467c025f4","cssHash":"66d1c849e845189d4a327d0befff0e258a3f4d9a7a7c5bbcf0c8a80896a71a88","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Card

Role: A surface that groups related content.
Import: `import { Card } from "@/components/Card"`
Source: `src/components/Card/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `cardType!: "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map"`; default: `unknown`; Figma property "Card type" — 변형 구조/크기를 선택한다.
- `href?: string`; default: `unknown`; 카드 전체가 이 주소로 이동하는 링크다 (Q-02). 생략하면 비링크 카드(Q-11).
- `className?: string`; default: `unknown`
- `location?: string`; default: `unknown`
- `subtitle?: string`; default: `unknown`
- `dates?: string`; default: `unknown`
- `price?: string`; default: `unknown`
- `unit?: string`; default: `unknown`
- `rating?: string`; default: `unknown`
- `title?: string`; default: `unknown`
- `beds?: string`; default: `unknown`
- `image?: string`; default: `unknown`; rev4(Q-12)/rev5(Q-13): my-assets 그림 이름(확장자 제외). 컴포넌트가 imageUrl로 해석해 media 영역에 사진을 렌더한다. 생략·해석 불가 이름이면 회색 placeholder 유지.
- `imageAlt?: string`; default: `unknown`
- `originalPrice?: string`; default: `unknown`
- `reviews?: string`; default: `unknown`
- `checkInLabel?: string`; default: `unknown`
- `checkIn?: string`; default: `unknown`
- `checkOutLabel?: string`; default: `unknown`
- `checkOut?: string`; default: `unknown`
- `guestsLabel?: string`; default: `unknown`
- `guests?: string`; default: `unknown`
- `reserveLabel?: string`; default: `unknown`
- `notice?: string`; default: `unknown`
- `lineItems?: CardLineItem[]`; default: `unknown`
- `totalLabel?: string`; default: `unknown`
- `totalValue?: string`; default: `unknown`
- `stayType?: string`; default: `unknown`
- `superhostLabel?: string`; default: `unknown`
- `protectedText?: string`; default: `unknown`
- `priceDetailsLabel?: string`; default: `unknown`
- `badge?: string`; default: `unknown`
- `totalNote?: string`; default: `unknown`
- `reviewCount?: string`; default: `unknown`

Types:
````ts
export interface CardLineItem { label: string; value: string; tone?: "default" | "success"; }
````

Review scope: `[{"props":{"cardType":"default"},"states":["default","focus"]},{"props":{"cardType":"sleep"},"states":["default","focus"]},{"props":{"cardType":"reservation"},"states":["default","focus"]},{"props":{"cardType":"confirmation"},"states":["default","focus"]},{"props":{"cardType":"discount"},"states":["default","focus"]},{"props":{"cardType":"map"},"states":["default","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: DefaultCard, SleepCard, SleepCardWithImage, ReservationCard, ReservationCardStatic, ConfirmationCard, DiscountCard, MapCard; appearance:true, keyboard:true; ","reviewedAt":"2026-12-06T00:35:45.000Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev"}}`
Versions: `{"codeHash":"8be06c1e4c2b2bbe0e74d2abf3c2d38258a3f25a5c08999e1169b45329b1f399","cssHash":"52c928869b7ebb8ac46af331e97b9f3f0717d32dcf2377e479629aa58d0bd558","dependencyHash":"12e9b47864b174b0d555870d9446ab8cfe7cc25a3fe9ff9cef3bd94b70a8e913","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/assets/images.ts`

## Checkbox

Role: A checkbox for turning one option on or off.
Import: `import { Checkbox } from "@/components/Checkbox"`
Source: `src/components/Checkbox/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `indeterminate?: boolean`; default: `false`; Figma: Indeterminate
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`; The text shown next to the box. If it is not given, children is used instead.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Notes written in the code (not proof of review):
> A checkbox for turning one option on or off.
> 
> Uses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.
> The ref points to the input (so a form library's register attaches to it directly).
> `indeterminate` is a DOM property, not an HTML attribute, so it is set in an effect.

Review scope: `[{"props":{"indeterminate":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"indeterminate":true,"invalid":false},"states":["default","hover","focus"]},{"props":{"indeterminate":false,"invalid":true},"states":["default","hover","focus"]},{"props":{"indeterminate":false,"invalid":false,"disabled":false},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, Indeterminate, Invalid, Focus; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-11-30T08:26:56.003Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=209-1420&m=dev"}}`
Versions: `{"codeHash":"cebad761ee6e1943f8a63d7c8fe173ff985d838487eca3dcbc709d4d0ff6cdf1","cssHash":"69bf5cab6ea75ea6dd38a3ab9dfcb217243e050196b2e34ede0f6f0c7b4ebdae","dependencyHash":"902262bd4f7ff24123b2132ebf322bbbcba2665eba7bb15529c0ac2a1fad6ac0","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/refs.ts`

## CheckboxField

Role: A checkbox with a label and an optional description line (Figma: Checkboxes with labels, 209:1419).
Import: `import { CheckboxField } from "@/components/CheckboxField"`
Source: `src/components/CheckboxField/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `invalid?: boolean`; default: `unknown`; Figma: Invalid — passed through to Checkbox
- `indeterminate?: boolean`; default: `unknown`; Figma: Indeterminate — passed through to Checkbox
- `label!: string`; default: `unknown`; The text next to the box. Clicking it toggles the checkbox.
- `size?: "medium" | "small"`; default: `unknown`; Figma: Size=Medium (default) or Small (smaller label).
- `description?: string`; default: `unknown`; Figma: Sub Text — the smaller explanation line under the label. Do not use with size="small": the Figma set has no Small + Sub Text variant (documented rule, plan rev 2 Q-05 — the kit catalog cannot parse union props).

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Notes written in the code (not proof of review):
> A checkbox with a label and an optional description line (Figma: Checkboxes with labels, 209:1419).
> 
> The box itself is the kit Checkbox part — it is rendered inside the root, never copied.
> Hover/focus/checked visuals all come from Checkbox; this part only owns the label layout.

Review scope: `[{"props":{},"states":["default","static"]},{"props":{"size":"small"},"states":["default","static"]},{"props":{"disabled":true},"states":["default","disabled"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: MediumWithDescription, MediumNoDescription, Small, ClickChildCallsOnChange, LabelClickToggles, FocusRingWithKeyboard, DisabledDoesNotCall; appearance:true, disabled:true; ","reviewedAt":"2026-11-30T12:14:16.751Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev"}}`
Versions: `{"codeHash":"eb9f0b994e4775bc0e763dad5792c5f2d626268f57775a820967a7efa3160a77","cssHash":"7029a7813a4e43d6d0b98d4ffc853d4cc43ef33ed59cbef7cecbacc0df6fbaa2","dependencyHash":"9ca1c59456e2d4f74f59fdf2dbfe08bf109b1b414b5de4016b4ceffa6053c305","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/components/Checkbox/Checkbox.css`, `src/components/Checkbox/Checkbox.tsx`, `src/components/Checkbox/index.ts`, `src/lib/refs.ts`

## CodeSnippet

Role: A piece of code to show and copy.
Import: `import { CodeSnippet } from "@/components/CodeSnippet"`
Source: `src/components/CodeSnippet/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review CodeSnippet in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `type?: CodeSnippetType`; default: `"single"`; Figma: Type
- `wrapText?: boolean`; default: `false`; Figma: WrapText
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `code?: string`; default: `""`
- `collapsedLines?: number`; default: `15`; How many lines to show when a multi snippet is collapsed.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type CodeSnippetType = "single" | "multi" | "inline";
````

Notes written in the code (not proof of review):
> A piece of code to show and copy.
> 
> A successful copy is announced **in words** — if only the icon changes, screen reader users can't tell whether it was copied.
> The result is written into an `aria-live="polite"` region.
> `inline` renders only `code`, with no button.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a188a92d0825333c840f18901b46b1ee49f111b911356eb21564cce68b8eef23","cssHash":"b047eeb58d7fd729b299cd09a2a3a4a233ee0c2b07488308c51d1c9555c38c70","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ComboBox

Role: Combo box — a choice you narrow down by typing.
Import: `import { ComboBox } from "@/components/ComboBox"`
Source: `src/components/ComboBox/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review ComboBox in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ComboBoxSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: ComboBoxOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ComboBoxOption { value: string; label: string; disabled?: boolean; }
export type ComboBoxSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Combo box — a choice you narrow down by typing.
> 
> How it differs from Dropdown: the trigger is a **text input**, so you narrow the list by typing.
> `aria-autocomplete="list"` tells screen readers that "typing narrows the list".
> The number of results is read out through `aria-live` — seeing the list shrink must not be the only way to notice it.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"7750d91fae3bb2072b8919b5c7f449eafcdfbbf0760d01487f04052c9040f083","cssHash":"84560471f12dce2da4fc80c1ab675cf9f59e26a9151a70038a84c97772dba238","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ContainedList

Role: A list with a title.
Import: `import { ContainedList } from "@/components/ContainedList"`
Source: `src/components/ContainedList/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `size?: ContainedListSize`; default: `"md"`; Figma: Size
- `variant?: ContainedListVariant`; default: `"on-page"`; Figma: Variant
- `title?: string`; default: `unknown`
- `items?: ContainedListEntry[]`; default: `[]`
- `action?: ReactNode`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ContainedListEntry { id: string; label: string; meta?: string; onSelect?: () => void; disabled?: boolean; }
export type ContainedListSize = "sm" | "md" | "lg";
export type ContainedListVariant = "on-page" | "disclosed";
````

Notes written in the code (not proof of review):
> A list with a title.
> 
> The title and the list are tied together with `aria-labelledby`, so screen readers first say "what this is a list of".
> If items can be clicked, use a `button` — an `li` with only onClick can't be pressed with the keyboard.

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"0bfbf246f54e8cd0c9f970715e9561d1224381d5110e5c4a61b129e91f8ebac1","cssHash":"d9fc49c4cbada1df460e528b32cb77400e5341529bd4bbafba0fa58602d2347b","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## ContentSwitcher

Role: A row of options that switches the content shown in one place.
Import: `import { ContentSwitcher } from "@/components/ContentSwitcher"`
Source: `src/components/ContentSwitcher/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review ContentSwitcher in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ContentSwitcherSize`; default: `"md"`; Figma: Size
- `items?: ContentSwitcherOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (id: string) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ContentSwitcherOption { id: string; label: string; disabled?: boolean; }
export type ContentSwitcherSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A row of options that switches the content shown in one place.
> 
> Unlike Tabs, it does not hold the panels itself — it is a **selection tool** that changes what is shown in the same spot.
> That is why `role="radiogroup"` is the right fit. With tablist, screen readers would go looking for panels.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"41705509cd468a7fa0deb72d7fb7e96b207faefad3ed3b75af47203588a6be89","cssHash":"af2f361d71149a8cce3c381ae42e4571194ce4aa550682d094522398793a775c","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## DatePicker

Role: A date input with a pop-up calendar.
Import: `import { DatePicker } from "@/components/DatePicker"`
Source: `src/components/DatePicker/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `type?: DatePickerType`; default: `"single"`; Figma: Type
- `size?: DatePickerSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: string`; default: `unknown`; YYYY-MM-DD. For range, "start/end".
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type DatePickerSize = "sm" | "md" | "lg";
export type DatePickerType = "single" | "range";
````

Notes written in the code (not proof of review):
> A date input with a pop-up calendar.
> 
> **The text input is always there too.** With only a calendar, entering "1987-03-02" would mean
> pressing the previous-month button hundreds of times. The calendar is a helper.
> 
> The calendar is a `role="grid"` and the keyboard is essential.
>   ←→↑↓ one day / one week  ·  PageUp/Down one month  ·  Home/End start/end of the week  ·  Esc close
> Today is marked with `aria-current="date"`, and the chosen day with `aria-selected`.

Review scope: `[{"props":{"type":"single","size":"md","disabled":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"type":"range","size":"md","disabled":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"type":"single","size":"md","disabled":true,"invalid":false},"states":["default","disabled"]},{"props":{"type":"single","size":"md","disabled":false,"invalid":true},"states":["default","hover","focus"]},{"props":{"type":"single","size":"sm","disabled":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"type":"single","size":"lg","disabled":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"type":"range","size":"sm","disabled":false,"invalid":false},"states":["default","hover","focus"]},{"props":{"type":"range","size":"lg","disabled":false,"invalid":false},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Single, Range, Disabled, Invalid, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-05T07:41:22.548Z","source":{"kind":"spec","ref":"components.baseline.json#DatePicker"}}`
Versions: `{"codeHash":"f8d44980c7c85f442acb9b15d217dddbdeb125ad385e95f94cbb3fbff9929dff","cssHash":"ec5614ed566fd36a95df8506a29ba747ad072df296b81e8a4e2ccccf193fb40f","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Dropdown

Role: A custom-built dropdown for picking one option.
Import: `import { Dropdown } from "@/components/Dropdown"`
Source: `src/components/Dropdown/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Dropdown in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `type?: DropdownType`; default: `"default"`; Figma: Type
- `size?: DropdownSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: DropdownOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event; Not named onSelect, because onSelect is already a native DOM event and can't be used.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface DropdownOption { value: string; label: string; disabled?: boolean; }
export type DropdownSize = "sm" | "md" | "lg";
export type DropdownType = "default" | "inline";
````

Notes written in the code (not proof of review):
> A custom-built dropdown for picking one option.
> 
> Follows the WAI-ARIA combobox + listbox pattern. If a native `select` can do the job, use `Select` —
> the native one works much better on mobile. Use this one only when the options need formatting.
> 
> Focus stays on the trigger, and `aria-activedescendant` points to the active option.
> If focus moved to each option, screen readers would announce it as if you had left the list.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a1fe73fe17ac429245a5e9c42cae86c24415f5d532e42ca9827ba39772dcbaad","cssHash":"02a67f3d2fa085685d21510a8cd90adb7403fc83d33d42cd1a8605b4fdaba629","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## FileUploader

Role: A control for choosing and uploading files.
Import: `import { FileUploader } from "@/components/FileUploader"`
Source: `src/components/FileUploader/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review FileUploader in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: FileUploaderSize`; default: `"md"`; Figma: Size
- `variant?: FileUploaderVariant`; default: `"button"`; Figma: Variant
- `multiple?: boolean`; default: `false`; Figma: Multiple
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `accept?: string`; default: `unknown`
- `files?: UploadedFile[]`; default: `unknown`; The file list (controlled). If you pass it, you must update it yourself in onFilesAdd and onFileRemove.
- `defaultFiles?: UploadedFile[]`; default: `[]`; The starting file list (uncontrolled). Chosen files are added as "Done" and removed with ×.
- `onFilesAdd?: (files: File[]) => void`; default: `unknown`; event
- `onFileRemove?: (id: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type FileUploaderSize = "sm" | "md" | "lg";
export type FileUploaderVariant = "button" | "dropArea";
export interface UploadedFile { id: string; name: string; size?: number; status?: "uploading" | "done" | "error"; message?: string; }
````

Notes written in the code (not proof of review):
> A control for choosing and uploading files.
> 
> **A drop area on its own is not enough.** Dragging only works with a mouse, so keyboard users could not add files.
> That is why the dropArea variant also has a real `label`+`input[type=file]` button inside it.
> Progress and failure are read out through `aria-live` — a color change in the list alone does not get the message across.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"f34b8e3319a54cce41176d13b97d8f919632cc566eab57c1f8e6a4757b10ee25","cssHash":"7cac4b5c4bab50e768446ccd277a1416dd79e231f58ab155b24582d47efcab0b","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Footer

Role: (no role written)
Import: `import { Footer } from "@/components/Footer"`
Source: `src/components/Footer/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `className?: string`; default: `unknown`
- `heading?: string`; default: `unknown`
- `tabs?: string[]`; default: `unknown`
- `destinations?: FooterDestination[]`; default: `unknown`
- `showMoreLabel?: string`; default: `unknown`
- `supportLinks?: string[]`; default: `unknown`
- `hostingLinks?: string[]`; default: `unknown`
- `airbnbLinks?: string[]`; default: `unknown`
- `copyright?: string`; default: `unknown`
- `legalLinks?: string[]`; default: `unknown`
- `locale?: string`; default: `unknown`
- `currency?: string`; default: `unknown`

Types:
````ts
export interface FooterDestination { city: string; type: string; }
````

Review scope: `[{"props":{},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, CustomContent; appearance:true; ","reviewedAt":"2026-12-05T23:23:55.983Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=477-5157&t=dqIB6osD136oTgGg-4"}}`
Versions: `{"codeHash":"76390caf1f90337330e796861dd954136411c6dd888ad5154976df7171af8d54","cssHash":"3a0967d00e0b59675922520b79841187cedfc25eee1491357bf3daaf0e6704df","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## HeroBand

Role: (no role written)
Import: `import { HeroBand } from "@/components/HeroBand"`
Source: `src/components/HeroBand/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `heading?: string`; default: `unknown`; Figma 텍스트 455:2245 — 40px/590 흰 제목.
- `tabLabels?: string[]`; default: `unknown`; 탭 5개의 라벨. 기본값은 Figma 문구(철자 수정 포함, Q-09). 사진은 인덱스 순서로 고정 연결.
- `fields?: HeroBandField[]`; default: `unknown`; 검색 pill 필드 4개. 기본값은 Figma 문구(I455:2252;234:4347 등).
- `className?: string`; default: `unknown`

Types:
````ts
export interface HeroBandField { label: string; hint: string; }
````

Review scope: `[{"props":{},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, CustomText; appearance:true; ","reviewedAt":"2026-12-06T03:21:53.004Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=459-2272&t=dqIB6osD136oTgGg-4"}}`
Versions: `{"codeHash":"78a97532c81dfb7f8f518e5032b88172403c89c41d97e4b70a61106326247f26","cssHash":"9c98cdb1a4e4d7c6a2d1d0c528a259478cd040ca58710731b0391da104187674","dependencyHash":"12e9b47864b174b0d555870d9446ab8cfe7cc25a3fe9ff9cef3bd94b70a8e913","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/assets/images.ts`

## Icon

Role: A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.
Import: `import { Icon } from "@/components/Icon"`
Source: `src/components/Icon/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `name!: IconName`; default: `unknown`; One name from a fixed list of icons whose source has been checked.
- `size?: IconSize`; default: `"md"`; Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size.
- `tone?: IconTone`; default: `"inherit"`; With inherit, the icon follows the parent's semantic color.
- `decorative?: boolean`; default: `true`; Decorative icons are hidden from screen readers; meaningful mode (false) requires a label.
- `label?: string`; default: `unknown`; The accessible name in meaningful mode. Do not provide it in decorative mode.

Types:
````ts
export type IconName = "add" | "close" | "search" | "earth" | "menu" | "profile" | "redirect";
export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";
````

Notes written in the code (not proof of review):
> A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.

Review scope: `[{"props":{"name":"add","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"earth","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"menu","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"profile","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"redirect","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, Close, Search, Assets, Assets, Assets, Assets, Assets, Assets, Assets, Sizes, Sizes, Sizes, Tones, Tones, Tones, Meaningful, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, InputContract, WithIconButton, WithIconButton; appearance:true; ","reviewedAt":"2026-12-05T14:55:22.016Z","source":{"kind":"spec","ref":"docs/plans/components/Icon.md#revision-3"}}`
Versions: `{"codeHash":"6b9e64312b176bbb95fdc13f082eb545323919c851393236d51711e7f4295c08","cssHash":"90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## IconButton

Role: A button that shows only an icon. It is square, and `label` is its accessible name.
Import: `import { IconButton } from "@/components/IconButton"`
Source: `src/components/IconButton/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `variant?: IconButtonVariant`; default: `"primary"`; Figma: Variant
- `size?: IconButtonSize`; default: `"md"`; Figma: Size
- `icon?: ReactNode`; default: `unknown`; Figma: Icon — if not given, `children` is used as the icon.
- `label!: string`; default: `unknown`; What the button does. The button has no visible text, so this becomes its accessible name (aria-label) and its tooltip (title). If you leave it out, a screen reader only says "button".
- `children?: ReactNode`; default: `unknown`

Native attributes: `ButtonHTMLAttributes<HTMLButtonElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type IconButtonSize = "sm" | "md" | "lg";
export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
````

Notes written in the code (not proof of review):
> A button that shows only an icon. It is square, and `label` is its accessible name.

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068","cssHash":"a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## InlineLoading

Role: A small progress indicator that sits next to a button or form. It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.
Import: `import { InlineLoading } from "@/components/InlineLoading"`
Source: `src/components/InlineLoading/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review InlineLoading in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `status?: InlineLoadingStatus`; default: `"active"`; Figma: Status
- `description?: string`; default: `unknown`; Text shown next to the status. For example: "Saving", "Saved".
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type InlineLoadingStatus = "active" | "finished" | "error" | "inactive";
````

Notes written in the code (not proof of review):
> A small progress indicator that sits next to a button or form.
> It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"d444571e4de760a7b01673eadf3f556ce57d45b464505bf0ab7806cb0a463281","cssHash":"56fbdf93cc9ec238b090aaf67e3794769b41e231e669ad4f3f914332b951f1f3","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Link

Role: A text link. Use it only to go to another page — to run an action, use Button.
Import: `import { Link } from "@/components/Link"`
Source: `src/components/Link/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: LinkVariant`; default: `"default"`; Figma: Type — `default` is Subtle Link, `legal` is Legal Link, `inline` is a link inside a sentence (always underlined).
- `size?: LinkSize`; default: `"md"`; Figma: Size
- `icon?: boolean`; default: `false`; Figma: Icon — shows a "keyboard arrow right" chevron after the label.
- `disabled?: boolean`; default: `false`; Figma: Disabled — removes `href` so the link does not go anywhere.
- `external?: boolean`; default: `false`; Figma: External — opens in a new window and tells screen readers that it does.
- `children?: ReactNode`; default: `unknown`

Native attributes: `AnchorHTMLAttributes<HTMLAnchorElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type LinkSize = "sm" | "md";
export type LinkVariant = "default" | "inline" | "legal";
````

Notes written in the code (not proof of review):
> A text link. Use it only to go to another page — to run an action, use Button.
> 
> When disabled, it removes `href` and adds `aria-disabled`. `<a>` has no disabled attribute, so
> changing only the class would still take you to the page when clicked.

Review scope: `[{"props":{"variant":"default","size":"md","icon":false,"disabled":false,"external":false},"states":["default","hover","focus"]},{"props":{"variant":"inline","size":"md","icon":false,"disabled":false,"external":false},"states":["default","hover","focus"]},{"props":{"variant":"legal","size":"sm","icon":false,"disabled":false,"external":false},"states":["default","hover","focus"]},{"props":{"variant":"default","size":"md","icon":true,"disabled":false,"external":false},"states":["default","hover","focus"]},{"props":{"variant":"default","size":"md","icon":false,"disabled":true,"external":false},"states":["default","disabled"]},{"props":{"variant":"default","size":"md","icon":false,"disabled":false,"external":true},"states":["default","hover","focus"]},{"props":{"variant":"default","size":"sm","icon":false,"disabled":false,"external":false},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, Inline, Legal, WithIcon, Disabled, External, FocusRing, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-11-30T08:49:37.080Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2309"}}`
Versions: `{"codeHash":"b260fd4fbaf8071abc5c02c622cdf155f2fb96642c160a762ee98331dcf91608","cssHash":"2b02d6a25c9cd10db6800f1b2908d29b9d6c499c1dc7797fed6106f0556b1b92","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Loading

Role: A loading indicator (spinner).
Import: `import { Loading } from "@/components/Loading"`
Source: `src/components/Loading/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Loading in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: LoadingSize`; default: `"md"`; Figma: Size
- `overlay?: boolean`; default: `false`; Figma: Overlay — covers the whole screen and shows the spinner in the middle.
- `label?: string`; default: `unknown`; Text read out by screen readers. It is not shown on screen.
- `children?: ReactNode`; default: `unknown`; Text shown below the spinner.

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type LoadingSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A loading indicator (spinner).
> 
> It has `role=status`, so screen readers read the label. The spinner is only decoration, so it is hidden from them.
> For users who have turned on reduced motion, the spinning stops (CSS).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"137028d82fd6a575a34e7f829617636d61273d440f3056136885425f24f1372c","cssHash":"983697dab7b8aa98ebf1ecd035acacf80c899c4b3a9c15e9a194d18221a2a6ed","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Modal

Role: A dialog that opens on top of the page.
Import: `import { Modal } from "@/components/Modal"`
Source: `src/components/Modal/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: ModalVariant`; default: `"default"`; Figma: Variant
- `size?: ModalSize`; default: `"md"`; Figma: Size
- `open?: boolean`; default: `unknown`; Figma: Open — controlled mode. If you pass it, the modal closes only when you set it to `false` in `onClose`.
- `defaultOpen?: boolean`; default: `false`; Whether it starts open, when the modal manages its own state (uncontrolled).
- `trigger?: ReactNode`; default: `unknown`; If given, draws a button with this text (or element) that opens the modal. Use it in uncontrolled mode.
- `title?: string`; default: `unknown`
- `onClose?: () => void`; default: `unknown`; event
- `footer?: ReactNode`; default: `unknown`
- `dismissOnOverlay?: boolean`; default: `true`; Whether clicking the background closes the modal. Set it to `false` if there is unsaved input.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ModalSize = "sm" | "md" | "lg";
export type ModalVariant = "default" | "danger";
````

Notes written in the code (not proof of review):
> A dialog that opens on top of the page.
> 
> It always does three things — if any one is missing, keyboard users get stuck or lost.
>   1. Focus trap: Tab never moves outside the modal
>   2. Esc closes it
>   3. When it closes, **focus goes back to where it was before it opened**
> 
> It is attached to body with `createPortal`. This is the only way to keep it from being
> cut off by a parent's `overflow: hidden` or `transform`.

Review scope: `[{"props":{"variant":"default","size":"md","defaultOpen":true,"dismissOnOverlay":true},"states":["default","hover","focus"]},{"props":{"variant":"danger","size":"md","defaultOpen":true,"dismissOnOverlay":true},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, Danger, Open; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-05T07:34:43.202Z","source":{"kind":"spec","ref":"components.baseline.json#Modal"}}`
Versions: `{"codeHash":"ed4690ac9e1773c3a8855177a1deae76d152dfa26afe2aa90bd26d881496d72d","cssHash":"163f3645a1594ce790877aaa6ab7e58de946f499112b72148f06499f8799b15a","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## MultiSelect

Role: A dropdown for choosing several options.
Import: `import { MultiSelect } from "@/components/MultiSelect"`
Source: `src/components/MultiSelect/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review MultiSelect in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: MultiSelectSize`; default: `"md"`; Figma: Size
- `type?: MultiSelectType`; default: `"default"`; Figma: Type
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: MultiSelectOption[]`; default: `[]`
- `value?: string[]`; default: `unknown`
- `defaultValue?: string[]`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (values: string[]) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface MultiSelectOption { value: string; label: string; disabled?: boolean; }
export type MultiSelectSize = "sm" | "md" | "lg";
export type MultiSelectType = "default" | "inline";
````

Notes written in the code (not proof of review):
> A dropdown for choosing several options.
> 
> The list has `aria-multiselectable="true"`, and each option's `aria-selected` tells whether it is chosen.
> The number of chosen options is read out with `aria-live` — a count badge alone can only be seen, not heard.
> The list **stays open** after you choose an option (because the point is to choose several).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"ca58f60baa3fb52a2fb380f1afd6859712dfca3483e43c253ec876c7fdfc3434","cssHash":"21eb19ad6dbced5f9331e435c4440dbe87efc69518e18aa03f23baef85d4b879","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Navigation

Role: (no role written)
Import: `import { Navigation } from "@/components/Navigation"`
Source: `src/components/Navigation/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `type?: "main" | "stays" | "expanded"`; default: `"main"`; Figma property "Type" — 변형 구조/크기를 선택한다 (Q-03).
- `onSearchClick?: () => void`; default: `unknown`; event; 검색 필(접힌 필 또는 expanded 4개 섹션) 클릭 — 27:9260 / 235:2430 / 234:4346…4342.
- `onSearchIconClick?: () => void`; default: `unknown`; event; 분홍 검색 원 클릭(필 버튼과 sibling) — I27:9260;27:9207 / 235:2436 / 234:4356.
- `onBecomeHostClick?: () => void`; default: `unknown`; event; "Become a Host" 클릭 — I8:194;8:187 (main만).
- `onGlobeClick?: () => void`; default: `unknown`; event; globe 아이콘 클릭 — I8:194;6:807 (main만).
- `onAccountClick?: () => void`; default: `unknown`; event; 햄버거+아바타 계정 메뉴 클릭 — I8:194;6:802 (main만). 클릭마다 호출되고 메뉴를 토글한다(Q-04).
- `onAccountMenuItemSelect?: (itemId: AccountMenuItemId) => void`; default: `unknown`; event; 계정 메뉴 항목 선택 — AccountMenu onSelect 전달(main만). 선택 후 메뉴는 닫히고 포커스는 아바타 버튼으로 돌아온다.
- `className?: string`; default: `unknown`

Types:
````ts
export type AccountMenuItemId = "sign-up" | "log-in" | "host-home" | "host-experience" | "help";
````

Review scope: `[{"props":{"type":"main"},"states":["default","focus"]},{"props":{"type":"stays"},"states":["default","focus"]},{"props":{"type":"expanded"},"states":["default","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: MainNavigation, StaysNavigation, ExpandedStaysNavigation, AccountMenuFromAvatar; appearance:true, keyboard:true; ","reviewedAt":"2026-12-05T20:42:28.253Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2441"}}`
Versions: `{"codeHash":"57cbfde8729fe4f774df7cb76cb99192ae3233909607ff14616dc74d23477190","cssHash":"c1cd8c65c8f2f8c85f9b61dbdc7e625716792a93470b1aa6e5da4fda0799c3aa","dependencyHash":"ebbe9d325d105c313ae4df49f829da5c65a3f82fe793bf1df2210faf9494b1b5","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/components/AccountMenu/AccountMenu.css`, `src/components/AccountMenu/AccountMenu.tsx`, `src/components/AccountMenu/index.ts`

## Notification

Role: A notification message.
Import: `import { Notification } from "@/components/Notification"`
Source: `src/components/Notification/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Notification in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `tone?: NotificationTone`; default: `"info"`; Figma: Tone
- `variant?: NotificationVariant`; default: `"inline"`; Figma: Variant
- `dismissible?: boolean`; default: `false`; Figma: Dismissible
- `title?: string`; default: `unknown`
- `onDismiss?: () => void`; default: `unknown`; event; Called when the close button is clicked. Only matters when `dismissible` is on.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type NotificationTone = "info" | "success" | "warning" | "danger";
export type NotificationVariant = "inline" | "toast";
````

Notes written in the code (not proof of review):
> A notification message.
> 
> `danger` uses `role="alert"`, so the screen reader **interrupts** what it is saying to read it. The others use `role="status"`
> and are read after the screen reader finishes what it is saying — an informational message should not interrupt the user's work.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"607644b9d1d8046a98bd09bbd1c84fc499a8c8519470466b7c6758b6bab07c81","cssHash":"233165b0121b7565ac55180ff6f1b30207a97b75fd12d422f158ff9c34c480ff","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## NumberInput

Role: A field for entering a number.
Import: `import { NumberInput } from "@/components/NumberInput"`
Source: `src/components/NumberInput/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review NumberInput in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: NumberInputSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `hideSteppers?: boolean`; default: `false`; Figma: HideSteppers
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: number`; default: `unknown`
- `defaultValue?: number`; default: `unknown`
- `min?: number`; default: `unknown`
- `max?: number`; default: `unknown`
- `step?: number`; default: `1`
- `onValueChange?: (value: number) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type NumberInputSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A field for entering a number.
> 
> It uses `input[type=number]` but adds its own up/down buttons — the browser's built-in spinner
> is too small to press easily and cannot be given an `aria-label`.
> The Up/Down arrow keys are handled here instead of by the browser, so the value stays within `min` and `max`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"720b6c2f8e3963d21b4d1f94fe70702408be626baaeea87044698882d1d52514","cssHash":"fbcb4dbaea41732febcc45537c5e4183ce0f28eeb9da556d1e310837fa2cdc66","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## OverflowMenu

Role: A "more actions" menu behind a three-dot button.
Import: `import { OverflowMenu } from "@/components/OverflowMenu"`
Source: `src/components/OverflowMenu/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review OverflowMenu in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: OverflowMenuSize`; default: `"md"`; Figma: Size
- `align?: OverflowMenuAlign`; default: `"end"`; Figma: Align
- `flipped?: boolean`; default: `false`; Figma: Flipped — opens upward.
- `items?: OverflowMenuEntry[]`; default: `[]`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type OverflowMenuAlign = "start" | "end";
export interface OverflowMenuEntry { id: string; label: string; onSelect?: () => void; disabled?: boolean; danger?: boolean; }
export type OverflowMenuSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A "more actions" menu behind a three-dot button.
> 
> Inside `role="menu"` you move with the **arrow keys, not Tab** (the WAI-ARIA menu pattern).
> That is why items have tabIndex -1 and the code moves focus itself.
> The trigger has `aria-haspopup="menu"` so screen readers announce that it opens a menu.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b759d04f52c5e9264e2fde55eb88ea857dedb0b8c09723849551baa55dd74c6f","cssHash":"3dc00f43723cc226c69d0cc73e4f4bfd46bef4c997932197f0bca96e3d4763a7","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Pagination

Role: Controls for moving between pages.
Import: `import { Pagination } from "@/components/Pagination"`
Source: `src/components/Pagination/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Pagination in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: PaginationVariant`; default: `"default"`; Figma: Variant
- `size?: PaginationSize`; default: `"md"`; Figma: Size
- `page?: number`; default: `unknown`; The current page, counting from 1 (controlled). If you pass it, you must update it yourself in `onPageChange`.
- `defaultPage?: number`; default: `1`; The page shown first (uncontrolled).
- `pageCount?: number`; default: `1`
- `onPageChange?: (page: number) => void`; default: `unknown`; event; Called with the new page number. (It is not named `onChange` because that is already a native DOM event.)
- `siblings?: number`; default: `1`; How many page numbers to show on each side of the current page.
- `label?: string`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationVariant = "default" | "compact";
````

Notes written in the code (not proof of review):
> Controls for moving between pages.
> 
> `nav` + `aria-label` give the area a name, and the current page gets `aria-current="page"`.
> The ellipsis is an `aria-hidden` mark, not a button, so it is not in the Tab order.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"1b6e093a25077dee04b114fb9906609b32fcb32cd4fe4aeff79cb91c38f95892","cssHash":"82c55c9353ce2d24c1d97bf63b7dca51c3a871f464a09bbf701ef971de2bfea7","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Popover

Role: A small pop-up panel that opens next to a button.
Import: `import { Popover } from "@/components/Popover"`
Source: `src/components/Popover/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `align?: PopoverAlign`; default: `"bottom"`; Figma: Align
- `caret?: boolean`; default: `true`; Figma: Caret
- `open?: boolean`; default: `unknown`; Figma: Open — to control it yourself, use it together with `onOpenChange`.
- `defaultOpen?: boolean`; default: `false`
- `onOpenChange?: (open: boolean) => void`; default: `unknown`; event
- `trigger?: ReactNode`; default: `unknown`; What is shown on the button that opens the popover (text or an icon). It is already inside a button, so the keyboard can open it — don't pass another button.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type PopoverAlign = "top" | "bottom" | "left" | "right";
````

Notes written in the code (not proof of review):
> A small pop-up panel that opens next to a button.
> 
> It is different from Tooltip — **it can contain buttons and links.** So it opens on click, not on
> hover (if it opened on hover, it would close while you move the mouse, and you could not click inside).
> When it opens, focus moves to the first element inside; when it closes, focus goes back to the trigger.

Review scope: `[{"props":{"align":"top","caret":false,"defaultOpen":false},"states":["default","hover","focus"]},{"props":{"align":"bottom","caret":false,"defaultOpen":false},"states":["default","hover","focus"]},{"props":{"align":"left","caret":false,"defaultOpen":false},"states":["default","hover","focus"]},{"props":{"align":"right","caret":false,"defaultOpen":false},"states":["default","hover","focus"]},{"props":{"align":"top","caret":true,"defaultOpen":false},"states":["default","hover","focus"]},{"props":{"align":"top","caret":false,"defaultOpen":true},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Top, Bottom, Left, Right, Caret, Open, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-05T07:42:52.542Z","source":{"kind":"spec","ref":"components.baseline.json#Popover"}}`
Versions: `{"codeHash":"24a5dd8ca7a291e2c36f909d7e5266887237fed8a575ef15bd4989be9e856c76","cssHash":"09eaf97bf3d7669864f61df00e7e5c2ee9c091b08ec47e60adf3fc635ae22646","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ProgressBar

Role: A bar that shows how far a task has progressed.
Import: `import { ProgressBar } from "@/components/ProgressBar"`
Source: `src/components/ProgressBar/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review ProgressBar in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ProgressBarSize`; default: `"md"`; Figma: Size
- `status?: ProgressBarStatus`; default: `"active"`; Figma: Status
- `indeterminate?: boolean`; default: `false`; Figma: Indeterminate — for a task whose end is unknown.
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: number`; default: `0`
- `max?: number`; default: `100`
- `hideValue?: boolean`; default: `false`; Whether to hide the percentage shown next to the label.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ProgressBarSize = "sm" | "md";
export type ProgressBarStatus = "active" | "finished" | "error";
````

Notes written in the code (not proof of review):
> A bar that shows how far a task has progressed.
> 
> `role="progressbar"` + `aria-valuenow/min/max`. **When indeterminate, valuenow must be left out** —
> if the value is unknown and you put 0, screen readers wrongly read "0%".
> Finished and failed are not shown by color alone; they are also written as text.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"80b08f987bc4847f7771a2c098f906b8a4521a3b5c2d47c59dd83c93eaf710fa","cssHash":"7070bf09e46496d1b963470405fb45d9ca4cacf2586c4b55e537f9cda07d0a1a","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ProgressIndicator

Role: A step-by-step progress tracker.
Import: `import { ProgressIndicator } from "@/components/ProgressIndicator"`
Source: `src/components/ProgressIndicator/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review ProgressIndicator in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `orientation?: ProgressIndicatorOrientation`; default: `"horizontal"`; Figma: Orientation
- `size?: ProgressIndicatorSize`; default: `"md"`; Figma: Size
- `steps?: ProgressStep[]`; default: `[]`
- `current?: number`; default: `0`; The current step, counting from 0.
- `interactive?: boolean`; default: `false`; Whether users can click a step to go to it. Turn it off if the flow cannot go back.
- `onStepChange?: (index: number) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ProgressIndicatorOrientation = "horizontal" | "vertical";
export type ProgressIndicatorSize = "sm" | "md";
export interface ProgressStep { id: string; label: string; description?: string; error?: boolean; disabled?: boolean; }
````

Notes written in the code (not proof of review):
> A step-by-step progress tracker.
> 
> The current step gets `aria-current="step"`. Complete / current / upcoming are not told apart **by color alone**;
> a symbol (✓ · ! · number) is shown too — color-blind users also need to see how far they have come.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"7c3f04bb0401515f0aafdd152ec75e698b67d7734a4fc68a3ba4c281fec7d15d","cssHash":"5d29ea5bb0ee9de5fff22fe41af2ebfc1cb1c89e20fe2c6030fa11afbf7dc9e2","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## RadioButton

Role: A radio button for choosing one option from a set.
Import: `import { RadioButton } from "@/components/RadioButton"`
Source: `src/components/RadioButton/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `orientation?: RadioButtonOrientation`; default: `"horizontal"`; Figma: Orientation — the layout direction when used as a group (`items`).
- `label?: string`; default: `unknown`; For a single radio button, the text next to it; for a group, the group's title (legend).
- `items?: RadioButtonOption[]`; default: `unknown`; If given, draws a group of radio buttons (radiogroup). A single radio button gives nothing to choose between, so you usually use this.
- `selected?: string`; default: `unknown`; The selected value of the group (controlled).
- `defaultSelected?: string`; default: `unknown`; The value selected at first in the group (uncontrolled).
- `onSelectedChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface RadioButtonOption { value: string; label: string; disabled?: boolean; }
export type RadioButtonOrientation = "horizontal" | "vertical";
````

Notes written in the code (not proof of review):
> A radio button for choosing one option from a set.
> 
> Without `items`, it draws one native `input[type=radio]` (group several by giving them the same name).
> With `items`, it draws a group with fieldset + legend — moving with the arrow keys is handled by
> the native radios that share the same name. ref points to the input for a single radio, or to the first input for a group.

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"ee5ee3f7c7df2dc195275c28ed8dd3362d881e0b747ef648a32e658f8560b53b","cssHash":"c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Review

Role: (no role written)
Import: `import { Review } from "@/components/Review"`
Source: `src/components/Review/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `type?: "review" | "review-scale"`; default: `"review"`; Figma property "type" — 변형 구조/기본 카피를 선택한다.
- `className?: string`; default: `unknown`
- `name?: string`; default: `"Hanna"`; 작성자 이름(16sb).
- `date?: string`; default: `"January 2023"`; 작성 날짜(14r, secondary).
- `children?: ReactNode`; default: `"We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."`; 리뷰 본문(14r).
- `items?: ReviewScaleItem[]`; default: `unknown (dynamic expression)`; 카테고리 점수 행 목록.

Types:
````ts
export interface ReviewScaleItem { label: string; value: number; }
````

Review scope: `[{"props":{"type":"review"},"states":["default","static"]},{"props":{"type":"review-scale"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: ReviewVariant, ReviewScale; appearance:true; ","reviewedAt":"2026-11-30T12:41:59.846Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2300"}}`
Versions: `{"codeHash":"b8a816a92f096e8261c5b8f486aaa4d0195c0f79b6e8c888f70640a1a2378281","cssHash":"2682ab12001ee0df8a2b9681dd0be53ce475bee18b9f95eda7079161b049aa1b","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Search

Role: Search field.
Import: `import { Search } from "@/components/Search"`
Source: `src/components/Search/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review Search in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: SearchSize`; default: `"md"`; Figma: Size
- `expandable?: boolean`; default: `false`; Figma: Expandable — while the field is empty, only the magnifying-glass button is shown.
- `label?: string`; default: `unknown`; Accessible name (what screen readers announce). It is not shown on screen (the placeholder does not count as a name).
- `onClear?: () => void`; default: `unknown`; event; Called when the field is emptied with the clear button or the Esc key. onChange is also called, with an empty value.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type SearchSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Search field.
> 
> `input[type=search]` + a magnifying-glass icon + a clear button. The outer wrapper is a `role=search` landmark.
> The clear button appears once there is a value, and Esc also clears it. The ref points to the input.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39","cssHash":"5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77","dependencyHash":"ae25e81221b231b3bbd6ce774dc4d5e9e414904a1125a870172b1512f49cd34c","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`, `src/lib/refs.ts`

## Select

Role: Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support. Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.
Import: `import { Select } from "@/components/Select"`
Source: `src/components/Select/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `size?: SelectSize`; default: `"md"`; Figma: Size
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `items?: SelectOption[]`; default: `unknown`; The choices. If omitted, the `<option>` elements in children are used as they are.
- `placeholder?: string`; default: `unknown`; Hint text shown while nothing is chosen. If given, an empty first option is added.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface SelectOption { value: string; label: string; disabled?: boolean; }
export type SelectSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support.
> Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"3008687e41858a183159a28175415767cf8b48e09041d302d39641785134965c","cssHash":"f2fef4fdb86774cd1490e70a3c992329e0d93752ba4f079dc39cca7af268c9cd","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Skeleton

Role: Loading placeholder.
Import: `import { Skeleton } from "@/components/Skeleton"`
Source: `src/components/Skeleton/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `variant?: SkeletonVariant`; default: `"text"`; Figma: Variant — text (lines of text) · placeholder (space for an image or card) · icon (small square)
- `animated?: boolean`; default: `false`; Figma: Animated — a moving shimmer effect. It stops when the user's "reduce motion" setting is on.
- `lines?: number`; default: `1`; Number of lines when the variant is text. The last line is drawn shorter.
- `children?: ReactNode`; default: `unknown`; A skeleton never shows content. Children are accepted but ignored.

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type SkeletonVariant = "text" | "placeholder" | "icon";
````

Notes written in the code (not proof of review):
> Loading placeholder.
> 
> The skeleton itself carries no meaning, so it is `aria-hidden`. To announce "loading", put
> `aria-busy` on the surrounding area or use Loading. Override the size with style/className.

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"c53f17b413736b6d58840a25c427c2324a2347cfae49c58f363958a359f1efaf","cssHash":"3540007f15a9577ea45ee51e4fbb1cf4f6a90584b8d7be349f3bedf4182ef15e","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## SleepAreas

Role: (no role written)
Import: `import { SleepAreas } from "@/components/SleepAreas"`
Source: `src/components/SleepAreas/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `type?: "single" | "queen"`; default: `unknown`; Figma set property "type" — Single Bed / Queen Bed.
- `className?: string`; default: `unknown`

Review scope: `[{"props":{"type":"single"},"states":["default","static"]},{"props":{"type":"queen"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Single, Queen, Matrix, Matrix; appearance:true; ","reviewedAt":"2026-12-03T20:11:15.522Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-3666"}}`
Versions: `{"codeHash":"e196bdc34d55835cd33fe8fef3e7b319f7eb6f1094d8d71aee6b8e33cb321526","cssHash":"1a2f62f53bad71b9508756e4acfaa3903a04ce5065ee5e09cdd5c480731e648b","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## SleepCard

Role: (no role written)
Import: `import { SleepCard } from "@/components/SleepCard"`
Source: `src/components/SleepCard/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `title?: string`; default: `unknown`; Figma 텍스트 148:2058 — 16pt Semibold 제목.
- `beds?: string`; default: `unknown`; Figma 텍스트 148:2057 — 14pt Regular 침대 설명.
- `bedType?: "single" | "queen"`; default: `unknown`; SleepAreas 변형 선택 (인스턴스 234:3277 type=Queen Bed).
- `className?: string`; default: `unknown`

Review scope: `[{"props":{},"states":["default","static"]},{"props":{"bedType":"single"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, SingleBed; appearance:true; ","reviewedAt":"2026-12-03T20:11:37.218Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-3666"}}`
Versions: `{"codeHash":"5500275d84f8e88e5de4b3c974c8e36af52673838db0cc5143f77ac394f9a6ce","cssHash":"cc11c6a14775149d40a58e851214d71819500d7a226bba57f980af3a10b04481","dependencyHash":"1eb740035f7c608ee14e57375da5764add35a048d638614cdd41d5bafabb8c5e","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/components/SleepAreas/SleepAreas.css`, `src/components/SleepAreas/SleepAreas.tsx`

## Slider

Role: A slider for picking a number by dragging a handle along a track.
Import: `import { Slider } from "@/components/Slider"`
Source: `src/components/Slider/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `hideTextInput?: boolean`; default: `false`; Figma: HideTextInput
- `label?: string`; default: `unknown`
- `min?: number`; default: `0`
- `max?: number`; default: `100`
- `step?: number`; default: `1`
- `value?: number`; default: `unknown`
- `defaultValue?: number`; default: `unknown`
- `onValueChange?: (value: number) => void`; default: `unknown`; event
- `helperText?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Notes written in the code (not proof of review):
> A slider for picking a number by dragging a handle along a track.
> 
> Uses the native `input[type=range]`, because the browser already handles the arrow, Home, End
> and PageUp/Down keys and `aria-valuenow` correctly.
> Building it by hand means re-implementing all of that, and something usually gets missed.
> 
> The number box beside it is **a second control for the same value**, so screen readers
> are shown it as one thing (the box is not `aria-hidden`; it shares the slider's label instead).

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"212a2d65986501efa780e2d1b8b11034b35712f0d6d7ac29089daf2807f0404c","cssHash":"da542604799594aef7db6d4296c03f03980c89f0275dc9742dd9fb764b9e18fb","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## StructuredList

Role: A list laid out in rows and columns, like a simple table.
Import: `import { StructuredList } from "@/components/StructuredList"`
Source: `src/components/StructuredList/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review StructuredList in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `selectable?: boolean`; default: `false`; Figma: Selectable
- `condensed?: boolean`; default: `false`; Figma: Condensed
- `headers?: string[]`; default: `[]`
- `rows?: StructuredRow[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (id: string) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface StructuredRow { id: string; cells: ReactNode[]; disabled?: boolean; }
````

Notes written in the code (not proof of review):
> A list laid out in rows and columns, like a simple table.
> 
> Lighter than DataTable, and meant for choosing **only one** row.
> When selectable, each row gets a real `radio` — with `aria-selected` alone, rows can't be picked with the keyboard.
> When not selectable, it still uses a table (instead of `dl`) rather than a meaningless grid with no `role="table"`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"11f2c03b1ebfec9adbc383fd2634e909762deff099dddeb8da5ca05d9ff2aae5","cssHash":"3e37e77b59716514f16b4a9cfbc9c29765f7b29c31edb1e52e21c4ffac29ce4b","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tabs

Role: A row of tabs that switches between panels of content.
Import: `import { Tabs } from "@/components/Tabs"`
Source: `src/components/Tabs/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: TabsVariant`; default: `"line"`; Figma: Variant
- `size?: TabsSize`; default: `"md"`; Figma: Size
- `orientation?: TabsOrientation`; default: `"horizontal"`; Figma: Orientation
- `items?: TabItem[]`; default: `[]`
- `defaultTab?: string`; default: `unknown`
- `onTabChange?: (id: string) => void`; default: `unknown`; event; Called with the tab's id when the selected tab changes. It isn't named onChange because that name belongs to the native DOM event.
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface TabItem { id: string; label: string; content: ReactNode; disabled?: boolean; icon?: ReactNode; }
export type TabsOrientation = "horizontal" | "vertical";
export type TabsSize = "sm" | "md";
export type TabsVariant = "line" | "contained" | "underline" | "pill";
````

Notes written in the code (not proof of review):
> A row of tabs that switches between panels of content.
> 
> Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
> into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
> The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).

Review scope: `[{"props":{"variant":"line","size":"md","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"contained","size":"md","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"underline","size":"md","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"pill","size":"md","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"line","size":"sm","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"contained","size":"sm","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"underline","size":"sm","orientation":"horizontal"},"states":["default","hover","active","focus"]},{"props":{"variant":"pill","size":"sm","orientation":"horizontal"},"states":["default","hover","active","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Line, Contained, Underline, Pill, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-05T14:45:22.421Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=229-2214"}}`
Versions: `{"codeHash":"5fa1ea61aa148374426021e17ad00acf6e5b680f298c6d2205d3d72a3fdc4e7d","cssHash":"fb055b0c9ba29f093c417f81492b28937c11dc14fc2df6711831cbae0fd14bad","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tag

Role: Category or filter label. If it can be removed (dismissible), a × button follows the text. Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.
Import: `import { Tag } from "@/components/Tag"`
Source: `src/components/Tag/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `tone?: TagTone`; default: `"neutral"`; Figma: Tone
- `size?: TagSize`; default: `"md"`; Figma: Size
- `dismissible?: boolean`; default: `false`; Figma: Dismissible — adds a remove button.
- `icon?: ReactNode`; default: `unknown`; Figma: Icon
- `onDismiss?: () => void`; default: `unknown`; event; Called when the remove button is pressed. After it is called, the tag removes itself.
- `dismissLabel?: string`; default: `unknown`; Accessible name of the remove button (what screen readers announce). Defaults to "Remove <text>".
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLSpanElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TagSize = "sm" | "md";
export type TagTone = "neutral" | "info" | "success" | "warning" | "danger";
````

Notes written in the code (not proof of review):
> Category or filter label. If it can be removed (dismissible), a × button follows the text.
> Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.

Review scope: `[{"props":{"tone":"neutral","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"info","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"success","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"warning","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"danger","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"neutral","size":"md","dismissible":true},"states":["default","hover","focus"]},{"props":{"tone":"neutral","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"info","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"success","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"warning","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"danger","size":"sm","dismissible":false},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Neutral, Info, Success, Warning, Danger, Dismissible, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-05T07:38:44.507Z","source":{"kind":"spec","ref":"components.baseline.json#Tag"}}`
Versions: `{"codeHash":"6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b","cssHash":"a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Text

Role: Single source for static text and native headings. Starter spec Text revision 2.
Import: `import { Text } from "@/components/Text"`
Source: `src/components/Text/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `children!: ReactNode`; default: `unknown`; The text to show. Give headings meaningful text.
- `as?: TextAs`; default: `"span"`; Meaning in the document (which HTML tag is used, such as a paragraph or a heading). Independent of the visual preset.
- `variant?: TextVariant`; default: `"body"`; An approved combination of typography tokens.
- `tone?: TextTone`; default: `"default"`; Semantic color of the text.
- `id?: string`; default: `unknown`
- `lang?: string`; default: `unknown`
- `dir?: "ltr" | "rtl" | "auto"`; default: `unknown`

Types:
````ts
export type TextAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TextTone = "default" | "secondary";
export type TextVariant = "body" | "body-sm" | "title" | "title-bold";
````

Notes written in the code (not proof of review):
> Single source for static text and native headings. Starter spec Text revision 2.

Review scope: `[{"props":{"as":"span","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"secondary","dir":"auto"},"states":["default","static"]},{"props":{"as":"h1","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"span","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"span","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"span","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"span","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"span","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"span","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"span","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"p","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"p","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"p","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"p","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"p","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"p","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h1","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h1","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h1","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h1","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h1","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h1","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h1","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h2","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h2","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h2","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h2","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h2","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"h2","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h2","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h2","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h3","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h3","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h3","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h3","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h3","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"h3","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h3","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h3","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h4","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h4","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h4","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h4","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h4","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"h4","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h4","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h4","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h5","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h5","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h5","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h5","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h5","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"h5","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h5","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h5","variant":"title-bold","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h6","variant":"body","tone":"default"},"states":["default","static"]},{"props":{"as":"h6","variant":"body","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h6","variant":"body-sm","tone":"default"},"states":["default","static"]},{"props":{"as":"h6","variant":"body-sm","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h6","variant":"title","tone":"default"},"states":["default","static"]},{"props":{"as":"h6","variant":"title","tone":"secondary"},"states":["default","static"]},{"props":{"as":"h6","variant":"title-bold","tone":"default"},"states":["default","static"]},{"props":{"as":"h6","variant":"title-bold","tone":"secondary"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, BodySmall, Title, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, KeyboardFlow; appearance:true; ","reviewedAt":"2026-12-06T00:24:23.301Z","source":{"kind":"spec","ref":"docs/plans/components/Text.md#revision-3"}}`
Versions: `{"codeHash":"b0e483370e75ae268f0298f3c389677cad5aaeba907cea7aaa950153e074ed85","cssHash":"0522cad7862b7771ce6e5d345d1af45b775ebaaac250d7400d4e24ff862767ab","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## TextInput

Role: Single-line text input — Figma "Inputs" 세트(208:2159) 기준.
Import: `import { TextInput } from "@/components/TextInput"`
Source: `src/components/TextInput/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `size?: TextInputSize`; default: `"md"`; Figma에는 사이즈 변형이 없다. sm/lg는 기존 상대 높이를 유지한다(계획 §8).
- `invalid?: boolean`; default: `false`; Figma: Status=Error
- `helperText?: string`; default: `unknown`
- `errorMessage?: string`; default: `unknown`; invalid일 때 helperText 대신 렌더되는 오류 행(Figma "Error message", 208:2060).
- `label?: string`; default: `unknown`
- `icon?: ReactNode`; default: `unknown`; 상자 안 오른쪽 16×16 trailing 슬롯(Figma Icon=on).
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "size">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TextInputSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Single-line text input — Figma "Inputs" 세트(208:2159) 기준.
> 
> 라벨은 테두리 상자 안쪽 상단에 있고, 상자가 1px(--color-border-strong) 테두리를 그린다.
> 포커스 시각은 상자 테두리가 2px --color-border-dark로 바뀌는 것 자체다(별도 ring 없음).
> Hover에는 시각 변화가 없다(Figma 사실). Filled는 "포커스 + 값 입력"으로 매핑되고
> Figma의 가짜 caret(imgLine2)은 구현하지 않는다(native caret 사용).
> 
> The ref points to the `<input>`, so form libraries (register) and focus() work as they are.
> `className` goes on the outer wrapper, which also holds the helper/error text.

Review scope: `[{"props":{"size":"md","invalid":false},"states":["default","focus"]},{"props":{"size":"md","invalid":true},"states":["default","focus"]},{"props":{"size":"md","invalid":false,"disabled":true},"states":["default","disabled"]},{"props":{"size":"sm","invalid":false},"states":["default","focus"]},{"props":{"size":"lg","invalid":false},"states":["default","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Default, Bare, NoLabelWithHelper, WithIcon, Invalid, InvalidWithHelperOnly, Typing, Disabled, Sm, Lg, Matrix, Matrix; appearance:true, keyboard:true, disabled:true; ","reviewedAt":"2026-11-30T12:32:56.342Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=208-2159&m=dev"}}`
Versions: `{"codeHash":"ba94df041b5778a916f2f5f6d0bb1e4d144b8fd2cbb4b6d6e6702f03b9a8fb7d","cssHash":"5c61274f86becd8ad3b714d476a41b3f6460ca4cd865863e8856d6e7a2d4f684","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Textarea

Role: Multi-line text input. The ref points to the `<textarea>`. `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).
Import: `import { Textarea } from "@/components/Textarea"`
Source: `src/components/Textarea/index.ts`
Status: starter; API: supported; Page use: full public API; Auto checks: not_run
Reason: Starter part, unchanged
Behavior/structure/API: starter; Visual: starter

### Public props (! = required, ? = optional)
- `size?: TextareaSize`; default: `"md"`; Figma: Size
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `helperText?: string`; default: `unknown`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `TextareaHTMLAttributes<HTMLTextAreaElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TextareaSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Multi-line text input. The ref points to the `<textarea>`.
> `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).

Review scope: `full public API and shipped states`
Review evidence: `{"source":{"kind":"starter","ref":"scripts/starter-catalog-baseline.json"}}`
Versions: `{"codeHash":"91301d80b2d0852fa2c45fd0ef289786dcc5ac3222bffceba4a8f54098b02941","cssHash":"819344f50c97e1eaba57920cb604c8fa45293b57e079bb14127f95d2d2df62f9","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Tile

Role: Tile — a surface that holds content. Each variant behaves differently.
Import: `import { Tile } from "@/components/Tile"`
Source: `src/components/Tile/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: TileVariant`; default: `"base"`; Figma: Variant
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `selected?: boolean`; default: `unknown`; Figma: Selected — whether a selectable tile is selected (controlled).
- `defaultSelected?: boolean`; default: `false`; Whether a selectable tile starts out selected (uncontrolled).
- `onSelectedChange?: (selected: boolean) => void`; default: `unknown`; event
- `href?: string`; default: `unknown`; Set this when a clickable tile goes to another page. If set, the tile is drawn as an `<a>` link.
- `details?: ReactNode`; default: `unknown`; Content shown when an expandable tile is opened.
- `defaultExpanded?: boolean`; default: `false`
- `property?: TileProperty`; default: `"house"`; Figma: Property Type icon set (234:3911) — which icon a `property` tile shows.
- `label?: string`; default: `unknown`; Label under the icon of a `property` tile. Defaults to the property name ("House", "Apartment", …).
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TileProperty = "house" | "apartment" | "guesthouse" | "hotel";
export type TileVariant = "base" | "clickable" | "selectable" | "expandable" | "property";
````

Notes written in the code (not proof of review):
> Tile — a surface that holds content. Each variant behaves differently.
> 
>   base        plain surface
>   clickable   the whole tile is one link/button (`<a>` if href is set, otherwise role=button)
>   selectable  role=checkbox — click to select; Space also toggles it
>   expandable  a title button (aria-expanded) opens the details
>   property    Figma "Property Type": role=checkbox like selectable (no checkmark),
>               renders its own icon + label from `property`/`label`; `children` is not rendered

Review scope: `[{"props":{"variant":"base","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"clickable","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"selectable","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"expandable","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"base","disabled":true,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","disabled"]},{"props":{"variant":"base","disabled":false,"defaultSelected":true,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"apartment"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"guesthouse"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":false,"defaultSelected":false,"defaultExpanded":false,"property":"hotel"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":false,"defaultSelected":true,"defaultExpanded":false,"property":"house"},"states":["default","hover","active","focus"]},{"props":{"variant":"property","disabled":true,"defaultSelected":false,"defaultExpanded":false,"property":"house"},"states":["default","disabled"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Base, Clickable, Selectable, Expandable, Disabled, Selected, Matrix, Matrix, Matrix, Matrix, Property, PropertyTypes, PropertyTypes, PropertyTypes, PropertyTypes, PropertySelected, PropertySelection, PropertyKeyboard, PropertyDisabled; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-05T19:49:04.999Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2853"}}`
Versions: `{"codeHash":"b22e0961c3b526ff2924155a6157386bd892642eb7f444abb16f6d9817aebbe4","cssHash":"0ceff88891085e6f5f96daab69b5c3de047cffa90938d9b963b4933b0b658fcd","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## TimePicker

Role: A field for entering a time.
Import: `import { TimePicker } from "@/components/TimePicker"`
Source: `src/components/TimePicker/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review TimePicker in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TimePickerSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `hour24?: boolean`; default: `false`; Whether to use the 24-hour clock. The default is the 12-hour clock with AM/PM.
- `value?: string`; default: `unknown`; "HH:MM" (always written in 24-hour time).
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `minuteStep?: number`; default: `5`; Gap between minute choices. With 5, the choices are 00·05·10…
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TimePickerSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A field for entering a time.
> 
> Hours and minutes are **each a separate `select`**. A free-text box would have to accept "9 o'clock",
> "09:00", "9 AM" and so on, so checking the input would never end; native selects are also much better on mobile.
> 
> The 12/24-hour format is shown on screen — if only "9:00" is visible, you can't tell whether it is AM or PM.
> The three boxes make up one value, so they are grouped with `fieldset`+`legend` and screen readers read the name only once.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"80e06abe08360521c78a331673155e933fac888ed6a3cb07d80fddf3ef31b08c","cssHash":"a1ce6889c7d97ffd68855973fe43ee8b95b5ce1a0a921f69db693867d4fd413a","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Toggle

Role: On/off switch.
Import: `import { Toggle } from "@/components/Toggle"`
Source: `src/components/Toggle/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `size?: ToggleSize`; default: `"md"`; Figma: Size
- `checked?: boolean`; default: `unknown`; Figma: Checked — controlled. If you pass it, you must update it yourself in onCheckedChange.
- `defaultChecked?: boolean`; default: `false`; Starting state when uncontrolled.
- `onCheckedChange?: (checked: boolean) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`; Text next to the switch. If omitted, children is used. If both are missing, give it an aria-label.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "defaultChecked">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type ToggleSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> On/off switch.
> 
> WAI-ARIA switch pattern — a `button[role=switch]` with `aria-checked`. The text sits inside the button, so it
> becomes the accessible name, and clicking the text also switches it. Use it only for settings that apply right away (use Checkbox if a form must be submitted).

Review scope: `[{"props":{"size":"sm","defaultChecked":false,"type":"button"},"states":["default","hover","focus"]},{"props":{"size":"md","defaultChecked":false,"type":"button"},"states":["default","hover","focus"]},{"props":{"size":"md","defaultChecked":true,"type":"button"},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Sm, Md, Checked, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-03T20:17:18.716Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-4190"}}`
Versions: `{"codeHash":"5fa3394c7e2a63ababe0d3283aa5c056f9876a6e1235fd46afc6dfad0b3f355c","cssHash":"cda8ee3060e6aec5678397d1529cb8c7e9c9804080a27fb36ebf5cac1b870c07","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## Toggletip

Role: A small help bubble that opens when you click an info button.
Import: `import { Toggletip } from "@/components/Toggletip"`
Source: `src/components/Toggletip/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `align?: ToggletipAlign`; default: `"bottom"`; Figma: Align
- `label?: string`; default: `unknown`; Name for the trigger button. The button shows only an icon, so it must have one.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ToggletipAlign = "top" | "bottom" | "left" | "right";
````

Notes written in the code (not proof of review):
> A small help bubble that opens when you click an info button.
> 
> Sits between Tooltip and Popover. It **opens on click** and can hold links, but unlike Popover it
> does not move focus inside — instead it reads the content aloud through `aria-live`.
> This is the toggletip approach WAI-ARIA recommends.

Review scope: `[{"props":{"align":"top"},"states":["default","hover","focus"]},{"props":{"align":"bottom"},"states":["default","hover","focus"]},{"props":{"align":"left"},"states":["default","hover","focus"]},{"props":{"align":"right"},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: Top, Bottom, Left, Right, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-03T20:17:50.381Z","source":{"kind":"spec","ref":"components.baseline.json#Toggletip"}}`
Versions: `{"codeHash":"fe9198a413e8265aa558f2639b3e02af894397e739a6aa5cad2dccf423ee6cd7","cssHash":"d0679a0b489a6b1d9032f3a0d8628ca74621174a798b2aa5bd601ac8a64e3fd7","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tooltip

Role: A card-style bubble with an arrow, body text, an optional title and a close button.
Import: `import { Tooltip } from "@/components/Tooltip"`
Source: `src/components/Tooltip/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `align?: TooltipAlign`; default: `"top"`; Figma: State — the direction the bubble arrow points.
- `title?: string`; default: `unknown`; Figma: Title — optional semibold heading above the body text.
- `color?: TooltipColor`; default: `"white"`; Figma: Color
- `label?: string`; default: `unknown`; The body text shown in the bubble.
- `onClose?: () => void`; default: `unknown`; event; Called when the close (clear) button is clicked; the card then hides.

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TooltipAlign = "top" | "bottom" | "left" | "right";
export type TooltipColor = "white" | "black";
````

Notes written in the code (not proof of review):
> A card-style bubble with an arrow, body text, an optional title and a close button.
> 
> Always visible; clicking the close (X) button hides the card and calls `onClose`.

Review scope: `[{"props":{"align":"top","color":"white"},"states":["default","focus"]},{"props":{"align":"top","color":"black"},"states":["default","focus"]},{"props":{"align":"bottom","color":"white"},"states":["default","focus"]},{"props":{"align":"bottom","color":"black"},"states":["default","focus"]},{"props":{"align":"left","color":"white"},"states":["default","focus"]},{"props":{"align":"left","color":"black"},"states":["default","focus"]},{"props":{"align":"right","color":"white"},"states":["default","focus"]},{"props":{"align":"right","color":"black"},"states":["default","focus"]}]`
Review evidence: `{"reviewer":"Fish","evidenceId":"Storybook: TopWhite, TopBlack, TopWithTitle, TopWithTitleBlack, CloseOnClick, CloseByKeyboard, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, keyboard:true; ","reviewedAt":"2026-12-03T19:20:43.524Z","source":{"kind":"figma","ref":"https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2931"}}`
Versions: `{"codeHash":"39e3a610fd93b094665ceb666b2973d7eb15984527221108554d4582489f965b","cssHash":"79e50c7d98101ee24133f47f437a6af2dd030eb7b475bd2d7e736b9e72df47fd","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`

## TreeView

Role: A list of items nested in folders that open and close.
Import: `import { TreeView } from "@/components/TreeView"`
Source: `src/components/TreeView/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: dependencyHash. The student must run pnpm ds:review TreeView in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TreeViewSize`; default: `"md"`; Figma: Size
- `multiselect?: boolean`; default: `false`; Figma: Multiselect
- `hideLabel?: boolean`; default: `false`; Figma: HideLabel
- `nodes?: TreeNode[]`; default: `[]`
- `label?: string`; default: `unknown`
- `defaultExpanded?: string[]`; default: `[]`
- `onNodeSelect?: (ids: string[]) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface TreeNode { id: string; label: string; children?: TreeNode[]; disabled?: boolean; }
export type TreeViewSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> A list of items nested in folders that open and close.
> 
> WAI-ARIA tree pattern. The arrow keys mean something different than in a list.
>   →  expands a collapsed branch; if it is already expanded, moves to its first child
>   ←  collapses an expanded branch; if it is already collapsed, moves to its parent
>   ↑↓ moves between visible items (children of collapsed branches are skipped)
> 
> One press of Tab moves into the whole tree (roving tabindex), and inside it the arrow keys move.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b7e4d4d42f11888ad7fdd69c8b6039988948c661ae19e67a39862b823711ed3d","cssHash":"dd1edf1ddf942ae54026d0b510206370ea4c88a1e5f3ab267cc037010920f5d5","dependencyHash":"0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2","tokensHash":"1ddaad81830d19a16ebc320bab65eed85e1724abf92a4c3889feb286380eba9c"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`
