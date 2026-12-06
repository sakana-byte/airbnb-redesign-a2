---
kind: component
component: Button
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다.

- 범위 노트: 이 계획은 학생이 보낸 Figma 세트 3개(238:2153 primary · 238:2188 secondary · 238:2256 tertiary)를 한 Button 부품으로 구현한다. `scope_nodes`는 source_url 부품(238:2153)의 변형 id만 받을 수 있어 쓰지 않는다 — primary는 12개 변형 전부 구현, secondary는 18개 전부 구현, **tertiary는 Icon=On 5셀(238:2285, 238:2288, 238:2291, 238:2296, 238:2299) 제외**(Q-07, asset 읽기 실패)·나머지 13셀 구현.

- 기존 스타터 `Button`을 학생 Figma Airbnb Button 세트로 교체한다(variant=primary/secondary/tertiary만). `outline` variant, `size="m"`, 기존 props와 나머지 stories는 그대로 둔다.
- Figma의 두 Size(Full Width/Small)는 기존 `size` prop에 매핑한다: `l` = Full Width spec(폭 100%, 16px 라벨), `s` = Small spec(내용 폭, 13px 라벨). (Q-05 답변)
- Loading은 새 `isLoading` prop: 라벨 대신 Figma 3-dot SVG, disabled 배경, native disabled, `aria-busy="true"`. (Q-06 답변)
- Tertiary Icon=On(24×24) 셀 5개는 범위에서 제외한다 — Figma가 PNG를 보내 아이콘 원본 읽기 실패, 아이콘을 발명하지 않는다. (Q-07 답변)
- 새 semantic 역할 5개는 `docs/plans/tokens.md` revision 3으로 학생 승인 후 생성한다. 역할 표는 학생이 "Use these roles"로 확정했다. (Q-09 답변) 단, surface-subtle은 kit이 Figma 변수 "Shade 02 - 5%"의 alpha를 import하지 못해(BLOCKED_INPUT, instructor 공유) 학생이 2026-11-29 neutral-02 #EBEBEB로 교체를 직접 지정했다. (Q-11 답변)
- Revision 3 (2026-11-29): Enter 키 pressed 시각 피드백 일관화 — 브라우저는 Enter를 keydown 즉시 click으로 발화하고 :active를 적용하지 않으므로, Enter/Space keydown 동안 `ds-button--pressed` 클래스로 :active 시각을 미러링한다. (Q-12 학생 요청)

## 1. 요청과 적용 규칙

- 요청한 작업: "Implement this design from Figma … build the button for me and update the Storybook". 학생이 보낸 Figma 링크 3개:
  - Primary Buttons `238:2153` (kit 판독 2026-11-26 09:07, facts: `node_modules/.cache/ds-figma/facts-FtOv31ShHb3KoebpZOd56N-238-2153.md`)
  - Secondary Buttons `238:2188` (kit 판독 2026-11-26 09:12, facts: `…-238-2188.md`)
  - Tertiary Buttons `238:2256` (kit 판독 2026-11-26 09:14, facts: `…-238-2256.md`)
  - 선행 문서 섹션 `232:1522`(Buttons 개요)는 사실 출처로만 사용; 구현 대상은 위 세 세트다. (Q-02·Q-04 답변)
- kit이 세 노드를 `Button` 부품의 variant로 매핑함: "code name Button, variant primary/secondary/tertiary" — 부품 이름 Button 확정.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09; `docs/ai-design-system-spec.md` v1.1; `.claude/rules/{design-tokens,component-work,sync-policy}.md`.
- Figma 파일: `FtOv31ShHb3KoebpZOd56N` (Airbnb UI Kit Community). 캐시 판독, MCP 직접 호출 없음.
- 토큰 기준: `src/tokens/tokens.css` source `8e7b7ce748e18aaf` — gradient tokens `--gradient-primary-buttons-1…6`, text-type tokens(13/16pt Semibold), primitive 20개. `pnpm ds:figma` 실행 결과: Added 2 text styles + gradient 6, Changed none, Kept 17.
- 대상 코드: `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx,Button.figma.tsx}` (stories·Code Connect는 생성기 산출물 — 마크가 있는 파일은 직접 고치지 않고 `pnpm ds:gen`으로 재생성).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | facts 3개: 섹션 설명 "A button is a UI element that allows the user to initiate an action" (232:1550) | 실제 `<button>`, onClick/form submit 기존 동작 유지 | Q-03 "Update the existing Button" (chosen in chat) |
| 누를 수 있는 영역 | 전체 루트 frame이 버튼 (facts base code) | 루트 `<button>` 전체가 클릭 영역 | 확정 (Q-03) |
| 클릭/선택/열림 동작 | 기존 Button.tsx: `ButtonHTMLAttributes`, `type="button"` 기본 | 기존 API 유지, 새 동작 없음; isLoading이면 클릭 불가 | Q-06 (chosen in chat) |
| 키보드·포커스 범위 | Focus 셀: primary/secondary는 4px band(radius 12)+2px 안쪽 border; tertiary는 FW 2.5px border, Small surface-subtle bg (238:2180/2237/2294/2283) | `:focus-visible`로 구현, 상태 prop 없음; band는 `box-shadow: 0 0 0 4px` + `inset 0 0 0 2px`. Enter는 keydown 즉시 click 발화(브라우저 기본)라 :active가 표시되지 않음 → Enter/Space keydown 동안 내부 클래스 `ds-button--pressed`로 pressed 시각 미러링 (Q-12, 2026-11-29 학생 요청) | 확정 (사실 기반 해석 + Q-12) |
| disabled 동작 | Disabled 셀: bg #DDDDDD, 흰 라벨, native disabled와 동일 시각 (238:2186 등) | native `disabled` 유지; cursor not-allowed | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할 기존 컴포넌트: `src/components/Button` (공개 import `@/components/Button`). 스타터 샘플 Figma `0:4856` 생성물. 기존 API: `variant: primary|secondary|outline|tertiary`, `size: l|m|s`, `hasIcon: boolean`, `ButtonHTMLAttributes` 전체, `data-testid="ds-button"`.
- 기존 지원 범위(stories 확인): variant별 story + HasIcon + Matrix, play 클릭 assertion 존재.
- 수정 이유: 학생 Figma 버튼 세트 3개가 도착했고(hook 지시), 같은 역할 부품을 복사하지 않고 원본을 갱신한다.
- 변경할 파일: `Button.tsx`(isLoading 추가, 라벨/아이콘/dots 렌더), `Button.css`(primary/secondary/tertiary 시각 전면 교체 + l/s 사이즈 spec, outline·m은 현행 유지 — 스코프된 셀렉터로 분리), stories·`Button.figma.tsx`는 `pnpm ds:gen` 재생성.
- 영향 받는 기존 사용처: 아직 페이지 없음(`my-website/pages` 미사용). outline variant와 size="m" 소비자는 시각 변화 없음. primary/secondary/tertiary + l/s 소비자는 새 Figma 시각으로 바뀐다(의도된 변경).
- hook 제약 준수: "Plan and change only how the Button looks and behaves for variant=primary/secondary/tertiary; keep its other variants, its props and their stories as they are." — 기존 props 삭제/개명 없음, `hasIcon` 유지, 새 prop은 `isLoading` 추가뿐.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Secondary Buttons (238:2308), tertiary Disabled-Small 셀(238:2307) 내부 | unknown (원본 컴포넌트명 미노출) — 학생이 Q-08에서 "잘못 배치된 specimen"으로 확정 (chosen in chat) | State=Disabled, Size=Small, Icon=Off (secondary spec: bg #DDDDDD, 흰 13px 라벨, border 없음) | 238:2307 (tertiary Disabled, Small) | none — inner layer of this part: 해당 셀은 Button 자신의 disabled-small 시각(#DDDDDD bg, 흰 라벨)으로 렌더한다 (Q-08 확정) | confirmed |
| Camera alt (238:2204 외) | — (Figma SVG asset, 컴포넌트 아님; Q-04 "the part's own states" 확정, chosen in chat) | Icon=On 셀들 | 238:2203, 238:2209, 238:2215, 238:2240 | none — drawn inside this part from the Figma SVG (단색 white → currentColor, Q-09 역할 표 확정) | confirmed |
| ellipses (238:2170 외) | — (Figma SVG asset, 컴포넌트 아님; Q-04 "the part's own states" 확정, chosen in chat) | Loading 셀들 | 238:2168, 238:2174, 238:2197, 238:2231, 238:2247, 238:2259, 238:2265, 238:2299 | none — drawn inside this part from the Figma SVG (2색 asset, fill 원본 보존; isLoading API는 Q-06 확정) | confirmed |

- 라벨은 Button 자신의 span/text 노드다 — kit Text 부품은 variant(body/body-sm/title)가 이 텍스트 스타일(16pt/13pt Semibold 590)과 달라 nested import 하지 않는다; Button.css가 text-type 토큰을 직접 참조한다.
- 그 외 nested kit part 없음: 세 세트의 모든 instance는 Button 자신의 State×Size×Icon 셀이다 (Q-04 "Yes, they are the part's own states", chosen in chat).

## 5. Figma 상태·크기 전체 목록

공통 사실: radius 8px; Full Width(FW) = py 14px·폭 520px specimen(구현은 width:100%)·라벨 16px/590; Small = px 24px·py 16px·내용 폭·라벨 13px/590; font "SF Pro" Semibold → `--font-type-body-copy-16pt-semibold` / `--font-type-body-copy-13pt-semibold` 토큰(family/size/weight/tracking). Pressed specimen 폭(488/489px)은 문서 캔버스 아티팩트 — pressed는 색/그래디언트만 다르고 폭 변화는 구현하지 않는다.

### Primary (variant="primary", Icon=Off만 존재)

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2164 Default FW | facts base code | static | root | `background-image: var(--gradient-primary-buttons-5)`, 라벨 on-primary | 없음 | `.ds-button--primary` | 확정 |
| 238:2166 Default Small | facts -238-2166.tsx | static | root | gradient-6, px24/py16, 13px | 없음 | `--primary.--s` | 확정 |
| 238:2154 Hover FW | facts -238-2154.tsx + gradient 표 | :hover | root | gradient-1 | 없음 | `:hover:not(:disabled)` | 확정 |
| 238:2156 Hover Small | gradient 표 | :hover | root | gradient-2 | 없음 | 위 + `--s` | 확정 |
| 238:2160 Pressed FW | gradient 표 | :active + Enter/Space keydown(Q-12) | root | gradient-3 (linear #EB4C60 + radial) | 없음 | `:active:not(:disabled)`, `.ds-button--pressed` | 확정 (Q-12) |
| 238:2162 Pressed Small | gradient 표 | :active + Enter/Space keydown(Q-12) | root | gradient-4 | 없음 | 위 + `--s` | 확정 (Q-12) |
| 238:2180 Focus FW | facts -238-2180.tsx | :focus-visible | root+band | band 4px surface-dark radius 12 + 안쪽 border 2px border-focus, fill은 gradient-5 유지 | 없음 | `:focus-visible` box-shadow | 확정 |
| 238:2183 Focus Small | facts -238-2183.tsx | :focus-visible | root+band | 동일 구조, gradient-6 | 없음 | 위 + `--s` | 확정 |
| 238:2186 Disabled FW | facts color 표 | native disabled | root | bg surface-disabled(#DDDDDD), 흰 라벨, gradient 없음 | 없음 | `:disabled` | 확정 |
| 238:2158 Disabled Small | facts color 표 | native disabled | root | 동일 | 없음 | `:disabled.--s` | 확정 |
| 238:2168 Loading FW | facts -238-2168.tsx | 지속(isLoading) | root | bg surface-disabled, 라벨 대신 dots SVG 36×8 | dots | `isLoading` prop | 확정 (Q-06) |
| 238:2174 Loading Small | facts color 표 | 지속(isLoading) | root | 동일, dots 36×8 | dots | `isLoading.--s` | 확정 (Q-06) |

### Secondary (variant="secondary")

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2189 Default FW | facts base code | static | root | bg surface-dark(#222222), 흰 라벨 16px, radius 8, py14 | 없음 | `.ds-button--secondary` | 확정 |
| 238:2203 Default FW Icon=On | facts -238-2203.tsx | static | root+icon | camera SVG 16×16 white, gap 4px, 라벨 앞 | camera | `hasIcon` | 확정 |
| 238:2223 Default Small | facts -238-2223.tsx | static | root | px24/py16, 13px | 없음 | `--secondary.--s` | 확정 |
| 238:2191 Hover FW | facts color 표 (diff 없음) | :hover | root | **측정 차이 없음** — bg #222222 유지 (Q-10 답변: Figma 그대로) | 없음 | hover 규칙 없음 | 확정 (Q-10) |
| 238:2209 Hover FW Icon=On | facts color 표 (diff 없음) | :hover | root+icon | 차이 없음, camera 유지 | camera | — | 확정 (Q-10) |
| 238:2225 Hover Small | facts color 표 (diff 없음) | :hover | root | 차이 없음 | 없음 | — | 확정 (Q-10) |
| 238:2193 Pressed FW | facts color 표 (diff 없음) | :active | root | 차이 없음 | 없음 | — | 확정 (Q-10) |
| 238:2215 Pressed FW Icon=On | extra layers (camera 유지) | :active | root+icon | 차이 없음 | camera | — | 확정 (Q-10) |
| 238:2227 Pressed Small | facts color 표 (diff 없음) | :active | root | 차이 없음 | 없음 | — | 확정 (Q-10) |
| 238:2237 Focus FW | facts -238-2237.tsx | :focus-visible | root+band | band 4px surface-dark radius 12 + 안쪽 button bg #222 + border 2px border-focus | 없음 | `:focus-visible` | 확정 |
| 238:2240 Focus FW Icon=On | extra layers (camera 유지) | :focus-visible | root+band+icon | 동일 + camera | camera | 위 + `hasIcon` | 확정 |
| 238:2253 Focus Small | facts -238-2253.tsx | :focus-visible | root+band | 동일 구조(px24/py16, 13px) | 없음 | 위 + `--s` | 확정 |
| 238:2195 Disabled FW | facts color 표 | native disabled | root | bg surface-disabled, 흰 라벨 | 없음 | `:disabled` | 확정 |
| 238:2221 Disabled FW Icon=On | extra layers: 238:2221에 camera 없음 | native disabled | root | **아이콘 숨김**, bg surface-disabled, 흰 라벨 | 없음 (숨김) | `:disabled` 시 아이콘 미렌더 | 확정 |
| 238:2229 Disabled Small | facts color 표 | native disabled | root | bg surface-disabled, 흰 13px 라벨 | 없음 | `:disabled.--s` | 확정 |
| 238:2197 Loading FW | facts -238-2197.tsx + color 표 | 지속(isLoading) | root | bg surface-disabled(#DDDDDD — color 표 기준; base code의 bg-#222는 생성기 아티팩트, primary/tertiary loading과 동일 패턴으로 충돌 해결), dots 36×8 | dots | `isLoading` | 확정 (Q-06) |
| 238:2231 Loading Small | facts color 표 | 지속(isLoading) | root | 동일 | dots | `isLoading.--s` | 확정 (Q-06) |
| 238:2247 Loading FW Icon=On | facts color 표 | 지속(isLoading) | root | 동일 — camera 없음, dots만 | dots | `isLoading` (아이콘 미렌더) | 확정 (Q-06) |

### Tertiary (variant="tertiary") — Icon=On 5셀(238:2285, 238:2288, 238:2291, 238:2296, 238:2299)은 scope 제외 (Q-07)

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2271 Default FW | facts base code | static | root | bg 투명, border 1px border-dark(#222222), 라벨 text(#222222) 16px, radius 8, py14 | 없음 | `.ds-button--tertiary` | 확정 |
| 238:2273 Default Small | facts -238-2273.tsx | static | root | px24/py16, 13px | 없음 | `--tertiary.--s` | 확정 |
| 238:2275 Hover FW | facts color 표 | :hover | root | bg surface-subtle #EBEBEB (학생 지정 Q-11 — Figma 원본 rgba(34,34,34,0.05)는 kit alpha 손실로 생성 불가) | 없음 | `:hover:not(:disabled)` | 확정 (Q-11) |
| 238:2277 Hover Small | facts color 표 | :hover | root | 동일 | 없음 | 위 + `--s` | 확정 |
| 238:2279 Pressed FW | facts color 표 | :active + Enter/Space keydown(Q-12) | root | bg surface-subtle #EBEBEB (hover와 동일 값, Q-11) | 없음 | `:active`, `.ds-button--pressed` | 확정 (Q-11·Q-12) |
| 238:2281 Pressed Small | facts color 표 | :active + Enter/Space keydown(Q-12) | root | 동일 | 없음 | 위 + `--s` | 확정 (Q-12) |
| 238:2294 Focus FW | facts -238-2294.tsx | :focus-visible | root | **band 없음**; border 2.5px border-dark | 없음 | `:focus-visible` border-width | 확정 |
| 238:2283 Focus Small | facts -238-2283.tsx | :focus-visible | root | **band 없음**; bg surface-subtle + border 1px 유지 | 없음 | `:focus-visible.--s` | 확정 |
| 238:2257 / 246:6117 Disabled FW (중복 2노드, 동일 조합) | facts -238-2257.tsx | native disabled | root | bg surface-disabled, border 없음, 흰 라벨 | 없음 | `:disabled` | 확정 |
| 238:2307 Disabled Small | facts -238-2307.tsx | native disabled | root | bg surface-disabled, border 없음, 흰 13px 라벨 (내부 stray secondary instance는 §4 Q-08로 해결) | 없음 | `:disabled.--s` | 확정 (Q-08) |
| 238:2259 Loading FW | facts color 표 | 지속(isLoading) | root | bg surface-disabled, dots 36×8 | dots | `isLoading` | 확정 (Q-06) |
| 238:2265 Loading Small | facts asset (8736ea…) | 지속(isLoading) | root | bg surface-disabled, **dots 36×12 variant** | dots(36×12) | `isLoading.--s` | 확정 (Q-06) |

- Focus 링이 감싸는 정확한 범위: primary/secondary = 버튼 박스 안쪽 2px(border-focus) + 박스 밖 4px band(surface-dark, radius 12=8+4), band는 버튼만 감싸고 라벨·아이콘은 band 밖에 영향 없음(238:2180/2237 구조). tertiary = 링 없음, FW는 자기 border만 2.5px로 굵어짐(238:2294), Small은 hover와 동일한 surface-subtle bg(238:2283, 값은 Q-11 학생 지정 #EBEBEB). 근거: 각 facts tsx의 frame 구조(p-4px rounded-12 wrapper + border-2 inner button).
- Figma에 실제로 없는 상태·조합: primary Icon=On(세트에 없음 → hasIcon은 primary에서 시각 없음, 발명 금지); tertiary Small Icon=On(세트에 없음); secondary Small Icon=On(세트에 없음); tertiary Focus band. 제외: tertiary Icon=On 5셀(asset 읽기 실패, Q-07).
- 미조회/실패/잘린 응답: `Read failed: asset imgIcons: not an SVG response` (tertiary 24×24 icon, PNG 수신) → Q-07로 범위 제외. secondary loading base code의 bg-#222 vs color 표 #DDDDDD 충돌 → color-by-state 표(측정값) 채택, primary/tertiary loading과 동일 패턴이 근거. 232:1522 섹션 facts는 cut 되었으나 -232-1522.tsx로 전문 읽음.

## 6. 색·alpha·디자인 토큰 대응

학생 확정 역할 표 (Q-09 "Use these roles", AI proposal chosen in chat). 새 역할 5개는 tokens.md revision 3으로 생성한다(아래 토큰 생성 경로).

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| primary fill (default/focus FW) | Gradient 01 → kit 변환 | — | `--gradient-primary-buttons-5` (background-image 전용) | radial #D33757→#D13660→#C72D65 | 일치 (kit gradient token) | 없음 — hook 지시: var() 그대로 |
| primary fill (default/focus Small) | Gradient → kit 변환 | — | `--gradient-primary-buttons-6` | 동일 계열 | 일치 | 없음 |
| primary hover FW/Small | Gradient 02 → kit 변환 | — | `--gradient-primary-buttons-1` / `-2` | radial #C72D65→#D23760→#D23755 | 일치 | 없음 |
| primary pressed FW/Small | Gradient 03 → kit 변환 | — | `--gradient-primary-buttons-3` / `-4` | linear #EB4C60 + radial | 일치 | 없음 |
| primary 라벨/아이콘 | #FFFFFF / Shade 01 | shade-01 | `--color-on-primary` (기존) | #FFFFFF | 일치 | 없음 |
| secondary bg (default/hover/pressed/focus-inner) | #222222 / Shade 02 | shade-02 | `--color-surface-dark` (신규) | #222222 | 신규 매핑 (Q-09 확정) | 배경 역할 토큰 부재 → tokens.md rev3 |
| focus band 4px (primary/secondary) | #222222 / Shade 02 | shade-02 | `--color-surface-dark` (신규) | #222222 | 신규 매핑 (Q-09 확정) | 위와 동일 |
| focus 안쪽 border 2px | #D3D3D3 / Neutral 04 | neutral-04 | `--color-border-focus` (신규) | #D3D3D3 | 신규 매핑 (Q-09 확정) | border-focus 역할 부재 → tokens.md rev3 |
| disabled/loading bg (3종 전부) | #DDDDDD / Neutral 03 | neutral-03 | `--color-surface-disabled` (신규) | #DDDDDD | 신규 매핑 (Q-09 확정); --color-border와 값 동일·역할 다름(배경) | 배경 역할 토큰 부재 → tokens.md rev3 |
| disabled 라벨 (흰색) | #FFFFFF / Shade 01 | shade-01 | `--color-on-primary` (기존 재사용) | #FFFFFF | 값 일치; 역할 늘림(어두운 primary 위 → 회색 disabled 위)을 학생에게 고지, Q-09에서 확정 | 대비 ~1.5:1 — Figma 원본 그대로, disabled는 contrast exempt |
| secondary 라벨/camera | #FFFFFF / Shade 01 | shade-01 | `--color-on-primary` (기존) | #FFFFFF | 일치 | 없음 |
| tertiary border (default/hover/pressed/focus 2.5px) | #222222 / Shade 02 | shade-02 | `--color-border-dark` (신규) | #222222 | 신규 매핑 (Q-09 확정); --color-text와 값 동일·역할 다름(border) | border 역할 토큰 부재 → tokens.md rev3 |
| tertiary 라벨 | #222222 / Shade 02 | shade-02 | `--color-text` (기존) | #222222 | 일치 | 없음 |
| tertiary hover/pressed/focus-small bg | rgba(34,34,34,0.05) / Shade 02 - 5% → **학생 지정 교체(Q-11): #EBEBEB / Neutral 02** | neutral-02 | `--color-surface-subtle` (신규) | #EBEBEB | 신규 매핑 (Q-09 확정, 값은 Q-11 학생 지정) | Figma 원본 값은 kit import가 alpha를 잃어(#222222) 생성 불가 — BLOCKED_INPUT 보고·instructor 공유 후 학생이 2026-11-29 neutral-02 #EBEBEB로 교체 지정. 흰 바탕 위 원본(≈#F4F4F4)보다 약간 어둡다는 차이를 알린 뒤의 선택 (student-specified) |
| loading dots | circles #EBEBEB + white (asset 2색) | — | asset 원본 fill 보존(§7) | — | multicolor asset — flattening 금지 | 없음 |

- 컴포넌트 fill과 Figma 부모 배경 구분: 문서 섹션 배경(흰 캔버스, Rectangle 21/22/23)은 버튼 fill이 아님. tertiary "투명" bg는 섹션 흰 배경 위에 놓임 → 구현은 `background: transparent`, Storybook 미리보기 배경은 흰색(source: 섹션 캔버스).
- 같은 값 후보 선택 근거: #222222 → 역할별 분리(surface-dark/border-dark/text), #DDDDDD → surface-disabled(배경) vs border(테두리, 미사용), #FFFFFF → on-primary. 학생이 Q-09에서 확정.
- 신규 token 사용처: 위 표의 Button CSS뿐 아니라 이후 어두운 표면 부품에서 재사용 가능; 기존 token으로 처리 불가 사유 = 역할(배경/테두리/포커스) 부재.
- 토큰 생성 경로·검증 계획: ① Button 계획 승인 → ② `docs/plans/tokens.md` revision 3 (status: review-required, 역할 5행 추가, surface-subtle은 Q-11 학생 지정 neutral-02 #EBEBEB) → ③ `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` (contrast/hash 계산 — 2026-11-29 성공) → ④ 채팅 요약 + "Approve revision 3" 질문 → ⑤ 승인 선택 후 `status: approved` 한 줄 + `pnpm ds:apply-token-plan docs/plans/tokens.md` → ⑥ tokens.css 재생성 확인 후 컴포넌트 코드 작성.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Camera alt / 238:2204 | facts-…-238-2188.md 내 SVG 원본 (asset fd125fd1…) | 16×16, 단색 white(fill) → currentColor, stroke 없음, 회전 없음 | secondary Icon=On: Default·Hover·Pressed·Focus (FW만 존재) | secondary Disabled Icon=On(238:2221)·Loading Icon=On(238:2247)에서는 숨김; primary/tertiary 전부 없음 | 확정 — path 2개(Vector_2, Vector_3) + clipPath 기하 그대로 복사 |
| ellipses (FW) / 238:2170 외 | facts 내 SVG (asset aac50ea5…) | 36×8, circle r=4 ×3: #EBEBEB, white, white — 2색 asset, fill 원본 보존 | Loading FW/Small(primary·secondary), Loading FW(tertiary) | 그 외 전부 | 확정 |
| ellipses (tertiary small) / 238:2265 | facts 내 SVG (asset 8736ea92…) | 36×12 viewBox, circle r=4 ×3: #EBEBEB, white, white | tertiary Loading Small | 그 외 | 확정 |
| icons (tertiary 24×24) | 읽기 실패 — PNG 수신 (asset a652064d…) | 미확인 | (범위 제외) | tertiary Icon=On 5셀 전체 — Q-07로 scope_nodes 제외 | 확정 (제외 결정) |

- SVG는 JSX로 렌더(`img src` 문자열 금지), 기하·크기·색 보존. camera만 단색 currentColor(승인: Q-09 역할 표에서 라벨색=아이콘색 확정), dots는 multicolor라 fill 원본(white/#EBEBEB) 보존 — white는 on-primary 값과 동일, #EBEBEB(neutral-02)는 asset 고유색으로 JSX fill 속성에 원본 값 유지.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | 기존 API + hook 매핑 | "primary"(기본) · "secondary" · "outline" · "tertiary" | Figma 시각 세트 선택; outline은 현행 유지 | 변화 없음 | 확정 (Q-03) |
| `size` | 기존 API + Q-05 매핑 | "l" · "m"(기본) · "s" | l = Full Width spec(width:100%, 16px 라벨, py14), s = Small spec(px24/py16, 13px 라벨), m = 현행 유지(outline 포함) | 변화 없음 | 확정 (Q-05, chosen in chat) |
| `hasIcon` | 기존 API + secondary Icon=On facts | false · true | secondary: camera SVG를 라벨 앞(gap 4px) 렌더; disabled/isLoading 시 미렌더(238:2221/2247 사실). primary: Figma Icon=On 없음 → 시각 변화 없음(발명 금지). tertiary: 범위 제외(Q-07) | 아이콘은 aria-hidden(장식) | 확정 (facts + Q-07) |
| `isLoading` (신규) | Loading 셀 12개 + Q-06 | false · true | true면 라벨/아이콘 대신 dots SVG, bg surface-disabled, `aria-busy="true"`, native `disabled` 적용 → onClick 미발화 | disabled와 동일하게 Tab 포커스 불가 | 확정 (Q-06, chosen in chat) |
| `disabled` | 기존 native + Disabled 셀 | native | bg surface-disabled, 흰 라벨, tertiary는 border 제거, cursor not-allowed, onClick 미발화 | native disabled | 확정 |
| `onClick` 등 `ButtonHTMLAttributes` | 기존 Button.tsx | — | 기존 동작 유지; type 기본 "button" 유지 | 기존과 동일 | 확정 (Q-03 "props as they are") |
| hover/pressed/focus | facts §5 + Q-12 | CSS + 내부 키보드 미러링 | primary: gradient 1-4 교체; secondary: 시각 변화 없음(Q-10); tertiary: surface-subtle bg / focus border; focus-visible 링 §5. pressed: :hover/:active는 CSS 의사클래스, Enter는 브라우저가 :active를 적용하지 않으므로 Enter/Space keydown 동안 내부 클래스 `ds-button--pressed`로 동일 시각 미러링(keyup/blur 시 제거) — 공개 prop 아님 | 상태 prop 없음 | 확정 (Q-10 + Q-12, chosen in chat) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 섹션 노드(232:1522)에 per-state 색·gradient 값 없음 | 실제 컴포넌트 링크 재전송 / 변수 목록만으로 진행 | "Re-send the real component link" → 링크 3개 수신 (chosen in chat) | closed |
| Q-02 | 범위: Button만 또는 Button+Link | Button만 / Button+Link | "Implement these 3 designs from Figma" (Button 3세트, Links 행 제외) (chosen in chat) | closed |
| Q-03 | 기존 스타터 Button 처리 | 기존 갱신 / 새 부품 | "Update the existing Button" (chosen in chat) | closed |
| Q-04 | 문서 섹션의 56개 instance 성격 | 부품 자신의 상태 / 별도 부품 | "Yes, they are the part's own states" (chosen in chat) | closed |
| Q-05 | Size 매핑 (Full Width/Small vs l/m/s) | l=FW·s=Small 매핑(권장) / fullWidth prop 추가 / FW만 | "Map Full Width→l, Small→s" (chosen in chat) | closed |
| Q-06 | Loading API·동작 | isLoading+native disabled(권장) / aria-disabled / 범위 제외 | "isLoading + native disabled" (chosen in chat) | closed |
| Q-07 | tertiary Icon=On asset 읽기 실패(PNG) | Icon=On 범위 제외(권장) / 학생이 SVG export / 재시도 | "Leave tertiary Icon=On out" (chosen in chat) | closed |
| Q-08 | tertiary Disabled-Small의 stray Secondary instance(238:2308) | 잘못 배치된 specimen(권장) / 의도적 | "It's a misplaced specimen" — Nested parts 행 confirmed (chosen in chat) | closed |
| Q-09 | 새 색 역할 5개 + on-primary/text 재사용 (AI 제안 표) | Use these roles(권장) / Change some roles | "Use these roles" (AI proposal, chosen in chat) | closed |
| Q-10 | secondary hover/pressed 측정 차이 없음 | Figma 그대로 변화 없음(권장) / 읽기 공백으로 재확인 | "Keep as Figma: no change" (chosen in chat) | closed |
| Q-11 | surface-subtle alpha — kit import가 "Shade 02 - 5%"의 0.05 alpha를 잃어(#222222, --fresh 재수입 동일) tokens rev3 prepare 거부(BLOCKED_INPUT) | Figma 변수 수정 후 재수입 / instructor에게 보이기 / surface-subtle 제외 후 진행 | 학생이 "Fix the Figma variable first" → 재수입 실패 → "Show this to the instructor" 선택 후, 2026-11-29 "Shade 02 - 5%를 전부 neutral-02(#EBEBEB)로 바꾸라"고 직접 지정. 흰 바탕 위 원본(≈#F4F4F4)보다 약간 어둡다는 차이를 고지함 (student-specified, chosen in chat) | closed |
| Q-12 | Enter는 click을 발화하지만 pressed 시각 상태가 없음(브라우저 기본: Enter는 keydown 즉시 발화, :active 미적용; Space·마우스는 적용됨) — 학생 요청 "make the pressed feedback consistent" (2026-11-29) | :active만 유지 / Enter·Space keydown 동안 내부 클래스로 pressed 시각 미러링 | 학생이 일관화를 요청 → keydown 시 `ds-button--pressed` 클래스 추가, keyup/blur 시 제거, CSS는 각 variant의 :active 규칙과 동일 선택자 공유. 공개 prop 없음(내부 구현) (student request, chosen in chat) | closed |

- 모든 질문 해결 → `open_questions: 0`. 새 수정이 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 돌린다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 흰 섹션 배경 위 §5 기본값; tertiary bg 투명 | 실제 iframe / computed style / 스크린샷 | (구현 후 기록) |
| 모든 상태·크기 (43개 in-scope 셀) | §5 표의 값: gradient tokens, #222, #DDD, 5% overlay, 2.5px border, band 구조 | 원본 대조 / Playwright 실제 포인터 hover·down + Tab (transition 후) | (구현 후 기록) |
| 아이콘과 노출 조건 | camera 16×16 gap4 (secondary Icon=On, disabled/loading 시 숨김), dots 36×8/36×12 | 원본 asset·DOM·스크린샷 대조 | (구현 후 기록) |
| 클릭·입력·선택 등 기능 | onClick 1회 발화; isLoading/disabled 시 미발화 | Storybook play: `fn()` + `userEvent.click` + assertion | (구현 후 기록) |
| disabled / Tab / Focus | disabled·isLoading은 Tab 불가; focus-visible에서만 링; 포커스 링 범위 = §5 | 실제 키보드 확인 (play) | (구현 후 기록) |
| Enter pressed 피드백 (Q-12) | Enter keydown 동안 `ds-button--pressed` 클래스 존재, keyup 후 제거; :active와 동일 시각 | Storybook play: fireEvent.keyDown(Enter) → 클래스 확인 → keyUp → 제거 확인, click 발화 확인 | (구현 후 기록) |
| Nested parts identity | nested kit part 없음(§4 confirmed) — 해당 검사 N/A | — | §4 Q-08 확정 |
| Nested part → composite callback | 해당 없음 (kit 자식 부품 없음) | — | §4 |
| tokens rev3 | surface-dark/border-dark/surface-disabled/border-focus/surface-subtle(#EBEBEB, Q-11) 생성 | `pnpm ds:apply-token-plan` 출력 + tokens.css 확인 | (토큰 단계 후 기록) |
| 공통 규칙 및 기존 사용처 | outline/m 시각 불변, 기존 props 유지, G1(semantic-only) 통과 | `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard` | (구현 후 기록) |
| Storybook 갱신 | stories·Code Connect가 새 Figma 세트(238:2153 외)로 재생성, matrix가 in-scope 셀 전체를 원본 치수·배경으로 렌더 | `pnpm ds:gen` 후 Storybook 확인 | (구현 후 기록) |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`. 아직 수행하지 않은 검사는 통과로 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-12 (모두 대화에서 선택, §9).
- 승인한 revision: revision 1 (2026-11-26 "Approve revision 1"), revision 2 (2026-11-29 "Approve revision 2") — chosen in chat. revision 3은 Q-12(Enter pressed 피드백 일관화) 반영본으로 승인 대기.
- 구현 전에 남은 조건: ① 이 계획 revision 3 승인 ② §10 검증 수행.
