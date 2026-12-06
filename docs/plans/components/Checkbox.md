---
kind: component
component: Checkbox
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=209-1420&m=dev
facts_complete: true
open_questions: 0
---

# Checkbox 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Checkboxes" 세트(209:1420)의 디자인을 기존 starter Checkbox에 적용(학생: "update the Checkbox").
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 / R01~R09
- 읽은 스펙: `docs/ai-design-system-spec.md` 버전 1.1
- Figma 파일·노드·조회 시점·캐시 여부: `FtOv31ShHb3KoebpZOd56N` 노드 209:1420, 2026-11-30 prompt hook이 사전 읽기 완료. facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-209-1420.md` + variant 파일 208:3596/3597/3599 재사용. 6개 variant 전부 "details read".
- 대상 코드·토큰 기준 버전: `src/components/Checkbox/*`(starter baseline), `src/tokens/tokens.css`(token plan rev 5 적용 후 — `--color-border-input` 포함), `docs/plans/tokens.md` rev 5 approved.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 기존 Checkbox.tsx: native `input[type=checkbox]`, on/off 선택 | 역할 변경 없음 — 외관만 Figma 디자인으로 교체 | 2026-11-30 대화에서 기존 API·동작 유지 선택("Keep as they are")으로 확정 |
| 누를 수 있는 영역 | 기존: input + label(for 연결) | 변경 없음 | 확정(위와 같음) |
| 클릭/선택/열림 동작 | native checkbox toggle, form 제출 | 변경 없음 | 확정(위와 같음) |
| 키보드·포커스 범위 | native Space 토글, Tab 포커스 | 변경 없음. Figma Focus 상태(208:3597/3596)는 `:focus-visible` 링으로 구현(state prop 아님, R02) | 확정 |
| disabled 동작 | 기존 CSS: `:disabled` + label 색 text-disabled, cursor not-allowed | Figma에 Disabled variant 없음 → native disabled와 기존 스타일 유지, 새 시각 추가 없음 | 2026-11-30 "Keep as they are"로 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Checkbox/Checkbox.tsx`(공개 export, `index.ts`). 새 부품 만들지 않음(R05).
- 기존 props·stories 지원 범위: `CheckboxProps extends InputHTMLAttributes` + `indeterminate`, `invalid`, `label`, `children`, ref→input. Stories는 생성 파일(baseline "Checkbox (core)"): Default/Indeterminate/Invalid.
- 기존 원본 수정이 필요한 이유: 현재 CSS는 native 상자 + `accent-color: var(--color-primary)`라 Figma 디자인(24×24, #222 fill, 흰 체크, 어두운 포커스 링)과 다름.
- 변경할 파일: `src/components/Checkbox/Checkbox.css`(주 변경). `Checkbox.tsx`는 API 유지 — 변경 불필요 예상. 생성 stories는 직접 고치지 않음.
- 승인된 변경에서 영향받는 기존 사용처: Checkbox를 렌더하는 모든 곳의 외관(상자 16px→24px, 색). API는 그대로라 코드 수정 불필요. 구현 후 학생이 `pnpm ds:review Checkbox`로 baseline 범위 갱신(페이지 카탈로그용).

## 4. Nested parts

Figma 사전 분석이 "checkbox / hover"(208:3559)와 "checkbox"(208:3548) 인스턴스를 **이 부품 자신의 안쪽 레이어**로 판정했다(같은 Checkboxes 세트 소속). Nested parts 행 없음.

- Confirmed absence of nested instances and evidence: hook 사전 분석 "Inner layers of this part (not nested parts)" 섹션 + facts 파일 "Inner layers" 섹션. 다른 kit 부품 import 없음(체크 마크는 Figma SVG를 이 부품 CSS가 직접 그림 — `none — drawn inside this part from the Figma SVG`).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3598 Default/Unchecked 24×24 | facts base code | 기본 | 상자 전체 | 흰 fill, 1px border #C2C2C2, radius 4px | 없음 | `.ds-checkbox__field` 기본 스타일 | 확정 |
| 208:3600 Default/Checked 24×24 | facts variant 파일 | 지속 상태(checked) | 상자 전체 | fill #222222, stroke #222 2px(같은 색), radius 4px, 흰 체크(16×16@4,4) | 있음(체크) | `:checked` + `::after` mask | 확정 |
| 208:3599 Hover/Unchecked 24×24 | facts variant 파일 | :hover | 상자 테두리 | border #C2C2C2→#222222 | 없음 | `:hover` border-color | 확정 |
| 208:3595 Hover/Checked 24×24 | facts variant 파일 | :hover + checked | 상자 전체 | Checked와 동일 SVG(차이 없음) | 있음(체크) | `:checked:hover` 추가 변경 없음 | 확정 |
| 208:3597 Focus/Unchecked 32×32 | facts variant 파일 | :focus-visible | 상자 + 외부 링 | 32×32 외곽: 2px border #222 radius 8 흰 배경; 안쪽 24×24 상자 border #222 | 없음 | `:focus-visible` outline(아래 링 근거) + border-color | 확정 |
| 208:3596 Focus/Checked 32×32 | facts variant 파일 | :focus-visible + checked | 상자 + 외부 링 | 위 링 + checked 상자(24×24 @4,4, fill #222 + 흰 체크) | 있음(체크) | `:focus-visible:checked` | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: Figma Focus는 32×32 = 안쪽 상자 24×24 + 사방 4px(2px 투명 간격 + 2px border). 구현 해석: `outline: var(--border-width-thick) solid var(--color-border-dark)` + `outline-offset: 2px`(=`calc(var(--spacing) / 2)`), outline은 요소 radius를 따라 Figma의 radius 8 링과 동일한 외관. Figma 링의 흰 배경은 구현에서 페이지 배경(디자인 캔버스=흰색)으로 보인다 — AI 해석, 승인 시 확정.
- Figma에 실제로 없는 상태·조합: Disabled, Invalid, Indeterminate variant 없음 → 기존 starter 동작·스타일 유지(§2). Figma Focus+Hover 동시 조합 없음(링+border-dark로 자연 처리).
- 미조회/실패/잘린 응답: 없음 — 6개 variant 전부 details read.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 | 비고 |
|---|---|---|---|---|---|---|
| unchecked 상자 border | #C2C2C2 (Neutral 05) | neutral-05 | `--color-border-input` | #C2C2C2 | 일치 | token plan rev 5로 학생 승인(2026-11-30) |
| hover/focus 상자 border | #222222 (Shade 02) | shade-02 | `--color-border-dark` | #222222 | 일치 | 학생 확정(2026-11-30 Q-02) |
| checked 상자 fill(+stroke) | #222222 (Shade 02) | shade-02 | `--color-surface-dark` | #222222 | 일치 | 학생 확정(2026-11-30 Q-02) |
| 체크 마크 fill | #FFFFFF (Shade 01) | shade-01 | `--color-on-primary` | #FFFFFF | 일치 | 학생 확정(2026-11-30 Q-03) |
| unchecked 상자 fill | #FFFFFF (Shade 01, bg-white) | shade-01 | `--color-bg` | #FFFFFF | 값 일치, 역할은 AI 해석 | 흰 후보 3개(bg/surface-raised/on-primary) 중 "페이지와 같은 흰 바탕" 의미로 bg — 승인 시 확정 |
| focus 링 border | #222222 (Shade 02) | shade-02 | `--color-border-dark` | #222222 | 일치 | 테두리 역할(§5 링) |
| label 글자(기존 유지) | Figma 범위 아님 | — | `--color-text` | #222222 | 기존 starter 값 유지 | 변경 없음 |

- 컴포넌트 fill과 부모 배경 구분: 상자 fill은 불투명 흰색(#FFFFFF, alpha 없음)으로 선언됨 — 투명 아님. 디자인 캔버스도 흰색이라 focus 링 간격은 두 경우 모두 흰색으로 보인다.
- 같은 값 후보 선택 근거: #222222 3후보 중 역할(테두리=border-dark, 배경=surface-dark)로 분리 — 학생 확정. 흰 체크는 "어두운 fill 위의 흰 콘텐츠" 역할로 on-primary — 학생 확정.
- 신규 token: `border-input`(rev 5에서 승인·적용 완료). 그 외 신규 없음.
- 토큰 생성 경로·검증: `pnpm ds:apply-token-plan`(실행 완료) → `src/tokens/tokens.css`에 `--color-border-input` 존재 확인 → `pnpm ds:guard` G1(semantic만 참조).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 벡터 경로 | 크기·색·stroke·회전 | 나타나는 상태 | 나타나지 않는 상태 | 확인 여부 |
|---|---|---|---|---|---|
| 체크 마크 / 208:3600, 208:3595, 208:3596 | facts 파일 SVG의 정확한 path: `M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z` (24×24 viewBox, Check 프레임 16×16@4,4 clip) | 24×24 박스 내, fill 흰색(--color-on-primary), stroke 없음, 회전 없음 | Checked 전부(Default/Hover/Focus) | Unchecked 전부 | 확정 |
| indeterminate dash(Figma에 없음) | AI 제안: checked와 같은 어두운 fill + 흰 가로 막대(native 표시와 같은 의미) | 상자 안 중앙 | `indeterminate=true`일 때 | 그 외 | AI 해석 — 승인 시 확정(학생이 "keep as they are" 선택: appearance:none 전환 후에도 indeterminate가 보여야 함) |

- 체크 마크 구현: CSS `mask-image`(data URI, 위 path 그대로) + `background-color: var(--color-on-primary)` — geometry 보존, 단색 currentColor 규칙 충족, img src SVG 문자열 금지 규칙 준수.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `checked`/`defaultChecked`/`onChange` | 기존 native input spread | native | 클릭·Space로 토글, form 값 제출 | native | 확정(API 유지 선택) |
| `indeterminate` | 기존 prop | false | DOM property(effect로 설정) + dash 시각(§7) | 동일 | 확정 |
| `invalid` | 기존 prop | false | aria-invalid + danger outline(기존 CSS 유지) | 동일 | 확정 |
| `label`/`children` | 기존 prop | — | `<label for>` 텍스트 | label 클릭도 토글 | 확정 |
| `disabled` | native | false | native disabled + 기존 disabled 스타일 유지 | Tab 제외, Space 무시 | 확정 |
| `ref` | 기존 | — | input 요소 가리킴(form register) | — | 확정 |

- 신규 prop 없음. Hover/Focus는 CSS 의사클래스만 사용(R02), state prop 없음.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | unchecked border #C2C2C2의 토큰 — 유일한 동값 후보가 text-disabled(역할 불일치) | --color-text-disabled / 새 border token(별도 token plan 필요) | Q: → A: "New border token" (chosen in chat). token plan rev 5로 `border-input` 승인·적용 완료 | closed |
| Q-02 | #222222 역할 — border-dark/surface-dark/text 3후보 | border+surface 분리 / text 하나로 | Q: → A: "border-dark + surface-dark" (chosen in chat) | closed |
| Q-03 | 흰 체크 마크 토큰 | on-primary / bg / surface-raised | Q: → A: "--color-on-primary" (chosen in chat) | closed |
| Q-04 | Figma에 없는 Disabled/Invalid/Indeterminate | 기존 유지 / 새 디자인에 맞게 조정 | Q: → A: "Keep as they are" (chosen in chat) — 기존 props·동작·스타일 유지, Figma 6상태만 재스타일 | closed |
| Q-05 | token plan rev 5 역할 확정 | Use these roles / Change | Q: → A: "Use these roles" (AI proposal, chosen in chat) + "Approve revision 5" | closed |

모든 질문 해결 → `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 24×24 흰 상자, 1px #C2C2C2 border, radius 4px, 흰 캔버스 | 실제 iframe / computed style / 스크린샷 | |
| 모든 상태·크기 | §5 표의 6조합 값(치수·색·radius·체크) | 원본 대조 / 실제 포인터 hover·Tab focus(Playwright) | |
| 아이콘과 노출 조건 | 체크 path는 checked에서만, 흰색, 16×16 영역 @4,4 | DOM(mask)·스크린샷 대조 | |
| 클릭·입력·선택 기능 | 클릭/Space로 checked 토글, onChange 호출 | story play + fn() 콜백 | |
| disabled / Tab / Focus | disabled는 토글 불가·콜백 없음, Tab으로 input 포커스, focus-visible 링 2px #222 offset 2px | 실제 키보드·콜백 확인 | |
| Nested parts identity | 해당 없음(§4) | — | N/A |
| Nested part → composite callback | 해당 없음 | — | N/A |
| 공통 규칙 및 기존 사용처 | G1 semantic 전용(border-input/border-dark/surface-dark/on-primary/bg), 타입 통과, 회귀 없음 | `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check Checkbox`, `pnpm ai:verify Checkbox`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조는 구분해 기록한다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-05(§9).
- 승인한 revision: (대기)
- 구현 전에 남은 조건: 학생이 대화창 요약 후 "Approve revision 1" 선택.
