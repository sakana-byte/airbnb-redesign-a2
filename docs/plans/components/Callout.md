---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Callouts" 세트(235:2641)를 새 부품 `Callout`으로 구현. 학생이 두 변형(Property Highlight, Cancelation) 링크를 보냈고 아이콘 세트 링크(235:2613)도 함께 보냈다 — 아이콘은 이 부품의 안쪽 레이어(Callout Icons 235:2614)로 판정되어 별도 부품이 아니며, 정확한 SVG가 facts에 이미 읽혀 있어서 학생이 아이콘을 업로드/전달할 필요 없음(2026-11-30 대화에서 안내).
- 읽은 공통 규칙: `docs/ai/work-card.md`(v1) §§1–7; `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1은 work-card가 지시한 범위만 적용.
- 읽은 스펙: work-card §7이 지정한 상세 규칙 파일은 구현 단계에서 필요한 절만 참조.
- Figma 파일·노드·조회 시점·캐시 여부: Airbnb UI Kit (Community) `FtOv31ShHb3KoebpZOd56N`, 부품 노드 235:2641. 프롬프트 훅이 2026-11-30 사전 분석 + facts 파일 생성: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-235-2641.md`(base 235:2640 코드 포함)와 변형 파일 `facts-FtOv31ShHb3KoebpZOd56N-235-2641-235-2639.tsx`(Cancelation). 두 변형 모두 "details read". ctx-*.json·.ds/*.json·다른 부품 계획은 읽지 않았다.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css`(학생 팔레트, source 2eb3df58f2ce40e7); 아이콘 색 역할 2개는 `docs/plans/tokens.md` revision 6(별도 승인 대기)으로 추가된다. 동일 역할 기존 부품 Card의 CSS 규약(흰 카드 배경 `--color-surface-raised`, 1px `--color-border`, `--radius-lg`, 치수=measured px를 `--spacing` 배수로, line-height=facts 측정 박스 높이)을 따라간다.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | facts base 코드: 링크·버튼·입력 요소 없음. 텍스트+아이콘 정보 카드 | 정적 정보 카드(알림/강조 표시). 대화형 아님 | 확정 (2026-11-30 대화: "static informational card … content comes from props" 선택) |
| 누를 수 있는 영역 | facts: 클릭 대상 레이어 없음 | 없음 | 확정 (위 답과 같음) |
| 클릭/선택/열림 동작 | facts: 이벤트 근거 없음 | 없음 — 콜백 prop 없음 | 확정 (위 답과 같음) |
| 키보드·포커스 범위 | facts: focusable 요소 없음, focus 링 시안 없음 | tabIndex 없음, focus 시각 없음. `<div role="group">` 수준 정적 마크업 | 확정 (정적 카드 선택에 포함) |
| disabled 동작 | facts: disabled 변형/상태 없음 | 없음 — disabled prop 없음 | 확정 (정적 카드 선택에 포함) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: 없음. 기존 95개 부품 파일 목록(glob)에 Callout 없음; Figma 이름 "Callouts"는 어떤 기존 부품명과도 정확히 일치하지 않음(사전 분석 name check). Notification/Tag/Badge가 존재하지만 학생이 새 부품 "Callout"을 선택.
- 기존 props·stories에서 확인한 지원 범위: 해당 없음(새 부품).
- 기존 원본 수정 또는 새 부품이 필요한 이유: 동일 역할 기존 부품이 없고 학생이 새 이름을 확정.
- 변경할 파일: `src/components/Callout/Callout.tsx`, `src/components/Callout/Callout.css`, `src/components/Callout/Callout.stories.tsx` (모두 신규). 선행 조건: `docs/plans/tokens.md` rev6 승인·적용으로 `--color-icon-callout-fill`·`--color-icon-callout-line` 생성.
- 승인된 변경에서 영향받는 기존 사용처: 없음(신규 파일만 추가).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Callout Icons (235:2614) | Callout Icons (자기 세트 내부 레이어) | Property Highlight 아이콘 | Property Highlight (235:2640) | none — drawn inside this part from the Figma SVG (facts의 imgGroup1 원본 경로 그대로 인라인 SVG) | confirmed |

- Confirmed absence of nested instances and evidence: facts "Inner layers of this part (not nested parts)"가 Callout Icons(235:2614)를 이 부품 안쪽 레이어로 명시 — "drawn inside this part's own code. It does not need a Nested parts row and this part never imports itself." Cancelation 변형(235:2639)에는 SVG/인스턴스 없음(facts: "no SVG found"). 사전 분석의 Cancelation 추가 레이어(Frame 62–65, 텍스트들)는 모두 이 부품 내부의 레이아웃 프레임/텍스트다. 다른 kit 부품 import 없음 — Text/Icon 채택 부품도 쓰지 않고 자체 `ds-callout__*` 클래스로 그린다(학생이 "Props, samples as defaults" 선택, children/Text 합성 아님). 학생이 2026-11-30 대화에서 이름·API·아이콘 방식을 확정했다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 235:2640 Property 1=Property Highlight · 349×86 | facts base 코드 + 사전 분석 "details read" | 지속 상태(변형) | root + 텍스트 + 아이콘 | base. 가로 행: 텍스트(flex 1) + 32px 아이콘, gap 8, padding 24, 흰 배경, 1px #DDDDDD 테두리, radius 12 | 있음 — imgGroup1 30.742×29.79, left 0.63 top 1.1 (32×32 박스 안) | `variant="property-highlight"` → `.ds-callout--property-highlight` | 확정 |
| 235:2639 Property 1=Cancelation · 361×165 | 변형 facts 파일(235-2639.tsx) + 사전 분석 "details read" | 지속 상태(변형) | root + 제목 + 회색 박스 + 상태/이름/코드 텍스트 | 세로 열 gap 24: "Your reservation" 18sb(행 21) / 행 gap 16: 회색 박스 108×72 radius 12 + 우측 열(gap 2): CANCELED 12px 590 #C13515(행 14), 아래 열 gap 8: "tiny house, tiny farm" 16sb(행 19), "Reservation code: XMPQKAPZ6D" 12r(행 14). width 361 | 없음 | `variant="cancelation"` → `.ds-callout--cancelation` | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 해당 없음 — facts에 focus 시안·focusable 요소가 없고 정적 카드로 확정(§2). hover/active 시안도 없음 → `:hover`/`:active`/`:focus-visible` CSS 없음(work-card §4: source-defined visuals only).
- Figma에 실제로 없는 상태·조합: hover, focus, disabled, 로딩 등 — 두 변형 외 상태 없음(사전 분석 Variants 목록이 전부이고 둘 다 읽음).
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음. 아이콘 세트 링크 235:2613은 훅이 별도 facts를 만들지 않았으나, 이 부품에 나타나는 아이콘은 imgGroup1 하나로 facts에 전체 SVG가 읽혀 있어 추가 조회 불필요(안쪽 레이어 판정, §4).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root 배경 (두 변형) | #FFFFFF (Shade 01) | shade-01 | surface-raised | #FFFFFF | 일치 — Card의 흰 카드와 동일 규약 | — |
| root 테두리 1px (두 변형) | #DDDDDD (Neutral 03) | neutral-03 | border | #DDDDDD | 일치 | — |
| 본문·제목 글자 (두 변형, #222222 전체) | #222222 (Shade 02) | shade-02 | text | #222222 | 일치 | — |
| "CANCELED" 글자 (Cancelation) | #C13515 (Error 02) | error-02 | danger | #C13515 | 일치 — 취소 상태 텍스트. warning과 값이 같지만 역할은 danger(학생 확정) | — |
| 회색 박스 배경 108×72 (Cancelation) | #DDDDDD (Neutral 03) | neutral-03 | surface-disabled | #DDDDDD | 일치(값) — 같은 값 후보 border/surface-disabled 중 배경 역할인 surface-disabled를 학생이 확정 | — |
| 아이콘 면 fill (Property Highlight) | #F6D7DF (Accent 01) | accent-01 | icon-callout-fill (신규, tokens.md rev6) | #F6D7DF | 일치 | 새 역할 — tokens.md rev6 승인 후 사용 |
| 아이콘 선 stroke (Property Highlight) | #D03660 (Accent 02) | accent-02 | icon-callout-line (신규, tokens.md rev6) | #D03660 | 일치 | 새 역할 — tokens.md rev6 승인 후 사용 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: root는 facts base 코드에서 `bg-white`(불투명 #FFFFFF) — 부모 캔버스에 의존하지 않음. alpha 있는 색 없음.
- 같은 값의 후보가 여러 개일 때 선택 근거: #DDDDDD→border(테두리)/surface-disabled(회색 박스 배경), #C13515→danger(상태 텍스트)/warning 중 역할을 학생이 확정(2026-11-30 "Use these roles"). #222222는 text(글자 역할) — border-dark/surface-dark는 테두리·배경 역할이라 제외.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: icon-callout-fill(#F6D7DF)은 같은 값의 기존 semantic 역할이 없음; icon-callout-line(#D03660)은 값이 primary-active와 같지만 그 역할은 버튼 press 배경이라 아이콘 선에 재사용 불가(역할 분리, tokens.md rev6 근거 행).
- 토큰 생성 경로·검증 계획: `docs/plans/tokens.md` rev6 → 학생 승인 → `pnpm ds:apply-token-plan docs/plans/tokens.md`(hash 검증 후 tokens.css 재생성). 컴포넌트 CSS는 이 두 토큰만 참조(선행 조건, §3).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgGroup1 / 235:2614 (Callout Icons 인스턴스 I235:2614;235:2573) | facts 파일 내 전체 SVG 소스(viewBox 0 0 30.8792 30.3859, 경로 4개+mask) — 원본 URL http://localhost:3845/assets/569836a915b77290f12529aeec3652d48de80154.svg | 30.742×29.79로 렌더(32×32 박스 내 left 0.63, top 1.1). fill #F6D7DF→icon-callout-fill, stroke #D03660→icon-callout-line(stroke-width 2.38321 / 1.1916 유지), 회전 없음 | Property Highlight (235:2640)만 | Cancelation (235:2639) — facts: "no SVG found" | 확정 |

- multicolor 아이콘: flatten·단색화·대체 없이 facts의 path/mask/stroke-width를 그대로 인라인 SVG JSX로 옮기고 색 두 개만 신규 토큰으로 치환. `my-assets/icons`에는 해당 아이콘이 없고(학생 아이콘 아님) Figma 원본이 정확히 읽혀 있어 업로드 불필요 — 2026-11-30 대화에서 학생에게 안내함.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Figma 변형 2개(§5) | `"property-highlight" \| "cancelation"`, 기본 `"property-highlight"` | 렌더 구조/클래스 전환 | 해당 없음(정적) | 확정(이름 Q&A, 2026-11-30) |
| `emphasis` | base 코드: semibold 선행 span "This is a rare find." | string, 기본 Figma 샘플 | highlight 본문 앞 semibold span | — | 확정(Content API Q&A) |
| `text` | base 코드: regular 나머지 문장 | string, 기본 Figma 샘플 | highlight 본문 regular 부분 | — | 확정(Content API Q&A) |
| `title` | 232:2131 "Your reservation" | string, 기본 Figma 샘플 | cancelation 제목(18sb) | — | 확정(Content API Q&A) |
| `status` | 232:2135 "CANCELED" | string, 기본 Figma 샘플 | cancelation 상태 라벨(12px/590, danger) | — | 확정(Content API Q&A) |
| `name` | 232:2137 "tiny house, tiny farm" | string, 기본 Figma 샘플 | cancelation 숙소명(16sb) | — | 확정(Content API Q&A) |
| `code` | 232:2138 "Reservation code: XMPQKAPZ6D" | string, 기본 Figma 샘플 | cancelation 예약 코드(12r) | — | 확정(Content API Q&A) |
| `className` | kit 규약(기존 부품 공통) | string, 선택 | root에 병합 | — | 확정(kit 규약) |

- 이벤트 없음: 클릭/콜백 prop 없음(§2 확정). 회색 박스는 고정 placeholder — 이미지 prop 없음(학생이 "Keep as gray placeholder" 선택).
- CANCELED 텍스트 스타일: 12pt Regular family/size/tracking 토큰 + `--font-weight-type-body-copy-13pt-semibold`(590) — kit에 12pt Semibold 스타일이 없어 학생이 이 조합을 직접 선택(2026-11-30, Card Q-06 선례와 같은 방식).
- root: `data-testid="ds-callout"`, 정적 카드 — 접근성은 기본 정적 마크업(heading 없음: Figma에 heading 시맨틱 근거가 없어 `<p>`/`<span>` 유지).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름 — Figma "Callouts"가 기존 부품명과 불일치(사전 분석 name check) | Callout 신규 / Callouts 신규 / Notification 매핑 | Callout | closed |
| Q-02 | 역할·콘텐츠 API — 텍스트가 샘플 데이터로 보임 | props+샘플 기본값(정적) / 고정 복사문 / children 슬롯 | Props, samples as defaults (정적 정보 카드) | closed |
| Q-03 | Cancelation 회색 박스 108×72의 정체 | 고정 placeholder / 이미지 슬롯 / 제거 | Keep as gray placeholder | closed |
| Q-04 | 색 역할 + 아이콘 신규 토큰 2개(§6 표) | Use these roles / Change some roles | Use these roles | closed |
| Q-05 | "CANCELED" 12px/590 — 12pt Semibold 토큰 부재 | 12pt size+590 weight 토큰 / 13pt Semibold / 신규 타이포그래피 토큰 | 12pt size + 590 weight token | closed |

- Q: 부품 이름은? → A: Callout (chosen in chat)
- Q: 콘텐츠 API와 역할은? → A: Props with Figma sample defaults, static informational card (chosen in chat)
- Q: 회색 박스는? → A: Keep as gray placeholder (chosen in chat)
- Q: 색 역할 표와 아이콘 토큰 2개 추가를 쓸까? → A: Use these roles (AI proposal, chosen in chat)
- Q: CANCELED 텍스트 스타일은? → A: 12pt Regular family/size + 590 weight token (AI proposal, chosen in chat)

모든 질문 해결 → `open_questions: 0`. 새 수정이 기존 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 돌린다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 349×86(±폰트), 흰 배경 #FFFFFF, 1px #DDDDDD, radius 12, padding 24 | 실제 iframe / computed style / 스크린샷 (stories) | |
| 모든 상태·크기 | Cancelation 361×165 구조(gap 24/16/2/8, 회색 박스 108×72) | 원본 대조 / computed style | |
| 아이콘과 노출 조건 | imgGroup1 경로·30.742×29.79·left 0.63 top 1.1·색 2개 정확, Property Highlight에서만 노출 | 원본 asset·DOM·스크린샷 대조 | |
| 클릭·입력·선택 등 기능 | 없음(정적) — 두 variant가 기본 복사문으로 렌더 | story render 확인 | |
| disabled / Tab / Focus | 없음 — Tab으로 포커스되지 않음 | story play(userEvent.tab, 포커스 안 됨 확인) | |
| Nested parts identity | 해당 없음 — kit import 없음(§4 confirmed absence) | N/A | |
| Nested part → composite callback | 해당 없음 | N/A | |
| 공통 규칙 및 기존 사용처 | G1–G16 통과, 타입 오류 없음, 기존 부품 무변경 | `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`. 치수는 measured px를 `--spacing` 배수로 표현(Card 선례): root padding 6×, highlight gap 2×, cancelation gap 6×/4×/0.5×/2×, width 87.25×/90.25×, 아이콘 박스 8×, 회색 박스 27×18. line-height는 facts 측정 박스 높이(Card 선례): 18sb=5.25×, 16=4.75×, 12=3.5×. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-05 (2026-11-30 대화, §9).
- 승인한 revision: 미승인 (revision 1 대기).
- 구현 전에 남은 조건: (1) 학생의 이 계획 승인, (2) `docs/plans/tokens.md` rev6 승인 + `pnpm ds:apply-token-plan docs/plans/tokens.md` 적용(아이콘 토큰 2개 생성).
