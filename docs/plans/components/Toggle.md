---
kind: component
component: Toggle
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-4190
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Toggle (update)

## 1. 요청과 적용 규칙

- 요청한 작업: 기존 `src/components/Toggle`를 Figma 노드 234:4190(Toggle, 48×32) 디자인에 맞게 갱신. 학생이 보낸 두 번째 링크(node 218-1869, "Toggle with labels")는 훅이 사전 읽기하지 않아 facts 파일이 없음 → 이 계획의 범위 밖. 학생이 해당 링크만 따로 다시 보내면 훅이 읽은 뒤 별개 계획으로 진행한다.
- 읽은 공통 규칙: `docs/ai/work-card.md`(design-system work card v1)
- 읽은 스펙: facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-234-4190.md` + 변형 파일 213-2151/213-2152/213-2153/213-2154/213-2155
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N · part 234:4190 · 이번 메시지 훅 사전 읽기(캐시 facts 사용) · 6개 변형 전부 read
- 대상 코드·토큰 기준 버전: `src/components/Toggle/{Toggle.tsx,Toggle.css}` (현재 워크킹트리), `src/tokens/tokens.css` (source 25be3ec1dc401b45)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: State(Default/Hover/Focus) × Status(Off/On) 변형 6개 (facts) | 즉시 적용되는 on/off 스위치. 기존 코드와 동일하게 `button[role=switch]` + `aria-checked` 유지 | 확정 (Q-04: 기존 API 유지) |
| 누를 수 있는 영역 | 기존 코드: 트랙+라벨 전체가 button | 변경 없음: 버튼 전체 클릭으로 토글 | 확정 (기존 동작 보존) |
| 클릭/선택/열림 동작 | 기존 코드: controlled/uncontrolled, `onCheckedChange` | 변경 없음 | 확정 (기존 동작 보존) |
| 키보드·포커스 범위 | Figma 213:2155/213:2151: 포커스 링은 48×32 스위치만 감쌈(52×36, border 2px #222222, padding 2px) | 네이티브 button 키보드(Space/Enter). `:focus-visible`에서 트랙에만 outline 2px + offset 2px, 라벨은 링에 포함 안 함 | 확정 |
| disabled 동작 | Figma에 disabled 변형 없음(6개 변형 목록에서 확인) | 네이티브 `disabled` 유지. 기존 disabled 시각(트랙 `--color-border`, 텍스트 `--color-text-disabled`)은 Figma 출처가 없는 기존 코드이므로 그대로 보존 | 확정 (무출처 보존) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Toggle/Toggle.tsx` (+ `index.ts`, `Toggle.css`, 생성된 `Toggle.stories.tsx`, 생성 기준선 aad3dce564c2c88b)
- 기존 props·stories에서 확인한 지원 범위: `size(sm|md)`, `checked`, `defaultChecked`, `onCheckedChange`, `label`, `children`, 네이티브 button 속성; stories: Sm/Md/Checked/Matrix + play 클릭 검증
- 기존 원본 수정이 필요한 이유: Figma와 불일치 — (1) On 트랙이 `--color-primary`(핑크)인데 Figma는 #222222, (2) On일 때 체크 아이콘 없음, (3) 포커스 링 색이 primary인데 Figma는 #222222, (4) 엄크에 Figma에 없는 box-shadow, (5) md 트랙/엄크 치수(48×32/30)가 Figma와 다름(현재 48×24/18)
- 변경할 파일: `src/components/Toggle/Toggle.tsx`(체크 아이콘 인라인 SVG 추가), `src/components/Toggle/Toggle.css`(색·치수·포커스 링). 공개 API 변경 없음 → 생성된 stories는 손대지 않음(기준선 유지)
- 승인된 변경에서 영향받는 기존 사용처: Toggle을 쓰는 페이지/부품은 색만 달라짐(API 동일). `pnpm ds:catalog`로 소비처는 구현 시 확인

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: facts의 "Extra layers"에 나온 `State=Default, Status=Off`(213:2131), `State=Hover, Status=On`(213:2145) 프레임과 `Check`(16×16) 프레임은 모두 Toggle 자기 세트(234:4190)의 변형/내부 레이어임(같은 세트 판정 = 하위 부품 아님). 외부 컴포넌트 인스턴스 없음. Check 아이콘은 이 부품 안에서 Figma SVG 경로로 직접 그림: `none — drawn inside this part from the Figma SVG`.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 213:2156 Default/Off (48×32, base) | facts + SVG f1dfa4d8 | 기본 | 트랙·엄크 | 트랙 #B0B0B0 rx16, 엄크 white r15 cx16 (2px stroke #B0B0B0) | 없음 | `aria-checked=false` 기본 CSS | 확정 |
| 213:2154 Hover/Off (48×32) | facts 변형 파일 + SVG 4b21c83e | `:hover` | 트랙·엄크 stroke | 트랙/stroke #717171, 나머지 동일 | 없음 | `.ds-toggle:hover:not(:disabled) .ds-toggle__track` | 확정 |
| 213:2153 Default/On (48×32) | facts 변형 파일 + SVG 11e69b8f | `aria-checked=true` | 트랙·엄크·체크 | 트랙 #222222, 엄크 white cx32, Check 16×16 @(24,8) #222222 | 체크 있음 | `.ds-toggle--checked` + 체크 아이콘 노출 | 확정 |
| 213:2152 Hover/On (48×32) | facts 변형 파일 — Default/On과 동일 SVG(11e69b8f) | `:hover` + on | — | Default/On과 시각 동일 (On 트랙 hover 변화 없음) | 체크 있음 | on 상태 hover에서 트랙 색 유지(`--color-surface-dark`) | 확정 |
| 213:2155 Focus/Off (52×36) | facts 변형 파일 + SVG a55e41e4 | `:focus-visible` | 링 | border 2px #222222, padding 2px, rounded 28(=pill), 안에 Default/Off 48×32 | 없음 | 트랙에 `outline: 2px solid --color-border-dark; outline-offset: 2px` | 확정 |
| 213:2151 Focus/On (52×36, 목록 라벨은 "Focus, Status=Off"이나 내용이 Hover/On 프레임 213:2145 + Check 포함 → 실제로는 Focus/On) | facts 변형 파일 + 추가 레이어 목록(stroke #222222, Check 16×16) | `:focus-visible` + on | 링 | 링 동일(#222222 2px + 2px 간격), 안에 On 토글 | 체크 있음 | 동일 포커스 CSS, checked와 조합 | 확정 (라벨 오타는 내용으로 판정) |

- Focus 링이 감싸는 정확한 범위와 근거: 52×36 = 48×32 트랙 + 2px 간격 + 2px 링. 링은 스위치(트랙)만 감싸고 라벨은 포함하지 않음(변형 구조: ring 프레임 안에 toggle 프레임만 있음). rounded-[28px]는 52×36에서 pill로 클램프되므로 링은 pill 모양.
- Figma에 실제로 없는 상태·조합: disabled, active/pressed, Focus+Hover 별도 시각, sm 크기, 라벨. On+Hover는 On+Default와 동일 SVG라 시각 차이 없음.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음 — 6개 변형 모두 read. 두 번째 링크 218-1869는 미읽기(범위 밖, §1 참조).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 트랙 Off (default) | #B0B0B0 불투명 / Neutral 06 | --color-neutral-06 | --color-border-strong (기존 코드 매핑 유지) | #B0B0B0 | 일치 | — |
| 트랙 Off (hover) | #717171 불투명 / Neutral 07 | --color-neutral-07 | --color-text-secondary (기존 코드 매핑 유지) | #717171 | 일치 | — |
| 트랙 On (default·hover·focus 공통) | #222222 불투명 / Shade 02 | --color-shade-02 | --color-surface-dark | #222222 | 일치 | Q-01로 확정 |
| 엄크 (모든 상태) | #FFFFFF 불투명 / Shade 01 | --color-shade-01 | --color-surface-raised (기존 코드 매핑 유지) | #FFFFFF | 일치 | — |
| 체크 아이콘 (On) | #222222 불투명 / Shade 02 | --color-shade-02 | --color-text | #222222 | 일치 | Q-03로 확정 |
| 포커스 링 | #222222 불투명 / Shade 02 | --color-shade-02 | --color-border-dark | #222222 | 일치 | Q-02로 확정 |
| 라벨 텍스트 | 이번 part에 라벨 없음(234:4190은 스위치만) | — | --color-text (기존 유지) | #222222 | 기존 보존 | 라벨 출처는 218-1869(별도 계획) |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 트랙·엄크·체크 모두 불투명 fill, alpha 없음. 배경 투명(컴포넌트 자체 배경 없음 — base 코드도 div+SVG뿐).
- 같은 값의 후보가 여러 개일 때 선택 근거: #222222는 --color-border-dark/--color-surface-dark/--color-text 셋 다 값이 같아 역할이 다름 → 학생에게 물어 확정(Q-01~Q-03). #B0B0B0(border-strong/surface-image), #717171(border-muted/text-secondary), #FFFFFF(bg/surface-raised)은 기존 Toggle 코드가 이미 쓴 매핑을 보존(값·역할 동일).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 신규 토큰 없음 — 전부 기존 semantic 토큰으로 처리.
- 토큰 생성 경로·검증 계획: 불필요. G1(semantic만 참조) 준수, primitive/헥스 리터럴 없음.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Check (On 변형 내부, clip 0_393_359) | path `M30 18.78L27.22 16L26.2733 16.94L30 20.6667L38 12.6667L37.06 11.7267L30 18.78Z` (SVG 11e69b8f, facts 인라인 원본) | 16×16 프레임 @(24,8) = 엄크 중심; fill #222222, stroke-width 0.5 stroke #222222, 회전 없음 | Default/On(213:2153), Hover/On(213:2152), Focus/On(213:2151) | Off 전체, sm 크기(아래 해석) | 확정 |
| 트랙/엄크 (imgState*) | SVG rect rx16 + circle r15 stroke-width 2 — 아이콘이 아닌 부품 도형이라 CSS로 구현 | 트랙 48×32 / 보이는 흰 엄크 28×28(중심 cx16→32, 트랙 위·아래 간격 2px) | 전부 | — | 확정 |

- Check 아이콘 구현: 인라인 JSX SVG로 원본 경로·비율 유지, 16×16, `fill: var(--color-text)`(단색 승인 — Q-03). viewBox는 원본 48×32 좌표에서 체크 영역(24,8,16,16)으로 옮겨 경로 상대 위치 보존.
- sm 해석(AI): sm은 Figma 출처가 없고 sm 엄크(12px)에 16×16 체크가 들어가면 원본 비율이 깨짐 → sm에서는 체크 아이콘을 노출하지 않고 색 역할만 동일하게 적용. md에만 Figma 원본 그대로.
- 엄크 stroke 해석(AI, revision 2에서 정정): 원본 SVG circle은 r=15에 stroke-width 2(트랙과 같은 색) — stroke가 r=14~16을 덮으므로 Figma에 실제로 보이는 흰 원은 지름 28px이고 트랙 가장자리까지 간격은 2px임. revision 1의 "30px 흰 원, 간격 1px" 해석은 잘못 → CSS 엄크 28×28, inset 2px로 구현. box-shadow는 원본에 없으므로 제거 유지.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `checked` / `defaultChecked` / `onCheckedChange` | 기존 코드 보존(요청=디자인 갱신) | controlled/uncontrolled, 기본 off | 클릭 시 토글 + 콜백; controlled면 외부가 갱신 | 네이티브 button: Space/Enter로 클릭 발화; `disabled`면 클릭·콜백 없음 | 확정 (Q-04 기존 API 유지) |
| `size` | 기존 코드 | `"sm" \| "md"`, 기본 `"md"` | md = Figma 48×32 정확히; sm = 기존 치수 유지 + 새 색 | 동일 | 확정 (Q-04) |
| `label` / `children` | 기존 코드 | 문자열/ReactNode, 없으면 aria-label 필요 | 버튼 안 텍스트 = 접근 이름, 텍스트 클릭도 토글 | 동일 | 확정 (Q-04; 라벨 시각 출처는 218-1869 별도 계획) |
| `role="switch"` + `aria-checked` | 기존 코드 (WAI-ARIA switch) | — | 상태 전달 | 포커스 링은 `:focus-visible`만 | 확정 |

- 변경 사항: API 없음(시각만). CSS 치수 md: 트랙 48×32(`--spacing`×12/×8), 엄크 28×28(`--spacing`×7) inset 2px(`--spacing`×0.5), on에서 translateX 16px(`--spacing`×4, cx 16→32와 동일 변위), 라운드 pill. 포커스 링: 트랙에 `outline: var(--border-width-thick) solid var(--color-border-dark); outline-offset: var(--border-width-thick)`.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | On 트랙 #222222 역할 — 후보 3개 동값(border-dark/surface-dark/text) | surface-dark(채움 역할)/border-dark/text | Q: On 트랙 #222222 토큰? → A: --color-surface-dark (chosen in chat) | closed |
| Q-02 | 포커스 링 #222222 역할 — 후보 3개 동값 | border-dark(테두리 역할)/text/surface-dark | Q: 포커스 링 #222222 토큰? → A: --color-border-dark (chosen in chat) | closed |
| Q-03 | 체크 아이콘 #222222 역할 — 후보 3개 동값 | text(전경 역할)/surface-dark/border-dark | Q: 체크 아이콘 #222222 토큰? → A: --color-text (chosen in chat) | closed |
| Q-04 | Figma는 48×32 한 크기인데 기존 코드는 sm/md+label | 기존 유지(호환)/단일 크기+label/단일 크기 label 제거 | Q: 업데이트가 무엇을 유지? → A: Keep sm/md + label — md를 Figma 48×32 정확 구현 (chosen in chat) | closed |

- open_questions: 0 — 모든 표의 미확정 없음.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Off: 트랙 #B0B0B0 48×32, 흰 엄크 28px·간격 2px, 배경 투명 | Storybook iframe computed style / 스크린샷 대조 | |
| 모든 상태·크기 | Hover/Off #717171, On #222222+체크, On+Hover 동일, sm 기존 치수+새 색 | Playwright 실제 포인터 hover + computed style | |
| 아이콘과 노출 조건 | 체크는 md+On에서만 16×16, 엄크 중심, #222222, 경로 원본 일치 | DOM/SVG 대조 + 스크린샷 | |
| 클릭·입력·선택 등 기능 | 클릭마다 aria-checked 반전, onCheckedChange 1회 호출, controlled 동기 | story play `fn()` + userEvent.click | |
| disabled / Tab / Focus | disabled 클릭 무반응; Tab 포커스 시 링 2px #222222 offset 2px, 트랙만 감쌈 | 실제 키보드 Tab + computed outline | |
| Nested parts identity | 없음(§4 confirmed absence) — 해당 검사 생략 | — | |
| Nested part → composite callback | 없음 | — | |
| 공통 규칙 및 기존 사용처 | G1 semantic 전용, API 불변, 소비자 회귀 없음 | `pnpm ai:check Toggle`, `pnpm ai:verify Toggle`, `pnpm typecheck`, `pnpm ds:guard` | |

- 필수 명령: `pnpm ai:check Toggle` → `pnpm ai:verify Toggle` → `pnpm typecheck` → `pnpm ds:guard`. 명령 검사와 시각 원본 대조는 구분해서 보고.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-04 (채팅에서 확정)
- 승인한 revision: (대기)
- 구현 전에 남은 조건: 학생이 이 revision 1을 "Approve revision 1"로 승인할 것. 라벨 있는 버전(218-1869)은 학생이 링크만 다시 보내 훅이 읽은 뒤 별도 계획.
