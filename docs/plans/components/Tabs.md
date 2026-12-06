---
kind: component
component: Tabs
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=229-2214
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Tabs "underline" 변형 (Figma: Underline Tabs)

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다.

요청: Figma 노드 229:2214 "Underline Tabs" 세트를 기존 Tabs 컴포넌트의 새 `underline` 변형으로 추가 (Q-01 사용자 확정, revision 1 승인·구현·검증 완료 2026-12-04~05). **Revision 2**: Figma 노드 237:2219 "Pill Tabs" 세트(kit 사전 로드 완료 2026-12-05)를 새 `pill` 변형으로 추가 (Q-05 사용자 확정) — §12 참조.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Underline Tabs" (229:2214, 16 변형 전체) 를 기존 Tabs의 `underline` 변형으로 구현. 변형당 임의 탭 하나(아이콘 유무 × Line(선택) × 상태)의 시각 계약.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09; work card v1.0.
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 (G02~G07, C03~C12, §4, P04~P07, V01~V05).
- Figma 파일·노드·조회 시점·캐시 여부: 파일 FtOv31ShHb3KoebpZOd56N, 파트 노드 229:2214. prompt hook 사전 분석 + `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-229-2214.md` 및 16개 변형 facts 파일 전부 읽음 (2026-12-04). 누락 SVG 2건(imgGroup1 f56ea8f1…, imgLine5 363362aa…)은 facts 지시대로 localhost:3845에서 받아 원본 확인. `pnpm ds:figma` 재조회 없음.
- 대상 코드·토큰 기준 버전: `src/components/Tabs/{Tabs.tsx,Tabs.css,Tabs.stories.tsx}` (starter, baseline `components.baseline.json` "Tabs" composite, variant line|contained, size sm|md, orientation horizontal|vertical). 토큰: `src/tokens/tokens.css` 현행 본.
- Pill Tabs (237:2219): revision 1 시점에는 facts 부재(BLOCKED_INPUT)였음. 2026-12-05 학생이 링크를 다시 보내 kit 훅이 사전 로드 → `facts-FtOv31ShHb3KoebpZOd56N-237-2219.md` + 변형 facts 2건 전부 읽음. revision 2 범위(§12).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 기존 Tabs는 role=tablist/tab/tabpanel 복합 부품 (Tabs.tsx, baseline). Figma 파트는 탭 1개의 시각 (229:2214) | 기존 Tabs에 `underline` 변형 추가 — 트리거(탭 버튼)의 시각만 Figma 계약, 리스트/패널/동작은 기존 유지 | Q-01 확정 (chosen in chat) |
| 누를 수 있는 영역 | Figma 변형은 탭 트리거 하나 (icon 24×24 + label 14px + underline 2px) | 트리거 전체(아이콘+라벨+밑줄 영역)가 기존 `ds-tabs__tab` 버튼 | Q-01 확정 |
| 클릭/선택/열림 동작 | 그림 자체의 동작 입력 없음. Line=On/Off 축 존재 | Line=On = 선택된 탭(밑줄=선택 표시). 클릭 → 기존 select()/onTabChange 유지 | Q-03 확정 (chosen in chat) |
| 키보드·포커스 범위 | Focus 변형 4종: 링 박스가 탭 자기 내용(아이콘+라벨 또는 라벨)만 감쌈 (§5) | 기존 roving tabindex·화살표 키 유지; State 축 Default/Hover/Pressed/Focus → CSS :hover/:active/:focus-visible (상태 prop 없음) | Q-03 확정 |
| disabled 동작 | Figma에 Disabled 변형 없음 (16종 목록에 부재 확인) | 기존 Tabs disabled 계약 유지 (native disabled, --color-text-disabled) — 새 시각 없음 | 기존 starter 동작 유지로 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Tabs` (public import `@/components/Tabs`). 사용처: stories와 `src/docs/CATALOG.md` 문서 외 코드 컨슈머 없음 (grep 확인).
- 기존 props·stories 지원 범위: variant line|contained, size sm|md, orientation horizontal|vertical, items/defaultTab/onTabChange/label. TabItem: id/label/content/disabled.
- 기존 원본 수정 이유: Figma 이름 "Underline Tabs"가 기존 Tabs의 종류로 판정되었고 사용자가变형 추가로 확정 (Q-01). 기존 line/contained 시각·API·동작은 보존.
- 변경할 파일: `src/components/Tabs/Tabs.tsx` (TabsVariant에 "underline" 추가, TabItem에 선택 `icon?: ReactNode` 추가, underline 변형에서 아이콘 렌더), `Tabs.css` (`.ds-tabs--underline` 스코프 시각만 추가), `Tabs.stories.tsx` (underline 스토리 + dome 아이콘 예시, play 함수).
- 영향받는 기존 사용처: 없음 (line/contained CSS·동작 불변; icon 미지정 시 DOM 동일).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Dome (235:1804) | unknown — 메타데이터/생성 코드가 원본 컴포넌트명을 노출하지 않음 | none confirmed | 150:2355, 225:1728, 225:1727, 229:1867, 229:1866 (Icon=On 상태들; 아이콘 SVG 자체는 16종 전부에서 동일 geometry) | none — drawn inside this part from the Figma SVG: TabItem.icon 선택 슬롯, 스토리 예시는 Figma dome SVG(24×24, 단색 → currentColor)를 Tabs 안에서 인라인 렌더 | confirmed |

- 확정 근거: Q-02에서 사용자가 "Optional icon slot per tab" 선택 (chosen in chat). kit Icon 파트(add/close/search, starter-spec)에는 dome이 없어 Icon 수정 없이 이 부품 내부绘制.
- Dome (235:1853)은 사전 분석이 "이 부품 안쪽 레이어"로 판정 → Nested parts 행 불요, 자기 자신 import 없음.
- 그 외 Figma 인스턴스 없음 (facts "Nested parts" 절에 Dome 1건뿐). 다른 kit 부품 import 없음 (Text 미사용 — 라벨은 기존 탭 버튼 텍스트).

## 5. Figma 상태·크기 전체 목록

공통 구조 (facts 기본 코드 150:2355 외 15종): 세로 플렉스, 가운데 정렬. 아이콘(24×24) ↔ 라벨 블록 gap 8px; 라벨(14px) ↔ 밑줄 gap 16px; 밑줄은 높이 2px, 폭=라벨 폭(40/37/39px 측정값 모두 라벨 실측폭과 일치 → CSS 100%). Icon=On 라벨은 SF Pro Semibold 590, Icon=Off 라벨은 Regular 400 (16종 전체에서 이 축을 따름 — 측정 사실). lineHeight는 Figma 내보내기 코드 기준 `leading-normal`(텍스트 스타일 명세 lineHeight 100과 내보내기 normal이 달라 내보내기 값 따름).

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 150:2355 Default, Line=On, Icon=On (base, 40×65) | facts 기본 코드 | 지속: 선택됨 | 트리거 1개 | text/icon/underline #222222, Semibold 590, gap 8/16, underline 40×2 | 있음 | aria-selected=true + icon | 확정 |
| 229:2085 Default, Line=On, Icon=Off (37×33) | 변형 facts | 지속: 선택됨 | 트리거 | 라벨 "Stays" Regular 400 #222222, underline 37×2 #222222, gap 16 (아이콘 없어 gap 8 없음) | 없음 | aria-selected=true | 확정 |
| 225:1692 Default, Line=Off, Icon=On (40×49) | 변형 facts | 지속: 미선택 | 트리거 | text/icon #717171, Semibold, underline 없음 | 있음 | aria-selected=false + icon | 확정 |
| 229:2086 Default, Line=Off, Icon=Off (37×17) | 변형 facts | 지속: 미선택 | 트리거 | Regular 400 #717171, underline 없음 | 없음 | aria-selected=false | 확정 |
| 225:1728 Hover, Line=On, Icon=On (40×65) | 변형 facts | :hover (선택됨) | 트리거 | text/icon #222222 유지, underline만 #D3D3D3 | 있음 | :hover + [aria-selected=true] | 확정 |
| 229:2087 Hover, Line=On, Icon=Off (39×33) | 변형 facts | :hover (선택됨) | 트리거 | text #B0B0B0 Regular, underline 39×2 #B0B0B0 | 없음 | :hover + [aria-selected=true], icon 없을 때 | 확정 |
| 225:1727 Hover, Line=Off, Icon=On (40×49) | 변형 facts | :hover (미선택) | 트리거 | text/icon #717171 → #222222 (어두워짐), underline 없음 | 있음 | :hover + [aria-selected=false] | 확정 |
| 229:2084 Hover, Line=Off, Icon=Off (37×17) | 변형 facts | :hover (미선택) | 트리거 | text #B0B0B0 Regular | 없음 | :hover + [aria-selected=false], icon 없을 때 | 확정 |
| 229:1866 Pressed, Line=On, Icon=On (40×65) | 변형 facts | :active (선택됨) | 트리거 | hover와 동일: text #222222, underline #D3D3D3 40×2 | 있음 | :active + [aria-selected=true] | 확정 |
| 229:1867 Pressed, Line=Off, Icon=On (40×49) | 변형 facts | :active (미선택) | 트리거 | text/icon #222222, underline 없음 | 있음 | :active + [aria-selected=false] | 확정 |
| 229:2082 Pressed, Line=On, Icon=Off (39×33) | facts 색 목록 + SVG 목록 (imgLine5 #B0B0B0 39px) | :active (선택됨) | 트리거 | text #B0B0B0, underline #B0B0B0 | 없음 | :active + [aria-selected=true], icon 없을 때 | 확정 |
| 229:2081 Pressed, Line=Off, Icon=Off (37×17) | facts 색 목록 | :active (미선택) | 트리거 | text #B0B0B0 | 없음 | :active + [aria-selected=false], icon 없을 때 | 확정 |
| 225:1762 Focus, Line=On, Icon=On (60×75) | 변형 facts | :focus-visible (선택됨) | 트리거 | 둥근 링 박스: border 2px #222222, radius 8px, padding 10px가 아이콘+라벨(gap 8)을 감쌈; underline 40×2 #222222은 박스 밖 아래 (gap 6); text #222222 | 있음 | :focus-visible + [aria-selected=true] | 확정 |
| 229:2083 Focus, Line=On, Icon=Off (72×51) | 변형 facts | :focus-visible (선택됨) | 트리거 | 이중 링: 바깥 border 2px #222222 radius 8, 안쪽 border 2px #D3D3D3 radius 8 padding 상16/좌우16/하2; 라벨 #222222 Regular + underline 40×2 #222222이 안쪽 박스 안 | 없음 | :focus-visible + [aria-selected=true], icon 없을 때 | 확정 |
| 227:1790 Focus, Line=Off, Icon=On (60×69) | 변형 facts | :focus-visible (미선택) | 트리거 | 링 박스 border 2px #222222 radius 8 padding 10가 아이콘+라벨을 감쌈; underline 없음; text #222222 | 있음 | :focus-visible + [aria-selected=false] | 확정 |
| 229:2080 Focus, Line=Off, Icon=Off (69×49) | 변형 facts | :focus-visible (미선택) | 트리거 | 이중 링: 바깥 #222222, 안쪽 #D3D3D3 padding 16; 라벨만 #222222 Regular | 없음 | :focus-visible + [aria-selected=false], icon 없을 때 | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 링은 탭 자기 내용만 감싼다 (Frame 59/58/61 "surrounds the part=false" + 변형 코드 구조). 아이콘 탭: 링 안 = 아이콘+라벨, 선택 밑줄은 링 밖 아래. 아이콘 없는 탭: 이중 링(바깥 #222222, 안 #D3D3D3)이고 선택 밑줄은 안쪽 링 내부. CSS 구현: `:focus-visible`에서 radius 8px 링 — 아이콘 탭은 단일 링(`--color-border-dark`), 아이콘 없는 탭은 바깥 링(`--color-border-dark`) + 인접 안쪽 링(`--color-border-focus`, inset box-shadow 2px). 레이아웃 이동 방지 방식(outline/box-shadow 또는 예약 border)은 구현 세부 — 측정값(2px, radius 8, ring-내용 거리: 아이콘 10px / 텍스트 16px) 준수를 검증에서 확인.
- Figma에 실제로 없는 상태·조합: Disabled 변형 없음(16종 목록 확인) → 기존 starter disabled 계약 유지. 사이즈 축 없음(단일 크기). Line=On+미선택 같은 모순 조합 없음.
- 미조회/실패/잘린 응답: 없음 — 16/16 변형 facts 읽음, 누락 SVG 2건 원본 수신 확인.
- "Stays (text)" 추가 레이어(사전 분석 Extra layers) = Icon=Off 변형들의 라벨 텍스트 자체(37×17, 위치 0,0)로 확인 — 변형 코드에서 라벨 `<p>`임. 별도 오버레이 아님. Frame 58/59/61 = Focus 변형들의 링/레이아웃 프레임으로 확인(§5 행 참조).

## 6. 색·alpha·디자인 토큰 대응

Figma 변수: Shade 02 #222222, Neutral 04 #D3D3D3, Neutral 06 #B0B0B0, Neutral 07 #717171. 전부 alpha 1.0, 배경 투명(컴포넌트 fill 없음 — 부모 캔버스 흰색과 분리 확인: 어떤 변형에도 배경 fill 없음).

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 선택 탭 text/icon (Default/Pressed, Icon=On) | #222222 / Shade 02 | --color-shade-02 | --color-text (텍스트) | #222222 | 일치 | — |
| 선택 탭 underline (Default, Focus) | #222222 / Shade 02 | --color-shade-02 | --color-border-dark (선) | #222222 | 일치 (값·역할: 어두운 선) | — |
| 미선택 탭 text/icon (Default) | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary (텍스트) | #717171 | 일치 | — |
| 미선택+아이콘 탭 hover/pressed text/icon | #222222 / Shade 02 | --color-shade-02 | --color-text | #222222 | 일치 | — |
| 선택+아이콘 탭 hover/pressed underline | #D3D3D3 / Neutral 04 | --color-neutral-04 | --color-border-focus | #D3D3D3 | 값 일치, 역할은 focus 선 토큰을 hover/pressed 선에 사용 | Q-04 사용자 확정 (chosen in chat) |
| 아이콘 없는 탭 hover/pressed text + underline | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-border-strong | #B0B0B0 | 값 일치, 텍스트 토큰 부재로 border 토큰 사용 | Q-04 사용자 확정 (chosen in chat) |
| Focus 바깥 링 (4종 공통) | #222222 / Shade 02 | --color-shade-02 | --color-border-dark | #222222 | 일치 | — |
| Focus 안쪽 링 (Icon=Off 2종) | #D3D3D3 / Neutral 04 | --color-neutral-04 | --color-border-focus (focus 링 — 역할 일치) | #D3D3D3 | 일치 | — |
| 아이콘 SVG fill | #222222(선택)/#717171(미선택) — 단색 | — | currentColor (라벨 색 상속) | 라벨과 동일 | 단색 승인 사례 | Q-02 확정 |

- 컴포넌트 fill과 부모 배경 구분: 모든 변형 배경 투명, 부모 캔버스에만 의존 → 배경색 추가 없음.
- 같은 값 후보 다수일 때 선택 근거: #222222 → 역할 기준 text(#222222 텍스트/아이콘) vs border-dark(선·링). #B0B0B0/#D3D3D3 → 텍스트 역할 토큰 부재, Q-04에서 사용자가 exact-value 토큰 사용 확정.
- 신규 token: 없음. 기존 semantic만으로 구현 가능(위 표).
- 토큰 생성 경로·검증 계획: 해당 없음 (.ds/tokens 직접 수정 없음).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| dome 아이콘 (imgGroup 7e837e2e…, imgGroup1 f56ea8f1…) | facts 인라인 SVG + curl 수신본; 단일 path (M22.2857 0V5.81657…Z) | 24×24, fill #222222(선택·hover·pressed·focus)/#717171(미선택 default) → currentColor, stroke 없음, 회전 없음 | Icon=On 16중 8종 전부 (라인 위/아래 무관) | Icon=Off 8종 | 확정 (Q-02) |
| underline (imgLine4 df2dab54… 외 Line5 5종) | facts 인라인 SVG: `<line y1=1 x2=40/39/37 y2=1 stroke-width=2>` | 높이 2px, 폭=라벨 폭(40 "Dome"/37 "Stays" default/39 "Stays" #B0B0B0 hover — 모두 라벨 실측폭), 색 §6, 회전 없음 | Line=On 전 상태 | Line=Off 전 상태 | 확정 — CSS 2px 선(배경/border)으로 구현, SVG asset 불요 (단순 straight line, geometry=폭100%×2px) |

- 아이콘은 JSX 인라인 SVG로 geometry/path 그대로 복사, fill=currentColor(단색 승인). img src 문자열 SVG 금지 준수.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | 기존 공개 prop + Q-01 | "line"(기본) \| "contained" \| **"underline"** | underline: §5·§6 시각; 기존 두 변형 불변 | 기존과 동일 | 확정 (Q-01) |
| items[].icon (신규) | Figma Icon 축 + Q-02 | 선택 ReactNode, 기본 없음 | underline 변형에서 라벨 위 24×24 영역 렌더(gap 8px); 미지정 시 Icon=Off 계약. line/contained 변형에서는 이번 revision 범위 아님(원본 없음 → 렌더하지 않음) | 아이콘은 장식(aria-hidden 상당) — 라벨이 접근 이름 | 확정 (Q-02) |
| 선택 (Line 축) | Q-03 + 기존 aria-selected | — | 선택 탭: 밑줄 표시 + §6 선택 색; 클릭 → 기존 select() → onTabChange(id) | 기존 roving tabindex, ←→/↑↓/Home/End 유지 | 확정 (Q-03) |
| onTabChange / defaultTab / size / orientation / label | 기존 공개 API (Tabs.tsx) | 불변 | 불변 — underline 변형에서도 동일 동작 | 불변 | 기존 유지 |
| disabled (TabItem) | 기존 API; Figma Disabled 부재 | 불변 | native disabled, 클릭 불가, 기존 --color-text-disabled 시각 | 화살표 이동 시 건너뜀(기존) | 기존 유지 |

- 상태 prop 없음: Hover/Pressed/Focus는 :hover/:active/:focus-visible CSS 전용 (Q-03 확정).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma 이름 "Underline Tabs" vs 기존 Tabs(line, contained) — 새 변형인가 새 부품인가 (사전 분석 name check) | A: Tabs에 "underline" 변형 추가 / B: 별도 UnderlineTabs 부품 | A — Q: add "underline" variant to Tabs → A: Add "underline" variant to Tabs (chosen in chat) | resolved |
| Q-02 | Nested instance Dome (235:1804) 원본 컴포넌트 unknown (facts "ask" 행) | A: 탭별 선택 아이콘 슬롯, Figma dome SVG를 Tabs 내부绘制 / B: kit Icon 매핑(Icon 자체 개정 선행 필요) / C: 아이콘 제외 | A — Q: optional icon slot per tab → A: Optional icon slot per tab (chosen in chat) | resolved |
| Q-03 | Line/State 축 해석 — 그림만으로 역할 결정 금지 규칙 | A: Line=선택(밑줄=선택 표시), State=CSS pseudo-state / B: Line은 독립 표시 prop | A — Q: Line = selected, states = CSS pseudo-states → A: Yes, Line = selected (chosen in chat) | resolved |
| Q-04 | hover/pressed #B0B0B0·#D3D3D3에 텍스트 역할 토큰 부재 (값 일치 후보: --color-border-strong, --color-border-focus) | A: exact-value 토큰 사용(역할跨界 사용자 확인) / B: hover 색 변화 생략(default 색 유지) | A — Q: use exact-value tokens → A: Use the exact-value tokens (chosen in chat) | resolved |

- 모든 질문 해결 → `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 배경 투명, 흰 캔버스에서 #222222/#717171 텍스트 가시 | Storybook iframe 실제 렌더 + computed style | |
| 모든 상태·크기 | §5 16행 각각: 색·굵기(590/400)·gap 8/16·underline 2px×라벨폭·링 2px radius 8 | 실제 포인터 hover/mousedown(Playwright), Tab focus, computed style 대조 | |
| 아이콘과 노출 조건 | icon 지정 탭만 24×24 dome, currentColor로 라벨 색 추종 | DOM(SVG path 동일성) + 스크린샷 대조 | |
| 클릭·선택 기능 | 클릭 → 해당 탭 선택(밑줄 이동), onTabChange(id) 호출 | play + fn() 콜백 assertion | |
| disabled / Tab / Focus | disabled 탭 클릭 무반응·화살표 건너뜀; roving tabindex 유지 | play 키보드 검사 | |
| Nested parts identity | Nested kit 파트 없음(§4 confirmed: 내부绘制) — 해당 검사 N/A, dome SVG가Tabs 루트 내 인라인임을 DOM으로 확인 | ai:verify DOM check | |
| Nested part → composite callback | kit 자식 부품 없음 → N/A (아이콘은 장식, 클릭은 탭 버튼 자체가 수신 → onTabChange 호출은 위 행에서 검증) | play | |
| 공통 규칙 및 기존 사용처 | line/contained 시각·동작 불변(회귀 없음), G1(semantic 토큰만) 준수 | `pnpm typecheck`, `pnpm ds:guard`, 기존 스토리 렌더 | |

필수 명령: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`. 아직 수행 전 — 통과로 기록하지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-04 (모두 chosen in chat, §9).
- 승인한 revision: **revision 1** — 2026-12-04 사용자가 채팅에서 "Approve revision 1" 선택. 구현·검증 완료(ai:check/ai:verify/typecheck/ds:guard 통과), 학생 시각 검토 완료(2026-12-05 "The Storybook error is fixed, and the Tabs story now works"). 후속 스토리 레이아웃 고정 수정(학생 요청, 탭 행 위치 안정화)은 시각 계약 변경 없는 story/CSS 내부 구현 조정이었다.
- 구현 전에 남은 조건: **revision 2 (pill 변형, §12)** 요약 승인 대기.

## 12. Revision 2 — Tabs "pill" 변형 (Figma: Pill Tabs 237:2219)

> revision 1(underline) 내용은 위 섹션대로 확정·구현 완료. 아래는 237:2219 추가분만 다룬다.

### 12.1 요청과 출처

- 요청: Figma 노드 237:2219 "Pill Tabs" (3 변형 전체) 를 기존 Tabs의 `pill` 변형으로 구현 (Q-05 확정).
- Source URL: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=237-2219
- 읽음: prompt hook 사전 분석(2026-12-05) + `facts-FtOv31ShHb3KoebpZOd56N-237-2219.md` + 변형 facts 237:2216(Hover)·237:2218(Focus) 전부. 미조회/실패 없음. SVG 없음(3종 모두 "no SVG found" 확인 — 아이콘 없는 부품).

### 12.2 측정 사실 (310×41, 3 변형 공통 구조)

- 트랙(리스트): 배경 #EBEBEB, radius 50px(=full pill), padding 4px, 가로 flex, pill 사이 gap 0, items-start.
- pill 2개: 각각 고정 폭 151px(=트랙 내용폭 절반), padding 좌우 12px·상하 8px, radius 500px(=full), 중앙 정렬 텍스트.
- 텍스트: 14px SF Pro Semibold 590, #222222 — **선택/미선택/hover/focus 전부 동일** (색 변화 없음).
- 선택 pill(Default 기준 오른쪽): 배경 #FFFFFF + drop shadow `0px 6px 8.5px rgba(0,0,0,0.08)`.
- Hover(237:2216, 미선택 pill): 배경 #FFFFFF, **그림자 없음**. 선택 pill은 불변.
- Focus(237:2218, 선택 pill): 배경 #F7F7F7 + border 2px #222222 (안쪽 stroke, pill 크기 151 유지), 그림자 유지.
- 배경 투명도: 트랙만 #EBEBEB fill, pill은 선택/hover/focus 시에만 fill; 부모 캔버스 의존 없음.
- Figma에 없는 것: Pressed 상태 없음(3종 목록 확인) → :active 추가 시각 없음(hover 시각이 press 중에도 유지되는 것은 CSS 자연 동작). 사이즈 축 없음. 세로 방향 없음. 아이콘 없음.

### 12.3 상태 매핑 (AI 해석 → 사용자 확정)

| Figma | 코드 매핑 | 근거 |
|---|---|---|
| 선택 pill (흰 배경+그림자) | `[aria-selected="true"]` | Q-03에서 확립된 Line=선택 매핑과 동일 방식; segmented control에서 흰 pill=선택 (사용자 Q-05로 pill 변형 추가 확정) |
| State=Hover | `:hover:not(:disabled)` (미선택 pill: 흰 배경) | 측정 사실 12.2 |
| State=Focus | `:focus-visible` (2px #222222 링 + #F7F7F7 배경) | 측정 사실; 미선택 pill 포커스도 동일 처리 (Q-08 확정) |
| State=Pressed | 원본에 없음 → 시각 규칙 추가 안 함 | 12.2 |

### 12.4 토큰 대응

| 요소 / 상태 | Figma 값 | semantic 토큰 | 값·역할 일치 | 비고 |
|---|---|---|---|---|
| 트랙 배경 | #EBEBEB / Neutral 02 | --color-surface-subtle | 일치 (surface 역할, exact) | 사전 분석이 유일한 동값 토큰으로 제시 |
| pill 텍스트 (전 상태) | #222222 / Shade 02 | --color-text | 일치 (텍스트 역할) | 동값 후보 border-dark/surface-dark 중 텍스트 역할 선택 |
| 선택 pill 배경 | #FFFFFF / Shade 01 | --color-surface-raised | 일치 (떠 있는 surface 역할, exact) | 동값 후보 bg/on-primary 중 역할 적합 |
| hover pill 배경 (미선택만) | #FFFFFF (Figma 원본) → **학생 요청 변경: #DDDDDD** | --color-border (Neutral 03, exact) | 값 일치, 배경에 border 역할 토큰 사용(역할跨界) | Q-09 사용자 확정 — hover가 선택(흰색)과 동일 색이라는 학생 지적에 따른 Figma 편차. 선택 pill에는 hover 색 적용 안 함(Figma Hover 변형에서도 선택 pill 불변) |
| 선택 pill 그림자 | 0px 6px 8.5px rgba(0,0,0,0.08) — **exact 토큰 없음** | --shadow-md (0 4px 12px rgba(0,0,0,.08)) | alpha 일치, geometry 근사 | Q-07 사용자 확정 (근사 사용 승인) |
| focus pill 배경 | #F7F7F7 / Neutral 01 | --color-surface | 일치 (exact) | |
| focus 링 | 2px #222222 / Shade 02 | --color-border-dark (+ --border-width-thick) | 일치 (선 역할) | |
| pill/트랙 radius | 500px / 50px | --radius-full | 일치 (full pill) | |
| 트랙 padding | 4px | calc(var(--spacing) * 1) | 일치 | |
| pill padding | 12px / 8px | calc(var(--spacing) * 3) / calc(var(--spacing) * 2) | 일치 | |
| 텍스트 size/weight | 14px / 590 | --text-body-2 / --font-weight-type-body-copy-14pt-semibold | 일치 | underline 변형과 동일 |

- 신규 토큰 없음. literal 없음.

### 12.5 API와 파일 변경

- `TabsVariant`에 `"pill"` 추가 (line|contained|underline|pill). 다른 공개 API 변경 없음 — items/onTabChange/roving tabindex/패널/disabled 모두 기존 계약 유지.
- pill 변형에서 TabItem.icon은 원본이 없으므로 렌더하지 않음 (지정해도 무시 — §8 underline 전용 원칙과 동일).
- size 축: Figma 원본 없음 → pill은 size(sm/md)에 반응하지 않고 12.2 측정 padding 고정 (기존 `.ds-tabs--sm` 전역 규칙이 pill에 적용되지 않도록 스코프 우선순위 처리).
- orientation: 원본이 가로뿐 → vertical에서도 트랙을 세로로 쌓는 기본 구조만 유지(측정값 재정의 없음, 별도 시각 계약 없음 기록).
- 변경 파일: `Tabs.tsx`(variant union), `Tabs.css`(`.ds-tabs--pill` 스코프), `Tabs.stories.tsx`(Pill 스토리 + play + Matrix에 pill 행 추가). pill 행 등폭: Q-06 확정(flex: 1 1 0).
- 포커스 링 layout-shift 방지: 2px 투명 border 상시 예약(focus 시 border-color만 변경) — Figma 안쪽 stroke와 동일 방식, pill 크기 불변.
- 기존 line/contained/underline 시각·동작 불변 (회귀 없음).

### 12.6 Nested parts

- Figma 인스턴스 없음 (facts에 Nested parts 절 없음, SVG 0건) — nested kit 파트 없음. 라벨은 기존 탭 버튼 텍스트.

### 12.7 Q&A (revision 2)

| 질문 ID | 미확정 항목 | 사용자 답 | 상태 |
|---|---|---|---|
| Q-05 | pill을 Tabs 변형으로 추가 vs 새 부품 (hook name check) | Q: add "pill" variant to Tabs → A: Add "pill" variant to Tabs (chosen in chat) | resolved |
| Q-06 | pill 폭: Figma 고정 등폭(151px)의 실제 구현 방식 | Q: equal-width pills → A: Equal-width pills (flex:1, chosen in chat) | resolved |
| Q-07 | drop shadow exact 토큰 부재 | Q: which shadow token → A: --shadow-md (chosen in chat, 근사 승인) | resolved |
| Q-08 | 미선택 pill의 focus 시각 (원본 부재) | Q: focus treatment for unselected pill → A: Same focus treatment (2px #222 링 + #F7F7F7 배경, chosen in chat) | resolved |
| Q-09 | (revision 3) 학생 요청: "hover가 선택과 같은 색이라 더 어둡게 바꿔 달라" — Figma hover(#FFFFFF) 편차 | Q: darker hover color → A: #DDDDDD via --color-border (chosen in chat; 후보: --color-surface #F7F7F7 / 신규 surface-hover 토큰) | resolved |

- open_questions: 0 (모든 질문 해결).

### 12.8 검증 계획 (revision 2 추가분)

| 확인 대상 | 기대 결과 | 방법 |
|---|---|---|
| Pill 스토리 렌더 | 트랙 #EBEBEB full-radius, 선택 pill 흰 배경+그림자, 등폭 | ai:verify + computed style |
| 선택 전환 (마우스/키보드) | 흰 pill+그림자가 이동, onTabChange 호출, 탭 행 위치 불변(기대: 등폭이라 이동 0) | play (click + ArrowRight, rect assertion — 기존 expectStableRowPosition 재사용) |
| hover | 미선택 pill 배경 --color-surface-raised, 그림자 없음 | play computed style |
| focus-visible | 2px #222 링 + #F7F7F7 배경, pill 크기 불변 | play (rect 불변 + 포커스 시 border/background; 브라우저 휴리스틱 감안 조건부 ring 검증 — underline과 동일 방식) |
| 회귀 | line/contained/underline 스토리 전부 기존대로 통과 | ai:verify Tabs (전체 스토리) |
| 공통 | typecheck, ds:guard(G1 semantic-only), ai:check Tabs | 커맨드 실행 |

### 12.9 사용자 검토 (revision 2)

- 승인한 revision: **revision 2** — 2026-12-05 "Approve revision 2" (chosen in chat). 구현·검증 완료: kit 검사(ai:check/ai:verify/typecheck/ds:guard) + 실측 Playwright 검사 19건 전부 통과(hover/focus/선택/위치 불변).
- revision 3 변경: 미선택 pill hover 배경을 --color-surface-raised(#FFFFFF) → --color-border(#DDDDDD)로, hover 규칙을 미선택 pill에만 적용 (Q-09). 나머지 계약 불변.
- 승인 대기: revision 3.
