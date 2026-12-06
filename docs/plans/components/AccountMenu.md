---
kind: component
component: AccountMenu
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=237-2184
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — AccountMenu (Figma "Drop down / Open")

## 1. 요청과 적용 규칙

- 요청한 작업: Figma 노드 237:2184 "Drop down / Open"(계정 메뉴 패널)만 구현하고, 기존 Navigation의 아바타 버튼에서 열리게 한다.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 (§1 증거, §2 계획·승인, §3 토큰, §4 컴포넌트, §6 검증). 계획 템플릿 `docs/templates/component-plan.md`.
- 읽은 스펙: facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-237-2184.md` (프롬프트 훅이 지정한 파일; ctx-*.json·.ds/*.json·다른 부품 계획 미열람). 기존 코드: `src/components/Navigation/{Navigation.tsx,Navigation.css}`, `src/components/Dropdown/Dropdown.tsx`(역할 확인용), `src/components/OverflowMenu/OverflowMenu.tsx`(행동 채택용), `src/tokens/tokens.css`.
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N · 237:2184 (Drop down / Open, 243×254) · 2026-11-30 훅 사전 읽기(10분 내 캐시) · 변형 1개 전체 읽기 완료(details read).
- 대상 코드·토큰 기준 버전: 이번 세션에서 `pnpm ds:figma "<237-2184 링크>"` 실행 완료 — Added: Elevation 01(`--shadow-elevation-01: 0px 4px 18px 0px #0000002B`), Changed: none, Kept: 29. Figma 호출 0회(캐시 사용).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | facts: 흰 패널 243×254, 메뉴 항목 5개 텍스트, 구분선 1개. Figma 이름 "Drop down / Open"은 기존 부품과 정확 일치 없음(사전 분석 Name check). 기존 `Dropdown`은 값 선택 콤보박스(소스 주석 확인)로 역할이 다름 | 새 부품 `AccountMenu` — Navigation 아바타 버튼에서 열리는 계정 메뉴 패널 | 확정: AccountMenu (Q-01, chosen in chat) |
| 누를 수 있는 영역 | facts: 텍스트 5개(Sign up 24,24 / Log in 24,66 / Host your home 24,131 / Host an experience 24,172 / Help 24,213) | 5개 항목 각각이 독립 `<button role="menuitem">`, 패널 폭 전체(243px)가 클릭 영역 | 확정 (Q-03, chosen in chat) |
| 클릭/선택/열림 동작 | Figma에 동작 시안 없음(사전 분석: "Do not decide … what a click does … from the picture alone") | 항목 클릭 → `onSelect(itemId)` 1회 호출 후 메뉴 닫힘(Navigation 내부). 아바타 버튼 클릭 → 토글. Navigation 밖 mousedown → 닫힘(OverflowMenu 채택 패턴) | 확정 (Q-03·Q-04, chosen in chat) |
| 키보드·포커스 범위 | Figma에 없음. 스타터 `OverflowMenu`가 WAI-ARIA menu 패턴 채택 중(소스 확인) | OverflowMenu 패턴 채택: 아바타 버튼에서 ArrowDown/Enter/Space → 열리고 첫 항목 포커스, ArrowUp → 마지막 항목; 메뉴 내 화살표로 이동(menuitem tabIndex=-1, Tab 순환 없음); Escape → 닫고 아바타 버튼으로 포커스 복귀; 항목 선택 후에도 포커스 복귀. 트리거에 `aria-haspopup="menu"`·`aria-expanded` | 확정 (Q-04, chosen in chat) |
| disabled 동작 | Figma에 disabled 항목·상태 없음 | disabled prop/시각을 만들지 않는다(발명 금지). native button 기본만 | 확정 (Q-03·Q-04 답변에 포함, 시안 없음 기록) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음. `Dropdown`(콤보박스)·`OverflowMenu`(삼점 메뉴, 자체 트리거 포함)는 역할/구조가 다르고 수정하지 않는다. 공개 import: `src/components/<Name>/index.ts` 패턴. 사용처: Navigation stories 외 기존 소비자 없음(grep 기준 Navigation은 독립 부품).
- 기존 props·stories에서 확인한 지원 범위: `Navigation`은 `type="main"` 에 계정 버튼(`.ds-navigation__account-button`, `onAccountClick`)이 있고 "메뉴는 열지 않는다"가 기존 계약(소스 주석). `stays`·`expanded` 타입에는 아바타 버튼이 없다.
- 기존 원본 수정 또는 새 부품이 필요한 이유: 메뉴 패널은 새 부품(AccountMenu). 사용자 요청대로 Navigation 아바타 버튼에서 열려야 하므로 Navigation 수정 필요 — 공유 부품 변경이므로 Q-04로 범위 확정함(chosen in chat).
- 변경할 파일:
  - 새: `src/components/AccountMenu/AccountMenu.tsx`, `AccountMenu.css`, `AccountMenu.stories.tsx`, `index.ts`
  - 수정: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx` (main 타입만; 기존 props·콜백·시각 유지)
- 승인된 변경에서 영향받는 기존 사용처: Navigation main 타입 소비자 — 아바타 버튼 클릭 시 이제 메뉴가 열린다(요청된 동작). `onAccountClick`은 계속 그대로 호출된다. `stays`·`expanded` 타입은 변화 없음. Navigation의 나머지 4개 클릭 대상·시각·API 불변.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | AccountMenu { onSelect } — Navigation(main)이 아바타 버튼 아래에 렌더하는 새 kit 부품(Figma 인스턴스 아님; 학생 확정 Q-05, chosen in chat) | confirmed |
| — | — | — | 237:2184 | none — 구분선(Line 10)은 Figma SVG 원본을 이 부품 안에서 인라인으로 그림(학생 확정 Q-06, chosen in chat) | confirmed |

- Confirmed absence of nested instances and evidence: facts 파일 구조에 237:2184 아래는 텍스트 레이어 5개(237:2178~2182), 흰 배경 rect(237:2177), Line 10 SVG 컨테이너(237:2183)뿐이고 Figma 인스턴스(data-instance) 없음. 사전 분석 "Source assets read"도 imgLine10 하나만 목록.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 237:2184 Drop down / Open · 243×254 | facts 파일(훅 사전 읽기, details read) | Navigation 아바타 버튼 클릭 시 열림(지속 상태=열림) | 패널 전체 | base(유일 변형) | Line 10 구분선 SVG(243×1, stroke #DDDDDD, top 107) | `AccountMenu` 기본 렌더 = 열림 상태. 패널: bg 흰색, r16, shadow `--shadow-elevation-01`. 항목 버튼: Sign up 높이 42(top 24), Log in 41(top 66), 구분선 1px(top 107), 간격 23, Host your home 41(top 131), Host an experience 41(top 172), Help 41(top 213,下端 254=패널 바닥). 텍스트 좌표 left 24. 치수는 `calc(var(--spacing) * N)` 배수(243=*60.75, 24=*6, 42=*10.5, 41=*10.25, 23=*5.75; Card·Navigation 선례) | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 발명된 링 없음 — 브라우저 기본 `:focus-visible` 링이 각 menuitem 버튼(항목 행 전체)에만. Navigation 기존 계약("브라우저 기본 focus-visible 링만 사용, 발명된 링 없음")과 동일 선례.
- Figma에 실제로 없는 상태·조합: hover/active/disabled/closed 시각 변형 없음(변형은 Open 1개뿐, facts Variants 확인). → hover·active 시각을 invent하지 않는다(Navigation Q-07 선례). closed = 컴포넌트를 렌더하지 않음.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음 — 유일 변형 전체 읽기 완료. 부모 캔버스 배경은 facts에 없음; 패널 자체는 불투명 흰색(bg-white rect 237:2177)이라 부모 배경이 부품 색에 영향 없음(그림자 감상용 스토리 배경만 필요, §6).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 패널 배경 | #FFFFFF (bg rect 237:2177) / Shade 01 | `--color-shade-01` | `--color-surface-raised` (떠 있는 패널 표면) | #FFFFFF | 일치 | — |
| 항목 텍스트·(아이콘 없음) | #222222 / Shade 02 | `--color-shade-02` | `--color-text` (본문 텍스트 역할) | #222222 | 일치 — 사전 분석이 같은 값 후보 3개(border-dark/surface-dark/text)를 제시; 역할이 텍스트이므로 `--color-text` 선택 | — |
| 구분선 stroke | #DDDDDD (Line 10 SVG) / Neutral 03 | `--color-neutral-03` | `--color-border` (구분선 역할; tokens.css human 1.00) | #DDDDDD | 일치 | — |
| 패널 그림자 | Elevation 01: DROP_SHADOW #0000002B, offset (0,4), radius 18, spread 0 | — | `--shadow-elevation-01` (이번 세션 ds:figma import로 추가됨) | 0px 4px 18px 0px #0000002B | 정확 일치 | — |
| 패널 corner radius | 16px (rounded-[16px], 237:2177) | — | radius 토큰 없음(`--radius-lg`=12px) | `border-radius: calc(var(--spacing) * 4)` = 정확히 16px | 값 정확(근사 아님) | 학생 결정 Q-02 (chosen in chat) — 토큰 근사(radius-lg 12px) 대신 spacing 배수로 정확한 16px 표현(Card·Navigation의 측정치 spacing 배수 선례) |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 패널 rect는 불투명 #FFFFFF(alpha 없음); 부모 캔버스 배경은 facts에 없고 부품 색·alpha에 영향 없음. 스토리는 그림자가 보이도록 Storybook 기본(밝은) 배경에서 렌더 — 부품 CSS가 아니라 스토리 데코 영역.
- 같은 값의 후보가 여러 개일 때 선택 근거: #222222 후보 3개 중 역할(텍스트) 기준으로 `--color-text`; #FFFFFF는 표면 역할로 `--color-surface-raised`(=`--color-shade-01`, #FFFFFF 정확). #DDDDDD는 `--color-border`(=`--color-neutral-03`) 정확.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: `--shadow-elevation-01` — 이번 노드의 Elevation 01 효과; 기존 `--shadow-elevation-03`(0 6 16 #0000001F)은 값이 달라 근사 금지 규칙상 사용 불가. `pnpm ds:figma`가 정확한 값으로 생성 완료(직접 .ds 편집 없음).
- 토큰 생성 경로·검증 계획: ds:figma import(실행 완료) → tokens.css 재성성 완료 → CSS는 semantic/layout 토큰만 참조(G1), `pnpm ds:guard`로 검증.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgLine10 / 237:2183(Line 10) | facts §Icons 인라인 SVG: `<line y1="0.5" x2="243" y2="0.5" stroke="#DDDDDD"/>`, viewBox 0 0 243 1 | 243×1, stroke #DDDDDD(=`--color-border`), stroke-width 1(기본), 회전 없음 | 237:2184 Open(유일 변형) — Log in과 Host your home 사이(top 107) | 다른 상태 없음(변형이 1개뿐) | 확정 — 기하 그대로 인라인 SVG JSX; 단색이므로 `stroke="currentColor"` + CSS `color: var(--color-border)`(승인된 단색 currentColor 규칙). img src 문자열 금지 준수 |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `AccountMenu.onSelect?: (itemId) => void` | Q-03 (chosen in chat) | itemId: `"sign-up" \| "log-in" \| "host-home" \| "host-experience" \| "help"` (Figma 텍스트 5개, 237:2178~2182) | 해당 항목 button 클릭 시 그 id로 1회 호출 | 각 항목은 native `<button type="button" role="menuitem">`; disabled 없음(시안 없음) | 확정 |
| `AccountMenu.className?: string` | kit 관례(Navigation 등) | string, 선택 | 루트 클래스에 합성 | — | 확정(관례) |
| AccountMenu 루트/항목 ARIA | OverflowMenu 채택 패턴 | — | 루트 `role="menu"` `aria-label="Account"`, `data-testid="ds-account-menu"`; 항목 `role="menuitem"` tabIndex=-1; "Sign up"만 14pt Semibold(237:2178), 나머지 14pt Regular | 화살표 키 포커스 이동은 메뉴를 여는 쪽(Navigation)과 메뉴 내부 keydown에서 처리 | 확정 (Q-04) |
| `Navigation.onAccountMenuItemSelect?: (itemId) => void` | Q-04 (chosen in chat) | 위 union, 선택 | 메뉴 항목 선택 시 전달 호출 → 메뉴 닫힘 → 아바타 버튼으로 포커스 복귀 | Escape/밖 클릭 닫힘, 포커스 복귀 | 확정 |
| Navigation 아바타 버튼(기존) | 기존 소스 + Q-04 | `type="main"`에서만 | 클릭 → `onAccountClick`(기존, 유지) 호출 + 메뉴 토글; `aria-haspopup="menu"`, `aria-expanded` 추가 | ArrowDown/Enter/Space 열기+첫 항목, ArrowUp 열기+마지막 항목(OverflowMenu 패턴) | 확정 |
| Navigation 기존 props 5개 | 기존 공개 API | 불변 | 불변(회귀 없음) | 불변 | 확정(보존 규칙) |

- 메뉴 위치: `.ds-navigation__login` 영역 기준 absolute — 아바타 버튼 아래, 오른쪽 정렬(패널 243px). 패널은 Navigation CSS가 아니라 AccountMenu 자기 클래스로 그리고, 위치 래퍼(`ds-navigation__account-menu`, Navigation 소유)만 Navigation CSS에 둔다(자식 `.ds-*` 부모 셀렉터 금지 준수).
- 계정 메뉴 상태는 Navigation 내부 state(`menuOpen`) — main 타입에서만 렌더.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름 — Figma "Drop down / Open"이 기존 부품과 정확 일치 없고, 기존 `Dropdown`은 콤보박스로 역할이 다름(사전 분석 Name check) | AccountMenu(새 부품, 역할 반영) / DropdownMenu(새 부품) / 기존 Dropdown 확장(공유 부품 변경) | AccountMenu (chosen in chat) | resolved |
| Q-02 | 패널 radius 16px — 토큰 없음(`--radius-lg`=12px), 근사 금지 | `calc(var(--spacing)*4)` 정확 16px(spacing 배수 선례) / `--radius-lg` 12px(차이 고지) / radius 생략 | Exact 16px via spacing (chosen in chat) | resolved |
| Q-03 | 항목 클릭 동작 — Figma에 동작 시안 없음 | 고정 5개 항목+콜백(클릭 시 onSelect, 닫힘) / items prop(소비자 정의) / 정적 텍스트(행동 없음=규칙 위반) | Fixed items + callbacks (chosen in chat) | resolved |
| Q-04 | Navigation 연결 — 공유 부품 변경, 소비자 영향 | Navigation 내부 토글(아바타 버튼 aria-haspopup/expanded, Escape·밖 클릭 닫힘, onAccountClick 유지, main만) / 제어 props(accountMenuOpen+onAccountMenuOpenChange) / Navigation 불변(스토리에만 데모) | Navigation toggles it (chosen in chat) | resolved |
| Q-05 | Nested parts 행 1 확정 — Navigation(main)이 새 kit 부품 AccountMenu { onSelect }를 아바타 버튼 아래에 렌더(Figma 인스턴스 아님, Q-04 배선의 확정) | Confirm(실제 AccountMenu 부품 렌더, 자기 data-testid 포함) / Change it | Confirm (chosen in chat) | resolved |
| Q-06 | Nested parts 행 2 확정 — 구분선(Line 10, 243×1 #DDDDDD)은 kit 부품 없음 → "none — drawn inside this part from the Figma SVG"(인라인, stroke currentColor→--color-border, 기하 보존) | Confirm / Change it | Confirm (chosen in chat) | resolved |

- Q: hover/focus 시각 → A: Figma에 변형 없음 확인(§5) — hover·active 시각 invent 금지, 브라우저 기본 focus-visible만 (계획 사실로 기록, 질문 아님).
- 모든 필요 질문 해결 → `open_questions: 0`. 답은 §2·§5·§6·§8 표에 반영済み.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 패널 243×254, 불투명 흰 bg, r16, shadow 0 4 18 rgba(0,0,0,0.17); 스토리 배경은 밝은 기본(그림자 가시) | 실제 iframe 렌더 + computed style(background-color #FFFFFF, border-radius 16px, box-shadow) | ai:verify 결과 |
| 모든 상태·크기 | 유일 상태 Open(§5); 항목 텍스트 좌표 left 24 / tops 24·66·131·172·213, 구분선 top 107 243×1 #DDDDDD; Sign up만 Semibold(590) 나머지 Regular(400) 14px #222222 | facts 측정값 대조(computed style·DOM 오프셋), 원본 코드(§5 base variant)와 구조 대조 | ai:check/ai:verify + 스크린샷 검토 |
| 아이콘과 노출 조건 | Line 10 구분선 SVG 항상 표시(Open), 기하 243×1 stroke currentColor→--color-border | DOM에서 inline svg 확인, stroke 색상 computed | ai:verify |
| 클릭·입력·선택 등 기능 | 항목 클릭 → onSelect(itemId) 1회; Navigation에서 항목 클릭 → onAccountMenuItemSelect + 닫힘; 아바타 클릭 → onAccountClick + 토글 | Storybook play: `fn()` + `userEvent.click` + 호출 단정(항목 5개 각각, Navigation 복합) | play 결과 |
| disabled / Tab / Focus | disabled 없음(시안 없음); 아바타 버튼 Tab 도달; ArrowDown 열기+첫 항목 포커스, 화살표 이동, Escape 닫기+포커스 복귀, 밖 클릭 닫기 | play: `userEvent.keyboard`(실제 키), `toHaveFocus` 단정 | play 결과 |
| Nested parts identity | Navigation(main) 루트 안에 `data-testid="ds-account-menu"`(AccountMenu 자기 testid)가 실제 렌더 | ai:verify DOM check(복사 마크업 실패) | ai:verify |
| Nested part → composite callback | 메뉴 항목 클릭이 Navigation의 `onAccountMenuItemSelect`를 부름 | Navigation story play: fn() 콜백 단정 | play 결과 |
| 공통 규칙 및 기존 사용처 | G1(토큰)·G16 등 guard 통과; Navigation 기존 props·stays/expanded 타입 회귀 없음; typecheck 통과 | `pnpm ai:check AccountMenu`, `pnpm ai:verify AccountMenu`, `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard` | 명령 출력 |

필수 명령: `pnpm ai:check <Name>`, `pnpm ai:verify <Name>`, `pnpm typecheck`, `pnpm ds:guard` (Name = AccountMenu, Navigation). 명령 검사와 시각 원본 대조를 구분해 기록한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-04 (모두 chosen in chat, §9).
- 승인한 revision: revision 1 (2026-12-05, chat).
- Revision 2 (2026-12-06): 머리말 메타데이터만 — `components: [AccountMenu, Navigation]` → `component: AccountMenu`. 이유: `scripts/lib/review-stories.mjs`는 검토 대상을 머리말 component/components 필드로 매칭하는데, 이 계획과 Navigation.md가 모두 Navigation을 선언해서 `pnpm ds:review Navigation`이 "Multiple component plans found"로 중단됐다. Navigation이 열기/닫기를 소유한다는 사실은 본문(§2·§8·§10)에 그대로 기록되어 있고 매처는 본문을 무시한다. props·행동·범위·검증 계획 변경 없음.
- 구현 전에 남은 조건: rev 2는 메타데이터이므로 없음; 승인 후 학생이 `pnpm ds:review Navigation` 재실행.
