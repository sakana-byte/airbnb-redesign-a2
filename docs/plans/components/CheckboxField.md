---
kind: component
component: CheckboxField
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev
facts_complete: true
open_questions: 0
---

# CheckboxField 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Checkboxes with labels" 세트(209:1419) 구현 — 새 부품 `CheckboxField`(학생 확정, 2026-11-30 대화).
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 / R01~R09
- 읽은 스펙: `docs/ai-design-system-spec.md` 버전 1.1
- Figma 파일·노드·조회 시점·캐시 여부: `FtOv31ShHb3KoebpZOd56N` 노드 209:1419, 2026-11-30 prompt hook 사전 읽기. facts 파일 `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-209-1419.md` + variant 파일 213:1757 / 208:4023 / 208:3873 / 213:1816 재사용. 18개 variant 전부 "details read".
- 대상 코드·토큰 기준 버전: kit `Checkbox`(plan rev 1 approved, CSS 구현 완료 — 검증은 instructor 대기 중), `src/tokens/tokens.css`(token plan rev 5 적용 후).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: 체크박스 + label(+ 선택 sub-text) 복합. 중첩 instance = kit Checkbox | CheckboxField는 라벨·설명을 own markup으로 렌더하고 체크 상자는 kit Checkbox에 위임 | 2026-11-30 "New CheckboxField" + "Yes, it is Checkbox"로 확정 |
| 누를 수 있는 영역 | 기존 Checkbox 패턴: input + label(for 연결) | label과 description 클릭도 토글(label htmlFor=input id) | 승인 시 확정 |
| 클릭/선택 동작 | native checkbox toggle | Checkbox의 native 동작 그대로 (props 전달) | 확정 |
| 키보드·포커스 범위 | Figma Focus 상태(208:3873 등) = 중첩 Checkboxes의 Focus와 동일 코드(208:3597 링) | 포커스 링·Tab은 중첩 Checkbox의 `:focus-visible` CSS가 처리 — CheckboxField에 추가 링 없음 | 확정(사실: Focus variant의 차이는 중첩 Checkboxes 안쪽뿐) |
| disabled 동작 | Figma에 Disabled variant 없음 | native disabled 유지, Checkbox의 기존 disabled 스타일 적용, 새 시각 없음 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 없음("Checkboxes with labels"는 새 세트). 기존 `Checkbox`(209:1420)는 중첩 부품으로 재사용 — 복제 금지(R05).
- 기존 Checkbox 공개 API: native input attrs + `indeterminate`, `invalid`, `label`, `children`, ref→input. CheckboxField는 `id`, `aria-describedby`, native attrs, `invalid`, `indeterminate`만 전달하고 `label`은 전달하지 않음(자체 label 렌더).
- 변경할 파일(신규): `src/components/CheckboxField/CheckboxField.tsx`, `.css`, `.stories.tsx`, `index.ts`. `Checkbox.tsx/.css`는 변경 없음.
- 영향받는 기존 사용처: 없음(새 부품). Checkbox 외관은 변경하지 않음.
- 구현 후 학생이 `pnpm ds:review CheckboxField`로 baseline 갱신(페이지 카탈로그용).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Checkboxes (208:3769) | Checkboxes 세트 209:1420 (kit code name: Checkbox) | Default/Hover/Focus × Unchecked/Checked (24×24, Focus만 32×32 링) | 18개 전부 | `Checkbox { }` — checked/onChange 등 native props 전달, label 미전달 | confirmed |

- 확정 근거: hook 사전 분석은 original 이름을 "unknown → ask"로 남겼으나, facts 파일의 중첩 Checkboxes 코드가 노드 id 208:3598/208:3545/208:3597로 Checkbox part(209:1420)와 완전히 동일. 학생이 2026-11-30 대화에서 "Yes, it is Checkbox"로 매핑 확정(chosen in chat).
- Checkbox part 상태: plan `docs/plans/components/Checkbox.md` rev 1 approved, CSS 구현 완료. ai:check/ai:verify는 play-text 검사 3회 실패로 instructor 대기 — 이 사실은 CheckboxField 검증 결과 보고에 그대로 기록한다.

## 5. Figma 상태·크기 전체 목록

공통 구조: flex row, gap 12px(=spacing*3), 중첩 Checkbox 상자 24×24. State(Default/Hover/Focus)와 Status(Unchecked/Checked)의 시각 차이는 전부 중첩 Checkbox가 처리(§2·§4) — CheckboxField 자체 CSS는 State별 차이가 없다(facts의 Hover/Focus variant 코드에서 label/sub-text 색·크기 변화 없음 확인).

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3816 Default/Unchecked/Medium/SubText On 356×59 | facts base code | 기본 | 전체 | align-items: start; 텍스트 열: column, gap 4px(spacing*1), padding-top 2px(spacing/2); label 16px #222; sub-text 14px #5E5E5E, width 320px(spacing*80) | 없음(상자 checked 아님) | size="medium" + description | 확정 |
| 208:3829 / 208:3874 / 208:3872 Checked·Hover·Focus/Medium/SubText On | facts variant 목록 + 208:3873 코드 | checked·hover·focus | 중첩 상자만 | 위와 동일 레이아웃, 상자만 Checked SVG(#222 fill+흰 체크) 또는 hover border #222 또는 focus 링 | 상자 안에 체크 | Checkbox 상태(중첩) | 확정 |
| 208:4023 Default/Unchecked/Medium/SubText Off 133×24 | variant 파일 | 기본 | 전체 | align-items: center; label만 16px #222, padding-top 없음 | 없음 | size="medium", description 없음 | 확정 |
| 208:4026 / 4025 / 4027 / 4022 / 4024 Checked·Hover·Focus/Medium/SubText Off (Focus 141×32) | facts variant 목록 | checked·hover·focus | 중첩 상자만 | 위와 동일 | 상자 안에 체크 | Checkbox 상태 | 확정 |
| 213:1757 Default/Unchecked/Small/SubText Off 109×24 | variant 파일 | 기본 | 전체 | align-items: center; label만 12px #222 | 없음 | size="small" | 확정 |
| 213:1819 / 1817 / 1818 / 1815 / 1816 Checked·Hover·Focus/Small/SubText Off (Focus 117×32) | facts variant 목록 + 213:1816 코드 | checked·hover·focus | 중첩 상자만 | 위와 동일 | 상자 안에 체크 | Checkbox 상태 | 확정 |

- Focus 링이 감싸는 범위: 중첩 Checkbox 상자만(208:3562 링 코드 = Checkbox part의 것과 동일). Focus variant의 프레임이 8px 더 넓은 것(364×59, 141×32, 117×32)은 링 두께+간격이 Figma 프레임에 포함된 것 — 코드에서는 outline이 레이아웃을 넓히지 않는다(AI 해석, Checkbox plan rev1에서 승인된 방식과 동일).
- Figma에 실제로 없는 조합: Small + Sub Text=On, Disabled, Invalid, Indeterminate. 학생 결정(rev 1, 2026-11-30): size="small"+description은 타입 에러(discriminated union) → **rev 2에서 변경**: kit 카탈로그 파서(`scripts/lib/catalog.mjs` collectProps)가 union props 타입을 "unsupported props syntax"로 거부해 `pnpm ds:review`가 항상 반려되므로, 학생이 단일 인터페이스 API로 변경을 선택(2026-11-30 대화, Q-05). small+description은 컴파일 에러 대신 "Figma에 없는 조합 — 쓰지 않음" 문서 규칙. invalid/indeterminate는 Checkbox 공개 API 전달로만 지원, 새 시각 없음.
- 미조회/실패/잘린 응답: 없음 — 18개 variant 전부 details read.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 | primitive | semantic / 역할 | 생성 CSS 해석 값 | 값·역할 일치 | 비고 |
|---|---|---|---|---|---|---|
| label 글자 | #222222 (Shade 02) | shade-02 | `--color-text` | #222222 | 일치 | 후보 3개 중 텍스트 역할(학생 확정 2026-11-30) |
| sub-text 글자 | #5E5E5E (Neutral 08) | neutral-08 | `--color-text-tertiary` | #5E5E5E | 일치 | 유일한 동값 후보, 역할도 3차 텍스트로 일치 |
| 상자 border/fill/체크/링 | #C2C2C2, #222222, #FFFFFF | — | border-input / border-dark / surface-dark / on-primary / bg | — | 일치 | 중첩 Checkbox CSS가 적용(CheckboxField는 색을 재정의하지 않음) |

- 부모 배경: 디자인 캔버스 흰색, 복합 부품 자체 배경 없음(투명) — facts 코드에 bg 선언 없음.
- Typography(Figma text styles): Body Copy/16pt Regular → `--font-type-body-copy-16pt-regular` + `--text-type-body-copy-16pt-regular`(16px) + weight 400 + tracking 0; 14pt Regular → 14pt-regular 토큰들; 12pt Regular → 12pt-regular 토큰들. line-height는 facts 코드의 `leading-[normal]` 그대로 `line-height: normal`(Figma lineHeight 100%에 대응하는 leading 토큰이 없음 — AI 해석, 승인 시 확정).
- 신규 token 없음.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 벡터 경로 | 크기·색·stroke·회전 | 나타나는 상태 | 나타나지 않는 상태 | 확인 여부 |
|---|---|---|---|---|---|
| 체크 마크(208:3829 등 6개 Checked variant) | Checkbox plan §7과 동일한 path(facts SVG 재확인) | 24×24 상자 내 흰 fill | Checked 전부 | Unchecked 전부 | 확정 — **중첩 Checkbox가 그림**, CheckboxField는 아이콘을 갖지 않음 |

- CheckboxField 자체에는 아이콘·asset 없음(facts "Source assets read": 없음).

## 8. 공개 API와 실제 기능

학생 확정(rev 2, 2026-11-30 Q-05): props는 **단일 인터페이스** `CheckboxFieldProps`(union 없음 — kit 카탈로그 파서 제약). small+description은 타입 에러가 아니라 문서 규칙("Figma에 없는 조합, 사용 금지")으로 관리. rev 1의 discriminated union 결정(Q-03)은 대체됨.

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label` | Figma label 텍스트 | string, 필수 | `<label htmlFor=input id>` — 클릭 시 토글 | native | 확정 |
| `description` | Figma sub-text(208:3773) | string, 선택 — size="small"에서는 쓰지 않음(문서 규칙, Figma에 조합 없음) | `<p id>` 렌더, input에 `aria-describedby` 연결 | native | 확정(rev 2) |
| `size` | Figma Size dimension | `"medium"`(기본) \| `"small"` | label 폰트 16px / 12px; description 있으면 align-start·텍스트 열 구성 | — | 확정 |
| `checked`/`defaultChecked`/`onChange` | native | native | Checkbox에 그대로 전달 — 클릭·Space 토글, 콜백 호출 | native | 확정 |
| `invalid`, `indeterminate` | Checkbox 공개 API | false | 그대로 전달(기존 Checkbox 시각·동작) | 동일 | 확정 |
| `disabled` | native | false | 전달 — native disabled + Checkbox 기존 스타일 | Tab 제외 | 확정 |
| `ref` | Checkbox와 동일 패턴 | — | input 요소 | — | 확정 |
| `className` | 복합 부품惯例 | — | 루트 `.ds-checkbox-field`에만 — 중첩 Checkbox 외관 변경 금지(R05) | — | 확정 |

- 클래스: `ds-checkbox-field`, `ds-checkbox-field--small`, `ds-checkbox-field--with-description`, `ds-checkbox-field__text`, `ds-checkbox-field__label`, `ds-checkbox-field__description`. 루트 `data-testid="ds-checkbox-field"`.
- State prop 없음 — hover/focus/checked는 전부 CSS 의사클래스·native 상태(R02).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름/방식 — Figma 이름이 기존 부품과 불일치(hook name check) | 새 CheckboxField / 새 CheckboxWithLabel / 기존 Checkbox 확장 | Q: → A: "New CheckboxField" (chosen in chat) | closed |
| Q-02 | Nested instance "Checkboxes"(208:3769) original unknown(hook ask 행) | kit Checkbox 매핑 / 기타 | Q: → A: "Yes, it is Checkbox" (chosen in chat) | closed |
| Q-03 | Figma에 없는 Small+SubText 조합 API | 허용 후 Medium 스타일 / Medium 전용 / 타입 에러 | Q: → A: "size=medium은 선택적 description 허용, size=small은 label만. discriminated union으로 small+description은 타입 에러" (chosen in chat, 학생 직접 지정) | closed — rev 2에서 Q-05로 대체 |
| Q-04 | #222222 label 색 역할(후보 3개) | text / border-dark / surface-dark | 텍스트 역할이라 `--color-text` — §6에 기록, 승인 시 확정 | 확정(rev 1 승인) |
| Q-05 | kit 카탈로그 파서가 union props(`CheckboxFieldMediumProps \| CheckboxFieldSmallProps`)를 "unsupported props syntax"로 거부 → apiStatus=unsupported_api → `pnpm ds:review`가 숨은 `api:false` 체크로 항상 반려(human-review.mjs 추적 확인, 2026-11-30) | instructor에게 보이기(rev 1 유지) / 단일 인터페이스로 API 변경(rev 2) | Q: → A: "Change the API (plan rev 2)" — 단일 인터페이스 `size?: "medium"\|"small"`, `description?: string`; small+description의 컴파일 에러 보장은 포기하고 문서 규칙으로 대체 (chosen in chat) | closed |

모든 질문 해결 → `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | §5 표의 3개 구조(Medium+desc / Medium / Small), gap 12px, 흰 캔버스, 투명 배경 | 실제 iframe / computed style / 스크린샷 | |
| 모든 상태·크기 | 18개 variant = 구조 3종 × Checkbox 상태 6종 | 원본 대조 / 실제 포인터 hover·Tab focus | |
| 아이콘과 노출 조건 | 체크는 checked에서만, 중첩 Checkbox `::after` mask가 그림 | DOM·스크린샷 대조 | |
| Nested parts identity | `ds-checkbox`(checkbox input testid는 `ds-checkbox`)가 `ds-checkbox-field` 루트 안에 실제 렌더 — 복사 마크업이면 실패 | `ai:verify` DOM check | |
| Nested part → composite callback | 상자(자식) 클릭 → CheckboxField의 `onChange`(`fn()`) 호출; label 클릭도 동일 | story play + userEvent.click + 호출 단정 | |
| 클릭·입력·선택 기능 | checked 토글, aria-describedby 연결(description 있을 때만) | story play | |
| disabled / Tab / Focus | Tab 시 중첩 input에 포커스, Checkbox 링 표시, disabled는 토글 불가·콜백 없음 | 실제 키보드·콜백 확인 | |
| 타입 계약 | 단일 인터페이스 props — 카탈로그가 `apiStatus: supported`로 판정(union 문법 없음) | `pnpm typecheck` + `pnpm ds:catalog CheckboxField` | |
| 공통 규칙 및 기존 사용처 | G1 semantic 전용(text/text-tertiary), 기존 Checkbox 파일 무변경, 회귀 없음 | `pnpm typecheck`, `pnpm ds:guard` | |

필수 명령: `pnpm ai:check CheckboxField`, `pnpm ai:verify CheckboxField`, `pnpm typecheck`, `pnpm ds:guard`. Checkbox part 자신의 검증(ai:check/ai:verify Checkbox)은 play-text 3회 실패로 instructor 대기 중 — 결과 보고에 구분해 기록.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-05(§9). rev 1 승인(2026-11-30) → ds:review 반려 추적 후 Q-05 결정으로 rev 2.
- 승인한 revision: rev 1 (2026-11-30). rev 2는 대기.
- 구현 전에 남은 조건: 학생이 대화창 요약 후 "Approve revision 2" 선택.
