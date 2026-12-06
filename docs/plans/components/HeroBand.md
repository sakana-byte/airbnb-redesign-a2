---
kind: component
component: HeroBand
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=459-2272&t=dqIB6osD136oTgGg-4
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Build a new `HeroBand` component from the Figma part "Search and services" (set 459:2272, variant `HeroBand=Default` 459:2271): full-width band with heading, 5 category tabs (photo + label, first tab selected), and the white search pill. Static display only (student decision). Wait for approval before building.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0; `docs/ai/work-card.md` v1 (§§0–7); `.claude/rules/design-tokens.md` (generated 72dcd46f4037a497)
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 (reference only; no adopted Text/Icon spec used — `source_kind: figma`)
- Figma 파일·노드·조회 시점·캐시 여부: Airbnb UI Kit (Community) `FtOv31ShHb3KoebpZOd56N`, part node 459:2272, variant 459:2271; read by the prompt hook 2026-12-06 (cached facts file `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-459-2272.md` + variant file `…-459-2271.tsx`, both read in full). `pnpm ds:figma` re-run on this node 2026-12-06: Added none / Changed none / Kept 25 — #C72D65 and rgba(241,164,164,0.2) are raw fills, not importable variables.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` after token plan rev 9 applied 2026-12-06 (semantic 31 roles, incl. new `--color-border-search-pill`, `--color-border-tab-selected`; existing `--color-surface-hero` from rev 8). Checker rules read: `scripts/ai-check.mjs` 3-3 (px literals > 2 forbidden in new CSS; borders 1–2px allowed; `calc(var(--spacing) * N)` is the sanctioned form). Size/spacing precedent: SleepCard.css (facts measurements as `--spacing` multiples, decimals allowed).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Facts: band 1440×323, opaque background, heading + tab group + search pill | Top-of-page hero/search band composite; decorative+informative, not a navigation landmark | confirmed (chosen in chat 2026-12-06: "Static display") |
| 누를 수 있는 영역 | No hover/focus/click states in Figma (single Default variant) | None — no interactive elements rendered | confirmed (chosen in chat: "Static display") |
| 클릭/선택/열림 동작 | None designed | No callbacks; selected look of tab "All" is baked into the default rendering | confirmed (chosen in chat: "Static display") |
| 키보드·포커스 범위 | No interactive elements | Nothing focusable; no focus ring in this part | confirmed (follows "Static display") |
| disabled 동작 | Not designed | n/a — no interactive elements, no disabled prop | confirmed (follows "Static display") |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: none — no existing component renders a hero search band. Inspected: `Navigation` (site top bar; its expanded pill shares the same Figma assets line11/group4 but its public API is the whole nav bar with 5 buttons + AccountMenu — not a reusable standalone pill), `Search` (starter input, different role). Facts classify the pill layer `Navigation (455:2252)` as an **inner layer** of this part → drawn inside HeroBand's own code, no import.
- 기존 props·stories에서 확인한 지원 범위: n/a (no same-role part).
- 기존 원본 수정 또는 새 부품이 필요한 이유: new role → new component.
- 변경할 파일: `src/components/HeroBand/HeroBand.tsx`, `HeroBand.css`, `HeroBand.stories.tsx` (all new). No existing file is modified.
- 승인된 변경에서 영향받는 기존 사용처: none (new component, no consumers yet).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | none — no kit import; everything drawn inside this part | confirmed |

- Confirmed absence of nested instances and evidence: the facts file lists **no nested parts**; the only named sub-structure, `Navigation (455:2252)`, is explicitly recorded by the kit as an inner layer ("drawn inside this part's own code. It does not need a Nested parts row"). The 5 service tabs are inner layers of the same set (nodes 417:7539, 455:2248–2251, all `Service tab/Status4`). The two SVG assets (imgLine11, imgGroup2) are Figma icon assets drawn inside this part from the Figma SVG. Student confirmed static composition in chat 2026-12-06.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 459:2271 · HeroBand=Default · 1440×323 | hook pre-read 2026-12-06, details read (facts + variant code file) | none (static) | whole band | — (only state) | imgLine11 (SVG divider ×3), imgGroup2 (SVG search circle ×1), 5 photo PNGs | `.ds-heroband` root; see §6/§7/§8 | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: none — no focusable elements (static decision, §2).
- Figma에 실제로 없는 상태·조합: hover/active/focus/disabled for tabs and pill fields; any non-Default variant (set has exactly 1 variant). Verified: facts "Variants" list contains only 459:2271.
- 미조회/실패/잘린 응답과 필요한 추가 조회: none. Both facts files read completely. Not a fact: `Gradient 03` style value was not sent by Figma — irrelevant, the root fill is the flat color #EB4C60 measured on the node (handled in §6).

구조 측정 (facts code, variant 459:2271 — all values rendered as `calc(var(--spacing) * N)`):
- Root: width 1440 (=×360), padding-top 40 (=×10), padding-bottom 32 (=×8), padding-x 80 (=×20), column gap 24 (=×6), overflow hidden, opaque background.
- Heading: full width, 40px/590, line-height normal, white, nowrap not set (break-word).
- Tab group: height 92 (=×23), row gap 80 (=×20), items center.
- Each tab: column, width 60 (=×15), gap 12 (=×3); icon item box 62×62 (=×15.5), white, radius 12 (`--radius-lg`), padding 6 (=×1.5); photo frame 48×48 (=×12), radius 6 (=×1.5), overflow hidden; label 16px centered nowrap.
- Photo display per tab (rev 2, student instruction 2026-12-06): the 5 my-assets PNGs are **already-cropped 48×48 exports** (verified 2026-12-06: dimensions 48×48 each + visual check of typeall/typehomes — complete artwork with own margins). They are displayed **1:1** inside the 48×48 frame: `width/height: 100%` of the frame content box, `object-fit: contain`, centered, original aspect ratio kept. The raw-photo crop offsets from the Figma code (img 166.67%×150% with negative left/top: All −31.3%/−23.85%, Homes −38.88%/−21.67%, rest −33.33%/−25%) are **not applied** — they double-cropped these exports (Storybook symptom: artwork too large and clipped). No re-export needed. Inner padding stays as designed (white box padding 6 around the frame).
- Selected tab ("All"): photo frame border 1.5px (allowed literal) `--color-border-tab-selected`, label Semibold; other labels Regular. Selected overlay rgba(241,164,164,0.2): **left out** (student decision, §9 Q-06).
- Search pill: full width, white, border 1px `--color-border-search-pill`, radius `--radius-full`, padding-x 6 (=×1.5), gap 1px, items center. 4 fields flex 1, padding 24/14 (=×6/×3.5), gap 4 (=×1), white; label 12px semibold, hint 14px regular. 3 dividers (imgLine11, 25×1 #D3D3D3, rotated 90° → rendered as 1×25 vertical inline SVG). Trailing search circle imgGroup2 48×48 (=×12).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root 배경 | #EB4C60 (raw fill; style "Gradient 03" value not sent) | primary-01 | `--color-surface-hero` | #F6475F | 값 다름 — student-specified | confirmed: student chose surface-hero (token plan rev 8 + chat 2026-12-06), accepting the small difference |
| heading + tab labels | #FFFFFF | shade-01 | `--color-on-primary` | #FFFFFF | 일치 | confirmed (chat 2026-12-06 "Use these roles") |
| icon item box bg + pill bg + field bg | #FFFFFF | shade-01 | `--color-surface-raised` | #FFFFFF | 일치 | confirmed (chat 2026-12-06) |
| selected photo border 1.5px | #C72D65 (raw, not importable — ds:figma Added: none) | accent-02 | `--color-border-tab-selected` (token plan rev 9) | #D03660 | 값 다름 — student-specified | confirmed (chat 2026-12-06 "Use accent-02 #D03660"; rev 9 approved) |
| selected photo overlay | rgba(241,164,164,0.2) (raw, alpha not importable) | — | — (left out) | — | n/a | confirmed (chat 2026-12-06 "Leave overlay out") |
| pill border 1px | #D3D3D3 (= Neutral 04 variable) | neutral-04 | `--color-border-search-pill` (token plan rev 9) | #D3D3D3 | 일치 | confirmed (chat 2026-12-06 "New token" + "Use these roles"; rev 9 approved) |
| field labels | #222222 (= Shade 02) | shade-02 | `--color-text` | #222222 | 일치 | confirmed (chat 2026-12-06) |
| field hints | #717171 (= Neutral 07) | neutral-07 | `--color-text-secondary` | #717171 | 일치 | confirmed (chat 2026-12-06) |
| SVG assets | imgLine11 stroke #D3D3D3; imgGroup2 #FF385C circle + white marks (raw values inside original SVG geometry) | — | — | as-is | 원본 그대로 | SVG asset originals keep their own colors inline (§7, Card/Navigation precedent) |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: root fill is opaque (#EB4C60 → surface-hero); no transparency anywhere; parent canvas irrelevant to contrast inside the band. Known tradeoff (already accepted in token plan): white text on surface-hero ≈ 3.5:1 (contrast "warning", same as on-primary/primary-hover rows, rev 8).
- 같은 값의 후보가 여러 개일 때 선택 근거: #FFFFFF → on-primary for text (role: text on colored hero) vs surface-raised for backgrounds (role: raised surface) — roles separated, values equal (both shade-01). #222222 → text (not border-dark/surface-dark: role is text). #717171 → text-secondary (not border-muted: role is text). #D3D3D3 → new border-search-pill (not border-focus: that role is the focus ring; kit forbids shared-role repurposing).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: `--color-border-search-pill`, `--color-border-tab-selected` — created via token plan rev 9 (approved + applied 2026-12-06); reasons recorded per row there.
- 토큰 생성 경로·검증 계획: done — `pnpm ds:apply-token-plan docs/plans/tokens.md` applied (semantic tier 31). Component verification: `pnpm ai:check HeroBand` (hex-literal rule), `pnpm ds:guard`.

Typography mapping (declared Figma text styles → existing tokens; heading per student decision):
| Text | Facts style | Tokens |
|---|---|---|
| Heading 40px/590 | raw (no declared style) | font-size `calc(var(--spacing) * 10)`; family/weight/tracking from `--font-type-body-copy-16pt-semibold` / `--font-weight-type-body-copy-16pt-semibold` (590) / `--tracking-type-body-copy-16pt-semibold` — confirmed (chat 2026-12-06 "Spacing calc + semibold tokens") |
| Tab label selected 16px/590 | Body Copy/16pt Semibold | `--font-type-body-copy-16pt-semibold` set |
| Tab label regular 16px/400 | Body Copy/16pt Regular | `--font-type-body-copy-16pt-regular` set |
| Field label 12px/590 | Body Copy/12pt Semibold | `--font-type-body-copy-12pt-semibold` set |
| Field hint 14px/400 | Body Copy/14pt Regular | `--font-type-body-copy-14pt-regular` set |

Line-height is `normal` (100%) in all facts styles → `line-height: 1` where Figma shows leading-[normal] at 100% (SleepCard precedent for declared 100% styles); heading keeps normal flow.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgLine11 / 459:2271 (pill dividers) | http://localhost:3845/assets/298ecb88809e58c1f5e5dd54d1da94b19c68560a.svg — download at implementation (Figma open) and inline paths as-is (facts instruction; Navigation `ExpandedDivider` is the same 25×1 #D3D3D3 original) | 25×1, stroke #D3D3D3, rendered rotated 90° (vertical, 1×25) | base (×3, between the 4 fields) | — (only state) | confirmed |
| imgGroup2 / 459:2271 (pill search circle) | http://localhost:3845/assets/cdaacc7a327d7f526e61c8c5e6907131c5cad83d.svg — download at implementation and inline as-is (Navigation `Search48` group4.svg is the same 48×48 original: #FF385C circle, white magnifier) | 48×48 (#FF385C + white, stroke-width 2.97222 per Navigation precedent — verify against downloaded file), no rotation | base (×1, pill trailing end) | — | confirmed |
| 5 category photos / 459:2271 | student exports already in `my-assets/images/`: `typeall.png`, `typehomes.png`, `typehotels.png`, `typeexperiences.png`, `typeservices.png`; referenced via `imageUrl("<name>")` from `src/assets/images.ts` (returns undefined for missing — files verified present 2026-12-06) | 48×48 frame, PNG displayed 1:1 with `object-fit: contain` (verified pre-cropped 48×48 exports, rev 2), radius calc(spacing×1.5) | base (tab order All/Homes/Hotels/Experience/Services) | — | confirmed (chat 2026-12-06 rev 2 instruction) |
| imgServiceIcon…4 (PNG localhost URLs in facts) | superseded by the my-assets files above (student decision) | — | — | — | confirmed |

- Photos are decorative (each has a visible text label): `alt=""` + `aria-hidden`, matching facts (`alt=""`). No invented/downloaded images by AI (student-sourced only).

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `className?: string` | kit convention | — | appended to root | n/a | confirmed (convention) |
| `heading?: string` | student decision "Props, fix spelling" | `"Start Your Trip with Airbnb"` | rendered as heading text | n/a | confirmed |
| `tabLabels?: string[]` | student decision | `["All","Homes","Hotels","Experience","Services"]` — Figma defaults with "Expreience" corrected to "Experience" (student-chosen deviation, recorded) | labels under the 5 photos; index 0 is the selected tab | n/a | confirmed |
| `fields?: { label: string; hint: string }[]` | student decision | `[{Where, Search destinations},{Check-in, Add dates},{Check-out, Add dates},{Who, Add guests}]` | rendered in the pill, dividers between | n/a | confirmed |
| events | none — static display decision | — | no callbacks exist | nothing focusable | confirmed (chat 2026-12-06) |

- Root: `data-testid="ds-heroband"`; classes `ds-heroband`, elements `ds-heroband__heading/__tabs/__tab/__tab-box/__tab-photo/__tab-label`, modifier `ds-heroband__tab--selected`, `ds-heroband__search/__search-field/__search-label/__search-hint/__search-divider/__search-button`.
- Tab photos are bound to fixed image names (typeall…typeservices) — exactly 5 tabs as designed; `tabLabels` length is fixed at 5 (default used if omitted; a different length falls back to defaults for missing indexes — documented, no invented tabs).
- No `heroBand` state prop (only one Figma variant; the "Default" variant prop from Figma's generated code is not exposed — nothing to switch).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Component name — Figma set "Search and services" matches no existing component (hook name check) | HeroBand (matches request + variant property) / SearchAndServices (Figma set name) | Q: What should the code component be called? → A: HeroBand (chosen in chat 2026-12-06) | resolved |
| Q-02 | Root background — Figma #EB4C60, no exact token | --color-surface-hero #F6475F (small difference, no token work) / new exact token (extra token plan) | Q: Which background token? → A: --color-surface-hero (chosen in chat; already exists from token plan rev 8) | resolved |
| Q-03 | 5 category photos are PNGs in Figma; kit forbids AI image invention | student drops into my-assets / AI downloads from Figma server / leave out | Q: How should we get them? → A: my-assets route (chosen in chat); files verified present: typeall/typehomes/typehotels/typeexperiences/typeservices.png | resolved |
| Q-04 | Roles for exact-value colors (multiple candidates) | use proposed role table / change | Q: Use these roles (on-primary, surface-raised, text, text-secondary)? → A: Use these roles (AI proposal, chosen in chat 2026-12-06) | resolved |
| Q-05 | Selected-tab border #C72D65 not importable (ds:figma Added: none) | accent-02 #D03660 substitute / declare in Figma / leave out | Q: How should the border be handled? → A: Use accent-02 #D03660 (student-specified, chosen in chat; token plan rev 9 `border-tab-selected`) | resolved |
| Q-06 | Selected overlay rgba(241,164,164,0.2) not importable; alpha-loss precedent (rev 3) | leave out / student substitute / declare in Figma | Q: How should the overlay be handled? → A: Leave overlay out (chosen in chat) | resolved |
| Q-07 | Pill border #D3D3D3 — only exact token border-focus is a focus role | new token / repurpose border-focus / leave out | Q: What should the pill border use? → A: New token (chosen in chat; token plan rev 9 `border-search-pill`) | resolved |
| Q-08 | Behavior — no interaction states designed | static display / interactive tabs | Q: What should HeroBand actually do? → A: Static display (chosen in chat) | resolved |
| Q-09 | Text API + Figma typo "Expreience" | fixed copy / props with Figma defaults / props, fix spelling | Q: How should text be exposed? → A: Props, fix spelling (chosen in chat — default "Experience", deviation recorded) | resolved |
| Q-10 | Heading 40px/590 has no text token | spacing calc + semibold style tokens / add Figma text style + re-import | Q: How should its typography be expressed? → A: Spacing calc + semibold tokens (chosen in chat) | resolved |
| Q-11 | Photo radius 6px has no radius token | exact calc(spacing×1.5) / --radius-md 8px / Figma variable | Q: How should it be expressed? → A: Exact spacing calc (chosen in chat) | resolved |
| Q-12 | Pill radius 500px; --radius-full is synthesized (confirmation required) | --radius-full / exact calc(spacing×125) | Q: Which expression? → A: --radius-full (chosen in chat — synthesized-token use confirmed) | resolved |
| Q-13 | Thumbnail display — Storybook preview showed the 5 artworks too large and clipped; PNGs verified as already-cropped 48×48 exports, so the Figma raw-photo crop offsets double-cropped them | display 1:1 with object-fit contain (no re-export) / re-export raw photos and keep the crop | Q: How should the thumbnails be sized? → A: student instruction in chat 2026-12-06: full artwork visible, centered, aspect kept, same inner padding, object-fit contain; PNGs already cropped so no re-export | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 1440×323 opaque band #F6475F (surface-hero), rendered at source dimensions | real iframe / computed style / screenshot vs facts | (pending) |
| 모든 상태·크기 | single state; dimensions/paddings/gaps per §5 (calc spacing multiples → same px) | computed style vs facts measurements | (pending) |
| 아이콘과 노출 조건 | imgLine11 ×3 vertical dividers; imgGroup2 ×1 48×48 trailing; 5 photos displayed 1:1 with object-fit contain (rev 2), each filling its frame content box in both selected and unselected tabs | DOM/computed style in story play + screenshot vs Figma asset originals | (pending) |
| 클릭·입력·선택 등 기능 | none — static | n/a (no callbacks exist) | (pending) |
| disabled / Tab / Focus | nothing focusable | Tab traversal check in story play (no focusable inside) | (pending) |
| Nested parts identity | none — confirmed absence (§4) | n/a | (pending) |
| Nested part → composite callback | none | n/a | (pending) |
| 공통 규칙 및 기존 사용처 | no hex/px literals in new CSS (except ≤2px borders + inline SVG originals), tokens only, no consumer impact | `pnpm ai:check HeroBand`, `pnpm ai:verify HeroBand`, `pnpm typecheck`, `pnpm ds:guard` | (pending) |

Stories: autodocs + Default (Figma defaults) + CustomText (heading/tabLabels/fields overrides prove the props); play asserts root `data-testid="ds-heroband"`, corrected "Experience" label, and that no focusable/clickable elements exist (static contract). No fake state stories (only one real state).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: all 12 Q&A rows resolved in chat 2026-12-06 (see §9); token plan rev 9 approved + applied for the two new border roles; surface-hero reused from rev 8.
- 승인한 revision: (pending — revision 1)
- 구현 전에 남은 조건: student approval of revision 1 via "Approve revision 1" choice; Figma desktop app open at implementation time for the two SVG asset downloads (facts URLs).
