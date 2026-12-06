---
kind: component
component: Accordion
revision: 4
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=208-3237
facts_complete: true
open_questions: 0
---

# Accordion 구현 계획 (기존 부품 업데이트)

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 208:3237 "Accordion" 디자인에 맞게 기존 `src/components/Accordion`의 visuals 를 업데이트.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / R01~R09 (work-card 경유)
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 (work-card 경유)
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N · part node 208:3237 · 2026-11-30 prompt-hook 사전 읽기 (facts 파일 캐시, 두 변형 모두 "read")
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (Figma source 2eb3df58f2ce40e7), 기존 `src/components/Accordion/*` 현재 상태

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma 208:3237: 제목+chevron 행, 열리면 본문 텍스트, 아래 1px 구분선 | 제목을 눌러 본문을 열고 닫는 아코디언 항목 | 기존 역할 유지 (확정) |
| 누를 수 있는 영역 | 기존 코드: 제목 행 전체가 `<button>` | 제목 행 전체 클릭 | 기존 유지 (확정) |
| 클릭/선택/열림 동작 | 기존 코드: toggle, `single`, `defaultOpen` | 클릭 시 열림/닫힘 토글 | 기존 API 유지 (확정) |
| 키보드·포커스 범위 | 기존 코드: WAI-ARIA accordion, Enter/Space + ↑↓ Home End, trigger 에 focus 링 | 변경 없음 | 기존 유지 (확정) |
| disabled 동작 | 기존 코드: native `disabled` (전체 + 항목별) | Figma 에 disabled 변형 없음 → 시각/동작 변경 안 함 | 기존 유지 (확정) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Accordion/Accordion.tsx` (+ `.css`, `.stories.tsx`(generated 파일), `index.ts`). 공개 import: `src/components/index` 경유. 사용처: `my-website` 에서 사용 없음 (grep 확인), stories 뿐.
- 기존 props 지원 범위: `size(sm/md/lg)`, `align(start/end)`, `disabled`, `items`, `single`, `defaultOpen` + HTMLAttributes.
- 기존 원본 수정 이유: Figma 디자인(22px 제목, 18px 본문, chevron 형상, 구분선 색, 간격)과 현재 CSS/아이콘이 다름.
- 변경할 파일: `Accordion.tsx` (chevron SVG 경로), `Accordion.css` (색/타이포/간격). stories 는 generated 파일 → `pnpm ds:gen` 재생성.
- 공개 API 변경 없음 (props 유지).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence: facts 파일 기준 208:3236 / 208:3235 안의 `imgMedium`(chevron) 과 `imgLine18`(구분선) 은 같은 Accordion 컴포넌트 자신의 내부 레이어(벡터/SVG)이고 Figma 인스턴스가 아님. chevron 은 `none — drawn inside this part from the Figma SVG`, 구분선은 1px border 로 동등 구현.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3235 State=Closed · 628×50 | facts (read) | 기본 (닫힘) | 전체 항목 | 본문 없음; 제목행 pt 0, 제목→구분선 24px | chevron 16×16 (아래 방향) | `aria-expanded="false"`, panel `hidden` | 확정 |
| 208:3236 State=Open · 628×242 | facts (read, base code) | 제목 클릭 → 열림 | 전체 항목 | 제목행 pt 24px; 제목→본문 16px; 본문→구분선 32px; 본문 18px/24px #717171 | chevron 16×16 (동일 아래 방향) | `aria-expanded="true"`, panel 표시 | 확정 |

- Focus 링 범위: Figma 에 focus 변형 없음 → 기존 `:focus-visible` outline 유지 (변경 안 함).
- Figma 에 실제로 없는 상태·조합: hover, focus, disabled, Size/Align 변형.
- 미조회/실패 없음: 두 변형 모두 details read.
- 주의(사실): Figma 는 열린 상태에서도 chevron 이 아래를 가리킴 (두 변형 모두 동일 imgMedium 경로). 현재 코드는 열리면 180° 회전 → Q-03 결정: 회전 제거 (Figma 일치).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 제목 텍스트 (両상태) | #222222 α1 / Shade 02 | --color-shade-02 | --color-text | #222222 | 일치 | — |
| chevron stroke (両상태) | #222222 α1 / Shade 02 | --color-shade-02 | --color-text | #222222 | 일치 | 현재 CSS 는 --color-text-secondary → --color-text 로 변경 |
| 본문 텍스트 (Open) | #717171 α1 / Neutral 07 | --color-neutral-07 | --color-text-secondary | #717171 | 일치 | — |
| 구분선 (両상태) | #D3D3D3 α1 / Neutral 04 | --color-neutral-04 → 사용자 결정으로 --color-neutral-03 계열 유지 | --color-border (Q-01 사용자 결정) | #DDDDDD | 역할 일치 / 값 근사차(Figma #D3D3D3) 수용 | Q-01 resolved: --color-border 유지 |
| 배경 | 투명 (부모 캔버스 흰색) | — | 없음 (transparent 유지) | — | 일치 | 기존 trigger 배경 transparent 유지; hover 는 기존 --color-surface-raised 유지 (Figma 미정의) |

- 컴포넌트 fill 과 부모 배경 구분: Figma 변형 자체에 fill 없음(투명), 텍스트/아이콘 색만 존재. 구분선 외 배경색 없음.
- 같은 값 후보 선택 근거: #222222 → 텍스트/아이콘 역할이므로 --color-text; #717171 → 본문 텍스트이므로 --color-text-secondary (hook 제시 후보 중 역할 일치).
- 신규 token 없음 (Q-01 결과에 따라 --color-border-focus 사용 여부만 결정).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgMedium (chevron) | `<path d="M2.66667 6L8 11.3333L13.3333 6">` stroke-width 1.77778, round cap/join, viewBox 0 0 16 16 | 16×16 · #222222 (단색 → currentColor) · 회전 없음 | Open, Closed 둘 다 | 없음 | 확정 (사실: 両상태 동일 아래 방향) |
| imgLine18 (구분선) | `<line y1="0.5" x2="628" y2="0.5" stroke="#D3D3D3">` | 628×1 · #D3D3D3 | Open, Closed 둘 다 (항목 아래) | 없음 | 확정 — 1px border(`--border-width-thin`)로 동등 구현 |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| 기존 API 전체 (size, align, disabled, items, single, defaultOpen, HTMLAttributes) | 기존 코드 | 변경 없음 | 변경 없음 — visuals 만 Figma 에 맞춤 | 기존 WAI-ARIA 패턴 유지 | 확정 (API 보존 규칙) |
| 새 prop 없음 | Figma 에 추가 변형 없음 | — | — | — | 확정 |

타이포/간격 매핑 (기존 토큰만 사용):
- 제목: font-family `--font-type-header-22pt-semibold`, size `--text-type-header-22pt-semibold`(22px), weight `--font-weight-regular`(400) — Figma "Header/22pt Regular" 와 값 일치.
- 본문: size `--text-type-body-copy-18pt-semibold`(18px), weight `--font-weight-regular`(400), 색 `--color-text-secondary` — line-height 는 Q-04.
- 간격 (`--spacing`=4px): 제목↔chevron gap 16=×4; Open: 제목행 padding-top 24=×6, 본문 padding-top 16=×4 · padding-bottom 32=×8; Closed: 제목행 padding-bottom 24=×6; 좌우 padding 없음 (Figma 기준).
- Figma 본문의 "Learn more…" 밑줄 링크(18px, weight 510, #222222) 는 예시 콘텐츠(`content: ReactNode`)의 일부 — 컴포넌트 고정 스타일이 아님. weight 510 에 대응하는 토큰 없음(가장 가까운 것 --font-weight-medium 500) → 컴포넌트 CSS 에 반영하지 않음.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 구분선 #D3D3D3: 정확히 같은 값의 semantic 토큰은 --color-border-focus 뿐이나 이름의 역할은 focus 테두리. 현재 CSS 는 --color-border(#DDDDDD, 값 다름) | (a) --color-border-focus 사용 (b) --color-border 유지 (c) Leave it out for now | Q: 구분선 색 토큰? → A: Keep --color-border (#DDDDDD 유지, Figma #D3D3D3 와 근사차 수용) (chosen in chat) | resolved |
| Q-02 | Figma 에 Size/Align 변형 없음: 기존 size(sm/md/lg)·align(start/end) props 처리 | (a) 모든 size 에 Figma 간격 동일 적용 (b) md 기준+sm/lg 단계 유지 (c) md/end 만 업데이트 | Q: size/align 처리? → A: Same spacing for all sizes — Figma 간격을 모든 size 에 동일 적용, size별 패딩 단계 제거, props 는 유지, align=start 은 chevron 위치만 유지 (chosen in chat) | resolved |
| Q-03 | chevron 회전: Figma 는 열린 상태에서도 아래 방향 chevron (사실). 현재 코드는 열리면 180° 회전 | (a) Figma 일치: 회전 제거 (b) 기존 회전 유지 | Q: chevron 회전? → A: Match Figma: no rotation — 항상 아래 방향, 회전 CSS 제거 (chosen in chat) | resolved |
| Q-04 | 본문 line-height: Figma 24px(18px 기준 1.333). 대응 토큰 없음(--leading-normal 1.5=27px, --leading-tight 1.25=22.5px) | (a) --leading-normal 사용 (b) --leading-tight 사용 | Q: 본문 line-height? → A: --leading-normal (chosen in chat) | resolved |
| Q-05 | (rev2) FAQ Desktop story에서 6개 아코디언 블록 구성 방식. Figma 사실: 컨테이너 208:3327 이 gap 24px 로 6개의 Accordion 인스턴스(238:2727 Open + 238:2735/2770/2777/2784/2791 Closed)를 세로 배치. 현재 컴포넌트는 root border-top + item border-bottom 구조라 어느 방식이든 Figma 와 미세차 발생 | (a) Accordion 1개에 items 6개 (b) Accordion 6개(instance 구조 그대로, gap 24) | Q: 구성 방식? → A: follow the Figma layout — Accordion 6개 인스턴스, gap 24, 첫 항목만 defaultOpen (chosen in chat) | resolved |
| Q-06 | (rev2) 밑줄 텍스트 처리: "Help Center"(22px, weight 510, underline)와 첫 항목 본문의 "Learn more…"(18px, weight 510, underline, #222222) — Figma 에 href 정보 없음 | (a) 밑줄 span (b) `<a href="#">` (c) 실제 외부 URL | Q: 밑줄 텍스트? → A: 기존 Link 컴포넌트 재사용, Figma 스타일 일치, helpCenterHref·airCoverHref 를 story args 로 노출해 각자 이동 — URL 미제공 시 학생에게 문의 (chosen in chat) | resolved |
| Q-07 | (rev2) Link 매핑: `Link variant="inline"` 은 색(--color-text #222222)·밑줄·inherit 크기(22px/18px)가 Figma 와 일치하나 font-weight 는 590(--font-weight-type-body-copy-14pt-semibold) — Figma 는 510. 공개 prop 으로 510 매핑 불가. 중첩 부품 규칙: style/className 으로 가리기 금지 | (a) Link現状 유지(590 수용) (b) 공유 Link 부품 먼저 업데이트(별도 계획) 후 재계획 (c) 학생이 정확한 매핑 제시 | Q: Link weight 590↔510? → A: Keep Link as-is (590) — variant="inline" 그대로 사용, 미세 무게차 수용 (chosen in chat) | resolved |
| Q-08 | (rev2) helpCenterHref·airCoverHref URL 미제공 — 학생이 "ask me for the URLs" 요청 | 학생 제공 URL 사용 | Q: URL? → A: Use the real Airbnb pages — helpCenterHref=https://www.airbnb.com/help, airCoverHref=https://www.airbnb.com/aircover (story args 로 노출, Controls 에서 수정 가능) (chosen in chat) | resolved |
| Q-09 | (rev3) FAQ 구분선: 학생 요청 — "FAQ 안의 각 accordion 인스턴스에서 top border 제거, 항목당 bottom divider 1개 유지, 첫 항목 위에 선 없음, 인접 항목은 구분선 1개 공유, 마지막 항목은 bottom divider 유지". 사실: Figma 부품 208:3237 에는 top line 이 없음(닫힘 628×50 = 제목+24+하단 divider); 현재 컴포넌트 CSS 의 root `border-top` 은 starter 잔재. kit 규칙: 중첩 부품 변경은 공유 부품 자체를 고치고 사용처 영향 확인 — style/className/부모 선택자로 가리기 금지 | (a) 컴포넌트에서 border-top 제거 (b) 새 prop 으로 FAQ 에서만 숨김 | Q: 수정 범위? → A: Remove it from the component — root border-top 제거, 모든 사용처(stories 뿐)에 적용, Figma 부품과 일치 (chosen in chat) | resolved |
| Q-10 | (rev4) 학생 이슈 #2 "첫 항목 닫힘 시 높이/간격이 다른 행과 달라야 함, 숨겨진 답변/링크가 남긴 padding/margin 제거" — 실측 결과(2026-11-30, Storybook 6006 Chromium): 첫 항목을 닫으면 6개 행 전부 동일 (root 58px, trigger padding 0/24px, panel hidden·display:none·높이 0). 남은 padding/margin 없음. 유일한 시각 차이는 마우스가 올려진 행의 hover 배경(--color-surface-raised 흰색, rev1 승인 동작) — Figma 에는 hover 변형 없음 | (a) hover 유지 (기하 이미 일치, 승인된 동작) (b) 컴포넌트에서 trigger hover 배경 제거 (모든 Accordion story 영향) | Q: hover 배경? → A: Keep the hover — 닫힘 기하는 이미 일치, hover 는 rev1 승인 동작 유지 (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 흰 캔버스, 투명 배경, 구분선만 보임 | Storybook iframe 실제 렌더 | |
| 모든 상태·크기 | Closed 628×50 구조 / Open 628×242 구조 (간격 24/16/32/16) | computed style 대조 | |
| 아이콘과 노출 조건 | chevron 16×16, 경로 M2.66667 6L8 11.3333L13.3333 6, stroke 1.77778, #222222 | DOM/SVG 대조 | |
| 클릭·입력·선택 등 기능 | 제목 클릭 → aria-expanded 토글, panel 표시/숨김 | story play + userEvent.click | |
| disabled / Tab / Focus | disabled 항목 클릭 무반응, Tab 으로 trigger 이동, ↑↓ Home End | story play 실제 키보드 | |
| Nested parts identity | 해당 없음 (내부 레이어만) | — | — |
| Nested part → composite callback | 해당 없음 | — | — |
| 공통 규칙 및 기존 사용처 | 공개 API 불변, semantic 토큰만 사용 | `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: rev1 — Q-01 --color-border 유지, Q-02 모든 size 동일 간격, Q-03 chevron 회전 제거, Q-04 --leading-normal (모두 채팅에서 선택).
- 승인한 revision: 1 ("Approve revision 1", 채팅에서 선택) — 구현·검사 완료·학생 확인 완료. 이후 story 전용 수정 2건(프리뷰 628px frame/top-align, Matrix 동일 너비 grid)은 채팅 요청으로 적용, 검사 통과.
- 구현 전에 남은 조건 (rev2): Q-05·Q-06 답변 후 승인.

## 12. Revision 2 — FAQ Desktop story (Figma 35:1850)

요청: "Add a FAQ Desktop story under the existing Accordion" — 새 부품 아님. Figma 이름 "FAQ / Desktop" 는 기존 컴포넌트명과 불일치 → 학생 지시로 기존 Accordion 의 story 로 매핑 (이름 질문 해결). 변경 파일: `Accordion.stories.tsx` 1개 (컴포넌트 TSX/CSS 변경 없음).

### 12.1 사실 (facts-FtOv31ShHb3KoebpZOd56N-35-1850.md + 변형 파일, details read · 1440×806 · 변형 1개)

- root: 1440×806, 배경 #F7F7F7 (= --color-surface 정확 일치, ref --color-neutral-01), overflow hidden.
- 왼쪽 텍스트 블록(35:1802): absolute left 80, top 64, padding-top 32, 세로 gap 24, 색 #222222(= --color-text).
  - 제목(35:1803): "Your questions, answered" (3행: "Your " / "questions," / "answered"), 64px, SF Pro Medium weight 510,幅 298.
  - 부제(35:1804): 幅 334, 22px — "Can’t find what you’re looking for? Visit our" (SF Pro Light weight 274.315) + " " + 밑줄 "Help Center" (SF Pro Medium 510, underline) — 색 #222222. → Q-06.
- 오른쪽 아코디언 열(208:3327): absolute left calc(50% + 10px), top 97, 세로 gap 24, items-center. 6개 Accordion 인스턴스 (각 幅 628):
  - 238:2727 State=Open: 제목 "What is AirCover?" + chevron + 본문(18px/24px #717171 AirCover 문단, 빈 행, 밑줄 "Learn more about how AirCover protects your booking" 18px weight 510 #222222) + 하단 구분선.
  - 238:2735 / 238:2770 / 238:2777 / 238:2784 / 238:2791 State=Closed: 제목 "What is AirCover?" + chevron + 하단 구분선(628×1, #D3D3D3).
- 아이콘: imgMedium(chevron)·imgLine18(구분선) — rev1 에서 이미 구현한 것과 동일 원본 asset (동일 URL/해시).
- 읽지 못한 상태 없음; 이 화면은 단일 변형(상태 차원 없음).

### 12.2 Nested parts (rev2 추가)

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Accordion ×6 (238:2727, 238:2735, 238:2770, 238:2777, 238:2784, 238:2791; data-name "Accordion", instance prefix I…;208:31xx) | Accordion (component set 208:3237) | State=Open ×1, State=Closed ×5 | 35:1850 | Accordion { items=[AirCover 항목 1개], defaultOpen=[id] } ×1 + Accordion { items=[항목 1개] } ×5 — 개별 인스턴스 6개, gap 24 (Q-05: follow the Figma layout) | confirmed |
| — (Figma 인스턴스 아님; 학생 결정으로 kit Link 사용 — Q-06) | — | — | 35:1850 | Link { variant="inline" } ×2 — "Help Center"(22px 문장 내, href=args.helpCenterHref)·"Learn more…"(본문 내, href=args.airCoverHref); weight 590 수용(Q-07) | confirmed |

- 그 외 인스턴스 없음: 제목/부제/본문은 plain text 레이어(컴포넌트 인스턴스 아님). heading 등 다른 kit 부품 import 없음 — story 데모 markup + inline style 로 재현.

### 12.3 story 구성 (Q-05·Q-06 답변 후 확정)

- story 이름: `FaqDesktop` (Storybook 표시 "Faq Desktop"), `Components/Accordion` 하위.
- root 재현: 1440×806 컨테이너, background `var(--color-surface)`, overflow hidden, position relative; 좌측 블록·우측 열은 Figma absolute 좌표 그대로.
- 타이포 재현(story inline style): 제목 64px/510 `var(--color-text)`; 부제 22px (light 274.315 / medium 510 + underline).
- 아코디언: kit `Accordion` 공개 API 만 사용 (items, defaultOpen 등), 내부 CSS/class Override 없음.
- 검증: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck` (story 렌더/play 통과 + Figma 좌표·색 대조).

## 13. Revision 3 — FAQ 구분선 수정 (학생 요청)

요청: "Match the FAQ accordion dividers to Figma. Remove the top border from each accordion instance within the FAQ and keep one bottom divider per item. The first item should have no line above it, adjacent items should share a single divider, and the last item should still have a bottom divider."

### 13.1 사실과 진단

- Figma 부품 208:3237 (rev1 facts): 닫힘 변형 628×50 = 제목(~26px) + gap 24 + 하단 divider 1px — **top line 없음**. 열림 변형도 하단 divider 뿐.
- 현재 `Accordion.css`: root `.ds-accordion { border-top: 1px solid var(--color-border) }` (starter 잔재) + `.ds-accordion__item { border-bottom }`.
- FAQ story (rev2)는 Accordion 인스턴스 6개를 gap 24 로 쌓음 → 각 인스턴스가 top+bottom 선을 그려 이중 선 발생.
- top border 를 제거하면 학생 요청이 정확히 성립: 첫 항목 위 선 없음, 인접 항목 사이에는 위 항목의 bottom divider 1개(+24px gap), 마지막 항목은 bottom divider 유지.

### 13.2 변경 범위 (Q-09 답변 후 확정)

- (a) 선택 시: `Accordion.css` 의 root `border-top` 제거 — 공유 부품 변경. 현재 Accordion 사용처는 stories 뿐(my-website 페이지 없음, grep 확인) → Sm/Md/Lg/Disabled/OpenClose/Matrix/FaqDesktop story 의 맨 위 선이 사라짐. Figma 부품과 일치하게 됨.
- (b) 선택 시: `Accordion.tsx` 에 공개 prop 추가(예: `topDivider?: boolean`, 기본 true) + CSS modifier — 다른 story 는 현재 모습 유지, FaqDesktop 만 `topDivider={false}`.
- 어느 쪽이든 `Accordion.css`/`.tsx` 변경 → stories 는 생성 파일이므로 필요 시 `pnpm ds:gen` 확인.

### 13.3 검증 계획 (rev3)

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| FAQ 구분선 | 첫 항목 위 선 없음 · 인접 항목 사이 구분선 1개 · 마지막 항목 bottom divider 있음 | Storybook iframe 실제 렌더 + 스크린샷 대조 | |
| 기존 stories 회귀 | (a) 선택 시: 각 story 맨 위 선 없음(Figma 일치) / (b) 선택 시: 변경 없음 | ai:verify 렌더/play | |
| 공통 규칙 | semantic 토큰만 사용, API 보존((a)는 prop 불변) | `pnpm ai:check`, `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`, `pnpm ds:guard`.

## 14. Revision 4 — FAQ 좌측 타이포 + 첫 항목 닫힘 검증 (학생 요청, 첨부 스크린 기준)

요청: (1) 좌측 열 타이포를 Figma 에 맞게 — heading 은 3행 "Your / questions, / answered"(쉼표는 questions 와 같은 행), "Can't find what you're looking for?" 의 따옴표 주변 공백 제거, helper 텍스트 줄바꿈을 Figma 에 맞춤. (2) 첫 항목 닫힘 시 다른 닫힌 행과 높이/간격 일치 확인, 숨겨진 답변/링크가 남긴 공간 제거.

### 14.1 이슈 #1 — 좌측 타이포 (story inline style 수정, `Accordion.stories.tsx` 만)

현재 상태(스크린샷 확인): heading 이 "Your / questions / , / answered" 로 4행처럼 보임 — `whiteSpace: pre-wrap` + 폭 298 에서 fallback 글꼴(SF Pro 미로드)이 "questions," 를 298px 초과로 렌더해 쉼표가 다음 행으로 감. 부제는 "Can' t find what you' re looking / for? Visit our Help Center" — U+2019(’) 가 fallback 글꼴에서 넓게 렌더되어 공백처럼 보이고, 줄바꿈 위치도 Figma 와 다름.

수정 (Figma 첨부 스크린샷 기준):
- heading: `{"Your\nquestions,\nanswered"}` + `whiteSpace: "pre"` (자동 줄바꿈 금지 → 쉼표가 questions 와 항상 같은 행). fontSize 64 · fontWeight 510 · lineHeight normal 유지 (Figma facts 와 동일).
- 부제: 따옴표는 직선 아포스트로피(') 사용 — U+2019 의 fallback 렌더 공백 제거. 줄바꿈을 Figma 와 동일하게 고정: 1행 "Can't find what you're looking for?" / 2행 "Visit our " + Link "Help Center" (명시적 줄바꿈; Figma 는 334px 폭에서 자연스럽게 이렇게 감).
- 변경 파일: `Accordion.stories.tsx` 의 FaqDesktop render 뿐 — 컴포넌트 CSS/TSX 변경 없음.

### 14.2 이슈 #2 — 첫 항목 닫힘 검증 (실측, 수정 불필요 또는 Q-10)

실측 (Storybook 6006, Chromium, 첫 항목 클릭으로 닫은 뒤):
- 6개 행 전부 root 높이 58px, trigger padding 0/24px, panel `hidden` · `display: none` · 높이 0.
- 숨겨진 답변/링크가 남긴 padding/margin 없음 (`hidden` 속성이 panel 자체를 display:none 처리, 자식 Link 의 display 규칙과 무관하게 조상이 숨김).
- 구분선: 각 행 아래 1개씩, 첫 행 위 없음, 마지막 행 아래 있음 (rev3 확인).
- 결론: 닫힘 상태 기하는 이미 다른 행과 동일. 스크린샷에서 첫 행만 달라 보인 원인은 클릭 후 마우스가 올려진 행의 hover 배경(--color-surface-raised 흰색) — 간격/높이 차이 아님. Figma 에는 hover 변형이 없고 rev1 에서 승인된 동작이므로, 제거 여부는 Q-10.

### 14.3 검증 계획 (rev4)

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| heading | 3행: Your / questions, / answered (쉼표 같은 행) | Storybook 렌더 + 스크린샷 | |
| 부제 | "Can't find what you're looking for?" / "Visit our Help Center" 2행, 따옴표 공백 없음 | 스크린샷 | |
| 첫 항목 닫힘 | 다른 닫힌 행과 동일 높이/간격, 구분선 1개 | 실측 (열림/닫힘 둘 다) + 스크린 | |
| 공통 규칙 | story 파일만 변경, 토큰/공개 API 불변 | `pnpm ai:check`, `pnpm ai:verify`, `pnpm typecheck` | |

필수 명령: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`.
