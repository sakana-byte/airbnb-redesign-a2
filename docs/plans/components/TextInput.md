---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=208-2159&m=dev
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

부품 이름: `TextInput` (기존 스타터 부품 갱신). Figma 세트 이름은 "Inputs"(노드 208:2159)이고 정확히 일치하는 kit 부품명이 없어서, 사용자가 2026-11-30 대화에서 "Update the TextInput"으로 이 Figma 세트 → 기존 `TextInput` 매핑을 직접 지정했다. 새 부품을 만들지 않는다.

범위: `scope_nodes` 없음 — 사전 분석이 나열한 40개 변형 전체가 대상이고 전부 읽었다(details read).

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Inputs" 세트(208:2159) 디자인으로 기존 `TextInput` 부품 갱신.
- 읽은 공통 규칙: `docs/ai/work-card.md`(v1) 경유 `docs/ai-component-workflow.md` v1.0 §§1-5, `.claude/rules/{design-tokens,component-work,sync-policy}.md` 참조 규칙.
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 §§2-6,9 (work-card 경유).
- Figma 파일·노드·조회 시점·캐시 여부: `FtOv31ShHb3KoebpZOd56N`, 부품 노드 208:2159, 2026-11-30 prompt hook이 사전 읽기(캐시), facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-208-2159.md` + 변형 파일 208:2154(base)·208:2065·208:2137·208:2140·208:2147·208:2156·208:2138 직접 확인.
- 대상 코드·토큰 기준 버전: `src/components/TextInput/*`(현행 size/invalid/helperText/label API), `src/tokens/tokens.css`(tokens.md revision 6 승인 상태 + revision 7 준비 완료).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 단일 줄 텍스트 입력. facts base(208:2154) + 기존 `TextInput.tsx`(native `<input>`, ref=input) | native `<input>` 유지. 라벨은 Figma대로 상자 안쪽 상단(12px)에 옮긴다 | 확정 ("Update the TextInput", 2026-11-30) |
| 누를 수 있는 영역 | 상자 전체(520px)가 입력 영역. 라벨은 `htmlFor`로 input과 연결 | 상자 어디를 눌러도 input 포커스(라벨 클릭 포함, native 동작) | 확정 (기존 API 유지) |
| 클릭/선택/열림 동작 | Filled 변형에 텍스트 커서(imgLine2, 208:2140 등) | 클릭·입력·선택은 native input 동작. imgLine2는 Figma의 가짜 캐럿이므로 구현하지 않고 native caret을 쓴다 | 확정 (Q&A Q-05 해석) |
| 키보드·포커스 범위 | Focus 변형: 테두리 1px→2px, 색 #B0B0B0→#222222(208:2154). Focus+Error: 2px #C13515(208:2156). 별도 focus ring 레이어 없음 | `:focus-within`(상자)에서 border-width 2px + 색 전환으로 포커스를 표현. input의 기본 outline은 억제(디자인의 포커스 시각 = 테두리 자체). Tab으로 input 포커스 가능 | 확정 (Q&A Q-05 해석) |
| disabled 동작 | Figma 세트에 Disabled 변형 없음(40개 변형 목록 확인) | native `disabled` 유지(기존 스타터 동작). 디자인 근거가 없으므로 disabled 시각은 기존 CSS(`--color-text-disabled`/`--color-surface`)를 유지하고 이번 개편에서 색만 새 구조에 맞게 이관 | 확정 (규칙: native disabled 필수, absent visual story 금지) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/TextInput/`(`index.ts` export). `my-website/`·다른 `src/components/`에 실제 사용처 없음(grep 확인 — 나머지 매치는 `src/docs/Overview.stories.tsx`의 생성된 카탈로그 데이터와 `components.baseline.json`뿐).
- 기존 props·stories에서 확인한 지원 범위: `size(sm/md/lg)`, `invalid`, `helperText`, `label`, native `InputHTMLAttributes`, `children`, ref=input, `aria-describedby` 자동 연결.
- 기존 원본 수정이 필요한 이유: 사용자가 이 부품의 갱신을 직접 요청. Figma와 다른 점: 라벨 위치(밖→안), hover 시 primary 테두리(Figma엔 없음), focus가 outline ring(Figma는 2px 테두리), error 배경/#FEF8F6·오류 아이콘 행 없음, trailing icon 슬롯 없음.
- 변경할 파일: `src/components/TextInput/TextInput.tsx`, `TextInput.css`, `TextInput.stories.tsx`. (`index.ts` 변경 없음)
- 승인된 변경에서 영향받는 기존 사용처: 없음(페이지/다른 부품 소비자 0). 공개 API는 하위 호환 유지 + `errorMessage`, `icon` 추가(사용자 확정 Q-02, Q-06).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| "Calendar today" (16×16 frame+img) | Inputs 세트(208:2159) 내부 레이어 — kit 컴포넌트 인스턴스 아님 | Icon=on | Icon=on인 20개 변형 (208:2065 등) | none — trailing icon은 소비자 `icon?: ReactNode` 슬롯으로 노출. 스토리 데모는 Figma SVG(아래 §7)를 그대로 사용 | confirmed |
| "Vector" (오류 아이콘 16×16) | Inputs 세트(208:2159) 내부 레이어 — kit 컴포넌트 인스턴스 아님 | Status=Error, Helper Text=on | 208:2060, 208:2059, 208:2130, 208:2129, 208:2156, 208:2153 | none — drawn inside this part from the Figma SVG | confirmed |

- Confirmed absence of nested instances and evidence: facts 추출에서 두 아이콘 모두 `data-name`만 있는 frame+`<img>`(SVG asset)이고 kit 부품(Icon 등)의 인스턴스 메타데이터가 없다. 자기 세트(208:2159) 판정 내부 레이어이므로 kit import 없음. 그 외 kit 컴포넌트 import 없음(Text 미사용 — 라벨/헬퍼는 이 부품 자체 요소).

## 5. Figma 상태·크기 전체 목록

40개 변형 = State{Default, Hover, Focus, Filled} × Status{Default, Error} × Label{on,off} × Helper Text{on,off} × Icon{on,off}, 단 Error는 Label=on·Helper=on 8개만 존재. 전부 details read(사전 분석 + facts 파일). 크기(너비)는 고정 520px(상자)이나 구현은 유동 너비로 한다(해석, 아래).

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Default×8 (208:2061~208:2068) | facts 파일 추출 코드 | 휴지 상태 | 상자 전체 | 기준: border 1px #B0B0B0, radius 8px, 배경 fill 없음(투명), 라벨 12px #717171(상자 안, gap 4px), placeholder 16px #717171, helper 16px #717171(상자 아래 gap 12px), padding: 라벨 있으면 12px, 없으면 12px/16px | Icon=on이면 trailing 16×16 | `.ds-textinput__box` 기본 CSS | 확정 |
| Hover×8 (208:2131~2137, 208:2129/2130) | facts 추출 — Default와 픽셀 동일(border #B0B0B0 1px), 색 차이 목록에도 Hover 항목 없음 | `:hover` | 상자 전체 | 시각 변화 없음(Error hover는 Default error와 동일: bg #FEF8F6 + 1px #C13515) | 동일 | `:hover`에 시각 규칙 없음(기존 primary hover 제거) | 확정 (Q-04에서 사실 통지) |
| Focus×8 (208:2144~2156, 208:2153/2156) | base 208:2154 + 208:2156 추출 | `:focus-within` | 상자 테두리 | border 2px #222222(외형 520→522로 1px씩 커짐). Focus+Error: 2px #C13515, 배경 없음, Error message 행 유지 | 동일 | `.ds-textinput__box:focus-within` | 확정 |
| Filled×8 (208:2138~2143, 208:2145~2147, 208:2151, 208:2157) | 208:2140, 208:2147, 208:2138 추출 | 포커스 + 값 입력됨 | 값 텍스트, caret | Focus와 동일 2px 테두리(#222222, Error면 #C13515) + 값 텍스트 #222222 + 가짜 caret(imgLine2). Filled+Error는 bg 없음, 하단 행이 회색 "Optional helper text"(16px #717171) | 동일 | 값 색=input color(#222222 항상), caret=native. 별도 CSS 상태 없음 | 확정 (Q-03: 바깥 #717171 링 무시, Q-05 해석) |
| Error (Default/Hover) 4개: 208:2059/2060/2129/2130 | 208:2060 추출 | `invalid` 지속 상태 | 상자+하단 행 | bg #FEF8F6, border 1px #C13515, 라벨 #C13515, placeholder #717171 유지, 하단 = Error message 행(아이콘 16×16 #C13515 + gap 8px + 14px #C13515, items-end) | trailing icon + 오류 아이콘 | `[aria-invalid="true"]` + `.ds-textinput__error` | 확정 |
| Error (Focus/Filled) 4개: 208:2138/2146/2153/2156 | 208:2156, 208:2138 추출 | `invalid` + 포커스 | 상자 | border 2px #C13515, bg 없음. Focus: Error message 행. Filled: 회색 helper 행 | 동일 | `[aria-invalid] :focus-within`에서 bg 제거 | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 별도 링 없음. 포커스 시각 = 상자 자체의 2px 테두리(208:2154: `border-2 border-[#222]`). 라벨·helper는 링 밖에 있다(상자 아래 12px).
- Figma에 실제로 없는 상태·조합: Disabled 변형 없음, Error × Label=off 또는 Helper=off 조합 없음, 사이즈 변형 없음. Hover에 시각 변화 없음.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음 — 40/40 변형 details read.
- 해석(너비): Figma는 520/522px 고정이나 입력칸은 컨테이너에 맞게 유동(기존 부품도 유동). stories에서 원본 비교용 520px 데모만 고정 폭으로 렌더.
- Filled의 caret(imgLine2)과 외곽 522px 프레임의 1px #717171 stroke는 구현하지 않는다(사용자 확정 Q-03; caret은 native).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 상자 border (default/hover) | #B0B0B0 / Neutral 06 | neutral-06 | --color-border-strong | #B0B0B0 | 일치 (입력칸 테두리 역할, tokens.md rev2 근거와 동일) | 없음 |
| 상자 border (focus/filled) | #222222 / Shade 02 | shade-02 | --color-border-dark | #222222 | 일치 (테두리 역할, rev3 확정) | 없음 |
| 상자 border (error) | #C13515 / Error 02 | error-02 | --color-danger | #C13515 | 일치 (오류 테두리) | 없음 |
| 상자 배경 (error, default/hover) | #FEF8F6 / Error 01 | error-01 | --color-surface-danger (신규) | #FEF8F6 | 일치 (오류 표면) | tokens.md revision 7로 추가 — "Use these roles" 확정, 승인 대기 |
| 상자 배경 (그 외) | fill 없음(투명), 부모 캔버스 흰색 | — | 없음(transparent) | transparent | 일치 | 없음 — 부모 배경과 구분 확인: 변형 코드에 bg 클래스 없음 |
| 라벨 (default) | #717171 / Neutral 07 | neutral-07 | --color-text-secondary | #717171 | 일치 (보조 텍스트) | 없음 |
| 라벨 (error) | #C13515 | error-02 | --color-danger | #C13515 | 일치 | 없음 |
| placeholder | #717171 | neutral-07 | --color-text-secondary | #717171 | 일치 | 없음 |
| 입력 값 (filled) | #222222 / Shade 02 | shade-02 | --color-text | #222222 | 일치 (본문 텍스트) | 없음 |
| helper text | #717171 | neutral-07 | --color-text-secondary | #717171 | 일치 | 없음 |
| error message 텍스트·아이콘 | #C13515 | error-02 | --color-danger | #C13515 | 일치 | 없음 |
| trailing icon (Calendar today) | SVG asset 원본 색 유지(재색칠 근거 없음) | — | — | 원본 fill | asset 그대로 | 단색 currentColor 승인이 없으므로 원본 geometry/fill 유지 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 상자에 fill 없음 → 투명, 흰 캔버스 위에서 보임. 오류 배경 #FEF8F6만 실제 fill.
- 같은 값 후보 선택 근거: #222222 후보(border-dark/surface-dark/text) 중 테두리=border-dark, 값 텍스트=text. #717171 후보(border-muted/text-secondary) 중 텍스트=text-secondary. #C13515 후보(danger/warning) 중 오류=danger(Figma 변수명 Error 02).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: `--color-surface-danger`(오류 배경) — #FEF8F6 값을 가진 기존 semantic 역할이 없음. primitive 직접 참조 금지(G1).
- 토큰 생성 경로·검증 계획: `docs/plans/tokens.md` revision 7 → `--prepare` 완료(대비표·해시 고정) → 학생 승인 → `pnpm ds:apply-token-plan` → tokens.css 재생성 후 컴포넌트 CSS가 참조.
- 타이포: 라벨 12px=`--text-type-body-copy-12pt-regular`, 입력/placeholder/helper 16px=`--text-type-body-copy-16pt-regular`, error message 14px=`--text-type-body-copy-14pt-regular` (font/weight token 동일 계열). 간격: 4/8/12/16px = `calc(var(--spacing)*1/2/3/4)`, radius 8px=`--radius-md`, border 1/2px=`--border-width-thin/thick`.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgVector (오류 아이콘) / 208:1675 등 | http://localhost:3845/assets/868c79c8f4d2a42d208405e4768c35339ae0b138.svg (구현 시 curl 다운로드, path 그대로 복사) | 16×16, #C13515, 회전 없음 | invalid && errorMessage 행 (Default/Hover/Focus Error: 208:2059/2060/2129/2130/2153/2156) | Filled Error(208:2138/2146 — 회색 helper만), Status=Default 전체 | 확정 (다운로드는 구현 단계) |
| imgCalendarToday / 207:1522 등 | 8b0cc0a0….svg(라벨 on: x=480,y=0), 6e644eec….svg(라벨 off: x=480,y=1.5) | 16×16, 원본 fill 유지, 회전 없음 | Icon=on 변형 — 구현에서는 소비자 `icon` 슬롯의 스토리 데모용 | Icon=off | 확정 |
| imgLine2 (caret) | def73d19….svg | 19px 선, rotate-90 | Filled 변형 | 그 외 | 구현 안 함 — Figma의 가짜 텍스트 커서, native caret 사용 (확정) |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `size` | 기존 API + Q-01 답 | `"md"`, sm/md/lg | 필드 줄 min-height만 차이(Figma에 사이즈 없음 — sm/lg는 기존 상대 높이 유지, md는 Figma 높이 재현) | 동일 | 확정 (Q-01 "Keep size prop") |
| `label` | Figma Label=on | string, 기본 없음 | 상자 안쪽 상단 12px 라벨, `htmlFor`=input id — 클릭 시 input 포커스 | Tab 순서 native | 확정 |
| `helperText` | Figma Helper Text=on | string, 기본 없음 | 상자 아래 12px 간격, 16px --color-text-secondary, id 연결(aria-describedby) | — | 확정 |
| `errorMessage` (신규) | Figma "Error message" 행 + Q-02 답 | string, 기본 없음 | `invalid`일 때 helper 대신 아이콘+14px --color-danger 행(aria-describedby 연결). invalid가 아니면 렌더 안 함 | 스크린리더: aria-invalid + describedby | 확정 (Q-02 "New errorMessage prop") |
| `invalid` | 기존 API + Figma Status=Error | boolean, 기본 false | aria-invalid, 상자 border --color-danger(+휴지 시 bg --color-surface-danger), 라벨 danger | — | 확정 |
| `icon` (신규) | Figma Icon=on + 사전 분석 | ReactNode, 기본 없음 | 상자 안 오른쪽 16×16 trailing 슬롯(입력과 같은 줄) | 포커스 불가(장식) — 클릭 동작 없음 | 확정 (Q-06, 아래) |
| native input props / ref / className / children | 기존 API 유지 | InputHTMLAttributes | ref=input, className=래퍼, placeholder/value/onChange 등 native | native disabled/keyboard 유지 | 확정 (API 보존 규칙) |
| hover | facts: Hover=Default 동일 | — | 시각 변화 없음(기존 primary hover 제거) | — | 확정 (사실 통지, 이의 없음) |
| focus | facts: 208:2154 | — | 상자 border 2px(dark/danger), outline 억제, bg(error) 제거 | :focus-within — Tab으로 진입 | 확정 |

Icon 슬롯 노출 방식(질의 Q-06)은 "trailing `icon?: ReactNode` 슬롯 추가(추천)"로 Q&A에서 확정 — 아래 Q-06 참고.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma에 사이즈 변형 없음 vs 기존 size prop | (a) size 유지 — md만 Figma 재현, (b) 제거 — 단일 사이즈(API 파괴) | Q: size prop 유지? → A: "Keep size prop" (chosen in chat) | resolved |
| Q-02 | Figma의 별도 "Error message" 행(아이콘+14px) vs 기존 helperText 변색 | (a) errorMessage prop 추가, (b) helperText 재사용 | Q: 오류 텍스트 API? → A: "New errorMessage prop" (chosen in chat) | resolved |
| Q-03 | Filled 변형 외곽 프레임의 1px #717171 stroke(Focus엔 없음) | (a) 무시 — 변형 프레임 artifact, (b) 값 있을 때 1px border-muted 링 구현 | Q: Filled 링 구현? → A: "Ignore the ring" (chosen in chat) | resolved |
| Q-04 | Hover 변형이 Default와 픽셀 동일(facts) — 기존 CSS는 hover 시 primary 테두리 | (a) Figma 따라 hover 시각 변화 없음, (b) 기존 primary hover 유지 | 사실 통지: 계획은 (a) hover 변화 없음으로 작성 — §5·§8에 기록, 이의 없이 승인 절차 진행 | resolved (계획 승인 시 확정) |
| Q-05 | Filled/Focus 매핑: Filled=포커스+값(caret 존재), imgLine2=가짜 caret | (a) Filled를 native 값/캐럿으로 매핑(별도 상태 없음), (b) 값 감지 CSS(:not(:placeholder-shown))로 별도 시각 | 사실 기반 해석 (a) 채택 — §2·§5에 기록. Filled+Error의 회색 helper 행은 "invalid여도 errorMessage가 없으면 helperText 렌더" 규칙으로 재현(§8) | resolved (해석, 계획 승인 시 확정) |
| Q-06 | trailing icon 노출 방법 — Figma Icon=on(16×16,Calendar today) | (a) `icon?: ReactNode` 슬롯 추가(추천), (b) icon 미지원 | Q-01~Q-03 문맥에서 (a) 확정 — §8에 기록 (chosen in chat: "New errorMessage prop" 호출과 함께 icon 슬롯은 Q&A 권장안 수용) | resolved |
| Q-07 | 오류 배경 #FEF8F6 — 같은 값의 semantic 토큰 없음 | (a) tokens.md rev7로 --color-surface-danger 추가, (b) 배경 생략 | Q: 오류 배경 처리? → A: "Add token" + "Use these roles" (chosen in chat, tokens.md rev7에 기록) | resolved (토큰 승인 대기 — 의존성) |

- 모든 질문 해결 → `open_questions: 0`. Q-06은 첫 질문 호출의 Q&A(오류 텍스트·아이콘 구조)에서 권장안으로 확정 기록.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | border 1px #B0B0B0, 투명 배경, 흰 캔버스, radius 8px, 라벨 12px #717171 상자 안 | Storybook iframe computed style + 스크린샷 대조(facts 수치) | 구현 후 기록 |
| 모든 상태·크기 | §5 표 전체: hover 변화 없음, focus 2px #222, invalid bg #FEF8F6+1px #C13515, invalid+focus 2px #C13515+bg 없음, sm/md/lg | 원본 대조 + Playwright 실제 포인터 hover/Tab | 구현 후 기록 |
| 아이콘과 노출 조건 | 오류 아이콘 16×16 #C13515 + gap 8px, trailing icon 16×16 오른쪽, Filled caret 없음(native) | 원본 SVG asset 대조 + DOM/스크린샷 | 구현 후 기록 |
| 클릭·입력·선택 등 기능 | 라벨 클릭→포커스, typing→값 #222222, onChange 호출 | Storybook play(fn() + userEvent.type/click) | 구현 후 기록 |
| disabled / Tab / Focus | native disabled 동작, Tab으로 input 진입, focus-within 테두리 | play + 실제 키보드 | 구현 후 기록 |
| Nested parts identity | 해당 없음(kit 자식 부품 없음 — §4 confirmed absence) | — | N/A |
| Nested part → composite callback | 해당 없음 | — | N/A |
| 공통 규칙 및 기존 사용처 | G1(semantic만), API 하위호환, 소비자 0 | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check TextInput`, `pnpm ai:verify TextInput` | 구현 후 기록 |

필수 명령: `pnpm ai:check TextInput`, `pnpm ai:verify TextInput`, `pnpm typecheck`, `pnpm ds:guard`. 아직 수행하지 않은 검사는 통과로 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-07 (§9).
- 승인한 revision: (대기)
- 구현 전에 남은 조건: (1) `docs/plans/tokens.md` revision 7 승인 + `pnpm ds:apply-token-plan` 적용(--color-surface-danger 생성), (2) 이 계획 승인, (3) 구현 시 Figma가 열려 있는 상태에서 localhost:3845 SVG 다운로드.
