---
kind: component
components: [SleepCard, SleepAreas]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-3666
facts_complete: true
open_questions: 0
---

# SleepCard + SleepAreas implementation plan

One plan covers two new parts: **SleepCard** (the requested node 234:3666) and **SleepAreas** (the bed-icon part from the linked Sleep Areas set, original node 234:3680; the instance inside Sleep Card is 234:3277). Both are built from the facts file `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-234-3666.md` (read 2026-12-04 by the prompt hook), which contains the full SleepAreas definition for both of its variants and the asset URLs; the Queen Bed SVG was downloaded from `http://localhost:3845/assets/8ec1febcf69d97294b77ba3adddfbdc9c933075d.svg` as the facts file instructs.

## 1. Request and applied rules

- Requested work: implement the Sleep Card from the Figma Tiles page (node 234:3666, 207×143) for a future Listing Detail page; use the linked Sleep Areas set (234:3680) for the bed icons. Page work is out of scope for this chat (Q-05).
- Common rules read: `docs/ai/work-card.md` (v1); `docs/ai-component-workflow.md` referenced for details.
- Figma file/node/read time/cache: FtOv31ShHb3KoebpZOd56N · node 234:3666 (base, only variant, read in full by the prompt hook 2026-12-04; cached facts file used) · nested instance 234:3277 (SleepAreas, type=Queen Bed) · SleepAreas set node 234:3680 (definition read inside the 234:3666 facts: variant types "Single Bed"/"Queen Bed", geometry, node ids 234:3276/234:2879 and 234:3265/234:2868, both SVG assets).
- Target code/token baseline: `src/tokens/tokens.css` (student palette, source 25be3ec1dc401b45); precedent for same roles: `src/components/Card/Card.css`.

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Part role | Figma "Sleep Card" 234:3666: white bordered 207×143 card, bed icon + "Bedroom 1" + "1 queen bed" | Static display card summarizing one bedroom's sleeping arrangement | Confirmed: new part "SleepCard", static display (Q-01, Q-02, chosen in chat) |
| Clickable area | No hover/press/link states in the read; single base state only | Not clickable; plain `<div>` | Confirmed static (Q-02) |
| Click/select/open behavior | None in source | None | Confirmed (Q-02) |
| Keyboard/focus scope | None in source | Not focusable, no ARIA role beyond plain content; icon decorative (`aria-hidden`) | Confirmed via Q-02 (static) |
| Disabled behavior | None in source | No disabled concept for a static card | Confirmed via Q-02 |

## 3. Existing parts and change scope

- Same-role existing component: `Card` has a `cardType="sleep"` variant, but it is a **different design** (node 238:2379, 319×268, photo media area, whole card is an `<a href>`). It is not this Tiles-page Sleep Card (234:3666, 207×143, icon + two text lines, static). No kit part named SleepAreas exists.
- Decision (Q-01, chosen in chat): new parts `SleepCard` and `SleepAreas`; existing `Card` is untouched, so no existing consumers are affected.
- Files to create: `src/components/SleepCard/SleepCard.tsx`, `SleepCard.css`, `SleepCard.stories.tsx`; `src/components/SleepAreas/SleepAreas.tsx`, `SleepAreas.css`, `SleepAreas.stories.tsx`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Sleep Areas (234:3277) | SleepAreas (set node 234:3680) | type=Queen Bed | Sleep Card (234:3666) | SleepAreas { type="queen" } — new part created in this plan (student: "Use the linked Sleep Areas set for the bed icons") | confirmed |

- Confirmation evidence: the student's request in chat names the linked Sleep Areas set for the bed icons; Q-01 confirms SleepAreas is built as its own new part. SleepCard imports and renders `SleepAreas`; no visually-similar kit part is substituted.
- Both SleepAreas variants ("Single Bed" → imgGroup11, "Queen Bed" → imgGroup15) are defined in the read facts, so the shared part covers its full set; Sleep Card uses Queen Bed.

## 5. Full Figma state/size inventory

| Figma node / combination | Read evidence | Event or persistent state | Applied area | Values differing from base | Icon | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 234:3666 Sleep Card · 207×143 · base | facts file (hook read, details) | none — static | whole part | — (only state) | Queen Bed icon via SleepAreas 234:3277 | `SleepCard` root `.ds-sleep-card`, fixed 207×143 | confirmed |
| SleepAreas type=Queen Bed (inner 234:3265, box 234:3276) | facts base code + downloaded SVG | none | 24×24 box at left 24.42, top 23.51 | icon art 22.5231×17.6608 at left 0.75, top 3.17 inside the 24×24 box | imgGroup15 | `SleepAreas type="queen"` | confirmed |
| SleepAreas type=Single Bed (inner 234:2868, box 234:2879) | facts base code + inline SVG in facts | none | 24×24 box | icon art 17×19 at left 3.5, top 2.5 inside the 24×24 box | imgGroup11 | `SleepAreas type="single"` (available in the shared set; not used by the Sleep Card base) | confirmed |

- Layout inside Sleep Card (from base code): card fill/border/radius 12px full 207×143; SleepAreas 24×24 at (24.42, 23.51); "Bedroom 1" 16px/590 at (24, 64); "1 queen bed" 14px/400 at (24, 91); both texts `white-space: nowrap`, color #222222.
- Focus ring scope: none — no focusable element in the source; part is static (Q-02).
- States genuinely absent in Figma: hover, pressed, focus, disabled, loading — none read, none implemented.
- Failed/truncated reads: none. The Sleep Areas set 234:3680 was not separately pre-read by the hook; its complete definition (both variants, geometry, assets) came from the 234:3666 facts file, which is the cached design read for this request.

## 6. Color / alpha / design token mapping

| Element / state | Figma original value · alpha / variable | primitive | semantic / role | Computed CSS value | Value+role match | Note |
|---|---|---|---|---|---|---|
| Card background (base) | #FFFFFF alpha 1 / Shade 01 | --color-shade-01 | --color-surface-raised (raised card surface; same role as Card.css `.ds-card__res-header` uses it) | #FFFFFF | yes | Chosen over --color-bg: role is a raised card surface, matching the existing Card precedent |
| Card border (base) | #DDDDDD alpha 1 / Neutral 03 | --color-neutral-03 | --color-border (border role; identical to Card.css border usage) | #DDDDDD | yes | Chosen over --color-surface-disabled: role is a border, not a disabled surface |
| "Bedroom 1" / "1 queen bed" text (base) | #222222 alpha 1 / Shade 02 | --color-shade-02 | --color-text | #222222 | yes | Chosen over --color-border-dark/--color-surface-dark: role is text |
| Bed icon strokes/fills (both variants) | #222222 alpha 1 / Shade 02 | --color-shade-02 | --color-text via `currentColor` | #222222 | yes | Icons are approved monochrome (single color #222222 in both source SVGs), so `currentColor` + `color: var(--color-text)` on `.ds-sleep-areas` is allowed; geometry/stroke widths preserved exactly |

- Component fill vs parent canvas: card fill is opaque #FFFFFF (Shade 01, no alpha); the Tiles-page canvas behind it does not show through. Stories render on a white background per the source.
- Multiple same-value candidates: resolved by role + existing Card precedent (table above); user confirmed nothing further needed (roles follow the exact Figma variable declarations Shade 01/Neutral 03/Shade 02 already mapped in `src/tokens/tokens.css`).
- New tokens: none needed. Non-color layout tokens used: `--radius-lg` (12px), `--border-width-thin` (1px), `--font-type-body-copy-16pt-semibold` + `--text-type-body-copy-16pt-semibold` + `--font-weight-type-body-copy-16pt-semibold` (title), `--font-type-body-copy-14pt-regular` + `--text-type-body-copy-14pt-regular` + `--font-weight-type-body-copy-14pt-regular` (beds line). Line-height: 1 (text styles declare lineHeight 100).

## 7. Original icons / assets

| asset / Figma node | Original source | Size · color · stroke · rotation | States where shown | States where not shown | Confirmed |
|---|---|---|---|---|---|
| imgGroup11 (Single Bed art, inner node 234:2868) | Inline SVG in facts file (asset hash c61f0ed5bb140359c8a3ac7f95d17b21f0eac840) | 17×19 viewBox 0 0 17 19, stroke #222222 1.5 (lines), stroke 3 masked (Rectangle 8), fill #222222 (Rectangle 9 masked), no rotation | SleepAreas type="single" | SleepAreas type="queen"; not in Sleep Card base | confirmed |
| imgGroup15 (Queen Bed art, inner node 234:3265) | Downloaded 2026-12-04 via `curl -s http://localhost:3845/assets/8ec1febcf69d97294b77ba3adddfbdc9c933075d.svg` (facts-file instruction) | 22.5231×17.6608 viewBox 0 0 22.5231 17.6608, stroke #222222 1.5, masked stroke 3, fills #222222 (masked paths), extra Line 29 stroke 1.5, no rotation | SleepAreas type="queen" → Sleep Card base | SleepAreas type="single" | confirmed |

- Both SVGs are copied into JSX exactly as sourced (paths, masks, stroke widths, geometry); only the hard-coded #222222 becomes `currentColor` (approved monochrome, §6). Masks keep their ids, suffixed per part to avoid DOM id collisions.

## 8. Public API and real behavior

SleepCard (`data-testid="ds-sleep-card"`, root class `ds-sleep-card`, plain `<div>`, not focusable):

| prop / event | Evidence | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| title | Figma text 148:2058 "Bedroom 1" | `"Bedroom 1"` (string) | Rendered as the 16px semibold heading line | n/a (static) | Q-03 chosen in chat |
| beds | Figma text 148:2057 "1 queen bed" | `"1 queen bed"` (string) | Rendered as the 14px regular line | n/a | Q-03 |
| bedType | Figma instance 234:3277 type=Queen Bed; SleepAreas set variant prop | `"queen"`; allowed `"single" \| "queen"` | Passed to `SleepAreas` as `type` | n/a | Q-03 |
| className | Kit convention | optional | Appended to root class list | n/a | convention |

SleepAreas (`data-testid="ds-sleep-areas"`, root class `ds-sleep-areas`, 24×24 `<span>`, icon `aria-hidden`):

| prop / event | Evidence | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| type | Figma set prop `type?: "Single Bed" \| "Queen Bed"` (facts base code) | `"single"` (matches Figma default); allowed `"single" \| "queen"` | Renders the matching bed SVG at the sourced geometry inside the 24×24 box | n/a (decorative icon) | Student: use the linked Sleep Areas set; Q-01 |
| className | Kit convention | optional | Appended to root class list | n/a | convention |

- No events: static display (Q-02). No href, no onClick, no disabled, no state props. Persistent states absent from source are not invented.

## 9. Q&A and user decisions

| Q | Unresolved item and evidence | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Hook name check: Figma name "Sleep Card" resembles existing Card "sleep" cardType, but that variant is a different design (238:2379, 319×268). New part or Card variant? Nested-parts row was `ask` (no kit match for SleepAreas). | New part "SleepCard" / new part other name / add to Card (affects shared part + consumers) | Q: new part vs Card variant → A: New part "SleepCard", SleepAreas built as its own new part from the linked set (chosen in chat) | resolved |
| Q-02 | Role/behavior not decidable from the picture alone (no states read beyond base). | Static / link / onClick | Q: click behavior → A: Static display (chosen in chat) | resolved |
| Q-03 | Content API for texts and icon. | Props with Figma defaults / fixed copy | Q: content API → A: Props with Figma defaults — title, beds, bedType (chosen in chat) | resolved |
| Q-05 | "Listing Detail page" named in the request, but no page exists in `my-website/`. | Components only / components + page plan | Q: scope → A: Components only for now; page gets its own plan later (chosen in chat) | resolved |
| Q-04 | Token role candidates with identical values (§6). | Resolved by declared Figma variables + role + Card precedent | No ambiguity remained after role check: border→--color-border, text/icon→--color-text, white card surface→--color-surface-raised (same roles as existing Card) | resolved |

`open_questions: 0` — all questions answered in chat on 2026-12-04.

## 10. Verification plan

| Check | Expected from source | Method | Evidence |
|---|---|---|---|
| Base state + canvas background | 207×143 white card, 1px #DDDDDD border, radius 12px, on white canvas | Real iframe / computed style / screenshot vs facts values | |
| All states/sizes | Only the base state exists; both SleepAreas variants render their own icon geometry | Storybook stories: SleepCard default (queen) + bedType="single"; SleepAreas single + queen | |
| Icons and exposure | imgGroup11 17×19 / imgGroup15 22.5231×17.6608, #222222 via currentColor, exact paths/masks | DOM + screenshot vs downloaded source SVGs | |
| Functionality | Static: no click/keyboard behavior | Confirm no interactive element, not focusable (Tab skips) | |
| Texts | "Bedroom 1" 16px/590, "1 queen bed" 14px/400, #222222, positions (24,64)/(24,91) | Computed style vs facts | |
| Nested parts identity | SleepAreas renders its own `data-testid="ds-sleep-areas"` inside the SleepCard root | `ai:verify` DOM check; copied markup fails | |
| Nested part → composite callback | Not applicable — static composite, no callbacks planned (Q-02) | n/a | |
| Common rules / consumers | No token literals, no changes to Card or other existing parts | `pnpm typecheck`, `pnpm ds:guard` | |

Required commands: `pnpm ai:check SleepCard`, `pnpm ai:check SleepAreas`, `pnpm ai:verify SleepCard`, `pnpm ai:verify SleepAreas`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately; nothing is claimed as passed before it runs.

## 11. User review

- User decisions: Q-01…Q-05 above (all chosen in chat 2026-12-04).
- Approved revision: pending.
- Conditions remaining before implementation: user approval of revision 1.
