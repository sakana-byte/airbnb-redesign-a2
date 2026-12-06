---
kind: component
component: Review
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2300
facts_complete: true
open_questions: 0
---

# Review component implementation plan

> Facts, AI interpretations and decisions are kept apart. No implementation file is changed before the user approves. Only the user sets `status: approved`.

## 1. Request and applied rules

- Requested work: implement the Figma set "Reviews" (part node 234:2300) as a new kit component named **Review** with both variants (`type=Review`, `type=Review Scale`).
- Common rules read: `docs/ai/work-card.md`; `docs/ai-component-workflow.md` v1.0 §§1–5; `docs/ai-design-system-spec.md` v1.1.
- Figma source: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=234-2300 · read by the prompt hook on 2026-11-30 (cache fresh, same day).
- Facts used: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-234-2300.md` and variant file `…-223-1533.tsx` (both variants read: 223:1533 base, 225:1585). Avatar SVG `imgEllipse1` downloaded from `http://localhost:3845/assets/0a3a491fb747eb2494344d0b19f5fbba725c8f0d.svg` on 2026-11-30.
- Token baseline: `src/tokens/tokens.css` (student palette, Figma source 76dc1e0e9eb38266).

## 2. Component role and AI interpretation

| Item | Confirmed fact and source | AI interpretation | User confirmation |
|---|---|---|---|
| Role of the part | Figma set "Reviews" with variants Review / Review Scale (234:2300) | Display-only content block: one guest review, or a list of category rating bars | Confirmed (chosen in chat: name "Review", one component with `type` prop) |
| Clickable area | None in Figma; both variants are frames with text/shapes only | No clickable area | Confirmed (display-only, chosen in chat) |
| Click/select/open behavior | None in source | No events, no callbacks | Confirmed (display-only, chosen in chat) |
| Keyboard / focus scope | No interactive elements in source | Not focusable, no focus ring | Confirmed (display-only, chosen in chat) |
| Disabled behavior | None in source | Not applicable — static component, no disabled state | Confirmed (display-only, chosen in chat) |

## 3. Existing components and change scope

- No existing component with this role: no `src/components/Review*` and no prior Review plan exist (checked 2026-11-30). Figma name "Reviews" does not match any existing kit component; user chose the new name **Review** in chat.
- No public imports/consumers to preserve (new part).
- Files to create: `src/components/Review/Review.tsx`, `Review.css`, `Review.stories.tsx`, `index.ts`.
- Affected existing consumers: none.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| imgEllipse1 (avatar circle) | — (vector asset, not an instance) | — | Review (223:1533) only | none — drawn inside this part from the Figma SVG (user chose in chat: gray circle as in source, no image prop; Q-03) | confirmed |

- Confirmed absence of other nested instances: the hook facts list no Figma instances under 223:1533 or 225:1585; every inner layer is a text node, frame or vector drawn by this part. No kit component imports are used.

## 5. Full list of Figma states and sizes

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Values/structure differing from base | Icon | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 223:1533 · type=Review · 567×102 | facts file, details read 2026-11-30 | none (static) | root `.ds-review` | base variant: avatar 40px circle at (0,0); name at left 52 / top 0 (16px, weight 590); date at left 52 / top 21 (14px, weight 400); body at left 0 / top 50, width 567 (14px, weight 400) | avatar circle SVG (see §7) | `type="review"` + `name`, `date`, `children` | confirmed (chosen in chat) |
| 225:1585 · type=Review Scale · 309×196 | facts file + variant code, details read 2026-11-30 | none (static) | root `.ds-review--scale` | column flex, gap 8px; 6 rows (Cleanliness, Accuracy, Communication, Location, Check-in, Value), each: label width 174px (14px/400), gap 12px, bar track 104×4px radius 4px, fill 4px radius 4px starting at left, score text 12px weight medium line-height 26px | none | `type="review-scale"` + `items: { label, value }[]`; fill width = value/5 of track (source: 4.8 → 100/104px ≈ 96%) | confirmed (chosen in chat: proportional to value/5) |

- Focus ring scope: none — the component has no interactive elements in any read variant.
- States/combinations not actually in Figma: hover, active, focus, disabled — confirmed absent by reading both variants; they will not be implemented.
- Unread/failed/truncated responses: none. Both variants in scope were read with details; the truncated tail of the facts code was recovered from `…-223-1533.tsx`.
- Font note: the score text uses SF Pro Medium weight 510 in Figma; the kit token `--font-weight-medium` is 500 (the standard Medium instance of the same family). Plan uses `--text-type-body-copy-12pt-regular` (12px) + `--font-weight-medium`; covered by revision 1 approval.

## 6. Color / alpha / design token mapping

| Element / state | Figma source value · alpha / variable | primitive | semantic / role | CSS resolved value | Value·role match | Note |
|---|---|---|---|---|---|---|
| Name, body, labels, score (text) | #222222 · 1.0 (Shade 02) | --color-shade-02 | --color-text | #222222 | match | confirmed (chosen in chat) |
| Date (text) | #717171 · 1.0 (Neutral 07) | --color-neutral-07 | --color-text-secondary | #717171 | match | confirmed (chosen in chat) |
| Bar fill (background) | #222222 · 1.0 (Shade 02) | --color-shade-02 | --color-surface-dark | #222222 | match (background role) | confirmed (chosen in chat) |
| Bar track (background) | #D3D3D3 · 1.0 (Neutral 04) | --color-neutral-04 | --color-border-focus | #D3D3D3 | value match; only semantic token with this exact value | confirmed (chosen in chat) |
| Avatar circle (fill) | #DDDDDD · 1.0 (Neutral 03, from downloaded SVG) | --color-neutral-03 | --color-border | #DDDDDD | value match; only neutral semantic token with this exact value | confirmed (chosen in chat) |

- Component fill vs parent background: the root frame has no background fill — the component is transparent; Figma canvas is white (`--color-bg`). Stories render on white.
- Multiple same-value candidates: #222222 → `--color-text` for text and `--color-surface-dark` for the bar fill, chosen by role (confirmed in chat).
- New tokens: none needed — every value exists exactly in the student palette.
- No alpha anywhere (all 1.0).

## 7. Source icons / assets

| Asset / Figma node | Source file/vector | Size · color · stroke · rotation | States where it appears | States where it does not | Confirmed |
|---|---|---|---|---|---|
| imgEllipse1 · 223:1533 | Downloaded SVG 2026-11-30: `<circle cx="20" cy="20" r="20" fill="#DDDDDD"/>`, viewBox 0 0 40 40 | 40×40 · #DDDDDD → --color-border · no stroke · no rotation | type=Review only | type=Review Scale | confirmed (drawn inside this part, geometry preserved) |

## 8. Public API and real functionality

| Prop / event | Evidence | Default · allowed values | Real behavior / result | Keyboard · disabled handling | User confirmation |
|---|---|---|---|---|---|
| `type` | Figma variant property `reviewType` (facts) | `"review"` (default) · `"review" \| "review-scale"` | Selects which variant renders | none (not interactive) | confirmed (chosen in chat: one component, type prop) |
| `name` | Figma text "Hanna" (223:1513) | string, required for `type="review"` | Renders as the 16px semibold name | none | proposal, covered by revision 1 approval |
| `date` | Figma text "January 2023" (223:1519) | string, required for `type="review"` | Renders as the 14px secondary date | none | proposal, covered by revision 1 approval |
| `children` | Figma body text (223:1524) | ReactNode, for `type="review"` | Renders as the 14px review body | none | proposal, covered by revision 1 approval |
| `items` | Figma 6 rows (225:1540…225:1570) | `{ label: string; value: number }[]`, for `type="review-scale"`, value 0–5 | One row per item: label, track, fill at value/5 of track, score text as given | none | confirmed (chosen in chat: proportional fill) |
| `className` | kit convention | string, optional | Layout class pass-through on root | none | proposal, covered by revision 1 approval |

- Root element: `<div data-testid="ds-review">`; classes `ds-review`, `ds-review--scale` for the scale variant.
- No events or callbacks — static display component (confirmed in chat).

## 9. Q&A and user decisions

| Q ID | Undecided item and evidence | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name — Figma "Reviews" matches no existing part | Review (singular, kit habit) / Reviews (Figma name) | Q: What should the new component be called? → A: Review (chosen in chat) | resolved |
| Q-02 | Structure of the two variants | One component with type prop / two components / Review only | Q: How should the two Figma variants be built? → A: One component, type prop (chosen in chat) | resolved |
| Q-03 | Avatar is only a gray placeholder circle in source | Gray circle as in source / optional avatar image prop | Q: How should the avatar work? → A: Gray circle, as in source (chosen in chat) | resolved |
| Q-04 | Semantic roles for the exact color values (AI proposal table shown in chat) | Use proposed roles / change some | Q: Use these roles? → A: Use these roles (AI proposal, chosen in chat) | resolved |
| Q-05 | Bar fill width in Review Scale | Proportional to value/5 / fixed 100px | Q: How should the fill width be decided? → A: Proportional to value / 5 (chosen in chat) | resolved |

All questions resolved → `open_questions: 0`.

## 10. Verification plan

| Check | Expected from source | Method | Evidence |
|---|---|---|---|
| Base state + canvas background | Transparent component on white canvas | Real iframe / computed style | pending |
| All states/sizes | Review 567×102 structure; Review Scale 309×196, 6 rows, gap 8px | Render at source copy/dimensions; compare computed styles to facts | pending |
| Icon and exposure conditions | Avatar circle only in type=review; 40px, --color-border | DOM/screenshot vs downloaded SVG geometry | pending |
| Colors/typography | §6 mappings; 16/590, 14/400, 12/medium | Computed style comparison | pending |
| Bar fill | value/5 of 104px track; 4.8 → ~100px | Computed width in story | pending |
| Functionality | none (static) — stories render both variants with source copy | Storybook render; no play interactions needed | pending |
| Common rules / consumers | No regressions (new part) | `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard` | pending |

Required commands: `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard`. No check is reported as passed before it runs.

## 11. User review

- User decisions: name Review; one component with `type` prop; avatar = gray circle from source SVG; approved color role table; bar fill proportional to value/5 (all chosen in chat 2026-11-30).
- Approved revision: pending.
- Remaining conditions before implementation: user approval of revision 1.
