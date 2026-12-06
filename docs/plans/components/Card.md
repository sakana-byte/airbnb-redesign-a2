---
kind: component
component: Card
revision: 6
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card 구현 계획 (revision 6)

> **Revision 6 (2026-12-06)** — Default Card(238:2494) 본문 행 구조를 facts 위치대로 수정(학생 요청, chat 2026-12-06, Q-14). **문제**: rev1 구현은 `.ds-card__body`를 `display:flex; justify-content:space-between`로 두고 자식을 `.ds-card__locdates`(위치·부제·날짜·가격 4행)와 `.ds-card__rating`(star+4.91) 2개로 나눴다. flex 기본 `align-items:stretch` 때문에 rating 그룹이 4행 높이 전체의 세로 중앙에 놓인다. **facts(238:2494)**: "Location / Dates" 블록과 "star / price" 블록은 **둘 다 top 303** — 즉 star 16+`4.91`은 이미지 아래 **첫 텍스트 행**에서 위치명과 같은 줄, 오른쪽 끝(left 255 + gap 4 + items-center, 카드 오른쪽 변에 flush)에 있다. 부제·날짜·가격이 그 아래 행들. **수정(구조·레이아웃만)**: DefaultCard JSX에서 rating을 `.ds-card__locdates` 뒤 형제에서 `.ds-card__info`의 첫 자식인 새 `.ds-card__title-row`(위치 + rating) 안으로 옮긴다. CSS는 default 전용 modifier `.ds-card__body--default { display:block }`(자식 1개가 카드 폭 전체를 차지해 rating이 오른쪽 끝까지 정렬)와 `.ds-card__title-row { display:flex; justify-content:space-between; align-items:center; gap: var(--spacing) }`만 추가. `align-items:center`는 facts의 "두 블록 같은 top + rating 그룹 items-center"를 그대로 옮긴 것이고, 위치명과 rating 값이 둘 다 14px(line-height 17)이라 같은 기준선으로 보인다. 간격 불변: 행 사이 4(`.ds-card__info` gap), 가격 위 8(`.ds-card__locdates` gap), 본문 margin-top 16 → 총 본문 높이 84, 카드 387 불변(facts와 일치). **범위는 default 변형만**(학생 선택, Q-14): discount·map·reservation·confirmation의 rating 위치와 `.ds-card__body` 공유 규칙(`justify-content:space-between`)은 그대로 둔다(discount가 같은 클래스를 쓰므로 base 규칙을 바꾸지 않고 modifier로만 덮는다). API·prop·색·토큰·asset·상태·stories contract 불변(prop 값과 개수 동일, DOM 순서만 변경) → 페이지 계획의 props/카피는 그대로이고 Card catalog 해시(code/css)만 바뀐다. 구현 후 학생이 `pnpm ds:review Card`로 재검토해야 페이지 검사가 다시 통과한다(page-flow BLOCKED_CATALOG).

> **Revision 5 (2026-12-06)** — `image` prop 의미 변경(Q-13): kit 페이지 시스템은 계획의 prop 값을 리터럴로 페이지 마크업과 구조 대조한다(`scripts/lib/page-flow.mjs` shape 검사) — 페이지가 `imageUrl(...)` 호출 결과를 prop으로 넘길 수 없고, 계획은 이름을 기록·페이지는 그대로 전달해야 한다. 따라서 `image`는 **my-assets 그림 이름(확장자 제외)** 을 받고, 컴포넌트가 내부에서 `imageUrl`로 주소를 해석한다(`@/assets/images` import 추가 — components → assets 의존, 기존 선례 없으나 kit 리터럴-prop 제약下 유일한 구조). 이름이 해석되지 않으면(그림 없음·모르는 이름) `<img>`를 렌더하지 않고 회색 placeholder(rev1) 유지 — "지어낸 그림 금지"와 일치. `imageAlt`는 불변. stories: SleepCardWithImage는 실제 asset 이름 `bedroom-image-1` 사용, play는 src === imageUrl("bedroom-image-1") 검증. Card.figma.tsx sleep 예시는 image="bedroom-image-1" 추가. rev4 계약(media 영역 img 렌더, cover/radius)은 유지 — prop 값의 의미(URL → 이름)와 해석 위치만 변경.

> **Revision 4 (2026-12-06)** — Sleep Card 사진 지원(학생 요청, chat 2026-12-06, Q-12): Detail 페이지 "Where you'll sleep"이 학생이 업로드한 침실 사진을 텍스트 위에 보여주는 Sleep Card 2장을 사용한다. 선택 prop 2개 추가: `image?: string`(이미지 주소)·`imageAlt?: string`(alt, 기본 ""). `image` 지정 시 `.ds-card__media--sleep` 안에 `<img src alt>` 렌더(width/height 100%, object-fit cover, radius 상속) — 미지정 시 기존 회색 placeholder(`--color-surface-image`) 불변(역호환). 범위는 sleep 변형만(나머지 5변형 불변). 또한 **revision 3 구현 완료**: revision 3은 frontmatter 승인 상태였으나 `Card.tsx`에 미반영(href 여전히 필수, 루트 여전히 `<a>`; stories만 갱신됨). 이번 revision에서 `href`를 실제로 선택으로 만들고, 생략 시 같은 클래스/testid의 비링크 `<div>` 루트(포커스 불가·내비게이션 없음)를 구현한다 — revision 3 계약 그대로. stories는 SleepCardWithImage(사진+비링크, play: img src/alt·루트 DIV) 1개 추가, 기존 stories 불변. Figma 사실·색·asset·상태·6변형 렌더는 그 외 전부 불변.

> **Revision 3 (2026-12-06)** — Non-link mode(학생 요청, chat 2026-12-06, Q-11): Detail 예약 패널이 Reservation Card 레이아웃을 **링크 없는 패널**로 사용한다(Reserve 바는 보이고, 내비게이션 없음). 최소 변경: `href`를 **선택**으로 변경. `href` 있음 → 루트 `<a href>` 불변(Q-02: tab stop 1개, `:focus-visible` 링, 브라우저 내비게이션). `href` 없음 → 같은 클래스/testid의 `<div>` 루트 — 포커스 불가(tabindex 없음), 내비게이션 없음, 내부 인터랙티브 요소 없음. 시각은 동일(`.ds-card`가 `display/color/text-decoration`을 스스로 설정 — anchor 기본 스타일에 의존하지 않음, Card.css 확인). Figma 사실·색·asset·상태·6변형 렌더·나머지 API는 전부 불변. 기존 소비자(Home 리스팅 Card, `href="/listing"`)는 영향 없음. stories는 비링크 Reservation 예시 1개 추가, Card.figma.tsx 예시는 href 선택 반영.

> **Revision 2 (2026-11-30)** — Catalog 오류 2건 수정. (1) TS2307: catalog이 Card.tsx를 별도 TS 프로그램으로 검사할 때 `src/vite-env.d.ts`가 포함되지 않아 `*.png` 모듈 선언(vite/client)이 없음 → Card.tsx 상단에 `/// <reference types="vite/client" />` 추가(동작 변화 없음). (2) unsupported_api: catalog props 파스너(`scripts/lib/catalog.mjs` collectProps)는 유니언 타입을 지원하지 않음 — 판별 유니언 `DefaultCardProps | SleepCardProps | …`는 파싱 불가(kit 제한). 유일한 지원 형태는 단일 객체 props: `cardType`은 필수 리터럴 유니언(catalog이 options로 추출), 변형별 prop은 전부 **선택**(string?). 런타임 동작·6변형·시각은 revision 1과 동일(렌더는 cardType으로 분기). 잃는 것: 변형별 필수 prop 누락에 대한 TS 컴파일 오류. 학생이 2026-11-30 대화에서 "Change the API" 선택(Q-10). Figma 사실·색·asset·상태 표는 revision 1 그대로(변경 없음).

## 1. 요청과 적용 규칙

- 요청한 작업: 기존 스타터 Card(범용 children 컨테이너)를 학생의 Airbnb UI Kit "Card" 세트(Figma 238:2378) 6개 변형 구조 카드로 교체("update the Card").
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / R01~R09, `docs/ai/work-card.md` v1.
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1.
- Figma 파일·노드·조회 시점·캐시 여부: Airbnb UI Kit (Community) `FtOv31ShHb3KoebpZOd56N`, part node `238:2378`, 2026-11-29 prompt-hook 사전 판독 + kit facts 파일(캐시 10분 이내, `pnpm ds:figma` 0 Figma calls). 근거: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-238-2378.md` 및 변형 파일 `-238-2379/-238-2383/-238-2420/-238-2461/-238-2517.tsx`. 6개 변형 전부 details read(미읽음 변형 없음).
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (token plan revision 4 적용 후 — semantic 24개, `--color-text-tertiary`·`--color-surface-image`·`--color-border-muted`·`--gradient-card-1`·`--shadow-elevation-03` 포함). 기존 코드: `src/components/Card/{Card.tsx,Card.css,Card.stories.tsx,Card.figma.tsx,index.ts}`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma 6변형 모두 숙소 리스팅/예약 정보 카드(238:2378 facts). Figma에 인터랙션 상태 없음 | 리스팅으로 이동하는 내비게이션 카드 | 확정: "Whole card is a link" (chosen in chat 2026-11-29) |
| 누를 수 있는 영역 | facts 변형 코드에 버튼/링크 요소 없음 | 카드 전체가 하나의 `<a href>` (revision 3: `href` 생략 시 비링크 `<div>` — Q-11) | 확정 (chosen in chat; Q-11 non-link mode chosen in chat 2026-12-06) |
| 클릭/선택/열림 동작 | Figma에 없음 | 브라우저 기본 내비게이션(href) | 확정 (chosen in chat) |
| 키보드·포커스 범위 | Figma에 focus 시안 없음 | 카드당 tab stop 1개, `:focus-visible` 링은 스타터 Card의 기존 패턴 유지(outline `--color-primary`) — 링크에 키보드 접근은 필수이고 학생이 "existing focus token" 사용을 포함해 선택함 | 확정 (chosen in chat) |
| disabled 동작 | Figma에 없음 | 링크는 disabled 없음 — 해당 없음(N/A) | 확정 (link 선택에 포함) |

Heart 아이콘(렌더되는 변형에서)과 Map Card의 좌상단 원형 아이콘("clear" 레이어): 학생이 "Decorative icon" 선택 — 정확히 Figma SVG로 렌더, `aria-hidden`, 클릭 동작 없음. Figma에 saved/pressed 시안이 없어 상태 시각을 만들지 않는다. (chosen in chat 2026-11-29)

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Card` (스타터 범용 surface, `children`만). 공개 import `@/components/Card`. 사용처: 없음 — `src/` grep 결과 CATALOG(생성 문서)와 자기 stories 외 참조 0건.
- 기존 props·stories 지원 범위: `CardProps extends HTMLAttributes<HTMLDivElement>`, `data-testid="ds-card"`, stories는 샘플 노드 0:5400 기준 생성 파일(ds-generated 마크).
- 기존 원본 수정이 필요한 이유: 학생 요청이 "update the Card"이고 API 교체(구조화 카드)를 직접 선택했다("Replace with structured Card", chosen in chat). 사용처가 없어 파괴적 변경 영향 없음.
- 변경할 파일: `Card.tsx`, `Card.css`, `Card.stories.tsx`(Button 선례: 승인된 계획으로 생성 stories 갱신), `Card.figma.tsx`(Code Connect example을 새 API/노드 238:2378로 갱신, Button.figma.tsx 선례), `index.ts`는 유지. 신규 asset 파일: `src/components/Card/assets/*.svg|png`(§7).
- 승인된 변경에서 영향받는 기존 사용처: 없음(소비자 0).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| gradient (238:2418) | 이 부품 자신의 안쪽 레이어(사전 분석 "Inner layers"로 판정) | — | Reservation Card | none — drawn inside this part from the Figma gradient token `--gradient-card-1` | confirmed |
| heart / star / ellipses / dot / lines / logo / medal / map-icon (assets) | Figma icon asset | — | §7 표 참조 | none — drawn inside this part from the Figma SVG | confirmed |

- Confirmed absence of nested instances and evidence: 6개 변형 facts 코드 전체를 읽었고, 다른 kit 컴포넌트(Button, Text, Icon, Badge 등)의 인스턴스는 없음. 사전 분석 "Inner layers of this part"도 gradient(238:2418) 하나만 자신 레이어로 판정. 라벨 텍스트는 kit Text를 쓰지 않고 이 부품의 `ds-card__*` 요소 + type 토큰으로 렌더(Figma 텍스트 스타일과 1:1 매핑, §6). 학생이 "Replace with structured Card"로 자기 완결형 카드를 선택함(chosen in chat).

## 5. Figma 상태·크기 전체 목록

모든 변형 base 상태만 존재(Figma에 hover/pressed/focus/disabled 시안 없음 — 6개 변형 전부 read 확인). 링크 상태는 CSS 의사 클래스로만: `:focus-visible` 링(§2), hover/active 시각 변화 없음(학생이 링크 선택지에서 시안 부재를 인지하고 선택).

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card · 303×387 | facts 기본 코드 | base + link focus | 카드 전체 | 기준: 이미지 303×287 r12, heart 24 우상단(263,16), 본문 top 303(margin-top 16) — **rev6 행 구조**: 1행 = 위치 14sb #222 좌측 + star 16·"4.91" 14r #222 우측(facts "star / price" 255,303 = 위치 행과 같은 top, 카드 오른쪽 끝에 flush, gap 4, items-center) / 2행 부제 14r text-tertiary / 3행 날짜 14r text-tertiary(행 간격 4) / 4행 price "$289"(14sb)+" night"(14r)(위 간격 8), ellipses 49×6 (127,273) | heart, star, ellipses | `cardType="default"` / `.ds-card--default` + `.ds-card__body--default`, `.ds-card__title-row` | 확정(rev6, Q-14) |
| 238:2379 Sleep Card · 319×268 | facts -238-2379.tsx | base + link focus | 카드 전체 | 이미지 319×212 r12, "Bedroom 2" 16px Medium(510→학생 결정 `--font-weight-medium` 500) #222 top 228, "2 single beds" 14r text-tertiary top 251. heart/star/ellipses 렌더 없음(facts 코드 기준). rev4: `image` 지정 시 학생 사진 렌더, 미지정 시 회색 placeholder(rev1) | 없음 | `cardType="sleep"` + rev4 `image`/`imageAlt` | 확정 |
| 238:2383 Reservation Card · 373×532 | facts -238-2383.tsx | base + link focus | 카드 전체 | 흰 카드 r12 border #DDD + shadow elevation-03(학생 결정). $500(22sb text-secondary)+취소선(line16 SVG) / $440(22sb text)+"night"(16r). star 4.99 · dot · "337 reviews"(14r text-tertiary). 날짜박스 2칸(각 162.5×56, border border-muted r-top-left 12, CHECK-IN/CHECKOUT 10sb + 값 14r text-tertiary), GUESTS 박스 325×56(rectangle2 SVG bg, 10sb+14r). gradient Reserve 바 325×51 r8(`--gradient-card-1`, "Reserve" 16r on-primary). "You won't be charged yet" 14r text-tertiary. line items 16r underline text("500 x 5 nights" $2,500 / "Long stay discount" -$300 success / "Cleaning fee" $200 / "Service fee" $0) 우측 값 16r, line17 구분선 325, "Total before taxes" 16sb $2,400 | star, dot, line16, line17, rectangle2 | `cardType="reservation"` | 확정 |
| 238:2420 Reservation Confirmation Card · 477×509 | facts -238-2420.tsx | base + link focus | 카드 전체 | 흰 카드 r12 border #DDD + shadow elevation-03(Figma 측정 0 6 16 rgba(0,0,0,.12) = 토큰 정확 일치). 이미지 124×106 r12(24,24) surface-image, "Entire cabin" 12r text-secondary, 제목 14r text(160,42), star 4.66 · "(110 reviews)" text-tertiary · dot · superhost medal(PNG 12×15)+"Superhost" 14r text-tertiary(중앙 160,113). line20 구분선 429 ×3(top 154, 220, 442), "Your booking is protected by" 14r text-tertiary + Airbnb logo SVG 67×14(218,178), "Price details" 22sb(24,244), line items 16r underline + 값 16r, "Total (USD)" 16sb / "$2,400" 16sb | star, dot, medal PNG, logo SVG, line20 | `cardType="confirmation"` | 확정 |
| 238:2461 Discount Card · 324×429 | facts -238-2461.tsx | base + link focus | 카드 전체 | Default 구조 + 이미지 324×308, "Superhost" 배지(흰 bg r4 px8 py4, 14sb text, 16,16), heart(284,16), info 4행(위치/부제/"1 queen bed"/"Oct 23 - 28"), price 행: $289 취소선(line16 37px SVG, text-tertiary 14sb) + "$289 night"(14sb/14r text) + dot + "$120 total"(14r text-tertiary), star 4.91 + "(484)" 14r text, ellipses(138,294) | heart, star, ellipses, dot, line16 | `cardType="discount"` | 확정 |
| 238:2517 Map Card · 327×289 | facts -238-2517.tsx | base + link focus | 카드 전체 | 전체 이미지 327×289 r12 surface-image + shadow elevation-03(학생 결정), ellipses(139,193), 흰 하단 패널 327×78 r-bottom 12(0,211), "Groveland, California" 14sb, "$289 night" 14sb/14r + dot + "Apr 17-22" 14r text-tertiary(16,227), star 4.91(263,227), heart(287,16), map 아이콘 24×24(16,16, decorative 학생 결정) | heart, star, ellipses, dot, group12 | `cardType="map"` | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 카드 루트 `<a>` 전체(단일 링크 = 단일 tab stop). 시안이 없으므로 스타터 Card.css의 기존 `:focus-visible` 패턴(outline thick `--color-primary`, offset thick)을 유지 — 학생이 링크 선택지에서 "existing focus token" 사용을 승인.
- Figma에 실제로 없는 상태·조합: hover/pressed/disabled/loading 시각 — 6개 변형 전부 base만 read 확인. 만들지 않는다.
- 미조회/실패/잘린 응답: 없음(6/6 details read). 추가 조회 불필요. SVG 원본 중 facts에 인라인되지 않은 것(§7)은 구현 시 `localhost:3845`에서 curl로 받아 경로를 그대로 복사(facts 파일 지시, Figma 앱 열려 있어야 함).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 이미지 placeholder 배경 (238:2495, 2380, 2460, 2518) | #B0B0B0 (Neutral 06) | neutral-06 | --color-surface-image | #B0B0B0 | 일치 (rev4 신규, 학생 확정) | — |
| 제목·가격·본문 텍스트 | #222222 (Shade 02) | shade-02 | --color-text | #222222 | 일치 | — |
| 3차 텍스트(부제·날짜·리뷰 수·notice) | #5E5E5E (Neutral 08) | neutral-08 | --color-text-tertiary | #5E5E5E | 일치 (rev4 신규, 학생 확정) | — |
| 취소선 $500 (238:2397) | #717171 (Neutral 07) | neutral-07 | --color-text-secondary | #717171 | 일치(값·역할 모두 보조 텍스트) | — |
| "Entire cabin" (238:2459) | #717171 | neutral-07 | --color-text-secondary | #717171 | 일치 | — |
| 카드 표면(Reservation/Confirmation bg, Map 하단 패널, Superhost 배지) | #FFFFFF (Shade 01) | shade-01 | --color-surface-raised | #FFFFFF | 일치 — 그림자와 함께 뜨는 표면 역할(tokens.md rev3 근거와 동일) | — |
| 카드 테두리 (238:2384, 2421) | #DDDDDD (Neutral 03) | neutral-03 | --color-border | #DDDDDD | 일치 | — |
| 날짜 박스 테두리 (238:2416, 2417) | #717171 (Neutral 07) | neutral-07 | --color-border-muted | #717171 | 일치 (rev4 신규, 학생 확정) | — |
| -$300 할인액 (238:2392) | #008A05 (Discounts) | discounts | --color-success | #008A05 | 일치 | — |
| "Reserve" 라벨 (I238:2418;72:1397) | #FFFFFF | shade-01 | --color-on-primary | #FFFFFF | 일치 — 브랜드 gradient 위 흰 라벨(Button rev3 on-primary 근거와 동일) | — |
| Reserve 바 fill (238:2418) | Figma gradient (Gradient 변환) | — | `background-image: var(--gradient-card-1)` | data-URI SVG radial gradient | 일치 — kit 변환 토큰 전용, 직접 재작성 금지 | — |
| 그림자 (Reservation/Map/Confirmation) | Confirmation 측정 0 6 16 rgba(0,0,0,.12)=Elevation 03; Reservation/Map 측정 0 6 8 rgba(0,0,0,.12) | — | --shadow-elevation-03 | 0px 6px 16px 0px #0000001F | Confirmation 정확 일치; Reservation/Map은 blur 8→16 차이 — 학생이 elevation-03 통일 선택(차이 고지 후, chosen in chat) | — |
| heart 아이콘 fill/stroke | fill #222222 fill-opacity 0.3, stroke white (facts 인라인 SVG) | — | SVG asset 내부 값 그대로 보존(CSS 아님) | 동일 | 일치 — asset 복사 | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 카드 표면(#FFF)은 컴포넌트 자신의 fill이고 페이지 배경이 아니다. 이미지 placeholder(#B0B0B0)는 실제 사진이 없는 Figma 시안의 회색 자리 — rev1 당시 사진 asset 없음, 학생 지정 image 항목 없음 → 회색 placeholder만 렌더(이미지 prop 만들지 않음). rev4: 학생이 sleep 변형에 한해 사진 지정을 요청(Q-12) → `image` prop으로 사진 렌더, placeholder 색·역할은 미지정 시 그대로 유지.
- 같은 값 후보 다수일 때 선택 근거: #FFFFFF는 bg/surface-raised/on-primary 중 역할로 구분(위 표). #717171은 텍스트면 text-secondary, 테두리면 border-muted(rev4).
- 신규 token: rev4에서 승인·적용 완료(text-tertiary, surface-image, border-muted). 추가 신규 없음.
- 토큰 생성 경로·검증 계획: `pnpm ds:apply-token-plan` 완료 → `pnpm ds:guard` G1(semantic/layout만 참조)으로 재검증.
- 타이포: Figma 텍스트 스타일 → `--font-type-*`/`--text-type-*`/`--font-weight-type-*`/`--tracking-type-*` 토큰(14r·14sb·16r·16r-underline·16sb·22sb·10sb·12r). Sleep Card "Bedroom 2"만 스타일 없는 Medium 510 → 학생 결정: size는 `--text-type-body-copy-16pt-regular`(16px), weight는 `--font-weight-medium`(500) (chosen in chat). `fontVariationSettings '"wdth" 100'`은 SF Pro 전용이라 시스템 fallback 환경에서 무의미 — 생략. line-height는 Figma `leading-normal` = CSS `normal`(Button.css 선례).
- 간격·크기: 전부 `calc(var(--spacing) * N)` 배수(필요 시 소수 배수, Button `* 3.5` 선례). 예: 303px = `calc(var(--spacing) * 75.75)`. radius 12/8/4 = `--radius-lg/md/sm`. border 1px = `--border-width-thin`.

## 7. 원본 아이콘·asset

모두 이 부품 안쪽 asset(`src/components/Card/assets/`), 전부 decorative `aria-hidden`. facts 인라인 SVG는 경로를 그대로 복사, 나머지 URL은 구현 시 Figma 앱이 열린 상태에서 curl 다운로드 후 path 그대로 복사(facts 지시). 회전·stroke 변경 없음.

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| heart | facts 인라인 SVG (f68c3df5…) | 24×24, fill #222222@30%, stroke white 2px, 회전 없음 | Default·Discount·Map (Sleep·Reservation·Confirmation에는 facts 코드상 없음) | Sleep, Reservation, Confirmation | 확정 |
| star (imgStar1) | 962426c6… (curl 필요) | 16×16 박스, 회전 없음 | Default·Reservation·Confirmation·Discount·Map | Sleep | 확정 |
| ellipses (imgGroup1) | bee15707… (curl 필요) | 49×6 | Default·Discount·Map | Sleep·Reservation·Confirmation | 확정 |
| dot (imgEllipse16) | 4a6bfa6b…(Reservation) / b3441974…(Confirmation·Discount·Map) — 해시 다름, 둘 다 받아 비교 | 2×2 | Reservation·Confirmation·Discount·Map | Default·Sleep | 확정 |
| strikethrough line16 | Reservation: facts 인라인(75493c86…, 57×2 stroke #717171 2px) / Discount: 35cc5e2c…(37px, curl) | 57×2 / 37×2 | Reservation($500), Discount($289) | 나머지 | 확정 |
| date-box bg (imgRectangle2) | 34c6ec9b… (curl 필요) | 325×56 | Reservation (GUESTS 박스) | 나머지 | 확정 |
| divider line17 | 25cd2d4f… (curl 필요) | 325×0(1px stroke) | Reservation (total 위 구분선) | 나머지 | 확정 |
| divider line20 | 2b5ddf53… (curl 필요) | 429×0(1px stroke) | Confirmation (구분선 ×3) | 나머지 | 확정 |
| Airbnb logo (img56683A2F…) | 77042ce2… (curl 필요) | 67×14 | Confirmation ("protected by" 옆) | 나머지 | 확정 |
| superhost medal (imgImage7, PNG) | d1b1939c… (curl 필요, PNG) | 16×16 박스 내 12×15 crop | Confirmation | 나머지 | 확정 |
| map icon (imgGroup12, "clear" 레이어) | fd9e4b42… (curl 필요) | 24×24 | Map 좌상단(16,16) — decorative(학생 확정) | 나머지 | 확정 |

## 8. 공개 API와 실제 기능

루트는 `<a className="ds-card ds-card--<type>" data-testid="ds-card" href={href}>` — **revision 3**: `href` 생략 시 같은 클래스/testid의 `<div>`(비링크 모드, Q-11). **revision 2**: `CardProps`는 단일 인터페이스 — `cardType`(필수 리터럴 유니언) 외 변형별 prop은 전부 선택(string?); `href`는 revision 3부터 **선택**. 근거: catalog props 파스너가 유니언 타입을 지원하지 않음(Q-10, kit 제한). 렌더는 `cardType`으로 분기하고 해당 변형의 prop만 읽으므로 런타임 동작은 revision 1과 동일. 내부 요소 클래스 `ds-card__*`. 클릭은 브라우저 기본 내비게이션(추가 콜백 없음, 학생 선택). 중첩 인터랙티브 요소 없음(heart·map icon decorative 확정). `CardLineItem`은 공개 타입으로 유지(`lineItems` 요소).

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `cardType` | Figma property "Card type" 6변형 | `"default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map"` (필수) | 변형 구조/크기 선택 | — | 확정(scope 질문) |
| `href` | 학생 선택 "Whole card is a link"(Q-02); revision 3 비링크 모드(Q-11) | string? (revision 3부터 **선택**) | 있음: 클릭 시 브라우저 내비게이션 / 없음: 내비게이션 없음, 루트 `<div>` | 있음: Tab focus 가능, Enter로 활성화(네이티브 anchor), disabled 없음 / 없음: 포커스 불가(tabindex 없음), 인터랙티브 자식 없음 | 확정 (Q-11 chosen in chat 2026-12-06) |
| `className` | 스타터 관례 유지 | string? | 루트에 병합 | — | 확정(기존 API 보존) |
| default: `location, subtitle, dates, price, unit, rating` | 238:2494 facts | string? (rev2: 선택) | `cardType="default"`일 때 §5 행의 텍스트로 렌더. **rev6**: `rating`(star+값)은 `location`과 같은 첫 행의 우측, `subtitle`·`dates`·`price`는 그 아래 행들 — prop 이름·개수·타입 불변, DOM 순서만 facts 위치로 수정 | — | 확정(구조=facts, rev2 Q-10; rev6 행 구조 Q-14) |
| sleep: `title, beds` | 238:2379 facts | string? (rev2: 선택) | "Bedroom 2"/"2 single beds" 자리 | — | 확정(rev2 Q-10) |
| sleep: `image, imageAlt` | 학생 요청 (Q-12, 2026-12-06); rev5 의미 변경 (Q-13) | string? (rev4: 선택); **`image` = my-assets 그림 이름(확장자 제외)**, 컴포넌트 내부에서 `imageUrl`로 해석; `imageAlt` 기본 "" | `image`가 주소로 해석되면 `.ds-card__media--sleep` 안에 `<img src alt>` 렌더(100%×100%, object-fit cover, radius 상속); 미지정 또는 해석 불가 이름 → 회색 placeholder(rev1) 불변 | — | 확정(Q-12 chosen in chat 2026-12-06; Q-13 chosen in chat 2026-12-06) |
| reservation: `originalPrice, price, unit, rating, reviews, checkIn, checkOut, checkInLabel, checkOutLabel, guests, guestsLabel, notice, lineItems, totalLabel, totalValue, reserveLabel` | 238:2383 facts | string? (rev2: 선택); `lineItems?: CardLineItem[]`, `CardLineItem = { label: string; value: string; tone?: "default" \| "success" }` (success = #008A05 할인행) | 가격 박스·날짜 박스·Reserve 바·명세·총계 렌더 | — | 확정(rev2 Q-10) |
| confirmation: `stayType, title, rating, reviews, superhostLabel, protectedText, priceDetailsLabel, lineItems, totalLabel, totalValue` | 238:2420 facts | string? (rev2: 선택); lineItems는 reservation과 같은 형태(tone 미사용) | 이미지·리뷰 행·로고·구분선·명세·총계 렌더 | — | 확정(rev2 Q-10) |
| discount: `badge, location, subtitle, beds, dates, originalPrice, price, unit, totalNote, rating, reviewCount` | 238:2461 facts | string? (rev2: 선택) | 배지·취소선 가격·dot·총액 노트 렌더 | — | 확정(rev2 Q-10) |
| map: `location, price, unit, dates, rating` | 238:2517 facts | string? (rev2: 선택) | 하단 흰 패널·가격·날짜 렌더 | — | 확정(rev2 Q-10) |

- "Reserve" 라벨 텍스트: gradient 인스턴스(238:2418) 내부 텍스트 → `reserveLabel: string` prop(reservation 전용)으로 노출. 확정(구조=facts).
- 스타터 `children`/기타 HTMLAttributes 상속은 제거 — 학생이 "Replace with structured Card"(구 API 제거 포함)를 선택, 소비자 0. 확정.
- revision 1의 변형별 인터페이스 6개(DefaultCardProps 등)는 단일 `CardProps`로 통합하며 삭제(공개 소비자 0, stories·figma.tsx는 전체 prop 전달이라 컴파일 유지). 확정(rev2 Q-10).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 범위 — 6변형 중 어디까지 | All 6 / Default only / Default+Sleep | All 6 types → A: 모든 변형 구현 (chosen in chat) | resolved |
| Q-02 | 카드 클릭 동작 — Figma에 인터랙션 시안 없음 | Static / Whole card is a link / Whole card is a button | Whole card is a link → A: `<a href>`, focus 링은 기존 focus 토큰 (chosen in chat) | resolved |
| Q-03 | heart 아이콘 상호작용 여부 | Decorative / Save button | Decorative → A: aria-hidden, 클릭 없음 (chosen in chat) | resolved |
| Q-04 | API 형태 — 스타터 범용 Card 교체 여부 | Replace with structured Card / Keep generic + new part | Replace → A: children API 제거, cardType 유니언 (chosen in chat) | resolved |
| Q-05 | 새 색 역할 3개 매핑(#5E5E5E, #B0B0B0 배경, #717171 테두리) | Use these roles / Change some | Use these roles → A: token plan rev4로 승인·적용 완료 (AI proposal, chosen in chat) | resolved |
| Q-06 | Sleep "Bedroom 2" weight 510 — 토큰 없음 | medium 500 / 16sb 590 / instructor | Starter medium 500 (chosen in chat) | resolved |
| Q-07 | Reservation·Map 그림자 blur 8px — 토큰 없음 | elevation-03(16px) 통일 / 그림자 제거 / instructor | --shadow-elevation-03 (chosen in chat) | resolved |
| Q-08 | Map Card "clear" 아이콘 성격 | Decorative / Close button | Decorative (chosen in chat) | resolved |
| Q-09 | token plan rev4 승인 | Approve revision 4 / Change something | Approve revision 4 → A: status approved + apply 완료 (chosen in chat) | resolved |
| Q-10 | Catalog 오류 수정 — 판별 유니언은 catalog 파스너가 지원 불가, 단일 객체 props(변형 prop 선택)로만 "API: supported" 가능 | Change the API / Keep the strict API | Change the API → A: rev2 단일 CardProps(변형 prop string?), TS2307은 vite/client 참조로 수정 (chosen in chat 2026-11-30) | resolved |
| Q-11 | 비링크 모드 — Detail 예약 패널이 Reservation Card 레이아웃을 링크 없이 사용해야 함(학생 요청 2026-12-06); Q-02 계약은 카드 전체 `<a href>`(href 필수)라 비링크 모드가 없음 | href를 선택으로(생략 시 div 루트) / 링크 전용 유지하고 다른 부품 사용 / instructor | href를 선택으로 → A: href 생략 = 같은 클래스/testid의 비인터랙티브 `<div>` 카드(포커스 불가·내비게이션 없음·시각 동일), href 있음은 불변, stories에 비링크 Reservation 예시 추가 (chosen in chat 2026-12-06). 승인 후 `Card.tsx` 미반영 — revision 4에서 구현 완료 | resolved |
| Q-12 | Sleep Card 사진 — Figma 238:2379는 이미지 319×212를 보여주지만 rev1은 회색 placeholder만 렌더(§6: 당시 사진 asset·학생 지정 없음); 학생 요청(2026-12-06): Detail "Where you'll sleep"에 업로드한 침실 사진을 텍스트 위에 표시, 카드마다 사진·이름·침대 정보만 보이는 display-only(비링크) | sleep 변형에 image/imageAlt prop 추가 / 회색 placeholder 유지 / instructor | image/imageAlt prop 추가 → A: `image` 지정 시 media 영역에 `<img>` 렌더(cover, radius 상속), `imageAlt` 기본 "", 미지정 시 placeholder 불변; 범위는 sleep 변형만; 같은 revision에서 미구현 rev3 비링크 모드(href 선택·div 루트)도 완료 (chosen in chat 2026-12-06) | resolved |
| Q-13 | image prop 의미 — rev4는 image를 이미지 주소(URL)로 정의했으나, kit 페이지 검사(page-flow.mjs shape)는 계획 prop 리터럴 값을 페이지 마크업과 구조 대조 → 페이지가 `imageUrl(...)` 호출 결과를 prop으로 넘기면 검사 실패; 계획은 이름을 기록하고 페이지는 리터럴로 전달해야 함 | image = my-assets 이름, 컴포넌트 내부 imageUrl 해석 / URL 의미 유지(페이지 사용 포기) / instructor | 컴포넌트 내부 해석 → A: `image`는 my-assets 그림 이름(확장자 제외), Card가 `@/assets/images`의 imageUrl로 해석; 해석 불가 이름 → placeholder(지어낸 그림 금지); stories는 실제 asset bedroom-image-1 사용; 페이지 계획은 이름을 그대로 전달 (chosen in chat 2026-12-06) | resolved |

| Q-14 | Default Card rating 위치 — 학생 요청(2026-12-06): "star 아이콘과 평점을 이미지 아래 첫 텍스트 행으로 함께 옮기고, 위치명은 좌측·평점은 같은 기준선 우측, 부제·날짜·가격은 아래 행들". facts 238:2494도 "Location / Dates"와 "star / price"를 둘 다 top 303에 두므로 요청=facts(구현이 어긋나 있었음). 이 부품은 공유 Card의 default 변형이라 모든 default Card 소비자(Home 리스팅 12장 + stories)에 영향 → 범위 확인 필요 | default(리스팅) 변형만 / default+discount 변형 | default 변형만 → A: star+rating을 첫 행 우측으로, 부제·날짜·가격은 아래 행; discount·map·reservation·confirmation의 rating 위치와 공유 `.ds-card__body` 규칙은 불변(discount는 facts상 rating이 하단) (chosen in chat 2026-12-06) | resolved |

모든 질문 해결 → `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 6변형이 facts의 크기·구조·카피 그대로, 흰 페이지 배경 | stories 6개(변형별)를 원본 치수 1:1로 렌더, iframe 스크린샷·computed style 대조 | Storybook + ai:verify 출력 |
| 모든 상태·크기 | base만 존재; hover 시각 변화 없음; `:focus-visible` 링만 | Playwright 실제 Tab으로 카드 포커스, 링 확인; 실제 pointer hover로 무변화 확인 | play 결과 |
| 아이콘과 노출 조건 | §7 표의 variant별 유무 일치(예: Sleep에 heart 없음) | DOM query(aria-hidden svg/img 개수·위치) + 스크린샷 대조 | ai:verify/stories |
| 링크 기능 | 루트가 `<a href>`, 카드 전체 클릭 가능, tab stop 1개 | play: `getByTestId("ds-card").tagName === "A"`, href 존재, Tab 1회 시 focus | play 결과 |
| 비링크 기능 (rev3) | `href` 생략 시 루트 `<div>`(`<a>` 아님), 포커스 불가, 내비게이션 없음; 시각은 링크 모드와 동일 | stories: ReservationCardStatic(href 없음) — play: `tagName === "DIV"`, 내부 `a, button, input, [tabindex]` 0개, Tab으로 카드에 포커스되지 않음 | play 결과 |
| Sleep 사진 (rev4/rev5) | `image`(my-assets 이름)가 주소로 해석되면 media 영역에 `<img>`(src === imageUrl(이름), alt 일치, cover, radius 상속); 미지정·해석 불가 이름 시 회색 placeholder 불변; sleep 외 변형 불변 | stories: SleepCardWithImage(image="bedroom-image-1" + href 없음) — play: img 존재·src === imageUrl("bedroom-image-1")·alt 일치·루트 DIV(비링크); 기존 SleepCard(링크·이미지 없음) 회귀 없음 | play 결과 |
| Default 본문 행 구조 (rev6) | facts 238:2494: star+`4.91`이 위치명과 **같은 첫 행**의 우측 끝(카드 오른쪽 변에 flush, 같은 기준선), 부제·날짜가 그 아래(간격 4), 가격이 마지막 행(위 간격 8); 카드 303×387·본문 top 303 불변; discount·map·reservation·confirmation 렌더 불변 | DefaultCard story에서 computed style/박스 측정: `.ds-card__rating`의 top ≈ `.ds-card__title`(location)의 top, rating 우측 끝 = 카드 우측 내변, `.ds-card__price`가 마지막 행; 4변형 회귀는 기존 stories 렌더로 확인 | ai:verify 출력 + Storybook 스크린샷 대조 |
| disabled / Tab / Focus | disabled 없음(링크), Tab 순서 카드 1개 | play에서 Tab focus assertion | play 결과 |
| Nested parts identity | 해당 없음(§4 confirmed absence) — kit 자식 `data-testid` 불필요 | DOM에 ds-card 외 kit testid 없음을 확인 | ai:verify |
| Nested part → composite callback | 해당 없음(중첩 인터랙티브 없음) | — | — |
| 공통 규칙 및 기존 사용처 | G1 semantic/layout 토큰만, px literal 없음(spacing 배수), className은 ds-* 만, 소비자 0이라 회귀 없음 | `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` | 명령 출력 |

필수 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조는 구분해 보고한다. 수행 전 검사를 통과로 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-12 (§9, 모두 chosen in chat).
- 승인한 revision: revision 1 (2026-11-29 chosen in chat) — 구현·검증·시각 검토("all good", 2026-11-30) 완료. revision 2 (2026-11-30, catalog 수정용 API 변경) 승인 완료. revision 3 (2026-12-06, 비링크 모드) 승인(frontmatter) — `Card.tsx` 구현은 미완료, revision 4에서 완료. revision 4 (2026-12-06, sleep 사진 지원 + rev3 구현 완료) 승인 + 학생 재검토 통과(2026-12-05T22:56Z, visual approved_scope). revision 5 (2026-12-06, image prop = my-assets 이름·컴포넌트 내부 해석) 승인 완료(frontmatter `status: approved`, rev5 상태에서 구현·검사 통과). revision 6 (2026-12-06, Default Card rating을 첫 텍스트 행 우측으로 이동) 승인 대기.
- 구현 전에 남은 조건: 학생의 "Approve revision 6" 선택. revision 6의 변경은 DefaultCard의 DOM 순서(rating을 `.ds-card__title-row` 안으로)와 default 전용 CSS 2-rule(`.ds-card__body--default`, `.ds-card__title-row`)뿐 — API·prop·색·토큰·asset·상태·나머지 5변형 렌더는 불변, 치수(303×387, 본문 top 303)와 간격(4/4/8/16)도 불변이라 새 측정값이 없다.
- 구현 후 조건: Card의 code/css 해시가 바뀌므로 (1) 학생이 VS Code 터미널에서 `pnpm ds:review Card`로 default 변형을 재검토(페이지 사용 승인)하고, (2) 그 뒤에야 페이지 계획(`docs/plans/pages/Airbnb.md`)의 Card catalog 해시를 새 값으로 갱신하는 페이지 계획 revision이 승인·재생성될 수 있다(그 전에는 `pnpm ai:check-page Home`이 BLOCKED_CATALOG). 페이지의 props·카피·구조는 바뀌지 않는다.
