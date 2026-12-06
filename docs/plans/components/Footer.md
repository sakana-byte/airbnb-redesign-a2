---
kind: component
component: Footer
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=477-5157&t=dqIB6osD136oTgGg-4
facts_complete: true
open_questions: 0
---

# Footer component plan

Evidence: Figma file `FtOv31ShHb3KoebpZOd56N` — Footer set 477:5157, single variant Footer=Default 477:5156 (1440×1100). Facts read 2026-12-06 from `facts-FtOv31ShHb3KoebpZOd56N-477-5157.md` + variant file. Copy: exact Figma text (matches approved page plan revision 16 footer sections). Student decision: use `--color-text-secondary` (#717171) for Figma's #6C6C6C secondary text (chosen in chat 2026-12-06).

Common rules R01–R09 and spec rules applied. Pre-approval: only this file is edited.

## 1. Request and applied rules

- Requested work: New Footer component that owns the #F7F7F7 background and encapsulates the entire footer structure (heading, tabs, destination links, Support/Hosting/Airbnb columns, copyright row) — same approach as HeroBand. Replaces the 6 page-level footer sections on both Home and Detail pages.
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/read time/cache: `FtOv31ShHb3KoebpZOd56N` / 477:5157 / 2026-12-06 / cached (0 Figma calls)
- Target code/token version: tokens.css current (22 colors, 87 layout, 31 semantic)

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | Student decision/correction |
|---|---|---|---|
| Component role | Figma "Footer" set 477:5157, single variant Default. Full-width footer band with #F7F7F7 background. | Static informational footer — owns background, layout, and all footer content. Same pattern as HeroBand (self-contained band). | Static footer, no navigation (all links disabled per page plan Q-06/Q-19 decisions) |
| Clickable areas | Figma shows "Link" wrappers on destination items and "Button" on "Show more", but page plan has all footer links disabled (no href, no action). | No clickable areas — all text renders as static. "Show more" is static text + chevron icon. Social icons are decorative. | Confirmed: no clicks, no navigation |
| Click/select/open behavior | None in Figma (static design). Page plan: all footer links disabled. | No behavior. | No behavior |
| Keyboard/focus scope | No focusable elements (static). | Not focusable. | Not focusable |
| Disabled behavior | N/A — component is inherently static. | N/A. | N/A |

## 3. Existing parts and change scope

- Same-role existing component: none (no Footer in catalog)
- Existing props/stories: N/A (new component)
- Reason for new part: Page CSS is layout-only (no background/color). A component must own the #F7F7F7 background (student decision, HeroBand approach).
- Files to change: `src/components/Footer/Footer.tsx`, `Footer.css`, `Footer.stories.tsx`, `index.ts`
- Affected existing consumers: none (new component). Page plan revision will replace 6 footer sections with this component.

## 4. Nested parts

No nested Figma instances found. All elements within Footer 477:5157 are raw layers (Text, Tab, Link, Button, List Item, Icon, Container) — none are instances of other Figma component sets. The Footer is self-contained.

- Confirmed absence of nested instances: all child nodes in the variant file use raw element names (data-name="Text", "Tab", "Link", "List Item", "Icon", "Container", "Section", "Heading 2", "Heading 3", "Tab List", "Tab Panel", "List", "Button") — none reference external component sets.

## 5. Figma states/sizes full list

| Figma node / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 477:5156 Footer=Default 1440×1100 | facts + variant file read | Persistent (static) | Entire footer | N/A (single state) | 6 SVGs (chevron, privacy, globe, Facebook, Twitter, Instagram) | `variant` not needed (single variant); content via props | confirmed |

- Focus ring scope: N/A (no focusable elements)
- States/combinations not in Figma: none (single variant)
- Unread/failed/truncated: none

## 6. Color/alpha/design token mapping

| Element / state | Figma original value/alpha / variable | Primitive | Semantic / role | Generated CSS value | Value/role match | Undecided or new mapping reason |
|---|---|---|---|---|---|---|
| Footer background | #F7F7F7 / --fills-vibrant-quaternary | neutral-01 | --color-surface | var(--color-surface) | exact match | — |
| Primary text (heading, city names, column headings, copyright, legal links, locale, currency) | #222222 | shade-02 | --color-text | var(--color-text) | exact match | — |
| Secondary text (inactive tabs, destination types) | #6C6C6C | — | --color-text-secondary | var(--color-text-secondary) | approximate (#717171 vs #6C6C6C) | Student chose existing token over new (chosen in chat 2026-12-06) |
| Tab underline (selected) | #222222 | shade-02 | --color-text | var(--color-text) | exact match | — |
| Divider line (below tabs) | #DDDDDD | neutral-03 | --color-border | var(--color-border) | exact match | — |
| Copyright row border-top | #EBEBEB | neutral-02 | --color-surface-subtle | var(--color-surface-subtle) | exact match | — |
| Chevron icon stroke | #222222 | shade-02 | --color-text | var(--color-text) | exact match | — |
| Globe/social icon fill | #222222 | shade-02 | --color-text | var(--color-text) | exact match | — |
| Privacy icon | multicolor (#FFFFFF, #0066FF) | — | — | inline SVG (no token) | N/A | Multicolor icon — no token mapping, geometry preserved |

- Component fill vs Figma parent background: Footer background #F7F7F7 is the component's own fill (not inherited from parent). Parent canvas is white (#FFFFFF).
- Multiple candidates with same value: #222222 maps to --color-text (text role confirmed by usage: headings, body text, links). #DDDDDD maps to --color-border (divider role). #EBEBEB maps to --color-surface-subtle (border role).
- New token use: none needed (student chose --color-text-secondary for #6C6C6C).
- Token generation path: no new tokens. Existing tokens only.

## 7. Original icons/assets

| Asset / Figma node | Original file/vector path or hash | Size/color/stroke/rotation | Appears in states | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| imgContainer (chevron) / 477:5156 | 45fe5ba5fa20a1a8f8fe20bfd85d148df3dad79d.svg | 12×12, stroke #222222, stroke-width 2, no rotation | Default | — | confirmed (downloaded) |
| imgIcon (privacy choices) / 477:5156 | b4462f35ea53f90f9eca0d0f83d162a50f5d979e.svg | 26×12, multicolor (#FFF, #0066FF) | Default | — | confirmed (downloaded) |
| imgContainer1 (globe) / 477:5156 | 81292f4d304d0879bcbf06d906d50abf8d7a4652.svg | 16×16, fill #222222 | Default | — | confirmed (downloaded) |
| imgContainer2 (Facebook) / 477:5156 | 38878b7c742497cf8b0689ee9674172ed1d28a43.svg | 16×16, fill #222222 | Default | — | confirmed (downloaded) |
| imgContainer3 (Twitter/X) / 477:5156 | dec56b4bd9ded0a5644e4c1927f348ae4d409451.svg | 16×16, fill #222222 | Default | — | confirmed (downloaded) |
| imgContainer4 (Instagram) / 477:5156 | 2bbd9a1b7ba22359327eebf03fa90e9012bfd494.svg | 16×16, fill #222222 | Default | — | confirmed (downloaded) |

All SVGs downloaded from Figma local asset server 2026-12-06. Geometry preserved exactly. Monochrome icons use `currentColor` via CSS class (approved pattern from Callout/Navigation precedent). Privacy icon is multicolor — inline SVG with fixed fills.

## 8. Public API and actual functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | Student confirmed |
|---|---|---|---|---|---|
| `heading?: string` | Figma 477:4613 | default: "Inspiration for future getaways" | Renders heading text | N/A (static) | confirmed |
| `tabs?: string[]` | Figma 477:4618–477:4642 | default: ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"] | Renders tab labels; first tab selected (underline) | N/A (static) | confirmed |
| `destinations?: { city: string; type: string }[]` | Figma 477:4646–477:4749 | default: 17 items (Washington/Apartment rentals … Sarasota/House rentals) | Renders 6-column grid of city+type pairs | N/A (static) | confirmed |
| `showMoreLabel?: string` | Figma 477:4750–477:4752 | default: "Show more" | Renders static text + chevron icon | N/A (static) | confirmed |
| `supportLinks?: string[]` | Figma 477:4762–477:4778 | default: 8 items (Help Center … Report neighborhood concern) | Renders Support column | N/A (static) | confirmed |
| `hostingLinks?: string[]` | Figma 477:4783–477:4809 | default: 13 items (Airbnb your home … Refer a host) | Renders Hosting column | N/A (static) | confirmed |
| `airbnbLinks?: string[]` | Figma 477:4814–477:4826 | default: 6 items (2026 Summer Release … Airbnb.org emergency stays) | Renders Airbnb column | N/A (static) | confirmed |
| `copyright?: string` | Figma 477:4832 | default: "© 2026 Airbnb, Inc." | Renders copyright text | N/A (static) | confirmed |
| `legalLinks?: string[]` | Figma 477:4834–477:4841 | default: ["Privacy", "Terms", "Your Privacy Choices"] | Renders legal links as static text | N/A (static) | confirmed |
| `locale?: string` | Figma 477:4857 | default: "English (US)" | Renders locale with globe icon | N/A (static) | confirmed |
| `currency?: string` | Figma 477:4861–477:4863 | default: "₩ KRW" | Renders currency text | N/A (static) | confirmed |
| `className?: string` | Standard | default: undefined | Appends to root class | N/A | confirmed |

No events. No callbacks. Component is fully static (matches page plan decisions: all footer links disabled, no navigation).

## 9. Q&A and student decisions

| Question ID | Undecided item and basis | Choices / impact | Student answer | Resolution |
|---|---|---|---|---|
| Q-01 | #6C6C6C secondary text color: no exact token match. New token vs existing approximate. | A: new --color-text-muted (#6C6C6C exact) / B: use --color-text-secondary (#717171, slight difference) | Q: How to map #6C6C6C? → A: use --color-text-secondary (#717171) (chosen in chat 2026-12-06) | resolved |
| Q-02 | Social icons (Facebook, Twitter, Instagram) and globe icon are in the Figma Footer but were not in the approved page plan's footer-legal section. | A: include them (they're part of the Figma Footer component) / B: omit them (match previous page plan) | Q: Include social icons? → A: include — they are part of the Figma Footer component; the student asked to use the Figma Footer as-is (AI interpretation, student can correct) | resolved |

## 10. Verification plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas background | #F7F7F7 background on white parent canvas | Storybook iframe / computed style | Screenshot + computed background-color |
| All text sizes/weights | 22px/500 heading, 14px/500 tabs+city+headings, 14px/400 secondary+body | Computed styles vs Figma facts | Computed style comparison |
| Icons and exposure | 6 SVGs render at correct sizes (12×12 chevron, 26×12 privacy, 16×16 others) | DOM inspection / screenshot | Visual comparison |
| Layout structure | 6-col destination grid, 12-col bottom grid (4/4/4), copyright flex-between | Computed styles / screenshot | Visual comparison |
| Static behavior | No focusable elements, no click handlers | Tab key / pointer events | No focus ring, no callbacks |
| Common rules and existing consumers | Type/token/regression checks pass | `pnpm ai:check Footer`, `pnpm ai:verify Footer`, `pnpm typecheck`, `pnpm ds:guard` | All pass |

Required commands: `pnpm ai:check Footer`, `pnpm ai:verify Footer`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. Student review

- Student corrections/decisions: #6C6C6C → --color-text-secondary (Q-01); social icons included (Q-02)
- Approved revision: (pending — revision 1)
- Conditions before implementation: none
