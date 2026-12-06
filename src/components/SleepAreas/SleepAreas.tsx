import "./SleepAreas.css";

/* SleepAreas — Figma Airbnb UI Kit "SleepAreas" 세트 234:3680
   (계획 docs/plans/components/SleepCard.md rev1, nested part 234:3277).
   두 변형의 SVG 기하·stroke·mask를 facts/다운로드 원본 그대로 복사한다(§7).
   단색 #222222 아이콘 → currentColor, 색은 --color-text(§6, 승인된 monochrome). */

// imgGroup11 — Single Bed art (17×19), inner node 234:2868
function SingleBedIcon() {
  return (
    <svg aria-hidden="true" className="ds-sleep-areas__art ds-sleep-areas__art--single" width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="0.754283" y1="19" x2="0.754283" y2="12" strokeWidth="1.5" stroke="currentColor" />
      <line x1="1.72761" y1="8.1819" x2="0.727607" y2="12.1819" strokeWidth="1.5" stroke="currentColor" />
      <line x1="15.2724" y1="8.1819" x2="16.2724" y2="12.1819" strokeWidth="1.5" stroke="currentColor" />
      <line x1="16.25" y1="19" x2="16.25" y2="12" strokeWidth="1.5" stroke="currentColor" />
      <line x1="17" y1="12.75" x2="6.55671e-08" y2="12.75" strokeWidth="1.5" stroke="currentColor" />
      <line x1="17" y1="16.75" x2="6.55671e-08" y2="16.75" strokeWidth="1.5" stroke="currentColor" />
      <mask id="ds-sleep-areas-single-stroke0" fill="white">
        <path d="M1 2C1 0.89543 1.89543 0 3 0H14C15.1046 0 16 0.895431 16 2V9H1V2Z" />
      </mask>
      <path d="M16 9V2C16 0.895431 15.1046 0 14 0H3C1.89543 0 1 0.89543 1 2V9H16Z" strokeWidth="3" stroke="currentColor" mask="url(#ds-sleep-areas-single-stroke0)" />
      <mask id="ds-sleep-areas-single-stroke1" fill="white">
        <path d="M5 4.5C5 3.67157 5.67157 3 6.5 3H10.5C11.3284 3 12 3.67157 12 4.5V9H5V4.5Z" />
      </mask>
      <path d="M3.5 4.5C3.5 2.84315 4.84315 1.5 6.5 1.5H10.5C12.1569 1.5 13.5 2.84315 13.5 4.5H10.5H6.5H3.5ZM12 9H5H12ZM3.5 9V4.5C3.5 2.84315 4.84315 1.5 6.5 1.5V4.5V9H3.5ZM10.5 1.5C12.1569 1.5 13.5 2.84315 13.5 4.5V9H10.5V4.5V1.5Z" fill="currentColor" mask="url(#ds-sleep-areas-single-stroke1)" />
    </svg>
  );
}

// imgGroup15 — Queen Bed art (22.5231×17.6608), inner node 234:3265
function QueenBedIcon() {
  return (
    <svg aria-hidden="true" className="ds-sleep-areas__art ds-sleep-areas__art--queen" width="22.5231" height="17.6608" viewBox="0 0 22.5231 17.6608" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="0.75" y1="17.6597" x2="0.75" y2="10.6597" strokeWidth="1.5" stroke="currentColor" />
      <path d="M2.08358 6.79997L1.34661 6.66077L0.0234321 10.6597L0.7604 10.7989L1.49737 10.9381L2.82054 6.93918L2.08358 6.79997Z" fill="currentColor" />
      <path d="M20.4626 6.79997L21.1995 6.66077L22.5227 10.6597L21.7858 10.7989L21.0488 10.9381L19.7256 6.93918L20.4626 6.79997Z" fill="currentColor" />
      <line x1="21.7731" y1="17.6608" x2="21.7731" y2="10.6608" strokeWidth="1.5" stroke="currentColor" />
      <line x1="22.5231" y1="11.4108" x2="0.0230624" y2="11.4108" strokeWidth="1.5" stroke="currentColor" />
      <line x1="22.5231" y1="15.4108" x2="0.0230624" y2="15.4108" strokeWidth="1.5" stroke="currentColor" />
      <mask id="ds-sleep-areas-queen-stroke0" fill="white">
        <path d="M1.34661 1C1.34661 0.447715 1.79432 0 2.34661 0H20.1996C20.7519 0 21.1996 0.447715 21.1996 1V8.33316H1.34661V1Z" />
      </mask>
      <path d="M21.1996 8.33316V1C21.1996 0.447715 20.7519 0 20.1996 0H2.34661C1.79432 0 1.34661 0.447715 1.34661 1V8.33316H21.1996Z" strokeWidth="3" stroke="currentColor" mask="url(#ds-sleep-areas-queen-stroke0)" />
      <mask id="ds-sleep-areas-queen-stroke1" fill="white">
        <path d="M4.34368 3.60559C4.34368 3.05331 4.7914 2.60559 5.34368 2.60559H17.0054C17.5576 2.60559 18.0054 3.05331 18.0054 3.60559V7.66077H4.34368V3.60559Z" />
      </mask>
      <path d="M2.84368 3.60559C2.84368 2.22488 3.96297 1.10559 5.34368 1.10559H17.0054C18.3861 1.10559 19.5054 2.22488 19.5054 3.60559L16.5054 4.10559H5.84368L2.84368 3.60559ZM18.0054 7.66077H4.34368H18.0054ZM2.84368 7.66077V3.60559C2.84368 2.22488 3.96297 1.10559 5.34368 1.10559L5.84368 4.10559V7.66077H2.84368ZM17.0054 1.10559C18.3861 1.10559 19.5054 2.22488 19.5054 3.60559V7.66077H16.5054V4.10559L17.0054 1.10559Z" fill="currentColor" mask="url(#ds-sleep-areas-queen-stroke1)" />
      <line x1="11.2226" y1="7.20642" x2="11.2226" y2="3.33328" strokeWidth="1.5" stroke="currentColor" />
    </svg>
  );
}

export interface SleepAreasProps {
  /** Figma set property "type" — Single Bed / Queen Bed. */
  type?: "single" | "queen";
  className?: string;
}

export function SleepAreas(props: SleepAreasProps) {
  const type = props.type ?? "single";
  const classes = ["ds-sleep-areas", `ds-sleep-areas--${type}`, props.className].filter(Boolean).join(" ");

  return (
    <span className={classes} data-testid="ds-sleep-areas">
      {type === "single" && <SingleBedIcon />}
      {type === "queen" && <QueenBedIcon />}
    </span>
  );
}
