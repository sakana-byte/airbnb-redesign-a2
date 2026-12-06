---
kind: component
component: Icon
revision: 3
status: approved
source_kind: starter-spec
source_ref: docs/plans/components/Icon.md
facts_complete: true
open_questions: 0
user_open_questions: 0
pl_followups: 0
---

- revision 3은 학생이 `my-assets/icons/`에 내보낸 단색 SVG 4개(earth, menu, profile, redirect)를 기존 add/close/search registry에 **추가**한다. 기존 이름·API·소비자는 그대로 유지된다.
- name 7개 × size 3 × tone 3 × 접근성 모드 2 = 126개 정적 조합이 검증 대상이다.
- 새 자산은 viewBox가 서로 다르므로(18×18, 14×10, 24×24, 24×24) root SVG의 viewBox를 registry가 이름별로 소유하도록 바꾼다. geometry·stroke width·viewBox는 원본 그대로 보존한다.
- 다색 원본(`heart.svg`, `heart (liked).svg`, `profile.svg`)은 단색 currentColor 계약 때문에 **제외**했다. 임의 단색화·대체 그림 생성 없음(§6 원본 정책 6, 학생 결정으로 닫음).
- 구현 후 Icon은 "changed"가 되어 카탈로그가 stale로 바뀐다. 페이지에서 쓰려면 학생이 직접 `pnpm ds:review Icon`을 실행해야 한다(AI는 검수 기록을 만들지 않는다).

# Icon 컴포넌트 구현 계획 (revision 3)

> 결과 상태: 검토 대기(revision 3). 사용자 승인 전에는 어떤 구현 파일도 수정하지 않는다. `status: approved` 한 줄은 사용자가 이 revision을 명시적으로 승인한 뒤에만 AI가 기록한다.

## 1. 요청과 적용 규칙

- 요청한 작업: 2026-12-05 학생 요청 — Airbnb Home/Detail 웹사이트 계획 중 헤더의 언어(globe) 아이콘과 Detail의 Share 아이콘이 필요하다는 사실이 확인됨. 학생이 `my-assets/icons/`에 SVG를 내보냈고, 대화에서 "Add earth, menu, profile"(이후 `redirect` 추가 동의)을 선택했다. 따라서 Icon registry에 학생 자산 4개를 추가하는 revision 3을 작성한다. 웹사이트 페이지 계획은 이 부품 승인·검수 이후로 미룬다(학생 결정: "Icon first, then website").
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09, `docs/ai/work-card.md` v1 §0·§1·§2·§4·§6.
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 G02~G07·C03~C12·4절·P04~P07·P11·V01~V05.
- 템플릿: `docs/templates/component-plan.md`. 사실·AI 해석·학생 결정을 구분하고, 승인 상태를 스스로 확정하지 않는다.
- Figma 파일·노드·조회 시점: **해당 없음.** Icon은 사용자가 채택한 스타터 기본 부품(`source_kind: starter-spec`)이며, 이번 새 자산의 출처는 Figma가 아니라 학생이 내보낸 `my-assets/icons/*.svg` 파일이다. Figma MCP 조회 없음, 외부 아이콘 세트·다운로드 없음.
- 대상 코드 기준(2026-12-05 읽음): `src/components/Icon/Icon.tsx` SHA-256 `f77b957442c2cdd45a7c8164410afdf093ed632c8035485f1265fd3eaa041758`, `src/components/Icon/Icon.css` SHA-256 `b74eaca8836074efdec4e2df9c1c8b636aa89c4aa97ad42be71e79b43d5bf0ca`, `src/components/Icon/Icon.stories.tsx`(names 3개, checkIcon이 viewBox `0 0 16 16`·path 1개·linecap round를 단정), `src/components/Icon/index.ts`(Icon·IconProps 공개).
- 토큰 기준: `src/tokens/tokens.css` SHA-256 `b8ad88d95aac9c67929262830cb3accc08b2f8f8a864648e8a2201af1e9d2547`. `--spacing`(4px), `--color-text`, `--color-text-secondary`만 사용하며 새 토큰을 만들지 않는다.
- 저장소 기준: 이 폴더는 git 저장소가 아니다(`git rev-parse` → "fatal: not a git repository"). 브랜치/HEAD 해시 대신 위 파일 해시를 기준 증거로 기록한다.
- 카탈로그 기준(2026-12-05 `pnpm ds:catalog Icon`): Status `starter`, API supported, Page use "full public API", codeHash `b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525`, cssHash `90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580`, dependencyHash `46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de`, tokensHash `61347fe18c42666965d75d7b6bc1857a7aadc93da5345c3d7330e5fa5ad451ca`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | revision 2 채택 명세: 단색 인라인 SVG 표시 원본, 닫힌 name registry(`Icon.tsx:4`, `:24-36`) | 역할不变. registry에 학생 자산 4개(earth/menu/profile/redirect)를 추가해 name 7개가 된다 | 2026-12-05 "Add earth, menu, profile" + "Add redirect too" (chosen in chat) |
| 누를 수 있는 영역 | `IconButton.tsx`가 button·label·onClick을 소유; Icon은 `focusable="false"`, tabIndex 없음(`Icon.tsx:52-56`) | Icon은 계속 표시만 한다. 새 이름에도 클릭·href·tabIndex를 추가하지 않는다 | 2026-12-05 revision 2 계약 유지 확정 (chosen in chat) |
| 클릭/선택/열림 동작 | Icon에 이벤트 prop 없음(revision 2 §7) | 없음. 동작은 Button/IconButton, 이동은 Link가 소유한다 | 2026-12-05 revision 2 계약 유지 확정 (chosen in chat) |
| 키보드·포커스 범위 | SVG는 포커스 대상 아님; 부모 IconButton의 Tab 순서가 실증됨(`Icon.stories.tsx` WithIconButton) | 새 이름도 포커스 대상이 아니다. Focus 링을 만들지 않는다 | 2026-12-05 revision 2 계약 유지 확정 (chosen in chat) |
| disabled 상태 | Icon에 disabled prop 없음; 부모 버튼이 native disabled를 소유 | hover/active/focus/disabled/selected prop을 새로 만들지 않는다 | 2026-12-05 revision 2 계약 유지 확정 (chosen in chat) |
| 색상 계약 | 새 자산 4개는 모두 단일 `#222222` stroke, fill 없음(§7 원본 표) | stroke만 `currentColor`로 연결하고, 색은 기존 tone 역할(inherit/default/secondary)을 따른다. 원본 hex `#222222`를 리터럴로 넣지 않는다 | 2026-12-05 단색 자산만 추가 확정 (chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `@/components/Icon`. 현재 소비자는 `IconButton`(stories 조립 예)이며, `Modal`·`Search`·`Link`는 자기 인라인 SVG를 그대로 둔다(revision 2 범위와 동일 — 이번에도 다른 부품의 인라인 SVG를 Icon 호출로 바꾸지 않는다).
- 기존 props·stories에서 확인한 지원 범위: `name`(add/close/search), `size`(sm/md/lg), `tone`(inherit/default/secondary), `decorative`, `label`, `ref`. stories는 names 3개 기준 `Assets`(3개), `Matrix`(54개, img 27개), `checkIcon`이 root `viewBox="0 0 16 16"`·path 1개·`stroke-linecap="round"`를 단정한다.
- 기존 원본 수정이 필요한 이유: root SVG의 `viewBox`이 `Icon.tsx:52`에 `"0 0 16 16"`으로 고정돼 있다. 새 자산은 viewBox가 18×18(earth), 14×10(menu), 24×24(profile/redirect)이므로, 고정값을 유지하면 그림이 잘리거나 왜곡된다.
- 변경할 파일: `src/components/Icon/Icon.tsx`(glyph registry를 `{ viewBox, node }` 형태로 확장, `IconName` 유니온에 4개 추가, root viewBox를 registry에서 읽음), `src/components/Icon/Icon.stories.tsx`(names 7개, checkIcon의 이름별 viewBox·요소 개수·stroke 속성 단정, Assets 7개, Matrix 126개/img 63개, InputContract의 미등록 name 차단 유지). `Icon.css`와 `index.ts`는 **변경 없음**(size/tone 클래스와 공개 export가 그대로 유효).
- 승인된 변경에서 영향받는 기존 사용처: add/close/search의 geometry·viewBox(`0 0 16 16`)·stroke·linecap은 바꾸지 않으므로 기존 렌더 결과는 동일하다. `IconName` 유니온 확장은 타입 추가이므로 기존 호출을 깨지 않는다. 카탈로그 해시(codeHash)가 바뀌어 Icon은 `stale`이 되고, 학생의 `pnpm ds:review Icon` 후에만 페이지가 사용할 수 있다.
- 새 부품을 만들지 않는다: Icon2·페이지 전용 SVG 복제·`dangerouslySetInnerHTML`·`img src` 문자열 주입 없음.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| 없음 | 없음 | 없음 | 없음 | none — 이 부품은 kit 부품을 import 하지 않는다 | confirmed |

- Confirmed absence of nested instances and evidence: Icon은 Figma 노드에서 온 부품이 아니라 채택 스타터 명세 부품이다(revision 2 Q-P01, `source_kind: starter-spec`). 새 자산도 Figma 인스턴스가 아니라 학생이 내보낸 SVG 파일 4개이며, Icon은 다른 kit 부품을 import 하지 않는다(`Icon.tsx:1-2` — `forwardRef`, `./Icon.css`만 import). 따라서 Nested parts 행이 없다.

## 5. 상태·크기 전체 목록

Figma 원본이 없으므로(채택 스타터 조건) 아래는 name × size × tone × 접근성 모드의 구현 대상 조합 전체다. 읽지 못한 항목은 없다.

| 조합 (name / size / tone / mode) | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| add · close · search / sm·md·lg / inherit·default·secondary / 장식·의미 (54조합) | revision 2 §4 채택 표, `Icon.tsx:24-36`, `Icon.css:5-15` | static (이벤트 없음) | root SVG | size별 12/16/20px, tone별 색, 모드별 ARIA | 기존 원본 geometry 유지 | name/size/tone + decorative/label | 확정 — revision 2 승인 범위 유지 |
| earth / sm·md·lg / inherit·default·secondary / 장식·의미 (18조합) | `my-assets/icons/earth.svg`(§7), `Icon.css:5-15` | static | root SVG | viewBox `0 0 18 18`, circle+ellipse+line 3요소, stroke 1.5 | earth 원본만 | name/size/tone + decorative/label, registry viewBox | 확정 (2026-12-05 chosen in chat) |
| menu / sm·md·lg / inherit·default·secondary / 장식·의미 (18조합) | `my-assets/icons/menu.svg`(§7) | static | root SVG | viewBox `0 0 14 10`(비대칭), line 3개, stroke 1.5 | menu 원본만 | name/size/tone + decorative/label, registry viewBox | 확정 — 원본 14×10 비율 유지 (2026-12-05 chosen in chat) |
| profile / sm·md·lg / inherit·default·secondary / 장식·의미 (18조합) | `my-assets/icons/typeprofile.svg`(§7) | static | root SVG | viewBox `0 0 24 24`, path 2개, stroke 1.5 | profile 원본만 | name/size/tone + decorative/label, registry viewBox | 확정 — typeprofile.svg 출처 (2026-12-05 chosen in chat) |
| redirect / sm·md·lg / inherit·default·secondary / 장식·의미 (18조합) | `my-assets/icons/typeredirect.svg`(§7) | static | root SVG | viewBox `0 0 24 24`, path 1개, stroke 1.5 | redirect 원본만 | name/size/tone + decorative/label, registry viewBox | 확정 (2026-12-05 chosen in chat) |

- Focus 링이 감싸는 범위와 근거: Icon에는 focus 링이 없다. SVG는 `focusable="false"`이고 tabIndex가 없으며, 링은 부모 Button/IconButton의 범위를 그대로 따른다(revision 2 §4).
- 실제로 없는 상태·조합: hover/active/focus/disabled/selected/loading, 회전·애니메이션, name별 개별 색 variant. 새 이름에도 추가하지 않는다.
- 미조회/실패/잘린 응답: 없음. 학생 SVG 4개는 전문을 읽었고(2026-12-05), Figma 조회는 대상이 아니다.
- 조합 수: 7 × 3 × 3 × 2 = **126**(장식 63 + 의미 63). `Matrix` story의 기대 개수를 54 → 126, `getAllByRole("img")` 27 → 63으로 갱신한다.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | 원본 값·alpha / 출처 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 결정 반영·후속 확인 |
|---|---|---|---|---|---|---|
| sm / md / lg 박스 | `Icon.css:5-15`, tokens.css `--spacing` | 해당 없음 | `--spacing` × 3 / 4 / 5 | 12 / 16 / 20px | 일치 (revision 2 채택 유지) | 새 이름에도 동일 식 적용, CSS 변경 없음 |
| inherit 색 | 부모 semantic/currentColor 상속 | 직접 참조 안 함 | 부모가 소유한 semantic 색 | 부모별 결정 | 일치 | `--color-*` 리터럴 우회 수단으로 쓰지 않음 |
| default 색 | tokens.css `--color-text` | gray-900 | 기본 글자/그림 역할 | #18181B, alpha 1 | 일치 | 새 자산의 원본 `#222222`는 리터럴로 쓰지 않고 이 역할로 연결 |
| secondary 색 | tokens.css `--color-text-secondary` | gray-500 | 보조 그림 역할 | #71717A, alpha 1 | 일치 | 동일 |
| 새 자산 stroke | `#222222` (earth/menu/typeprofile/typeredirect, stroke-width 1.5) | 해당 없음(원본 고정 색) | `currentColor`로만 연결 | tone이 결정한 색 | 역할 일치 — 원본 hex는 버리고 stroke 구조만 보존 | 단색 계약(revision 2 §6 규칙 6) 충족 확인 완료 |
| 새 자산 fill | 원본 root `fill="none"` | 해당 없음 | 채움 없음 | `fill="none"` 유지 | 일치 | 각 요소에 `fill="none"`을 명시해 root `fill="currentColor"`의 상속 채움을 막는다 |

- 컴포넌트 fill과 부모 배경 구분: Icon 자체 배경·테두리·그림자는 없다. 장식 배경은 story decorator가 `--color-bg`를 실제로 깔고, tone 검사는 probe 요소의 computed color로 대조한다(기존 `checkIcon` 방식 유지).
- 같은 값의 후보가 여러 개일 때 선택 근거: stroke 색 후보는 원본 `#222222`와 토큰 `--color-text`(#18181B) 두 개다. 디자인 토큰 규칙(원시 색 리터럴 금지, nearest color 금지)에 따라 원본 hex는 geometry 증거로만 기록하고 색은 기존 tone 역할이 소유한다. 이 계약은 revision 2에서 이미 승인된 단색 currentColor 방식이다.
- 신규 token: 없음. icon 전용 size/color 토큰을 만들지 않는다.
- 다색/차단 자산: `heart.svg`(fill #222222 30% + white stroke), `heart (liked).svg`(fill #F6475F + white stroke), `profile.svg`(fill #717171 + white 채움 + alpha mask, 32×34)는 단색 currentColor로 보존할 수 없어 **BLOCKED_INPUT**으로 분류했고, 학생 결정(2026-12-05)으로 이번 범위에서 제외했다. 임의 단색화·flattening·대체 glyph·이모지 없음. `heart (liked).svg`는 파일명에 공백과 괄호가 있어 name 출처로도 부적합하다.
- 토큰 생성 경로·검증 계획: 생성 없음. `pnpm ds:guard`(G1~G16)로 리터럴 색·임의 변수 유입을 검사한다.

## 7. 원본 아이콘·asset

| asset / 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| add / 노드 없음 | `src/components/IconButton/IconButton.stories.tsx`; path `M8 3v10M3 8h10` | viewBox 0 0 16 16; stroke currentColor/1.6/round; fill none; 회전 없음 | add 18조합 | 다른 name 대체 없음 | 확인 (revision 2 승인 자산, 변경 없음) |
| close / 노드 없음 | `src/components/Modal/Modal.tsx`; path `M4 4l8 8M12 4l-8 8` | viewBox 0 0 16 16; stroke currentColor/1.5/round; fill none; 회전 없음 | close 18조합 | 다른 name 대체 없음 | 확인 (revision 2 승인 자산, 변경 없음) |
| search / 노드 없음 | `src/components/Search/Search.tsx`; circle cx7 cy7 r4.5 + path `M10.5 10.5L14 14` | viewBox 0 0 16 16; stroke currentColor/1.5; path linecap round; 회전 없음 | search 18조합 | 다른 name 대체 없음 | 확인 (revision 2 승인 자산, 변경 없음) |
| earth / 노드 없음(학생 export) | `my-assets/icons/earth.svg`, SHA-256 `7f6d5153df81aa07ca22f07b7849045b9b01bd7360bc43100073b108504d93be`; circle cx8.75 cy8.75 r8 / ellipse cx8.75 cy8.75 rx3 ry8 / line 0.75,9→16.75,9 | viewBox 0 0 18 18; stroke #222222→currentColor, width 1.5; fill none; linecap 원본 없음(butt) 유지; 회전 없음 | earth 18조합(모든 size·tone·모드) | hover/disabled/채움 상태 없음; 다색 변형 없음 | 확인 — 2026-12-05 파일 전문 읽음 |
| menu / 노드 없음(학생 export) | `my-assets/icons/menu.svg`, SHA-256 `a3bc95cf5b76a4c3de99eb87c07702e78e0b5b6697aa7cf8fd7846dcadb87cf5`; line 3개(y 0.75 / 4.75 / 8.75, x 0→14) | viewBox 0 0 14 10 (**비대칭**); stroke #222222→currentColor, width 1.5; fill none; 회전 없음 | menu 18조합 | 늘리기·왜곡 없음; 정사각 재단 없음 | 확인 — 2026-12-05 파일 전문 읽음; 학생이 원본 14×10 유지 선택 |
| profile / 노드 없음(학생 export) | `my-assets/icons/typeprofile.svg`, SHA-256 `6586dae50b93b1295382fb624c8b0a4810a4438ed53bd3122a8452a7e7b4bbca`; path 2개(바깥 원 + 인물 윤곽) | viewBox 0 0 24 24; stroke #222222→currentColor, width 1.5; fill none; 회전 없음 | profile 18조합 | 배지·mask·채움 상태 없음 | 확인 — 2026-12-05 파일 전문 읽음; 다색 `profile.svg` 대신 이 파일 사용(학생 결정) |
| redirect / 노드 없음(학생 export) | `my-assets/icons/typeredirect.svg`, SHA-256 `c2f02d87e46a71e1378b5081f3ef2811e3b22ca4bdecbd16517d5132ef6c8f4b`; path `M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21` | viewBox 0 0 24 24; stroke #222222→currentColor, width 1.5; fill none; 회전 없음 | redirect 18조합 | hover/disabled 상태 없음 | 확인 — 2026-12-05 파일 전문 읽음 |
| heart (제외) | `my-assets/icons/heart.svg`, `heart (liked).svg` | 24×24; fill #222222 30% 또는 #F6475F + white stroke 2 → **다색** | 없음 | 모든 조합 | 차단 확인 — 단색 계약 위반, 학생 결정으로 제외(§6) |
| profile.svg (제외) | `my-assets/icons/profile.svg` | 32×34; fill #717171 + white 채움 + alpha mask → **다색·mask** | 없음 | 모든 조합 | 차단 확인 — 재export 후에도 다색, 학생이 typeprofile.svg 사용 결정(§6) |

원본 정책(revision 2 §6 규칙 1~6을 그대로 적용):

1. 새 name 4개는 학생이 내보낸 파일의 정확한 geometry만 JSX로 옮긴다. "globe이면 보통 이런 그림"식으로 AI가 path를 그리지 않는다.
2. `stroke`의 고정 색 `#222222`만 `currentColor`로 바꾸고, viewBox·좌표·stroke-width(1.5)·요소 개수·linecap 부재는 원본 그대로 둔다. 균일화·최적화·간소화 없음.
3. 원본 root의 `fill="none"`은 각 요소의 `fill="none"`으로 보존한다(root SVG의 `fill="currentColor"`가 shapes를 채우지 않게 한다).
4. mask·filter·script·export metadata는 가져오지 않는다(다색 `profile.svg` 제외 사유).
5. 외부 아이콘 세트·다운로드·유사 glyph 대체 없음.
6. 구현 뒤 `my-assets/icons/`의 네 파일 해시가 위 값과 같은지 다시 확인한다. 바뀌었다면 그 사실만 다시 읽고 계획을 갱신한다.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| name | 닫힌 registry(`Icon.tsx:24-36`) + 학생 자산 4개(§7) | 필수; `add` \| `close` \| `search` \| `earth` \| `menu` \| `profile` \| `redirect` | 승인 자산만 렌더. 미등록 이름은 `Icon: name is not registered` 오류로 차단(조용한 대체 없음) | 조작 동작 없음 | 2026-12-05 "Keep them and add the new names" (chosen in chat) |
| size | `Icon.css:5-15`, tokens `--spacing` | `md` 기본; sm/md/lg | 12/16/20px 정사각 박스. menu(14×10)는 기본 `preserveAspectRatio`(xMidYMid meet)로 비율을 유지한 채 가운데 정렬 — 늘리지 않는다 | 상태 아님 | 2026-12-05 "Keep the exact 14 × 10 geometry" (chosen in chat) |
| tone | tokens `--color-text` / `--color-text-secondary` | `inherit` 기본; inherit/default/secondary | root의 currentColor 원천을 고른다. 새 이름도 동일 | 부모 상태 색은 부모 계약 | revision 2 Q-I02 A 유지 확정 (chosen in chat) |
| decorative | 접근성 두 모드 | `true` 기본 | true → `aria-hidden`, role/aria-label 없음; false → `role="img"` + label 이름 | 항상 `focusable="false"`, tabIndex 없음 | revision 2 계약 유지 확정 (chosen in chat) |
| label | 의미 모드 이름 | decorative=false일 때 비어 있지 않은 string 필수; true일 때 제공 금지 | aria-label로 접근 이름 전달. 위반 시 런타임 오류 | 클릭 기능을 만들지 않음 | revision 2 계약 유지 확정 (chosen in chat) |
| ref | `forwardRef`(`Icon.tsx:41`) | SVGSVGElement ref | root SVG 참조 | 포커스 대상 API 아님 | revision 2 계약 유지 확정 (chosen in chat) |
| viewBox (내부 registry) | §3 변경 사유 | root 속성, 공개 prop 아님 | 이름별 viewBox(16×16 / 18×18 / 14×10 / 24×24)를 root SVG에 적용 | 해당 없음 | 2026-12-05 원본 geometry 보존 결정으로 확정 (chosen in chat) |
| children / onClick / href / style / className / rawSVG | registry·페이지 재사용 계약 | 제공하지 않음 | 페이지가 임의 그림·동작을 주입할 수 없다 | 클릭은 Button/IconButton 소유 | revision 2 계약 유지 확정 (chosen in chat) |

- 신규 prop 없음, 기존 prop 시그니처 변경 없음. `IconProps` interface 형태 유지(카탈로그가 해석 못하는 루트 판별 유니온/제네릭 도입 안 함).
- 조립 정책 유지: IconButton 안에서는 `<Icon name="redirect" />`처럼 장식 모드로 넣고, 이름·기능은 IconButton의 `label`/`onClick`이 소유한다(이중 이름 읽힘 방지).
- 카탈로그 반영: 구현 후 `pnpm ds:docs` → `pnpm ds:catalog Icon`으로 새 codeHash·name 유니온을 확인하고, 학생이 `pnpm ds:review Icon`으로 사람 검수 기록을 남긴다. AI는 `CATALOG.md`·검수 기록·`scripts/starter-catalog-baseline.json`을 직접 수정하지 않는다.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-R3-01 | 추가할 name 범위 — 학생 업로드 SVG 중 어떤 역할을 registry에 넣나(§7) | (A) earth+menu+profile+redirect: 헤더 globe와 Detail Share까지 커버 / (B) earth만: 헤더 globe만 / (C) 확장 없음: 아이콘 없는 페이지 | "Add earth, menu, profile" + "Add redirect too" (chosen in chat) | 해결 (A + redirect) |
| Q-R3-02 | `profile.svg`가 다색(#717171 fill + white + alpha mask)이라 단색 계약 위반 — 출처를 어떻게 하나 | (A) 단색인 `typeprofile.svg`를 profile 이름의 출처로 사용 / (B) 학생이 윤곽만 다시 export / (C) profile 제외 | "Use typeprofile.svg" (chosen in chat) | 해결 (A) |
| Q-R3-03 | `heart.svg`·`heart (liked).svg` 다색(30% fill + white stroke, liked는 #F6475F) | (A) Icon에서 제외 — Card가 자기 heart를 이미 그림 / (B) 학생이 단색 heart를 export하면 추가 | "Leave heart out of Icon" (chosen in chat) | 해결 (A) |
| Q-R3-04 | 기존 add/close/search 유지 여부(소비자 IconButton·stories 영향) | (A) 유지 + 새 이름 추가 / (B) 교체 — 기존 소비자 전원 파괴, 별도 revision·검수 필요 | "Keep them and add the new names" (chosen in chat) | 해결 (A) |
| Q-R3-05 | `menu.svg`가 14×10 비대칭인데 렌더 박스는 정사각(12/16/20px) | (A) 원본 viewBox·비율 유지(기본 meet 정렬) / (B) 학생이 정사각 재export / (C) menu 제외 | "Keep the exact 14 × 10 geometry" (chosen in chat) | 해결 (A) |
| Q-R3-06 | 새 자산의 원본 stroke 색 `#222222` 처리 — 토큰 `--color-text`는 #18181B | (A) hex는 리터럴로 쓰지 않고 기존 tone 역할(currentColor)로 연결 / (B) #222222 literal 도입 → 디자인 토큰 규칙 위반 | A 채택 — revision 2 단색 currentColor 계약과 동일(§6) | 해결 (A) |

- 모든 질문이 해결되어 `open_questions: 0`, `facts_complete: true`. 미답변·`ask`·미확정 셀 없음.
- revision 2의 Q-I01·Q-I02·Q-P01 결정은 그대로 유효하며 다시 묻지 않는다(아래 §11 승인 기록 유지).

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | name 7개 각각 md/inherit/장식에서 `--color-bg` 위 computed color가 tone 역할과 일치 | 실제 iframe computed style + probe 대조(기존 `checkIcon`) | 미실행 |
| 모든 상태·크기 | 126 조합; size별 12/16/20px가 `--spacing` 식과 일치 | Assets(7)·Sizes·Tones·Matrix(126, img 63) story의 실제 props·computed style | 미실행 |
| 아이콘과 노출 조건 | 이름별 viewBox(16×16 / 18×18 / 14×10 / 24×24), 요소 개수(add·close·redirect 1 path, search 1 path+1 circle, earth circle+ellipse+line, menu line 3, profile path 2), stroke-width(1.6 add / 1.5 나머지), 원본 linecap(add·close·search round, 새 이름 없음), fill none 보존 | DOM 속성 대조 + §7 원본 파일/해시 대조 + 스크린샷 | 미실행 |
| 접근 이름 | 장식 aria-hidden, 의미 role=img+label, 중복 이름 없음, focusable=false·tabIndex 없음 | `getByRole`/`queryByRole`·속성 단정 | 미실행 |
| 잘못된 입력 | 미등록 name(`missing`, `toString`, `__proto__`)·의미 모드 빈 label·장식 모드 label 차단 | 격리 `renderToStaticMarkup` throw 단정 | 미실행 |
| 클릭·disabled·Tab | Icon 자체 정적; 부모 IconButton의 click 호출 4회, disabled 미호출, Tab 순서 유지 | WithIconButton story `play`(fn, userEvent) | 미실행 |
| IconButton 조립 | 부모 슬롯 치수·색을 따르고 SVG가 클릭을 소유하지 않음 | size별 computed width/height/color 대조 | 미실행 |
| Nested parts identity | 해당 없음 — Icon은 kit 부품을 import 하지 않는다(§4 confirmed absence) | import 그래프·DOM 확인 | 미실행 |
| Nested part → composite callback | 해당 없음 — 자식 부품이 없다(§4) | 해당 없음 | 미실행 |
| 공통 규칙·기존 사용처 | 색/사이즈 리터럴 없음, `Icon.css`·`index.ts` 무변경, 다른 부품의 인라인 SVG 미변경, 기존 add/close/search 렌더 동일 | `pnpm typecheck`, `pnpm ds:guard`(G1~G16), diff 대조 | 미실행 |
| 카탈로그 | 새 name 유니온·해시 반영, Icon이 `stale`로 바뀐 뒤 학생 검수로 `approved_scope` 전환 | `pnpm ds:docs`, `pnpm ds:catalog Icon` | 미실행 |

필수 명령(구현 승인 후 실행): `pnpm ai:check Icon`, `pnpm ai:verify Icon`, `pnpm typecheck`, `pnpm ds:guard`, `pnpm ds:docs`, `pnpm ds:catalog Icon`. 이후 학생이 직접 `pnpm ds:review Icon`(상호작용 터미널)으로 사람 검수를 기록한다. 명령 통과를 시각 검수로 적지 않으며, 아직 수행하지 않은 검사를 통과라고 쓰지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: 2026-12-05 대화에서 Q-R3-01~Q-R3-06 결정(§9). 학생 원문 — "Add earth, menu, profile (I already done uploading the svg in the icons)", "Use typeprofile.svg", "Leave heart out of Icon", "Add redirect too", "Keep them and add the new names", "Keep the exact 14 × 10 geometry", "Icon first, then website".
- 승인한 revision: **대기 중** — revision 3은 아직 승인되지 않았다(`status: review-required`).
- 구현 전에 남은 조건: (1) 학생이 이 revision 3을 "Approve revision 3"으로 명시 승인, (2) 승인 후 AI가 `status: approved` 한 줄만 기록, (3) 구현 직전 §7의 네 SVG 해시와 `Icon.tsx`·`tokens.css` 해시 동일성 재확인.
- 구현 후 남은 조건: `pnpm ai:check Icon`·`pnpm ai:verify Icon`·`pnpm typecheck`·`pnpm ds:guard` 통과 → `pnpm ds:docs`·`pnpm ds:catalog Icon` → 학생의 `pnpm ds:review Icon`. 이게 끝나야 Home/Detail 페이지 계획이 earth·menu·profile·redirect를 쓸 수 있다.
- 웹사이트 계획과의 관계: 학생 결정대로 Icon을 먼저 처리한다. Home/Detail 페이지 계획(`docs/plans/pages/`)은 Icon 승인·검수 후에 작성하며, 그 전까지 페이지 코드를 만들지 않는다.

### revision 2 승인 기록 (유지)

- 2026-10-17 사용자 결정: Q-T01·Q-T02·Q-I01·Q-I02 모두 권고안 A — "권고안 A로 일단 진행".
- 2026-10-17 사용자 최종 승인(revision 2): "최종 승인은 일단 너의 추천으로 진행해도 될 것 같아".
- 기록자: PL 세션(사용자 말을 옮겨 적음. AI 자체 승인이 아니다). 근거: 팀 결정 기록.
- Q-P01은 Q-13(3eb3560)에서 해결: `source_kind: starter-spec`, `source_ref` 지원·테스트.
- revision 2 채택 자산: add/close/search(저장소 원본), size=spacing×3/4/5, tone=inherit/default/secondary, 단색·장식/의미 label 계약.
