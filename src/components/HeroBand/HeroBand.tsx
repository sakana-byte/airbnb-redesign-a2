import { Fragment } from "react";
import "./HeroBand.css";
import { imageUrl } from "../../assets/images";

/* HeroBand — Figma Airbnb UI Kit "Search and services" 세트 459:2272, 변형 HeroBand=Default 459:2271
   (계획 docs/plans/components/HeroBand.md rev1, approved 2026-12-06). 정적 표시 밴드(Q-08): 클릭·포커스 없음.
   카테고리 사진 5장은 학생 파일 my-assets/images/typeall…typeservices.png 를 imageUrl()로 참조(Q-03),
   크롭 오프셋은 facts 측정값 그대로(§5). 선택 사진 overlay rgba(241,164,164,0.2)는 생략(Q-06).
   "Expreience" 철자는 학생 결정으로 "Experience"로 고침(Q-09). heading 40px/590은 선언된 텍스트 스타일이
   없어 spacing calc + 16pt Semibold 스타일 토큰으로 표현(Q-10). pill radius는 --radius-full(Q-12).
   SVG 구분선·검색 원은 다운로드 원본(line11 298ecb88…, group2 cdaacc7a…)을 그대로 인라인(§7, Navigation 선례).
   이 주석에는 검사기가 태그로 읽는 꺾쇠괄호 표기를 쓰지 않는다. */

export interface HeroBandField {
  /** 필드 제목 — Body Copy/12pt Semibold, --color-text */
  label: string;
  /** 필드 힌트 — Body Copy/14pt Regular, --color-text-secondary */
  hint: string;
}

export interface HeroBandProps {
  /** Figma 텍스트 455:2245 — 40px/590 흰 제목. */
  heading?: string;
  /** 탭 5개의 라벨. 기본값은 Figma 문구(철자 수정 포함, Q-09). 사진은 인덱스 순서로 고정 연결. */
  tabLabels?: string[];
  /** 검색 pill 필드 4개. 기본값은 Figma 문구(I455:2252;234:4347 등). */
  fields?: HeroBandField[];
  className?: string;
}

const DEFAULT_HEADING = "Start Your Trip with Airbnb";
const DEFAULT_TAB_LABELS = ["All", "Homes", "Hotels", "Experience", "Services"];
const DEFAULT_FIELDS: HeroBandField[] = [
  { label: "Where", hint: "Search destinations" },
  { label: "Check-in", hint: "Add dates" },
  { label: "Check-out", hint: "Add dates" },
  { label: "Who", hint: "Add guests" },
];

// 사진은 고정 5장(§8): 탭 인덱스 순서로 my-assets/images 파일에 연결.
const TAB_IMAGES = ["typeall", "typehomes", "typehotels", "typeexperiences", "typeservices"];

// line11.svg (298ecb88…) 그대로 — 25×1, stroke #D3D3D3. CSS로 90° 회전해 세로 구분선(Navigation ExpandedDivider 선례).
function PillDivider() {
  return (
    <span className="ds-hero-band__divider" aria-hidden="true">
      <svg width="25" height="1" viewBox="0 0 25 1" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <line y1="0.5" x2="25" y2="0.5" stroke="#D3D3D3" />
      </svg>
    </span>
  );
}

// group2.svg (cdaacc7a…) 그대로 — 48×48 검색 원, #FF385C + white, stroke-width 2.97222.
function SearchCircle() {
  return (
    <span className="ds-hero-band__search-button" aria-hidden="true">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="24" fill="#FF385C" />
        <circle cx="22.5" cy="22.5" r="5.98611" strokeWidth="2.97222" stroke="white" />
        <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" strokeWidth="2.97222" stroke="white" />
      </svg>
    </span>
  );
}

export function HeroBand(props: HeroBandProps) {
  const heading = props.heading ?? DEFAULT_HEADING;
  const tabLabels = TAB_IMAGES.map((_, index) => props.tabLabels?.[index] ?? DEFAULT_TAB_LABELS[index]);
  const fields = props.fields ?? DEFAULT_FIELDS;
  const classes = ["ds-hero-band", props.className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-hero-band">
      <p className="ds-hero-band__heading">{heading}</p>
      <div className="ds-hero-band__tabs">
        {TAB_IMAGES.map((image, index) => {
          const tabClasses = ["ds-hero-band__tab", index === 0 ? "ds-hero-band__tab--selected" : ""]
            .filter(Boolean)
            .join(" ");
          return (
            <div key={image} className={tabClasses}>
              <span className="ds-hero-band__tab-box">
                <span className="ds-hero-band__tab-photo">
                  <img className="ds-hero-band__tab-img" src={imageUrl(image)} alt="" />
                </span>
              </span>
              <span className="ds-hero-band__tab-label">{tabLabels[index]}</span>
            </div>
          );
        })}
      </div>
      <div className="ds-hero-band__search">
        {fields.map((field, index) => (
          <Fragment key={`${field.label}-${index}`}>
            {index > 0 && <PillDivider />}
            <div className="ds-hero-band__search-field">
              <span className="ds-hero-band__search-label">{field.label}</span>
              <span className="ds-hero-band__search-hint">{field.hint}</span>
            </div>
          </Fragment>
        ))}
        <SearchCircle />
      </div>
    </div>
  );
}
