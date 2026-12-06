import "./Callout.css";

/* Callout — Figma Airbnb UI Kit "Callouts" 세트 235:2641 (계획 docs/plans/components/Callout.md rev1).
   정적 정보 카드(Q-02 학생 확정) — 링크·버튼·콜백·focus 시각 없음(Figma 시안 없음).
   아이콘은 facts imgGroup1 SVG의 기하를 그대로 복사하고, 색 두 개만 tokens.md rev6 토큰으로 쓴다(§7). */

// imgGroup1 (Callout Icons 235:2614 · Property Highlight 235:2640에만 노출) — facts SVG 그대로.
// 색은 presentation attribute가 var()를 지원하지 않아 CSS 클래스로 적용(Callout.css).
function RareFindIcon() {
  return (
    <svg
      aria-hidden="true"
      className="ds-callout__icon-svg"
      width="30.8792"
      height="30.3859"
      viewBox="0 0 30.8792 30.3859"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="ds-callout__icon-fill"
        d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z"
      />
      <mask id="ds-callout-stroke0" fill="white">
        <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z" />
      </mask>
      <path
        className="ds-callout__icon-line"
        d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z"
        strokeWidth="2.38321"
        mask="url(#ds-callout-stroke0)"
      />
      <path
        className="ds-callout__icon-line"
        d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13"
        strokeWidth="1.1916"
      />
      <path
        className="ds-callout__icon-line"
        d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981"
        strokeWidth="1.1916"
      />
    </svg>
  );
}

export interface CalloutProps {
  /** Figma property "Property 1" — 변형 구조/기본 카피를 선택한다. */
  variant?: "property-highlight" | "cancelation";
  className?: string;
  /* property-highlight (235:2640 · 349×86) */
  /** 본문 앞 semibold 강조 구절. */
  emphasis?: string;
  /** 강조 뒤 regular 본문. */
  text?: string;
  /* cancelation (235:2639 · 361×165) */
  /** 상단 제목(18sb). */
  title?: string;
  /** 상태 라벨(12px/590, danger 색). */
  status?: string;
  /** 숙소명(16sb). */
  name?: string;
  /** 예약 코드 행(12r). */
  code?: string;
}

export function Callout({
  variant = "property-highlight",
  className,
  emphasis = "This is a rare find.",
  text = "Hope’s place on Airbnb is usually fully booked.",
  title = "Your reservation",
  status = "CANCELED",
  name = "tiny house, tiny farm",
  code = "Reservation code: XMPQKAPZ6D",
}: CalloutProps) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-callout">
      {variant === "property-highlight" && (
        <>
          <p className="ds-callout__text">
            <span className="ds-callout__t16sb">{emphasis}</span>{" "}
            <span className="ds-callout__t16r">{text}</span>
          </p>
          <span className="ds-callout__icon">
            <RareFindIcon />
          </span>
        </>
      )}
      {variant === "cancelation" && (
        <div className="ds-callout__body">
          <p className="ds-callout__title ds-callout__t18sb">{title}</p>
          <div className="ds-callout__row">
            <div className="ds-callout__image" />
            <div className="ds-callout__details">
              <p className="ds-callout__status">{status}</p>
              <div className="ds-callout__meta">
                <p className="ds-callout__name ds-callout__t16sb">{name}</p>
                <p className="ds-callout__code ds-callout__t12r">{code}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
