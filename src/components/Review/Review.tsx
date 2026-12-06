import type { ReactNode } from "react";
import "./Review.css";

/* Review — Figma Airbnb UI Kit "Reviews" 세트 234:2300 (계획 docs/plans/components/Review.md rev1).
   정적 표시 부품(Q-02 학생 확정) — 클릭·키보드·focus·disabled 없음(Figma 시안 없음).
   아바타는 facts imgEllipse1 SVG의 기하를 그대로 복사하고 색만 --color-border로 쓴다(§7, Q-03). */

// imgEllipse1 (223:1533 type=Review에만 노출) — facts SVG 그대로: 40×40, circle r=20.
// 색은 presentation attribute가 var()를 지원하지 않아 CSS 클래스로 적용(Review.css).
function AvatarPlaceholder() {
  return (
    <svg
      aria-hidden="true"
      className="ds-review__avatar-svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle className="ds-review__avatar-fill" cx="20" cy="20" r="20" />
    </svg>
  );
}

export interface ReviewScaleItem {
  /** 행 라벨(14r). */
  label: string;
  /** 0–5 점수. 막대 채움 = value/5(§8, Q-05) · 점수 텍스트는 입력값 그대로 노출. */
  value: number;
}

export interface ReviewProps {
  /** Figma property "type" — 변형 구조/기본 카피를 선택한다. */
  type?: "review" | "review-scale";
  className?: string;
  /* review (223:1513 · 567×102) */
  /** 작성자 이름(16sb). */
  name?: string;
  /** 작성 날짜(14r, secondary). */
  date?: string;
  /** 리뷰 본문(14r). */
  children?: ReactNode;
  /* review-scale (225:1585 · 309×196) */
  /** 카테고리 점수 행 목록. */
  items?: ReviewScaleItem[];
}

export function Review({
  type = "review",
  className,
  name = "Hanna",
  date = "January 2023",
  children = "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  items = [
    { label: "Cleanliness", value: 4.8 },
    { label: "Accuracy", value: 4.8 },
    { label: "Communication", value: 4.8 },
    { label: "Location", value: 4.8 },
    { label: "Check-in", value: 4.8 },
    { label: "Value", value: 4.8 },
  ],
}: ReviewProps) {
  const classes = [
    "ds-review",
    type === "review-scale" ? "ds-review--scale" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-review">
      {type === "review" && (
        <>
          <div className="ds-review__header">
            <AvatarPlaceholder />
            <div className="ds-review__info">
              <p className="ds-review__name">{name}</p>
              <p className="ds-review__date">{date}</p>
            </div>
          </div>
          <p className="ds-review__body">{children}</p>
        </>
      )}
      {type === "review-scale" &&
        items.map((item) => (
          <div className="ds-review__row" key={item.label}>
            <p className="ds-review__label">{item.label}</p>
            <div
              className="ds-review__bar"
              role="img"
              aria-label={`${item.label}: ${item.value} out of 5`}
            >
              <span
                className="ds-review__bar-fill"
                style={{ width: `${(Math.min(Math.max(item.value, 0), 5) / 5) * 100}%` }}
              />
            </div>
            <p className="ds-review__score">{item.value}</p>
          </div>
        ))}
    </div>
  );
}
