---
kind: component
component: Tooltip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2931
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Tooltip (Figma "Tooltips")

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Tooltips 세트(노드 235:2931)로 기존 starter `Tooltip` 부품 업데이트. 학생이 Union 노드 링크(235-2863)도 보냄 — 해당 Union 형태는 facts 파일의 SVG로 모두 읽힘(아래 §7).
- 읽은 공통 규칙: `docs/ai/work-card.md` (design-system work card v1); 세부 규칙 `docs/ai-component-workflow.md` §§1–5 참조 대상.
- 읽은 스펙: `docs/ai-design-system-spec.md` §§2–6,9 (세부 필요 시).
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N, part 235:2931, prompt hook 사전 판독(현재 메시지, "[Kit checks on]" 확인), facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-235-2931.md` + 변형 코드 파일 235:2881/3174/3288/3294/3264/2932/2950/2959. 누락 asset 3개(clear1, Left Union1, Right Union1)는 localhost:3845에서 curl로 원본 경로 확보(2026-12-04).
- 대상 코드·토큰 기준 버전: `src/components/Tooltip/*` (starter, 미수정), `src/tokens/tokens.css` (학생 팔레트, source 25be3ec1dc401b45).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: 253px 폭 말풍선 카드, 본문 텍스트 + 선택 Title + close(X) 버튼, 화살표 방향 4종, White/Black 2색 (235:2931 전 변형) | 항상 보이는 단독 카드(앵커 없음)로 기존 Tooltip 업데이트 | 확정 (Q-01 → A "Card as in Figma", chosen in chat) |
| 누를 수 있는 영역 | close "clear" 32×32, top 8 right 8 (Right 변형 right 5) — 전 변형에 존재 | close 버튼만 클릭 가능 (실제 `<button type="button">`) | 확정 (Q-01) |
| 클릭/선택/열림 동작 | Figma에 열림/닫힘 트리거 명세 없음; 기존 코드: hover/focus로 열림, Esc 닫힘 | hover/focus 열림·앵커·Esc 제거; X 클릭 시 카드 숨김 + `onClose()` 호출 | 확정 (Q-01 → A, chosen in chat) |
| 키보드·포커스 범위 | 기존 코드: 앵커 tabIndex=0, role="tooltip", Esc 닫힘 | 앵커 제거에 따라 role="tooltip"/aria-describedby 제거(연결될 앵커가 없음); close 버튼은 Tab 도달·Enter/Space 클릭 가능, focus 링은 starter 기존 패턴 재사용(:focus-visible outline 2px --color-primary, offset 2px) — 새 시각 발명 없음 | 확정 (Q-01, 기록된 해석 포함) |
| disabled 동작 | Figma에 disabled 변형 없음 | disabled 없음 (prop 추가 안 함) | 확정 (사실: 변형 목록에 없음) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Tooltip/Tooltip.tsx` (starter). 공개 import: `import { Tooltip } from "@/components/Tooltip"`. 사용처: 없음 (`src/` grep 결과 stories/CATALOG 문서 외 참조 0건, `my-website/` 0건) — 영향받는 기존 사용처 없음.
- 기존 props: `align?: "top"|"bottom"|"left"|"right"` (기본 "top"), `label?: string`, `children` (앵커), `HTMLAttributes<HTMLSpanElement>` 확장. 기존 stories: Top/Bottom/Left/Right/Matrix (generator가 만든 파일, baseline "Tooltip (core)" 표시 있음).
- 기존 원본 수정이 필요한 이유: 학생이 이 Figma 세트로 "update the Tooltips" 요청; 같은 역할(툴팁) 부품이 이미 있으므로 복사하지 않고 원본을 수정한다.
- 변경할 파일: `src/components/Tooltip/Tooltip.tsx`, `Tooltip.css`, `Tooltip.stories.tsx` (generated 표시가 있으나 부품 갱신 요청이므로 새 변형 매트릭스에 맞게 수정), `index.ts` 변경 없음.
- 승인된 변경에서 영향받는 기존 사용처: 없음.

## 4. Nested parts

Figma 인스턴스 없음 — facts 파일 "Inner layers"가 전 변형의 Union(235:2877 외 15개)을 "drawn inside this part's own code, does not need a Nested parts row"으로 판정. "clear" 아이콘도 이 부품 안쪽 레이어(235:2860 외).

- Confirmed absence of nested instances and evidence: facts-FtOv31ShHb3KoebpZOd56N-235-2931.md "Inner layers (drawn inside this part, not nested parts)" 절 — 16개 Union 모두 자체 코드绘制 판정; close(clear)는 Figma SVG asset(§7). 다른 kit 부품 import 없음.

## 5. Figma 상태·크기 전체 목록

모든 변형 판독 완료(facts 파일 "read" 표시). 구현은 3개 prop 축: `state`(화살표 방향) × `title`(유무) × `color`(White/Black) — 16 조합 전부.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 235:2881 Top/Off/White 253×112 (base) | facts + base code | 지속 상태(정적 변형) | 전체 | 기준: padding 16, 본문 199px 14px/20px Regular, Union inset -9px top, clear right 8 top 8 | clear(#222222) | state="top" title=없음 color="white" | 확정 |
| 235:3288 Top/Off/Black 253×112 | 변형 코드 | 지속 상태 | 전체 | Union solid #222222 stroke 없음; 텍스트·아이콘 #FFFFFF | clear(#FFFFFF) | color="black" | 확정 |
| 235:3174 Top/On/White 253×137 | 변형 코드 | 지속 상태 | 전체 | Title(14px w590, lineHeight normal≈17) + gap 8 + 본문 | clear | title prop | 확정 |
| 235:3324 Top/On/Black 253×137 | 변형 코드 | 지속 상태 | 전체 | 3174 + Black 색 | clear(#FFF) | title+color | 확정 |
| 235:2932 Bottom/Off/White 253×112 | 변형 코드 | 지속 상태 | 전체 | Union inset -9px bottom, transform scaleY(-1)(=-rotate-180 -scale-x-100) | clear | state="bottom" | 확정 |
| 235:3294 "Bottom/On/White" 253×112 | 변형 코드 | 지속 상태 | 전체 | **명칭·내용 불일치**: 실제 렌더는 Bottom/Off/**Black**(검은 Union asset 0624f167, 흰 텍스트, 흰 clear, Title 없음). Bottom/Off/Black 변형이 목록에 따로 없으므로 이 노드를 그 조합으로 취급 | clear(#FFF) | state="bottom" color="black" title=없음 | 확정 (해석 기록) |
| 235:3242 Bottom/On/White 253×137 | facts(크기) | 지속 상태 | 전체 | 3174와 동일 구조, 화살표 아래 | clear | title+state | 확정 |
| 235:3332 Bottom/On/Black 253×137 | facts(크기) | 지속 상태 | 전체 | 3242 + Black 색 | clear(#FFF) | title+color+state | 확정 |
| 235:2950 Left/Off/White 253×112 | 변형 코드 | 지속 상태 | 전체 | Union 수직 asset(112×263), 컨테이너 inset left -10, rotate(-90deg)+scaleX(-1), 크기 스왑(h=cqw,w=cqh) | clear | state="left" | 확정 |
| 235:3300 Left/Off/Black 253×112 | facts(크기) | 지속 상태 | 전체 | 2950 + Black 색 | clear(#FFF) | color | 확정 |
| 235:3264 Left/On/White 253×139 | 변형 코드 | 지속 상태 | 전체 | Title + gap **10** (Top의 8과 다름) + 본문; 수직 Union | clear | title+state | 확정 |
| 235:3340 Left/On/Black 253×139 | facts(크기) | 지속 상태 | 전체 | 3264 + Black 색 | clear(#FFF) | title+color | 확정 |
| 235:2959 Right/Off/White 254×112 | 변형 코드 | 지속 상태 | 전체 | 폭 254(1px 아티팩트), Union inset right -9, rotate(90deg) 크기 스왑, clear right **5** | clear | state="right" | 확정 |
| 235:3306 Right/Off/Black 254×112 | facts(크기) | 지속 상태 | 전체 | 2959 + Black 색 | clear(#FFF) | color | 확정 |
| 235:3275 Right/On/White 254×139 | facts(크기) | 지속 상태 | 전체 | Title + gap 10 + 본문 | clear | title+state | 확정 |
| 235:3348 Right/On/Black 254×139 | facts(크기) | 지속 상태 | 전체 | 3275 + Black 색 | clear(#FFF) | title+color | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: Figma에 focus 변형 없음 — 앵커 제거(Q-01)로 앵커 링은 사라지고, close 버튼만 starter 기존 `:focus-visible` 링 패턴(outline 2px --color-primary, offset 2px)을 재사용. 새 focus 시각 발명 없음.
- Figma에 실제로 없는 상태·조합: hover/active/focus/disabled 변형 없음; Bottom/Off/Black은 3294가 실질 담당(위 표).
- 미조회/실패/잘린 응답: 없음 — 16/16 변형 "details read", 누락 SVG 3종 curl 확보.
- 배경: 변형 프레임 배경은 투명(부모 캔버스). facts에 부모 배경색 사실 없음 → story 미리보기 배경은 임의 값으로 칠하지 않고 기본(투명/Storybook 배경) 유지, White 변형 가시성 확인은 §10 검증에서 수행.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 말풍선 fill (White) | #FFFFFF alpha 1 / Shade 01 | --color-shade-01 | --color-surface-raised (제안) | #FFFFFF | 값 일치 | Q-03: 후보 3개(--color-bg/--color-on-primary/--color-surface-raised) 동일 값 — 역할 선택 필요 |
| 말풍선 border (White) | #D3D3D3 alpha 1 / Neutral 04 | --color-neutral-04 | --color-border-focus (유일 완전일치) | #D3D3D3 | 값 일치, 역할명 의심 | Q-03: 정확히 같은 값의 semantic이 --color-border-focus 하나 — 근사색(--color-border #DDDDDD) 금지 규칙상 이것만 가능 |
| 말풍선 fill (Black) | #222222 alpha 1 / Shade 02 | --color-shade-02 | --color-surface-dark (제안) | #222222 | 값 일치 | Q-03: 후보 --color-surface-dark/--color-text/--color-border-dark 동값 — 역할 선택 |
| 본문·Title 텍스트 (White 변형) | 생성코드 text-black; 바인딩 변수 Shade 02 #222222 (clear 아이콘 fill #222222와 동일 계열) | --color-shade-02 | --color-text (제안) | #222222 | 값 일치 | Q-03: #000000이면 대응 토큰 없음(차단) — 변수 목록에 #000 없음, #222222로 해석 확인 필요 |
| 본문·Title 텍스트 (Black 변형) | #FFFFFF alpha 1 / Shade 01 | --color-shade-01 | --color-bg (확정) | #FFFFFF | 값·역할 일치 (starter가 어두운 말풍선 텍스트에 쓰던 규약) | 없음 — Q-03에서 확정 |
| clear 아이콘 (White 변형) | #222222 (asset fd208809 fill) | --color-shade-02 | --color-text (텍스트와 동일, currentColor) | #222222 | 값 일치 | 없음 — Q-03에서 확정 |
| clear 아이콘 (Black 변형) | #FFFFFF (asset 8d776547 fill="white", curl 확인) | --color-shade-01 | --color-bg (Black 텍스트와 동일, currentColor) | #FFFFFF | 값 일치 | 없음 — Q-03에서 확정 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 말풍선 fill은 부품 자체 값(Union SVG fill). 부모 캔버스 배경은 투명이며 재현하지 않음.
- 같은 값의 후보가 여러 개일 때 선택 근거: 사용자 확정 — Q-03 "Use these roles (Recommended)" (chosen in chat): surface-raised / border-focus / surface-dark / text / bg.
- 신규 token 필요 없음: 모든 값이 기존 primitive와 정확히 일치.
- 토큰 생성 경로·검증 계획: 해당 없음 (신규 토큰 0).
- 텍스트 스타일: 본문 14px/20px Regular → --font-type-body-copy-14pt-regular / --text-type-body-copy-14pt-regular / --font-weight-type-body-copy-14pt-regular, line-height calc(var(--spacing) * 5)=20px. Title 14px w590 → --font-type-body-copy-14pt-semibold / --font-weight-type-body-copy-14pt-semibold, lineHeight normal(≈17px, Figma "leading-[normal]").

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Union 수평 (235:2877 등) | facts 인라인 SVG (asset 1ef59649), viewBox 0 0 253 121, evenodd path + mask stroke | 253×121; White: fill #FFFFFF + stroke #D3D3D3 width 2 mask(=1px inner); Black: fill #222222 stroke 없음(asset 0624f167, facts 인라인); 반경 16, 화살표 9px (x≈41.3–58.7) | Top/Bottom 전 변형 (Bottom은 scaleY(-1)) | Left/Right | 확정 |
| Union 수직 (Left/Right) | curl 확보: Left asset f85243df, Right asset 376f8ed7 — 둘 다 viewBox 0 0 112 263, 동일 경로(본문 112×254 + 상단 화살표), White fill + #D3D3D3 stroke | 112×263; Left: rotate(-90deg) scaleX(-1); Right: rotate(90deg); 크기 스왑 스트레치(preserveAspectRatio none) | Left/Right 전 변형 | Top/Bottom | 확정 |
| clear (close X) | facts 인라인 SVG (asset fd208809 #222222 / curl 8d776547 fill="white"), path "M22 11.2086L20.7914 10L16 14.7914L11.2086 10L10 11.2086L14.7914 16L10 20.7914L11.2086 22L16 17.2086L20.7914 22L22 20.7914L17.2086 16L22 11.2086Z" | 32×32, 단색 — currentColor 1개 SVG로 양쪽 색 대응 | 전 변형 | 없음 | 확정 |

- 학생 `my-assets/icons` 사용 없음: 세 asset 모두 Figma 원본 SVG를 그대로 JSX로 그려 넣음(기하·색·stroke·회전 보존). Nested parts 표 해당 없음 — `none — drawn inside this part from the Figma SVG`.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| align | Figma State 변형 축 (Top/Bottom/Left/Right = 화살표 방향); 기존 prop 이름 유지 | "top" / "top"\|"bottom"\|"left"\|"right" | 화살표 방향·Union transform 전환 (§5) | 해당 없음 (시각) | 확정 (Q-02 → "align = arrow direction", chosen in chat) |
| title | Figma Title 변형 축 (235:3174 Title 텍스트) | undefined / string | string이면 Title(14px Semibold) + gap + 본문 렌더 | 해당 없음 | 확정 (사실 기반) |
| color | Figma Color 변형 축 | "white" / "white"\|"black" | 말풍선·텍스트·아이콘 색 세트 전환 (§6 토큰) | 해당 없음 | 확정 (사실 기반) |
| label(본문) | 기존 API + Figma 본문 텍스트 | string | 말풍선 본문 (14px/20px Regular, 199px) | role="tooltip"/aria-describedby 제거(앵커 없음, §2) | 확정 (Q-01) |
| onClose | close 버튼 존재(전 변형) + Q-01 답 | undefined / () => void | X 클릭 시 카드 숨김 + onClose 호출 | close는 실제 `<button type="button">`, Tab 도달, Enter/Space 클릭, :focus-visible 링(starter 패턴 재사용) | 확정 (Q-01 → A, chosen in chat) |
| children (앵커) | 기존 API | — | **제거** (항상 보이는 카드, 앵커 없음); hover/focus 열림·Esc 닫힘도 함께 제거 | — | 확정 (Q-01 → A, chosen in chat) |

- 기본 상태 copy(원본): 본문 "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts." / Title "Title" — story에서 원본 copy 사용.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 열림/닫힘 동작과 앵커: Figma에 트리거 명세 없음; close 버튼은 전 변형에 존재 | A) Figma처럼 항상 보이는 카드, X 클릭=숨김(onClose), 앵커 제거 / B) 기존 hover/focus 열림+앵커 유지, X 클릭=닫힘(onClose) | Q: 열림/닫힘 동작과 앵커 방식 → A: A "Card as in Figma" (chosen in chat) | resolved |
| Q-02 | 방향 prop 이름·의미: 기존 align은 "말풍선 위치", Figma State는 "화살표 방향" | A) `align` 유지, 값=화살표 방향 / B) `align` 유지+앵커 상대 위치 의미(top→화살표 bottom 매핑) / C) 새 prop `state` | Q: 방향 prop 이름·의미 → A: A "align = arrow direction" (chosen in chat) | resolved |
| Q-03 | §6 토큰 역할 5건 (동일값 다중 후보) | A) 제안 표 사용 (surface-raised/border-focus/surface-dark/text/bg) / B) 일부 변경 | Q: 추천 토큰 역할 표 사용 여부 → A: A "Use these roles" (AI proposal, chosen in chat) | resolved |

- 기록: `Q: 235:3294 명칭 불일치 → A: AI가 Bottom/Off/Black으로 해석, §5에 근거 기록 (계획 승인 시 함께 확정)`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 253×112(Title Off)/137·139(On), padding 16, 본문 199px, 배경 투명 | 실제 iframe / computed style / 스크린샷 | (미수행) |
| 모든 상태·크기 | 16 조합 전체를 원본 copy·크기·방향으로 렌더, Union 회전/반전 일치 | Matrix story 원본 대조 / 스크린샷 | (미수행) |
| 아이콘과 노출 조건 | clear 32×32 (top 8, right 8 / Right 변형 right 5), 색 §6, 전 변형 표시 | 원본 asset·DOM·스크린샷 대조 | (미수행) |
| 클릭·입력·선택 등 기능 | X 클릭 → onClose 호출 (+Q-01 동작) | Storybook play, fn() 클릭 단정 | (미수행) |
| disabled / Tab / Focus | close 버튼 Tab 도달·Enter/Space 동작; (Q-01 A면 앵커 hover/focus 열림, Esc 닫힘) | 실제 키보드·콜백 확인 (play) | (미수행) |
| Nested parts identity | 없음(§4) — 인스턴스 결석 기록으로 대체 | — | — |
| Nested part → composite callback | 없음 | — | — |
| 공통 규칙 및 기존 사용처 | semantic 토큰만 참조(G1), 사용처 0건 회귀 없음 | `pnpm ai:check Tooltip`, `pnpm ai:verify Tooltip`, `pnpm typecheck`, `pnpm ds:guard` | (미수행) |

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: (대기)
- 승인한 revision: (없음)
- 구현 전에 남은 조건: Q-01~Q-03 답변, open_questions 0.
