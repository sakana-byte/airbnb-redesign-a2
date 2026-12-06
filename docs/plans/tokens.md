---
kind: tokens
revision: 9
status: approved
source_url: https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 5399a246b72f1a2e640e55287440661e6a51efeab6969f2392c704976ba3cee3
content_hash: 5d6317ebdb49e79cfad2c05c670f78bfb59ae132f2b6060eb200ffea6c7a3319
open_questions: 0
---
# 학생 색 역할 제안

글자는 스타터 기본값을 유지한다. 이 계획은 색 역할만 다룬다.

Revision 9 (2026-12-06): HeroBand 부품 계획(docs/plans/components/HeroBand.md, 예정)이 필요로 하는 새 semantic 역할 2개(border-search-pill, border-tab-selected)를 추가한다. 근거 노드는 Search and services 세트 459:2272(변형 HeroBand=Default 459:2271, 2026-12-06 hook 사전 읽기)다. 검색 pill의 1px 테두리 #D3D3D3은 이미 import된 primitive neutral-04와 값이 같지만, 기존 역할 border-focus는 focus 상태 테두리 역할이라 정지 상태 테두리로 재목적화할 수 없어 분리한다. 선택된 탭 아이콘의 1.5px 테두리 Figma 원본 #C72D65는 Figma 변수가 아니라 import가 불가능했고(2026-12-06 `pnpm ds:figma` 실행으로 Added: none 확인 — Gradient 01의 rev 8 선례와 동일), 근사색 임의 사용이 금지라 학생이 기존 primitive accent-02 #D03660 재사용을 직접 지정했다(rev 3 surface-subtle 선례와 같은 student-specified 교체; Figma 원본보다 약간 밝은 빨강이라는 차이를 알린 뒤의 선택). 선택 사진 위 overlay rgba(241,164,164,0.2)는 kit import가 alpha를 보존하지 못하는 문제(rev 3 선례)를 알린 뒤 학생 결정으로 생략한다 — 토큰을 만들지 않는다. 두 행의 역할 이름·매핑은 AI 제안으로 확정 대기다. 기존 29행은 revision 8 승인 값 그대로 유지한다.

Revision 8 (2026-12-06): Home 검색 hero의 전체 너비 단색 배경을 위해 새 semantic 역할 1개(surface-hero)를 추가한다. 학생이 2026-12-05~06 대화에서 #EB4C60(Gradient 01)이 토큰으로 import될 수 없음을 확인한 뒤 기존 Primary 01(#F6475F, 245:3518에서 이미 import된 primitive) 재사용을 직접 지정했고, "New role alias"를 골랐다. 같은 값의 기존 역할 primary-hover는 버튼 hover 상태 역할이라 정적 표면 배경에 재목적화할 수 없어 분리한다. 이 역할은 HeroBand 부품 계획(예정)과 웹사이트 계획(docs/plans/pages/Airbnb.md, 예정)이 사용한다. 새 색 값은 없고 기존 primitive에 새 역할만 binding한다. 기존 28행은 revision 7 승인 값 그대로 유지한다.

학생 Figma 파일/노드·조회 시점: Airbnb UI Kit (Community) `FtOv31ShHb3KoebpZOd56N`, 노드 `245:3518`, 2026-11-26 조회. 색 20개를 가져왔고 샘플 색은 제거됐다.

Revision 7 (2026-11-30): TextInput 계획(`docs/plans/components/TextInput.md`)이 필요로 하는 새 semantic 역할 1개(surface-danger)를 추가한다. 근거 노드는 Inputs 세트 208:2159의 Error 변형들(208:2060, 208:2059, 208:2130, 208:2129 — 안쪽 상자 배경 #FEF8F6)이고, 값은 이미 245:3518에서 error-01로 import된 primitive다. 학생이 2026-11-30 대화에서 "Add token"을 골라 새 역할 추가를 확정했고, 역할 이름·매핑은 AI 제안으로 확정 대기다. 기존 27행은 revision 6 승인 값 그대로 유지한다.

Revision 6 (2026-11-30): Callout 계획(`docs/plans/components/Callout.md`)이 필요로 하는 새 semantic 역할 2개(icon-callout-fill, icon-callout-line)를 추가한다. 근거 노드는 Callouts 세트 235:2641(아이콘 레이어 Callout Icons 235:2614, Property Highlight 변형 235:2640의 imgGroup1 SVG)이고, 두 값(#F6D7DF, #D03660)은 이미 245:3518에서 accent-01·accent-02로 import된 primitive다. 역할 표는 학생이 2026-11-30 대화에서 "Use these roles"로 확정했다(Callout 계획 Q&A). 기존 25행은 revision 5 승인 값 그대로 유지한다.

Revision 5 (2026-11-30): Checkbox 계획(`docs/plans/components/Checkbox.md`)이 필요로 하는 새 semantic 역할 1개(border-input)를 추가한다. 근거 노드는 Checkboxes 세트 209:1420(Default/Hover/Focus × Unchecked/Checked)이고, 값 #C2C2C2는 이미 245:3518에서 neutral-05로 import된 primitive다. 학생이 2026-11-30 대화에서 unchecked 테두리에 "New border token"을 직접 골랐다(역할 이름·매핑은 AI 제안, 확정 대기). 기존 24행은 revision 4 승인 값 그대로 유지한다.

Revision 4 (2026-11-29): Card 계획(`docs/plans/components/Card.md`)이 필요로 하는 새 semantic 역할 3개(text-tertiary, surface-image, border-muted)를 추가한다. 근거 노드는 Card 세트 238:2378(Default/Sleep/Reservation/Confirmation/Discount/Map)이고, 세 값(#5E5E5E, #B0B0B0, #717171)은 이미 245:3518에서 neutral-08·neutral-06·neutral-07로 import된 primitive다. 역할 표는 학생이 2026-11-29 대화에서 "Use these roles"로 확정했다(Card 계획 Q&A). 기존 21행은 revision 3 승인 값 그대로 유지한다.

Revision 3 (2026-11-26, 갱신 2026-11-29): Button 계획(`docs/plans/components/Button.md`)이 필요로 하는 새 semantic 역할 5개(surface-dark, border-dark, surface-disabled, border-focus, surface-subtle)를 추가한다. 근거 노드는 Button 세트 238:2153·238:2188·238:2256이고, 역할 표는 학생이 2026-11-26 대화에서 "Use these roles"로 확정했다(Button 계획 Q-09). 단, surface-subtle은 Figma 원본 rgba(34,34,34,0.05)를 kit이 alpha 없이 import해(#222222) 정확한 생성이 불가능했고(BLOCKED_INPUT, --fresh 재수입에서도 동일, instructor 공유), 학생이 2026-11-29 대화에서 neutral-02 #EBEBEB로 교체를 직접 지정했다. 기존 16행은 revision 2 승인 값 그대로 유지한다. Button 세트의 primary fill은 gradient token(`--gradient-primary-buttons-1…6`)과 surface-dark를 쓰고 `primary`·`primary-hover`·`primary-active`는 쓰지 않으므로, 그 세 행의 재검증은 이 revision의 범위가 아니다(트레이드오프 2번 유지).

역할 선택의 근거와 학생이 결정할 질문: Figma가 이 노드에서 semantic 역할(bg, primary 등)을 선언하지 않았다. 그래서 아래 16개 역할은 전부 AI 제안으로 시작했고, 값의 밝기·계열과 Figma 변수 이름(Primary, Error, Link, Discounts)을 근거로 삼았다. 학생이 결정할 질문은 하나였고("이 역할을 그대로 쓸까, 일부만 바꿀까"), 2026-11-26 대화에서 답을 받아 아래 `## 학생 검토`에 기록했다. 남은 질문은 없다.

학생이 알고 고른 트레이드오프 두 가지:
1. `warning`과 `danger`가 같은 값(error-02 #C13515)이다. 학생이 "Figma에 amber를 추가해 #F59E0B를 되살린다"는 선택지를 골랐다가, 링크 없이 지금 팔레트로 진행하기로 바꾸면서 error-02를 직접 지정했다. 결과적으로 Badge의 `Tone=Warning`과 `Tone=Danger`가 같은 색으로 보인다. 진짜 amber가 필요하면 Figma에 색 변수를 추가하고 `pnpm ds:figma "<링크>"`로 다시 가져온 뒤 이 계획의 새 revision으로 고친다.
2. `primary`·`primary-hover`·`primary-active`·`on-primary` 네 행은 학생의 Airbnb Button variants로 검증하지 않았다. 가져온 노드 `245:3518`은 색·스타일 노드라 Button variant가 없고, `.ds/source.json`의 Button(`0:4856`)은 샘플 파일의 Button이라 근거로 쓰지 않았다. 학생이 Button 링크를 보내지 않은 채 "나머지 15개는 보여준 그대로" 승인했으므로, 네 행은 팔레트의 pink 계열 밝기 순서(#FF385C → #F6475F → #D03660)만 근거로 삼는다. Button 링크를 받으면 새 revision에서 실제 fill로 다시 확인한다.

Figma에 이미 선언된 semantic 역할은 없어서 아래 표가 전부다. 같은 primitive를 두 역할에 쓰는 행은 bg/surface-raised(shade-01), danger/warning(error-02)이고 각각 근거를 적었다.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Figma의 Shade 01(흰색). Airbnb 화면은 흰 바탕이고, 가져온 색 중 가장 밝은 무채색이다. |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Neutral 01. 흰 바탕 위에서 카드·검색창·입력칸을 구분하는 가장 밝은 회색 단계라 surface로 쓴다. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | 모달·팝오버·드롭다운처럼 떠 있는 표면은 다시 흰색 + 그림자다. 회색 surface보다 한 단계 밝아야 하므로 bg와 같은 값을 쓰고, 분리는 shadow-md·shadow-lg가 한다. |
| text | shade-02 | 245:3518 | #222222 | Shade 02. 가져온 색 중 가장 어두운 무채색이고 Figma에서도 본문·제목 글자에 쓰인다. 흰 바탕 대비 15.9:1. |
| text-secondary | neutral-07 | 245:3518 | #717171 | Neutral 07. 보조 설명·부제목·메타 정보에 쓰는 중간 회색. 흰 바탕 대비 4.8:1로 본문용 기준(4.5:1)을 넘는다. |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Neutral 05. 못 쓰는 상태의 글자는 일부러 흐리게 보이게 하는 값이라 대비 기준에서 exempt다. |
| border | neutral-03 | 245:3518 | #DDDDDD | Neutral 03. 카드·구분선 테두리에 쓰는 기본 회색. |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Neutral 06. 입력칸 hover·focus처럼 테두리를 진하게 보여줄 때 쓰는 단계로, border보다 확실히 어둡다. |
| primary | primary-02 | 245:3518 | #FF385C | Primary 02. Airbnb 브랜드 핑크(Rausch)로, Reserve 같은 주요 버튼 색이다. |
| primary-hover | primary-01 | 245:3518 | #F6475F | Primary 01. Primary 02와 같은 계열의 짝으로 선언된 색이다. 두 값의 밝기가 거의 같아서 hover 변화가 작다는 것을 학생에게 알렸고, 학생이 Button variants를 확인하지 않은 채 이 값을 유지하기로 했다(2026-11-26 대화). |
| primary-active | accent-02 | 245:3518 | #D03660 | Accent 02. 같은 핑크 계열에서 확실히 어두운 단계라 누름(pressed) 상태를 눈에 보이게 만든다. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Figma 버튼의 라벨이 Primary 02 위에서 흰색이다. 흰색(3.5:1, 대비 경고)과 shade-02 #222222(4.5:1, 통과)를 학생에게 둘 다 알렸고, 학생이 Figma 버튼과 같은 흰색을 유지하기로 했다(2026-11-26 대화). |
| danger | error-02 | 245:3518 | #C13515 | Error 02. Figma가 오류 색으로 이름 붙인 값이다. |
| success | discounts | 245:3518 | #008A05 | Discounts. 팔레트의 유일한 초록이고, Figma에서도 할인·긍정 표시에 쓰인다. |
| warning | error-02 | 245:3518 | #C13515 | 학생 지정(2026-11-26 대화). 팔레트에 amber·orange가 없어서 Error 02를 warning에도 쓴다. danger와 같은 값이라 경고와 오류가 화면에서 구분되지 않는다는 단점을 학생에게 알렸고, 학생이 이 값을 골랐다. |
| info | link | 245:3518 | #004CC4 | Link. 팔레트의 유일한 파랑이고, Figma에서도 링크·정보 색으로 이름 붙었다. |
| surface-dark | shade-02 | 245:3518 | #222222 | Secondary 버튼 배경(238:2189)과 primary/secondary focus ring의 4px band(238:2180, 238:2237). text와 값이 같지만 역할이 배경이라 분리했다. 학생 확정(Button Q-09, 2026-11-26 대화). |
| border-dark | shade-02 | 245:3518 | #222222 | Tertiary 버튼 border 1px(238:2271)와 focus 2.5px(238:2294). text와 값이 같지만 역할이 테두리라 분리했다. 학생 확정(Button Q-09). |
| surface-disabled | neutral-03 | 245:3518 | #DDDDDD | 세 버튼 variant의 disabled·loading 배경(238:2186, 238:2195, 238:2257, 238:2168, 238:2197, 238:2259). border와 값이 같지만 역할이 배경이라 분리했다. 학생 확정(Button Q-09). |
| border-focus | neutral-04 | 245:3518 | #D3D3D3 | primary/secondary focus ring의 안쪽 2px border(238:2181, 238:2238). Neutral 04. 학생 확정(Button Q-09). |
| surface-subtle | neutral-02 | 245:3518 | #EBEBEB | Tertiary hover·pressed·focus-small 배경(238:2275, 238:2279, 238:2283). Figma 원본은 "Shade 02 - 5%" rgba(34,34,34,0.05)지만 kit import가 alpha를 잃어(#222222, --fresh 재수입으로도 동일) 정확한 값으로 생성할 수 없었다(BLOCKED_INPUT 보고 후 instructor 공유). 학생이 2026-11-29 대화에서 "Shade 02 - 5%"를 전부 neutral-02(#EBEBEB)로 바꾸라고 직접 지정했다. 흰 바탕 위 5% 검은색(≈#F4F4F4)보다 약간 어둡게 보인다는 차이를 알린 뒤의 선택이다. (student-specified) |
| text-tertiary | neutral-08 | 238:2378 | #5E5E5E | Card 세트의 3차 텍스트: 부속 정보·날짜·리뷰 수(238:2501, 238:2502, 238:2385, 238:2408, 238:2452 등). text-secondary(#717171)보다 진한 회색이고, #5E5E5E를 쓰는 기존 역할이 없어서 분리했다. Neutral 08. 학생 확정(Card Q&A, 2026-11-29 대화). |
| surface-image | neutral-06 | 238:2378 | #B0B0B0 | Card의 사진 placeholder 배경(238:2495, 238:2380, 238:2460, 238:2518). border-strong과 값이 같지만 역할이 테두리가 아니라 이미지 자리 배경이라 분리했다. Neutral 06. 학생 확정(Card Q&A, 2026-11-29 대화). |
| border-muted | neutral-07 | 238:2378 | #717171 | Reservation Card의 CHECK-IN/CHECKOUT/GUESTS 박스 1px 테두리(238:2416, 238:2417). text-secondary와 값이 같지만 역할이 테두리라 분리했다. Neutral 07. 학생 확정(Card Q&A, 2026-11-29 대화). |
| border-input | neutral-05 | 245:3518 | #C2C2C2 | Checkbox default/unchecked 상자의 1px 테두리(208:3545, Checkboxes 세트 209:1420). text-disabled(neutral-05)와 값이 같지만 역할이 테두리라 분리했다. 기존 border(#DDDDDD)·border-strong(#B0B0B0)과 다른 Figma 측정값이다. Neutral 05. 학생 확정(2026-11-30 대화: "New border token" 선택 후 "Use these roles"로 행 확정). |
| icon-callout-fill | accent-01 | 245:3518 | #F6D7DF | Callout 아이콘(Callout Icons 235:2614, Property Highlight 235:2640의 imgGroup1) 안쪽 면 fill. accent-01(#F6D7DF)을 쓰는 기존 semantic 역할이 없어서 분리했다. Accent 01. 학생 확정(Callout 계획 Q&A, 2026-11-30 대화: "Use these roles"). |
| icon-callout-line | accent-02 | 245:3518 | #D03660 | 같은 Callout 아이콘의 선 stroke. primary-active와 값이 같지만 그 역할은 버튼 누름 배경이고 이것은 아이콘 선이라 분리했다. Accent 02. 학생 확정(Callout 계획 Q&A, 2026-11-30 대화: "Use these roles"). |
| surface-danger | error-01 | 245:3518 | #FEF8F6 | Inputs 세트(208:2159) Error 변형의 Default/Hover 안쪽 상자 배경(208:2060, 208:2059, 208:2130, 208:2129). Figma 변수 Error 01. error-01(#FEF8F6)을 쓰는 기존 semantic 역할이 없고 역할이 오류 상태의 입력칸 표면이라 새로 분리했다. 학생 확정(2026-11-30 대화: "Add token" 선택 후 "Use these roles"로 행 확정). |
| surface-hero | primary-01 | 245:3518 | #F6475F | Home 검색 hero 전체 너비 단색 배경. 학생 지정(2026-12-06 대화: Gradient 01 #EB4C60이 import 불가임을 확인한 뒤 기존 Primary 01 재사용 + "New role alias" 선택). primary-hover와 값이 같지만 그 역할은 버튼 hover 상태이고 이것은 정적 표면 배경이라 분리했다. HeroBand 부품(계획 예정)이 사용 예정. (student-specified, 역할 이름·매핑은 AI 제안 확정 대기) |
| border-search-pill | neutral-04 | 459:2272 | #D3D3D3 | HeroBand(변형 459:2271)의 흰 검색 pill 1px 테두리(Navigation 안쪽 레이어 455:2252). border-focus와 값이 같지만 그 역할은 focus ring이고 이것은 정지 상태 테두리라 분리했다. Neutral 04. 학생 확정(2026-12-06 대화: "New token" 선택 후 "Use these roles"로 행 확정). |
| border-tab-selected | accent-02 | 459:2272 | #D03660 | HeroBand(변형 459:2271)의 선택된 카테고리 탭 아이콘 1.5px 테두리(Service Icon 417:7541). Figma 원본 #C72D65는 변수가 아니어서 import 불가(2026-12-06 `pnpm ds:figma` Added: none) — 학생이 accent-02 재사용을 직접 지정(원본보다 약간 밝은 빨강임을 알린 뒤의 선택). icon-callout-line·primary-active와 값이 같지만 역할이 선택 상태 테두리라 분리했다. 선택 사진 overlay rgba(241,164,164,0.2)는 학생 결정으로 생략(토큰 없음). Accent 02. (student-specified 값; 역할 이름·매핑은 2026-12-06 대화 "Use these roles"로 확정) |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.05:1 | pass |
| text-tertiary | surface-raised | 6.48:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 5.54:1 | pass |
| warning | surface | 5.18:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유 (2026-11-26 대화):
  - Q: 추천한 역할 16개를 그대로 쓸까? → A: "Change some roles" — warning, primary-hover, on-primary 세 역할만 다시 정하겠다고 선택. (AI proposal, chosen in chat)
  - Q: surface / surface-raised를 바꿀까? → A: 바꾸지 않는다. "keep the proposed surface colors" — surface neutral-01 #F7F7F7, surface-raised shade-01 #FFFFFF 유지. (chosen in chat)
  - Q: warning 색은 무엇으로 할까? → A: 먼저 "DS-Starter의 기존 warning 색 유지" → 그 값이 샘플 amber/500 #F59E0B이고 `scripts/lib/figma-merge.mjs`가 Figma를 가져올 때 `.ds/source.json`의 모든 COLOR 변수를 지우기 때문에 팔레트에 더 이상 없다는 사실을 알렸다. 학생이 "Figma에 amber를 추가한 뒤 다시 가져온다"(옵션 1)를 골랐으나 링크를 보내지 않았고, 이어서 "warning은 error-02 #C13515를 쓰고 나머지 15개 매핑은 보여준 그대로, 이미 가져온 색으로 검증·적용하라"고 최종 결정했다. danger와 값이 같아진다는 단점을 두 번 알린 뒤의 선택이다. (AI proposal, chosen in chat)
  - Q: primary·primary-hover·primary-active·on-primary를 Button variants로 검증할까? → A: Button 링크를 보내지 않았다. "나머지 15개는 보여준 그대로 승인"이므로 네 행은 초안 값을 유지하고, Figma Button variants로 검증하지 않았다는 사실을 위 트레이드오프 2번과 각 행의 근거에 적었다. (chosen in chat)
- Revision 3 질문에 대한 학생 결정 (2026-11-26 대화, Button 계획 Q-09):
  - Q: Button용 새 역할 5개(surface-dark→shade-02 #222222, border-dark→shade-02 #222222, surface-disabled→neutral-03 #DDDDDD, border-focus→neutral-04 #D3D3D3, surface-subtle→shade-02-5 rgba(34,34,34,0.05))와 기존 on-primary/text 재사용을 그대로 쓸까? → A: "Use these roles" — 표 전체 확정. 흰 disabled 라벨의 대비(~1.5:1, Figma 원본 그대로·disabled exempt)과 surface-subtle의 alpha 보존 위험도 알린 뒤의 선택이다. (AI proposal, chosen in chat)
  - Q: surface-subtle의 alpha 문제 — kit import가 "Shade 02 - 5%"의 0.05 alpha를 잃어(--fresh 재수입 동일) `--prepare`가 정확한 값을 거부(BLOCKED_INPUT). 어떻게 진행할까? → A: 먼저 "Fix the Figma variable first"를 골라 재수입했으나 alpha가 보존되지 않았고, "Show this to the instructor"를 선택했다가, 2026-11-29 대화에서 "Shade 02 - 5%"를 전부 neutral-02(#EBEBEB)로 바꾸라고 직접 지정했다. 흰 바탕 위 5% 검은색(≈#F4F4F4)보다 #EBEBEB가 약간 어둡게 보인다는 차이를 알린 뒤의 학생 지정 교체다. (student-specified, chosen in chat)
- Revision 4 질문에 대한 학생 결정 (2026-11-29 대화, Card 계획 Q&A):
  - Q: Card용 새 역할 3개(text-tertiary→neutral-08 #5E5E5E, surface-image→neutral-06 #B0B0B0, border-muted→neutral-07 #717171)를 그대로 쓸까? → A: "Use these roles" — 표 전체 확정. 세 값 모두 238:2378 Card 세트에서 측정한 정확한 Figma 값이고, 같은 값의 기존 역할과 역할(텍스트/배경/테두리)이 달라 분리했다는 근거를 알린 뒤의 선택이다. (AI proposal, chosen in chat)
- Revision 5 질문에 대한 학생 결정 (2026-11-30 대화, Checkbox 계획 준비):
  - Q: Checkbox unchecked 테두리 #C2C2C2에 어떤 토큰을 쓸까? → A: "New border token" — text-disabled 재사용 대신 새 border 역할을 추가하겠다고 선택. (chosen in chat)
  - Q: 새 역할 border-input→neutral-05 #C2C2C2 (노드 209:1420)를 그대로 쓸까? → A: "Use these roles" — 행 확정, 기존 24행은 revision 4 승인 값 유지. (AI proposal, chosen in chat)
- Revision 6 질문에 대한 학생 결정 (2026-11-30 대화, Callout 계획 Q&A):
  - Q: Callout용 추천 역할 표 — 카드 테두리 #DDDDDD→border, #222222 글자→text, "CANCELED" #C13515→danger, 회색 박스 #DDDDDD→surface-disabled, 그리고 아이콘용 새 역할 2개(icon-callout-fill→accent-01 #F6D7DF, icon-callout-line→accent-02 #D03660)를 그대로 쓸까? → A: "Use these roles" — 표 전체 확정, 새 아이콘 토큰 2개 추가 확정. icon-callout-line은 primary-active와 값이 같지만 역할(버튼 누름 vs 아이콘 선)이 달라 분리한다는 근거를 알린 뒤의 선택이다. 기존 25행은 revision 5 승인 값 유지. (AI proposal, chosen in chat)
- Revision 7 질문에 대한 학생 결정 (2026-11-30 대화, TextInput 계획 준비):
  - Q: 오류 입력칸 배경 #FEF8F6을 어떻게 처리할까? → A: "Add token" — semantic 역할 추가로 처리하겠다고 선택. (chosen in chat)
  - Q: 새 역할 surface-danger→error-01 #FEF8F6 (노드 245:3518, 근거 Inputs 세트 208:2159 Error 변형)를 그대로 쓸까? → A: "Use these roles" — 행 확정, 기존 27행은 revision 6 승인 값 유지. (AI proposal, chosen in chat)
- Revision 8 질문에 대한 학생 결정 (2026-12-05~06 대화, 웹사이트 계획 준비):
  - Q: Home hero의 #EB4C60(Gradient 01) 배경 — kit에 토큰이 없고 페이지는 색을 칠할 수 없어 불가능. 어떻게 할까? → A: 먼저 "#EB4C60 사용"과 Figma 노드 링크(416-6152)를 제시했고, `pnpm ds:figma` 실행 결과 "Figma did not send the value of Gradient 01. No token was made for it."을 알렸다. 학생이 방침을 바꿔 "기존 Primary 01 색을 전체 너비 단색 hero 배경으로 재사용"을 직접 지정했다. (student-specified, chosen in chat)
  - Q: Primary 01(#F6475F) 참조 방법 — 새 semantic 역할 alias 추가 vs 기존 --color-primary-hover 재사용(공유 역할 재목적화)? → A: "New role alias" — 새 역할 추가를 선택. (chosen in chat)
  - Q: 추천 역할 표 — surface-hero→primary-01 #F6475F (노드 245:3518) 한 행을 그대로 쓸까? → A: "Use these roles" — 행 확정, 기존 28행은 revision 7 승인 값 유지. 참고: --color-primary는 #FF385C(primary-02)이고 #F6475F가 아님을 학생에게 확인시켜 준 뒤의 선택이다. (AI proposal, chosen in chat)
- Revision 9 질문에 대한 학생 결정 (2026-12-06 대화, HeroBand 부품 계획 준비):
  - Q: 검색 pill 1px 테두리 #D3D3D3 — 같은 값의 유일한 토큰 border-focus는 focus 역할이라 재목적화 문제. 어떻게 할까? → A: "New token" — 새 semantic 역할 추가를 선택. (chosen in chat)
  - Q: 선택 탭 아이콘 테두리 #C72D65 — Figma 변수가 아니라 import 불가(`pnpm ds:figma` Added: none 확인). 어떻게 할까? → A: "Use accent-02 #D03660" — 기존 primitive 재사용을 학생이 직접 지정. Figma 원본보다 약간 밝은 빨강이라는 차이를 알린 뒤의 선택. (student-specified, chosen in chat)
  - Q: 선택 사진 overlay rgba(241,164,164,0.2) — import 불가, alpha 손실 선례(rev 3). 어떻게 할까? → A: "Leave overlay out" — overlay 생략을 선택. (chosen in chat)
  - Q: 추천 역할 표 — 새 2행(border-search-pill→neutral-04 #D3D3D3, border-tab-selected→accent-02 #D03660, 노드 459:2272)을 그대로 쓸까? → A: "Use these roles" — 두 행 확정, 기존 29행은 revision 8 승인 값 유지. (AI proposal, chosen in chat)
- 학생 답변을 모두 기록하고 표에 반영했으므로 미결 질문은 0개다.
- `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare`로 대비표와 해시를 고정한다. 이 명령은 승인하지 않는다.
- 준비 뒤 역할→색을 대화창에 짧게 요약하고 "Approve revision 3" / "Change something"으로 승인을 묻는다. 학생이 승인을 고른 뒤에만 `status: approved` 한 줄을 쓰고 `pnpm ds:apply-token-plan docs/plans/tokens.md`를 실행한다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다.
