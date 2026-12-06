---
kind: component
component: Navigation
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation 구현 계획

Part node: 235:2441 · Base size 1440×81 · Facts file: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-235-2441.md` (+ per-variant files `-8-297.tsx`, `-235-2440.tsx`, `-234-4360.tsx`, read 2026-11-30, hook pre-read cache).

Revision 2 (student request in chat, 2026-11-30): the three Figma variants, sizes, colors, tokens and assets stay as in revision 1. What changes is behavior — every actionable control is a real `<button>` with **its own click callback** (search pill, search icon, Become a Host, globe, account menu); the search pill and the search icon are **sibling** controls so no button is nested in another; Storybook wires each callback with `fn()` and a play test asserts it fires on a real click.

## 1. 요청과 적용 규칙

- 요청한 작업: Implement the Figma "Navigation" part (all 3 variants) as a new kit component named **Navigation** (Q-01), with real buttons and a per-button click callback (Q-03 rev2 / Q-07).
- 읽은 공통 규칙: `docs/ai/work-card.md` v1; `docs/ai-component-workflow.md` (details §§1–5 as needed)
- 읽은 스펙: `docs/ai-design-system-spec.md` §§2–6,9 (as needed); `.claude/rules/design-tokens.md`
- Figma 파일·노드·조회 시점·캐시 여부: FtOv31ShHb3KoebpZOd56N, node 235:2441; pre-read by the prompt hook on 2026-11-30 (cached facts files, all 3 variants "details read")
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` as of 2026-11-30 (student palette, source 2eb3df58f2ce40e7)
- rev2 추가 근거: the kit auto-check on the rev1 draft required (a) every `<button>` to be connected to an `onClick` prop asserted in a Storybook play test, and (b) only `<span>`/`<svg>` inside a `<button>` — separate click targets must be independent sibling `<button>`s. The student resolved this by requesting callbacks + sibling controls (Q-07).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 3 Figma variants: Main Navigation 1440×81 (logo + search pill + login cluster), Stays Navigation 352×48 (search pill), Expanded Stays Navigation 743×63 (4-section search bar) — facts file | Site navigation / search bar: one component `Navigation` with a `type` prop | 확정 (Q-01, Q-03) |
| 누를 수 있는 영역 | Figma shows the pill, the pink search circle, "Become a Host", the globe icon and the hamburger+avatar circle as separate button-like targets | 5 sibling `<button type="button">`s, never nested: search pill (collapsed fields / expanded sections), search icon (pink circle), Become a Host, globe, account menu. The bar and pill outlines are plain `<div>`/`<span>` containers | 확정 (Q-07 rev2) |
| 클릭/선택/열림 동작 | no interaction data in the Figma source | each button calls its own optional callback: `onSearchClick`, `onSearchIconClick`, `onBecomeHostClick`, `onGlobeClick`, `onAccountClick`. The component keeps no state and opens nothing | 확정 (Q-07 rev2) |
| 키보드·포커스 범위 | no focus specimen in Figma | one tab stop per button; each shows the browser default `:focus-visible` indicator on itself only (no invented ring, no group ring). Tab order = DOM order: logo (not focusable) → pill → search icon → Become a Host → globe → account | 확정 (rev2; default ring only) |
| disabled 동작 | no disabled specimen | no disabled prop in this revision | 확정 (Q-03) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: none — no Navigation component or plan existed (`docs/plans/components/` has Button, Card, Icon, Text, tokens; `src/components/` has no Navigation).
- 기존 props·stories에서 확인한 지원 범위: n/a (new part). No existing consumer is affected.
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma name "Navigation" matches no kit component; the student chose the new name **Navigation** (Q-01).
- 변경할 파일: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`, `index.ts`, `src/components/Navigation/assets/*` (logo picture already downloaded; SVG geometry inlined in TSX from the same downloaded files — Card precedent).
- 승인된 변경에서 영향받는 기존 사용처: none (new part, no consumers).
- Main variant width: the bar stretches to its container (`width: 100%`, height 81px, logo left / pill centered / login right, ≈80px side padding) — Q-06. Stays/Expanded keep source dimensions (352×48 / 743×63).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown (not exposed by metadata/generated code) | none confirmed | Type= Main Navigation (8:297) | none — rendered inside this part from the Figma logo picture asset (`assets/logo.png`, `<img>` 102×32, alt="Airbnb"); not a button, no callback; the student chose this in Q-02 | confirmed |

- Inner layers per hook (no Nested parts rows): Drop down (27:9260) and Login (8:194) are drawn inside this part's own code. Login's three sub-targets become sibling buttons in §8, not kit imports.
- Confirmed absence of other nested instances: the facts files list only Logo (8:227); every other layer is an inner frame/text/SVG. No kit component (Button, IconButton, Link…) is imported — the five buttons are this part's own styled `<button>` elements, because no nested instance maps to a kit part.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 8:297 Type= Main Navigation · 1440×81 | facts `-8-297.tsx` (details read) | static + click on pill / search icon / Become a Host / globe / account | bar: white bg, 1px #DDDDDD border, h 81px, full width (Q-06). Children: logo 102×32; pill container (border #EBEBEB, radius full, pl28 pr8 py8, gap 24) holding the pill-fields button + the search-icon button as siblings; Login cluster = "Become a Host" button (14px semibold #222), globe button (16px icon), account button (81×38, border #EBEBEB, r29, hamburger + avatar art) | — | logo.png; line1/line2 dividers; group2 32px search; frame17 hamburger; group3+group5/6+ellipse8 avatar; ellipse11/12+line8 globe | `type="main"` (default); root `<div>` `.ds-navigation--main`; 5 sibling buttons; 5 callbacks | 확정 |
| 235:2440 Type= Stays Navigation · 352×48 | facts `-235-2440.tsx` (details read) | static + click on pill fields / search icon | pill container: bg white, border #EBEBEB, radius full, pl28 pr8 py8, gap 24, holding the pill-fields button ("Anywhere" 13sb #222, divider, "Any week" 13sb #222, divider, "Add guests" 13r #5E5E5E) + the search-icon button (32px) as siblings | Figma drop-shadow omitted (Q-05b) | line1, line2, group2 | `type="stays"`; root `<div>` `.ds-navigation--stays`; 2 sibling buttons; `onSearchClick`, `onSearchIconClick` | 확정 |
| 234:4360 Type= Expanded Stays Navigation · 743×63 | facts `-234-4360.tsx` (details read) | static + click on sections / search icon | bar container: bg white, border #D3D3D3, radius full, px6, gap 1px, holding one sections button (Where 209 / Check-in 129 / Check-out 129 / Who 209, each px24 py14: title 12px semibold #222 + value 14px regular #717171, three 25px line11 dividers) + the search-icon button (48px group4) as siblings | — | line11 ×3, group4 | `type="expanded"`; root `<div>` `.ds-navigation--expanded`; 2 sibling buttons; `onSearchClick`, `onSearchIconClick` | 확정 |

- 버튼 중첩 없음 근거: pill/section outlines are `<div>`/`<span>`; each click target is its own `<button>` containing only `<span>`/`<svg>` (kit auto-check rule + student request, Q-07).
- Focus 링이 감싸는 정확한 범위와 근거: no focus specimen in Figma → browser default `:focus-visible` on the individual focused button only; no invented group/split ring.
- Figma에 실제로 없는 상태·조합: hover/active/disabled visuals, an open dropdown panel, any visual state change after a click — confirmed absent from the read variants; the callbacks only report the click.
- 미조회/실패/잘린 응답과 필요한 추가 조회: none — all 3 variants read in full (base-code truncation covered by reading `-8-297.tsx`).

## 6. 색·alpha·디자인 토큰 대응 (roles approved in chat, Q-04 — AI proposal; unchanged in rev2)

| 요소 / 상태 | Figma 원본 값·alpha / 변수 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 비고 |
|---|---|---|---|---|---|---|
| Main bar background | #FFFFFF / Shade 01 | --color-shade-01 | --color-bg | #FFFFFF | 일치 | page-level bar |
| Pill / account-button / section backgrounds | #FFFFFF / Shade 01 | --color-shade-01 | --color-surface-raised | #FFFFFF | 일치 | painted on the container; the buttons inside reset to transparent |
| Main root border | #DDDDDD / Neutral 03 | --color-neutral-03 | --color-border | #DDDDDD | 일치 | chosen over --color-surface-disabled (same value, wrong role) |
| Pill + account border, inner dividers | #EBEBEB / Neutral 02 | --color-neutral-02 | --color-surface-subtle | #EBEBEB | 값 일치, only exact-value token | approved AI proposal (Q-04) |
| Expanded root border | #D3D3D3 / Neutral 04 | --color-neutral-04 | --color-border-focus | #D3D3D3 | 값 일치, only exact-value token | approved AI proposal (Q-04) |
| "Anywhere", "Any week", "Become a Host", section titles | #222222 / Shade 02 | --color-shade-02 | --color-text | #222222 | 일치 | chosen over --color-border-dark/--color-surface-dark (same value, wrong role) |
| "Add guests" (collapsed pill) | #5E5E5E / Neutral 08 | --color-neutral-08 | --color-text-tertiary | #5E5E5E | 일치 | only exact-value token |
| "Search destinations", "Add dates", "Add guests" (expanded) | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | #717171 | 일치 | chosen over --color-border-muted (same value, wrong role) |
| Pill drop-shadow 0 4px 2px rgba(0,0,0,0.04) | effect, no token | — | — | — | no exact token | omitted (Q-05b); kit rules forbid inventing tokens |
| Search circle / avatar / globe / hamburger icons | multicolor SVG (#FF385C Primary 02, #717171, #222222 baked in source) | — | — | — | — | geometry/colors copied as-is; no flattening, no currentColor (not monochrome-approved) |

- 컴포넌트 fill과 Figma 부모 배경: all backgrounds are opaque #FFFFFF fills on the variant roots; nothing transparent to separate.
- Typography tokens: 13px semibold → `--text-type-body-copy-13pt-semibold` + `--font-weight-type-body-copy-13pt-semibold` + `--font-type-body-copy-13pt-semibold`; 14px regular → 14pt-regular tokens; 14px semibold ("Become a Host") → 14pt-semibold tokens; 12px semibold section titles → size `--text-type-body-copy-12pt-regular` (12px) + family `--font-type-body-copy-12pt-regular` + weight `--font-weight-type-body-copy-13pt-semibold` (590 — no 12pt-semibold weight token exists; same value, recorded here for approval); line-height `normal` per the Figma export; letter-spacing 0.
- Radius: pill `rounded-[500px]` → `--radius-full`; account button 29px → `--radius-full` (29 ≥ half of the 38px height, renders identical).
- Spacing via `calc(var(--spacing) * n)` (4px base): gap24=×6, gap16=×4, pl28=×7, pr8=×2, py8=×2, px24=×6, py14=×3.5, px6=×1.5, side padding 80px=×20.

## 7. 원본 아이콘·asset (downloaded from the facts-file URLs on 2026-11-30 into `src/components/Navigation/assets/`; geometry copied as-is)

| asset / Figma 노드 | 원본 파일 | 크기·색·stroke·회전 | 나타나는 상태 | 나타나지 않는 상태 | 확인 여부 |
|---|---|---|---|---|---|
| logo.png (Logo 8:227) | assets/logo.png | 102×32 picture | main | stays, expanded | 확정 (Q-02) |
| line1.svg / line2.svg | assets/line1.svg, assets/line2.svg | 24×1 divider, stroke #EBEBEB, rotated 90° by CSS | main, stays | expanded | 확정 |
| group2.svg (search circle 32) | assets/group2.svg | 32×32: #FF385C circle + white lens r4 + handle, stroke-width 2 | main, stays | expanded | 확정 |
| group4.svg (search circle 48) | assets/group4.svg | 48×48: #FF385C + white, r5.98611, stroke-width 2.97222 | expanded | main, stays | 확정 |
| frame17.svg (hamburger) | assets/frame17.svg | 14×9.5, three lines stroke-width 1.5 #222222 | main | stays, expanded | 확정 |
| group3.svg, group5.svg (mask), group6.svg, ellipse8.svg (avatar art) | assets/group3.svg, group5.svg, group6.svg, ellipse8.svg | 30px #717171 circle + white person (head r6.5625, body r11.25) masked by a 24.375px circle + 12px #FF385C badge with white stroke | main | stays, expanded | 확정 |
| ellipse11.svg, ellipse12.svg, line8.svg (globe) | assets/ellipse11.svg, ellipse12.svg, line8.svg | 16px globe: circle r8 + meridian ellipse rx3 ry8 + equator line, stroke-width 1.5 #222222 | main | stays, expanded | 확정 |
| line11.svg (divider) | assets/line11.svg | 25×1, stroke #D3D3D3, rotated 90° by CSS | expanded | main, stays | 확정 |

SVG geometry is inlined as JSX preserving exact size/color/stroke/rotation (Card precedent); the avatar mask group keeps its original mask. Decorative SVGs are `aria-hidden`; each button carries its own accessible name (§8). No hand-drawn icons.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `type` | Figma variant set "Type" | `"main"` · `"main" \| "stays" \| "expanded"` | renders the matching variant structure/size | — | 확정 (Q-03) |
| `className` | kit convention | optional | layout class on the root | — | 확정 (convention) |
| `onSearchClick` | student rev2 request; pill target (27:9260 / 235:2430 / 234:4346…4342) | optional callback | fires when the search pill (collapsed fields, or the expanded sections group) is clicked | real `<button>`, native Enter/Space, one tab stop; no disabled in rev2 | 확정 (Q-07) |
| `onSearchIconClick` | student rev2 request; pink circle (I27:9260;27:9207 / 235:2436 / 234:4356) | optional callback | fires when the search icon button is clicked; it is a **sibling** of the pill button, never nested | same; `aria-label="Search"` | 확정 (Q-07) |
| `onBecomeHostClick` | student rev2 request; "Become a Host" (I8:194;8:187) | optional callback | fires when the Become a Host button is clicked (accessible name = its own text) | same | 확정 (Q-07) |
| `onGlobeClick` | student rev2 request; globe icon (I8:194;6:807) | optional callback | fires when the globe button is clicked | same; `aria-label="Globe"` (icon-only — name describes the icon, AI proposal) | 확정 (Q-07) |
| `onAccountClick` | student rev2 request; hamburger+avatar circle (I8:194;6:802) | optional callback | fires when the account menu button is clicked; the component opens no menu itself | same; `aria-label="Account menu"` (icon-only, AI proposal) | 확정 (Q-07) |
| root | kit convention | — | `data-testid="ds-navigation"`, classes `ds-navigation ds-navigation--<type>` | root is never a button in rev2 | 확정 (convention) |

Buttons per variant (Figma presence only): main = 5 (pill, search icon, Become a Host, globe, account); stays = 2 (pill, search icon); expanded = 2 (sections, search icon). Exactly these five callbacks — nothing else is invented: no state, no panel, no hover/disabled visuals, no `href`. Adding any of those = a future revision.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Component name — Figma "Navigation" matches no kit part | Navigation / NavBar | Q: What should this new component be called? → A: Navigation (chosen in chat) | resolved |
| Q-02 | Logo (8:227) nested instance, original component unknown | image inside this part / leave out | Q: How should the Airbnb logo be handled? → A: Image inside this part (chosen in chat) | resolved |
| Q-03 | Behavior of pill/search/Become-a-Host/avatar — no interaction data | static type prop / callbacks / click-expands | Q: What should the interactive-looking elements do? → A: Static, type prop (chosen in chat). Superseded by Q-07 for behavior; `type` prop and the 3 variants stay | resolved (rev2) |
| Q-04 | Color roles for same-value token candidates (#EBEBEB, #D3D3D3, #222222, #717171) | use proposed table / change roles | Q: Do you approve the proposed color role table? → A: Use these roles (AI proposal, chosen in chat) | resolved |
| Q-05 | Pill shadow 0 4px 2px rgba(0,0,0,0.04) has no exact token | add token / omit | Q: What should I do about the shadow? → A: Add a new shadow token (chosen in chat) — blocked: kit rules forbid inventing tokens and the token flow is color-only. Q: Which feasible option? → A: Leave the shadow out (chosen in chat) | resolved |
| Q-06 | Main Navigation fixed 1440×81 frame vs real header | full width / fixed 1440 | Q: How wide should it be in code? → A: Full width, 81px tall (chosen in chat) | resolved |
| Q-07 | rev1 auto-check: the buttons had no `onClick` and a button contained other buttons | wire 5 callbacks + sibling controls / stop for the instructor | Student request in chat (2026-11-30): "use real buttons for the search pill, search icon, Become a Host, globe, and account menu. Give each button its own click callback. The search pill and search icon should be sibling controls to avoid nested buttons. In Storybook, wire each callback and add play tests that verify it fires." → A: revision 2 as recorded in §2/§5/§8/§10 | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 3 variants at source dimensions on a white canvas; main full-width × 81px | Storybook iframe + computed style + screenshot | pending |
| 모든 상태·크기 | exact borders/text/colors/spacing per §5–6 | computed style vs facts values | pending |
| 아이콘과 노출 조건 | all §7 assets present only in their variants, exact geometry/size/color | DOM/screenshot vs the downloaded Figma assets | pending |
| 클릭 기능 — 5 callbacks | pill → `onSearchClick`; search icon → `onSearchIconClick`; Become a Host → `onBecomeHostClick`; globe → `onGlobeClick`; account → `onAccountClick`; each called exactly once per click | Storybook `play` with `fn()` args, real `userEvent.click`, one call assertion per button (main story asserts all five; stays/expanded assert their two) | pending |
| 버튼 구조 | no `<button>` inside another `<button>`; pill and search icon are siblings | DOM assertion in play (`querySelectorAll("button button").length === 0`) + kit auto-check | pending |
| Tab / Focus | one tab stop per button in DOM order; default focus ring on the focused button only | play test with real `userEvent.tab()` + `toHaveFocus()` per button | pending |
| disabled | not in this revision (no specimen) | — | n/a |
| Nested parts identity | Logo is an `<img>` from this part's assets — no kit child, so no child `data-testid` is expected | DOM check | pending |
| Nested part → composite callback | n/a — no kit children; all five buttons belong to this part | — | n/a |
| 공통 규칙 및 기존 사용처 | no literal colors/fonts/spacing in CSS; the new part breaks nothing | `pnpm typecheck`, `pnpm ds:guard` (G1–G16) | pending |

필수 명령: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`. Stories: autodocs + real play tests, no duplicate fake static states, no hidden focus helpers.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01…Q-07 (chat answers above). rev2 = 5 real sibling buttons, each with its own callback, all asserted in Storybook play tests; shadow still omitted; the 12px-title weight mapping and the globe/account accessible names are AI proposals recorded for approval.
- 승인한 revision: 1 (superseded by this revision) — revision 2 pending student approval.
- 구현 전에 남은 조건: student approval of revision 2.
