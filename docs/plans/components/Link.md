---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2309
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Link (Figma "Links" 업데이트)

## 1. 요청과 적용 규칙

- 요청한 작업: 기존 starter 부품 Link 를 Figma "Links" 세트(노드 238:2309) 디자인으로 업데이트.
- 읽은 공통 규칙: `docs/ai/work-card.md`(v1) — 상세 규칙 `docs/ai-component-workflow.md` §§1-5, `docs/ai-design-system-spec.md` §§2-6,9, `.claude/rules/{design-tokens,component-work,sync-policy}.md`는 구현 시 해당 섹션만 참조.
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N · part node 238:2309 · prompt hook 사전 읽기 2026-11-30 06:56 · facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-238-2309.md` + 8개 변형 facts 파일 전부 읽음(캐시 신선).
- 대상 코드·토큰 기준 버전: `src/components/Link/{Link.tsx,Link.css,Link.stories.tsx,index.ts}`, `src/tokens/tokens.css`(현재 생성본), `components.baseline.json` Link 항목.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Links" 세트: 텍스트 링크. `<a>` 요소(기존 Link.tsx) | 다른 페이지/앵커로 이동하는 텍스트 링크. 실행 액션은 Button | 확정(기존 역할 유지) |
| 누를 수 있는 영역 | 텍스트(+아이콘) 전체가 `<a>` | 기존과 동일하게 `<a>` 전체 | 확정(기존 동작 유지) |
| 클릭/선택/열림 동작 | Figma에 동작 명세 없음 | 네이티브 `<a href>` 동작 유지 | 확정(기존 동작 유지) |
| 키보드·포커스 범위 | Focus 변형 4개: 링이 텍스트+아이콘을 감쌈(border+padding 2px, facts 238:2312/238:2319/238:2327/238:2331) | `:focus-visible` 링이 `<a>` 루트(텍스트+아이콘)를 감쌈. state prop 아님 | 확정 |
| disabled 동작 | Figma에 없음 | 기존 starter 동작 유지(href 제거 + aria-disabled) | 확정 — Q-04 답: 기존 기능 전부 유지(chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Link/`(starter, 생성기 마크가 있는 stories 포함). 공개 import: `import { Link } from "@/components/Link"`. 사용처: `src/docs/CATALOG.md` 문서 외 코드 사용처 없음(grep 확인 — 다른 컴포넌트/페이지에서 import 없음).
- 기존 props: `variant: "default" | "inline"`, `size: "sm" | "md"`, `disabled`, `external`, `className`, 네이티브 anchor attrs. 기존 CSS: color `--color-primary`, md=16px(`--text-body-1`), base=14px(`--text-body-2`), hover 시 밑줄+`--color-primary-hover`, active `--color-primary-active`, focus-visible outline `--color-primary`.
- 변경이 필요한 이유: Figma 디자인과 색/타이포/밑줄 규칙이 다름 — Figma: Subtle Link 텍스트 #222222(Shade 02), Legal Link #004CC4(Link), Small=12px Semibold(590) 밑줄 있음, Medium=14px Semibold(590) 밑줄 없음, Icon=On 은 Medium Subtle 에서 텍스트 뒤 16px 화살표(gap 4px), Focus 는 텍스트색 2px 링(padding 2px, radius 4px).
- 변경할 파일: `src/components/Link/Link.tsx`, `src/components/Link/Link.css`. Stories 는 생성기가 만든 파일이므로 직접 수정 대신 `pnpm ds:gen` 으로 재생성. `index.ts` 변경 없음.
- 영향받는 기존 사용처: 코드 사용처 없음(문서 CATALOG.md 의 API 표는 `pnpm ds:catalog` 재생성 대상).

## 4. Nested parts

요청 노드 아래에 외부 컴포넌트 인스턴스 없음:

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (없음) | — | — | — | none — "Keyboard arrow right" 는 컴포넌트 인스턴스가 아닌 frame + SVG asset 이므로 본 부품 안에서 Figma SVG 로 직접 그림 | confirmed |

- Confirmed absence of nested instances and evidence: 8개 변형 facts 파일을 전부 읽음. 238:2314/238:2319 의 "Keyboard arrow right" 는 `data-node-id`만 있는 frame(img SVG)이고 인스턴스 아님. 238:2319 의 "Content=text_icon_after, Size=large, Type=subtle link, State=default" frame 은 이 Links 세트 자신의 변형(내부 레이어)이므로 Nested parts 행을 만들지 않음(work-card §2).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2310 Default·Small·Subtle·Icon Off (33×14) | facts base code | 지속 상태(기본 렌더) | 텍스트 "Show" | 12px/590, #222222, underline | 없음 | `size="sm"` + 기본 variant | 확정 |
| 238:2325 Default·Medium·Subtle·Icon Off (83×17) | facts 238-2325.tsx | 지속 상태 | 텍스트 "Cleaning fee" | 14px/590, #222222, underline 없음 | 없음 | `size="md"` + 기본 variant | 확정 |
| 238:2314 Default·Medium·Subtle·Icon On (97×17) | facts 238-2314.tsx | 지속 상태 | 텍스트 "Show more" + 화살표 | flex gap 4px, items-center; 14px/590 #222222 | 있음(16×16, stroke #222222 1.333px) | `size="md"` + `icon` true | 확정 |
| 238:2329 Default·Small·Legal·Icon Off (100×14) | facts 238-2329.tsx | 지속 상태 | 텍스트 "Terms of Service" | 12px/590, #004CC4, underline | 없음 | `variant="legal"` + `size="sm"` | 확정(Q-01/Q-02) |
| 238:2312 Focus·Small·Subtle·Icon Off (37×18) | facts 238-2312.tsx | 이벤트(:focus-visible) | 루트 링 | border 1.5px #222222, radius 4px, padding 2px | 없음 | `.ds-link:focus-visible` | 확정(링 정규화 §6) |
| 238:2327 Focus·Medium·Subtle·Icon Off (90×21) | facts 238-2327.tsx | 이벤트(:focus-visible) | 루트 링 | border 2px #222222, radius 4px, padding 2px | 없음 | `.ds-link:focus-visible` | 확정 |
| 238:2319 Focus·Medium·Subtle·Icon On (101×21) | facts 238-2319.tsx | 이벤트(:focus-visible) | 루트 링(텍스트+아이콘 감쌈) | border 2px #222222, radius 4px, padding 2px; 안쪽 gap 4px 유지 | 있음 | `.ds-link:focus-visible` | 확정 |
| 238:2331 Focus·Small·Legal·Icon Off (104×18) | facts 238-2331.tsx | 이벤트(:focus-visible) | 루트 링 | border 2px #004CC4, radius 2px, padding 2px | 없음 | `variant="legal"` `:focus-visible` | 확정(Q-01/Q-02, 링 정규화 §6) |

- Focus 링이 감싸는 정확한 범위와 근거: 링은 텍스트(+아이콘) 전체를 감싸고 안쪽 여백 2px. 근거: Focus 변형 크기 = Default 크기 + 사방 2px+border, facts 코드에서 루트에 border+p-[2px].
- Figma 에 실제로 없는 상태·조합: Hover, Active/Pressed, Visited, Disabled 상태 없음. Legal Link 의 Medium 크기 없음, Icon=On 은 Medium·Subtle 조합만 있음(Small/Legal 에 Icon On 변형 없음). Legal+Icon, Small+Icon 조합은 세트에 존재하지 않음(전체 변형 목록 8개로 완전).
- 미조회/실패/잘린 응답: 없음 — 8개 변형 전부 facts 파일로 읽음.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Subtle Link 텍스트/아이콘 (Default+Focus) | #222222 alpha 1 / 변수 "Shade 02" | --color-shade-02 | --color-text (역할: 본문/링크 텍스트) | #222222 | 일치(값·역할 모두) | 없음 — 후보 3개(border-dark/surface-dark/text) 중 텍스트 역할로 --color-text 선택 |
| Legal Link 텍스트 (Default+Focus) | #004CC4 alpha 1 / 변수 "Link" | --color-link | --color-info (참조=--color-link) | #004CC4 | 확정(값·역할) — Q-02 답: --color-info 사용 | 없음 |
| Subtle Focus 링 border | #222222 / "Shade 02" | --color-shade-02 | 텍스트와 동일 토큰(--color-text) 또는 currentColor | #222222 | 일치 | 링 색=텍스트 색이므로 currentColor 로 구현 가능(단일 색, approved monochrome) |
| Legal Focus 링 border | #004CC4 / "Link" | --color-link | currentColor(텍스트=--color-info 를 따름) | #004CC4 | 확정 — Q-02 답 | 링 색은 텍스트 색과 항상 같으므로 currentColor 로 구현 |
| ring 두께 2px | border-2 (facts) | — | --border-width-thick (2px) | 2px | 일치 | Small Subtle 의 1.5px 는 토큰 없음 → 2px 로 정규화(AI 해석, 아래 근거) |
| ring 안쪽 여백 2px | p-[2px] (facts) | — | calc(var(--spacing) * 0.5) | 2px | 일치 | — |
| ring radius 4px | rounded-[4px] (facts) | — | --radius-sm (4px) | 4px | 일치 | Legal 의 2px radius 는 토큰 없음 → --radius-sm 로 정규화(AI 해석) |
| 아이콘 gap 4px | gap-[4px] (facts) | — | calc(var(--spacing) * 1) | 4px | 일치 | — |

- 컴포넌트 fill 과 Figma 부모 배경을 구분한 결과: 링크 자체 배경 fill 없음(투명). 부모 캔버스 배경은 Figma 에서 흰 배경이며 컴포넌트에 배경 토큰을 넣지 않음.
- 같은 값의 후보가 여러 개일 때 선택 근거: #222222 후보 3개 중 요소 역할이 텍스트이므로 --color-text. #004CC4 는 후보 1개(--color-info).
- Focus 링 정규화 근거(AI 해석): Figma 측정값이 변형마다 다름(Small Subtle 1.5px/radius 4px, Medium 2px/radius 4px, Legal 2px/radius 2px). 1.5px border 와 2px radius 는 토큰이 없고 리터럴 금지 규칙 때문에 표현 불가 → 전 변형 통일 2px(--border-width-thick) 링 + --radius-sm, offset 2px(calc spacing*0.5). 시각 차이는 0.5px/2px 수준.
- 신규 token: 불필요 — 기존 semantic/layout 토큰으로 모두 표현.
- 타이포(폰트 크기/두께):
  - Medium(14px/590): --font-type-body-copy-14pt-semibold, --text-type-body-copy-14pt-semibold(14px), --font-weight-type-body-copy-14pt-semibold(590) — 정확히 대응.
  - Small(12px/590): Figma 텍스트 스타일 "Body Copy/12pt Semibold Underlined"(12px, weight 590). 킷 토큰에는 12pt Regular(12px, weight 400)만 있음 → Q-03 답: 12px 크기 토큰(--text-type-body-copy-12pt-regular) + 기존 590 두께 토큰 조합으로 Figma 와 시각 일치(chosen in chat).
  - line-height: Figma lineHeight 100%(facts `leading-[normal]`) → `line-height: normal`(기존 --leading-normal 1.5 아님).
  - 폰트 패밀리: 토큰 --font-type-body-copy-14pt-semibold 가 "SF Pro", var(--font-sans) 폴백 포함 — 그대로 사용.
- 토큰 생성 경로·검증 계획: 새 토큰 없음. `pnpm ds:guard` G1(semantic/layout만 참조) 검증.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgKeyboardArrowRight (238:2314, 238:2319) | facts 파일 내 인라인 SVG: viewBox 0 0 16 16, path `M6 12L10 8L6 4`, stroke-linecap/linejoin round (원본 해시 URL localhost:3845/assets/3193e8b8…) | 16×16 · stroke #222222(=텍스트 색, currentColor 로 구현) · stroke-width 1.33333 · 회전 없음 | Icon=On + Medium + Subtle (Default, Focus) | 그 외 전부(Small, Legal, Icon=Off) | 확정 |

- SVG 구현: JSX 인라인, geometry/path/stroke-width/cap/join 원본 그대로, `stroke="currentColor"`(단일 색 #222222 = 텍스트 색이라 approved monochrome), `aria-hidden`, clip-path/빈 Vector 그룹 제외(렌더 결과 동일).

## 8. 공개 API 와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `size` | Figma Size 속성(Small/Medium) + 기존 API | "sm" \| "md", 기본 "md"(기존 유지) | sm=12px 밑줄, md=14px 밑줄 없음 | — | 확정(기존 이름 유지) |
| variant — Subtle Link | Figma Type=Subtle Link + 기존 `variant="default"` | 기존 "default" 유지 | #222222 텍스트(--color-text) | — | 확정(Q-01) |
| variant — Legal Link | Figma Type=Legal Link | `variant="legal"` 추가(enum: default \| inline \| legal) | #004CC4 텍스트(--color-info)+밑줄 | — | 확정 — Q-01 답: variant="legal"(chosen in chat) |
| `icon` | Figma Icon 속성(On/Off) + facts 코드 `icon?: boolean` | boolean, 기본 false | true 면 라벨 뒤에 화살표 SVG 렌더(gap 4px). Figma 근거 조합은 Medium·Subtle 뿐 — 다른 조합에서도 prop 은 동작하나 디자인 근거는 Medium·Subtle | 아이콘은 aria-hidden, 링크 텍스트가 접근성 이름 | 확정(prop 이름 `icon`) |
| `variant="inline"` | 기존 starter API(Figma 에 없음) | 유지 | 문장 중 링크, 항상 밑줄 | — | 확정 — Q-04 답: 전부 유지(chosen in chat) |
| `disabled` | 기존 starter API(Figma 에 없음) | 유지 | href 제거 + aria-disabled(기존 동작) | 포커스 링 없음(기존 유지) | 확정 — Q-04 답: 전부 유지(chosen in chat) |
| `external` | 기존 starter API(Figma 에 없음) | 유지 | target=_blank + rel + 새 창 안내(기존 동작) | — | 확정 — Q-04 답: 전부 유지(chosen in chat) |
| hover/active | Figma 에 상태 없음 | hover: 밑줄만 추가, 색 변화 없음 | 색은 variant 텍스트 토큰 유지(--color-text / --color-info). 기존 hover/active primary 색 변화 제거 | — | 확정 — Q-04 답: hover 는 밑줄만(chosen in chat) |
| `href`/네이티브 anchor attrs | 기존 API | 유지 | 네이티브 `<a>` 동작 | Tab 으로 포커스, Enter 로 이동(네이티브) | 확정 |

## 9. Q&A 와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Legal Link(Type) 를 공개 API 에 어떻게 노출하나 — Figma Type 속성(Single Choice) 존재, 기존 variant enum(default/inline) 과 충돌 없음 | A: 기존 `variant` 에 `"legal"` 값 추가(default=Subtle, legal=Legal, inline 유지) / B: 별도 `type="subtle"\|"legal"` prop 추가 | Q: Legal Link 를 API 에 어떻게 노출? → A: 기존 variant 에 "legal" 값 추가 (chosen in chat) | resolved |
| Q-02 | #004CC4(변수 "Link") 의 semantic 역할 — 값이 같은 토큰은 --color-info 유일 | A: --color-info 사용(링은 currentColor) / B: legal 링크 색 확정 보류 — Legal Link 자체를 이번 범위에서 제외 | Q: legal 링크 텍스트/링에 --color-info 사용? → A: --color-info 사용, 링은 currentColor (chosen in chat) | resolved |
| Q-03 | Small 12px 텍스트 두께 — Figma 는 590(Semibold)인데 킷에 12pt Semibold 토큰 없음(12pt Regular=400만 있음) | A: 12px 크기 토큰 + 기존 590 두께 토큰 조합(Figma 와 시각 일치) / B: 12pt Regular 토큰 그대로(400, Figma 보다 가늘게 렌더) | Q: Small 12px 텍스트 두께 토큰 조합은? → A: 12px 크기 토큰 + 기존 590 두께 토큰 조합 (chosen in chat) | resolved |
| Q-04 | Figma 에 없는 기존 기능(`inline`, `disabled`, `external`, hover 색 변화) 처리 | A: 전부 유지, hover 는 밑줄만(색은 새 텍스트 토큰 유지) / B: 전부 유지, hover 색 변화도 기존 primary-hover 토큰으로 유지 | Q: Figma 에 없는 기존 기능 처리는? → A: 전부 유지, hover 는 밑줄만 (chosen in chat) | resolved |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0` 을 기록한다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 링크 배경 투명, 흰 캔버스에서 #222222/#004CC4 텍스트 | 실제 iframe 렌더 + computed style | |
| 모든 상태·크기 | 8개 변형: sm/md × subtle/legal × icon on/off, focus 링 | Storybook Matrix 스토리 원본 대조 + Playwright 실제 Tab 포커스 | |
| 타이포 | md=14px/590 밑줄없음, sm=12px/밑줄(Q-03 두께) | computed style(font-size/weight/decoration) | |
| 아이콘과 노출 조건 | icon=true 일 때만 16×16 화살표, gap 4px, stroke currentColor | DOM + 스크린샷 대조 | |
| 클릭 기능 | `<a href>` 네이티브 이동 | 실제 이벤트 확인(play) | |
| disabled / Tab / Focus | disabled 시 href 없음·클릭 불가, Tab 시 링(텍스트색 2px, offset 2px) | 실제 키보드·콜백 확인(play) | |
| 공통 규칙 및 기존 사용처 | G1(semantic 토큰만), 타입 오류 없음, 회귀 없음 | `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. Stories 는 구현 후 `pnpm ds:gen` 으로 재생성(생성기가 만든 파일 직접 수정 금지). 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-04 모두 채팅에서 답변됨(variant="legal" / --color-info / 12px+590 토큰 조합 / 기존 기능 유지·hover 밑줄만).
- 승인한 revision: (없음 — 승인 대기)
- 구현 전에 남은 조건: 사용자의 "Approve revision 1" 선택.
