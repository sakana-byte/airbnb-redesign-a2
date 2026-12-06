---
kind: component
component: Tile
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2853
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Tile (new `property` variant from Figma "Property Type")

## 1. 요청과 적용 규칙

- 요청한 작업: Implement Figma "Property Type" tile (node 234:2853, 5 states) and its icon set (node 234:3911, 4 types) by adding a new variant to the existing starter `Tile`, preserving all existing Tile styles/behavior.
- 읽은 공통 규칙: `docs/ai/work-card.md` (v1); `docs/ai-component-workflow.md` referenced by hook pre-analysis.
- Figma 파일·노드·조회 시점·캐시 여부:
  - Tile part: `FtOv31ShHb3KoebpZOd56N` node 234:2853 (base 166×123). Facts: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-234-2853.md` + variant facts `-234-2850/-2848/-2851/-234-2849.tsx` (all 5 states read; kit hook pre-read, this session).
  - Icon set: same file, node 234:3911 (base 32×32). Facts: `facts-FtOv31ShHb3KoebpZOd56N-234-3911.md` + variant facts `-234-3914/-234-3933/-234-3942.tsx` (all 4 types read; kit hook pre-read, this session). 3 icon SVGs downloaded via curl from the local Figma asset server (`localhost:3845/assets/e2530cb6…svg`, `b92ad596…svg`, `b1926007…svg`); the house SVG is inline in both facts files.
- 대상 코드·토큰 기준 버전: `src/components/Tile/{Tile.tsx,Tile.css,Tile.stories.tsx}` (starter, unchanged — CATALOG `Status: starter`), `src/tokens/tokens.css` current working tree.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Property Type" = fixed 166×123 tile, icon (32×32) above label ("House", 16px semibold), 5 states (234:2853 facts) | A selectable choice tile for picking a property type; added as `variant="property"` on the existing Tile per user decision | confirmed (Q-01, Q-02, Q-06) |
| 누를 수 있는 영역 | Whole tile root is one frame in all 5 variant facts | Entire tile is the target (like existing `selectable`) | confirmed (Q-06) |
| 클릭/선택/열림 동작 | Selected is a persistent state (234:2849); Tile selectable already implements role=checkbox, click + Space toggle, controlled/uncontrolled | Reuse the existing selectable behavior unchanged for the new variant | confirmed (Q-01, Q-06) |
| 키보드·포커스 범위 | Focus variant 234:2851: outer 1px #222222 frame, radius 14, 3px padding around the 166×123 tile (total 172×129) | Tab-focusable root; `:focus-visible` → `outline: var(--border-width-thin) solid var(--color-border-dark); outline-offset: 2px` (ring sits 2px off the 12px-radius border, so it renders at radius 14, matching the source) | confirmed (Q-06) |
| disabled 동작 | No Disabled specimen in Figma (only Default/Hover/Pressed/Focus/Selected) | Keep the starter Tile disabled behavior (aria-disabled, no toggle, existing `.ds-tile--disabled` visuals); no invented disabled visual story | confirmed (plan decision, no source conflict) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `Tile` (`import { Tile } from "@/components/Tile"`, `src/components/Tile/index.ts`). 공개 import·사용처: no page or other component consumes Tile yet (only `src/docs/CATALOG.md` documents it).
- 기존 props·stories에서 확인한 지원 범위: variants base/clickable/selectable/expandable; `selected`/`defaultSelected`/`onSelectedChange`; selectable already gives role=checkbox + Space toggle → the required selection behavior **is** supported, so no separate PropertyType component is needed (user's fallback condition not triggered).
- 기존 원본 수정이 필요한 이유: user asked to add this as a Tile variant while preserving the default Tile styles; Figma visuals (dark border hover, scale press, dark focus ring, gray selected background, no checkmark) differ from the starter selectable visuals, so they are added as a new scoped variant instead of editing existing ones.
- 변경할 파일: `src/components/Tile/Tile.tsx` (new variant value, `property`/`label` props, inline SVG icon render, selectable behavior branch), `src/components/Tile/Tile.css` (`.ds-tile--property` scoped rules only), `src/components/Tile/Tile.stories.tsx` (new stories + play tests). No token, script or config edits.
- 승인된 변경에서 영향받는 기존 사용처: none (no consumers). Existing variants' CSS/behavior untouched; after this change Tile becomes a "changed" part, so the student runs their own `pnpm ds:review Tile` before any page uses it.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Icon instance inside tile (I234:2930 / House 234:3913) | Property Type icon set (234:3911) — original component name not exposed unambiguously by metadata; user resolved it in Q-05 | Type=house / Apartment / Guesthouse / Hotel | All 5 tile states (234:2852/2850/2848/2851/2849); all 4 icon variants (234:3912/3914/3933/3942) | none — drawn inside this part from the Figma SVG (exact geometry copied, monochrome currentColor) | confirmed |

- No other nested instances or kit imports: the label is a plain text node styled by this part's CSS (Figma text style Body Copy/16pt Semibold); confirmed from all variant facts files.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 234:2852 State=Default (166×123) | facts base code | resting | root + content | bg #FFFFFF, border 1px #DDDDDD, radius 12px, padding 16px, column gap 40px, width 166px; icon 32×32; label 16px/590 #222222, line-height 100% | house icon | `.ds-tile--property` base CSS | confirmed |
| 234:2850 State=Hover (166×123) | variant facts | pointer `:hover` | root border | border-color #222222 (no shadow in source) | same icon | `.ds-tile--property:hover` | confirmed |
| 234:2848 State=Pressed (161×119) | variant facts | pointer `:active` | whole tile | uniform 0.97 scale of Default (161=166×0.97, 119≈123×0.97, border 0.97px, radius 11.639, gap 38.795 — all = ×0.97) + border #222222 | same icon | `.ds-tile--property:active { transform: scale(0.97); border-color: var(--color-border-dark) }` (1px border scales to 0.97px automatically; no transition on transform — source states are static) | confirmed |
| 234:2851 State=Focus (172×129) | variant facts | keyboard `:focus-visible` | ring around tile | extra outer frame: border 1px #222222, radius 14px, padding 3px, containing the unchanged Default tile at 3,3 → ring edge 3px out, 2px gap after the 1px outline | same icon | `.ds-tile--property:focus-visible { outline: var(--border-width-thin) solid var(--color-border-dark); outline-offset: 2px }` | confirmed |
| 234:2849 State=Selected (166×123) | variant facts | persistent `selected` (aria-checked=true) | root | bg #F7F7F7, border #222222; **no checkmark** (user decision Q-04) | same icon | `.ds-tile--property.ds-tile--selected` overrides (beats generic `.ds-tile--selected` primary border + box-shadow; specificity 0,2,0) | confirmed |
| Icon 234:3912 Type=house (32×32) | facts base code + inline SVG | content of all 5 tile states | icon slot | viewBox 0 0 31.5131 30, offset (0.486, 1.0) in the 32×32 box (inset 3.13%/0/3.13%/1.52%) | — | inline SVG, fill currentColor | confirmed |
| Icon 234:3914 Type=Apartment (32×32) | variant facts + curl SVG | content (property="apartment") | icon slot | viewBox 0 0 32.1726 32.0004 at (0,0), overflow visible (inset 0 −0.54% 0 0) | — | inline SVG | confirmed |
| Icon 234:3933 Type=Guesthouse (32×32) | variant facts + curl SVG | content (property="guesthouse") | icon slot | viewBox 0 0 30.0342 28.7272 at (0.983, 1.636) | — | inline SVG | confirmed |
| Icon 234:3942 Type=Hotel (32×32) | variant facts + curl SVG | content (property="hotel") | icon slot | viewBox 0 0 27.6537 27.608 at (2.173, 2.196) | — | inline SVG | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: the ring surrounds the tile's border box only (not surrounding content): Focus frame 172×129 = 166+2×3 / 123+2×3, inner Default tile at 3,3, outer frame stroke 1px #222222 radius 14 → implemented as 1px outline with 2px offset.
- Figma에 실제로 없는 상태·조합: Disabled; any combined states (e.g. Selected+Hover, Selected+Focus). Not invented: hover only changes border-color to the same #222222 that selected/focus already use, and focus outline is independent of bg/border, so the single-state CSS rules compose without conflict; disabled keeps starter behavior (see §2).
- 미조회/실패/잘린 응답: none — all 9 variants across both nodes were read by the kit; 3 SVGs fetched successfully (exit 0).
- The extra "Group 16/17/18" frames flagged in the icon pre-analysis are internal vector groups of the Apartment/Guesthouse/Hotel SVGs (bounding boxes ≠ 32×32); they are geometry facts recorded in §7, not focus or state layers.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root border · Default | #DDDDDD, α=1 / Neutral 03 | --color-neutral-03 | --color-border (border role) | `var(--color-border)` | match (same value; --color-surface-disabled rejected — wrong role) | — |
| root border · Hover/Pressed/Focus ring/Selected | #222222, α=1 / Shade 02 | --color-shade-02 | --color-border-dark (border role) | `var(--color-border-dark)` | match (--color-text/--color-surface-dark same value, wrong role for a border) | — |
| root bg · Default/Hover/Pressed/Focus | #FFFFFF, α=1 / Shade 01 | --color-shade-01 | --color-surface-raised | inherited from `.ds-tile` | match | — |
| root bg · Selected | #F7F7F7, α=1 / Neutral 01 | --color-neutral-01 | --color-surface | `var(--color-surface)` | match | — |
| label text | #222222, α=1 / Shade 02 | --color-shade-02 | --color-text | inherited from `.ds-tile` (`color: var(--color-text)`) | match | — |
| icon fill/stroke | #222222, α=1 / Shade 02 | --color-shade-02 | --color-text via `currentColor` | `fill/stroke: currentColor` on a 32×32 icon inside the tile | match — monochrome single-color icon, user approved currentColor (Q-07) | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: tile bg is opaque #FFFFFF in every state (facts `bg-white`); selected bg #F7F7F7 is the tile's own fill, not the parent canvas. Story canvas renders on white per source.
- Non-color values: width 166px → `calc(var(--spacing) * 41.5)` (overrides starter `min-width: calc(var(--spacing) * 56)` = 224px, which would otherwise win); padding 16px → `calc(var(--spacing) * 4)` (already `.ds-tile`); gap 40px → `calc(var(--spacing) * 10)`; radius 12px → `var(--radius-lg)` (already `.ds-tile`); border width 1px → `var(--border-width-thin)`; label size/weight → `var(--text-type-body-copy-16pt-semibold)` (16px) + `var(--font-weight-type-body-copy-16pt-semibold)` (590) — the exact Figma text style "Body Copy/16pt Semibold"; label `line-height: 1` from that style's lineHeight 100% (no leading token equals 1; it is a unitless ratio, recorded here as sourced, not invented). Height stays content-driven (Figma 123 = 16+32+40+17+2×border with SF Pro metrics; fallback fonts may differ by px — no hardcoded height).
- 신규 token: none needed — every value maps to an existing token.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| house icon / 234:3912 (instance I234:2930 in tile) | inline SVG in facts (asset a3ca3ca0d3b44b6fdb57dc4f0c737c264129c306); single path, viewBox 0 0 31.5131 30 | 31.5131×30 in 32×32 box at translate(0.4864, 1.0); fill #222222 → currentColor; no rotation | all 5 tile states; property="house" | property=apartment/guesthouse/hotel | confirmed |
| Apartment icon / 234:3914 | curl SVG asset e2530cb6eedb8d2849e4cae83a1a262316163ca6; rect+8 circles+masked path+Subtract path, viewBox 0 0 32.1726 32.0004 | at (0,0) in 32×32 box, overflow visible; stroke 1.75 & masked stroke 3.5, fill/stroke #222222 → currentColor | property="apartment", all states | other types | confirmed |
| Guesthouse icon / 234:3933 | curl SVG asset b92ad5968dece2d87951039d6397a8714efe44aa; 4 lines + 2 masked paths + circle, viewBox 0 0 30.0342 28.7272 | at translate(0.9829, 1.6364) in 32×32 box; strokes 1.75/3.5 #222222 → currentColor | property="guesthouse", all states | other types | confirmed |
| Hotel icon / 234:3942 | curl SVG asset b192600706bff744bf6a298f9381c65431fd11a8; masked rect+path, 4 lines, 8 circles, viewBox 0 0 27.6537 27.608 | at translate(2.1731, 2.1960) in 32×32 box; strokes 1.75/3.5 #222222 → currentColor | property="hotel", all states | other types | confirmed |

Implementation: one inline `<svg viewBox="0 0 32 32" width="32" height="32">` per type; copied paths wrapped in `<g transform="translate(x,y)">` exactly as sourced; `fill`/`stroke` become `currentColor` (approved monochrome, Q-07); SVG `<mask>` ids renamed deterministically per icon (e.g. `ds-tile-apt-stroke0`) to avoid duplicate-id collisions when several tiles render — geometry untouched. No SVG strings in `img src`.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant="property"` (new value on `TileVariant`) | user decision Q-01/Q-06; Figma 234:2853 | default stays `"base"` | renders the Property Type tile: icon + label in a 40px-gap column, 166px wide | root is focusable, `role="checkbox"` | confirmed |
| `property?: "house" \| "apartment" \| "guesthouse" \| "hotel"` | Figma icon set variants 234:3912/3914/3933/3942 | `"house"` | selects which icon SVG renders | — | confirmed (Q-06) |
| `label?: string` | Figma base code label "House"; variant names for the rest | `"House"` / `"Apartment"` / `"Guesthouse"` / `"Hotel"` per property | text under the icon | — | confirmed (Q-08) |
| `selected` / `defaultSelected` / `onSelectedChange` / click / Space | existing Tile selectable code (reused) | as existing | click or Space toggles; controlled & uncontrolled both work; `aria-checked` reflects state | `disabled` → `aria-disabled`, no toggle/callback (starter behavior; no Figma disabled specimen) | confirmed (Q-01/Q-06) |
| checkmark | Figma Selected state has none; user Q-04 | — | the `ds-tile__check` circle is **not** rendered for `variant="property"`; selection is exposed via `aria-checked` | — | confirmed (Q-04) |
| `children` | existing API | — | for `variant="property"` the content is the built-in icon+label; `children` is not rendered (documented in JSDoc) | — | confirmed (Q-06) |
| `href`, `details`, expandable/clickable/base behavior | existing API | unchanged | untouched | untouched | confirmed (Q-02: scope = new selectable-behavior variant only) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma name "Property Type" matches no existing component (hook name check) | Update existing Tile vs new PropertyType component | Q: map to Tile? → A: add as a variant of the existing Tile, preserving default Tile styles; separate component only if the Tile API cannot support the selection behavior (it can) (chosen in chat) | resolved |
| Q-02 | Which variants adopt the new look | clickable+selectable / selectable only / all | Q: scope? → A: Selectable only (chosen in chat) — realized as a new `property` variant with selectable behavior; existing variants untouched | resolved |
| Q-03 | Icon link 234:3911 not pre-read in first message | Resend link / export to my-assets / house only | Q: how to get icons? → A: Resend that link in a new message (chosen in chat) — done; facts now read | resolved |
| Q-04 | Selected cue: Figma has bg+border only; starter adds a check circle (non-color cue) | Match Figma exactly / keep check circle | Q: which selected cue? → A: Match Figma exactly (chosen in chat) | resolved |
| Q-05 | Nested parts row `House (234:3913) — original unknown → ask` (kit pre-analysis) | Draw inside Tile from Figma SVG / update shared Icon part first | Q: icon source? → A: Draw all 4 inside Tile (chosen in chat); row set to `none — drawn inside this part from the Figma SVG`, confirmed | resolved |
| Q-06 | API shape for the variant | `variant="property"` + property/label props / visual-only variant with children | Q: API shape? → A: variant="property" + props (chosen in chat) | resolved |
| Q-07 | Icon color technique (all icons monochrome #222222 = --color-text) | currentColor / fixed --color-text | Q: icon color? → A: currentColor (chosen in chat) | resolved |
| Q-08 | Default labels for apartment/guesthouse/hotel (Figma shows only "House") | Figma variant names / label required | Q: default labels? → A: Default from Figma variant names (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Default tile 166px wide, white bg, 1px #DDD border, radius 12px, padding 16px, gap 40px, icon 32×32, label 16px/590, on a white story canvas | Storybook iframe + computed style vs facts | pending |
| 모든 상태·크기 | Hover border #222; Pressed scale 0.97 + border #222; Focus ring 1px #222 offset 2px; Selected bg #F7F7F7 + border #222, no checkmark; all 4 property types | real pointer hover/down (Playwright), real Tab for :focus-visible, computed style + screenshot vs source values | pending |
| 아이콘과 노출 조건 | Each type renders exactly its sourced SVG geometry at its sourced offset in the 32×32 box, currentColor | DOM/SVG path + transform comparison against §7 facts | pending |
| 클릭·입력·선택 등 기능 | Click and Space toggle `aria-checked`; `onSelectedChange` fires with new value; controlled `selected` respected | story `play` with `fn()` + `userEvent.click`/keyboard assertions | pending |
| disabled / Tab / Focus | `disabled` → aria-disabled, no toggle/callback; Tab reaches the tile; focus ring only on keyboard focus | real keyboard events in play tests | pending |
| 기존 변형 회귀 | base/clickable/selectable/expandable visuals & behavior unchanged (scoped `.ds-tile--property` CSS, additive TSX branch) | existing stories render + computed style spot-check | pending |
| 공통 규칙 및 기존 사용처 | Token-only CSS (no literals/primitives), guards pass | `pnpm ai:check Tile`, `pnpm ai:verify Tile`, `pnpm typecheck`, `pnpm ds:guard` | pending |

No Nested-parts composite rows: the icons are drawn inside this part (Q-05), so no child `data-testid` render/callback test applies.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01…Q-08 above (all chosen in chat this session).
- 승인한 revision: — (not yet approved)
- 구현 전에 남은 조건: student approval of revision 1.
