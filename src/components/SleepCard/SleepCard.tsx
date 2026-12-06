import "./SleepCard.css";
import { SleepAreas } from "../SleepAreas/SleepAreas";

/* SleepCard — Figma Airbnb UI Kit Tiles 페이지 "Sleep Card" 234:3666
   (계획 docs/plans/components/SleepCard.md rev1). 정적 표시 카드(Q-02): 클릭·링크·포커스 없음.
   침대 아이콘은 nested part SleepAreas(세트 234:3680)를 import해 렌더한다(§4).
   기본값은 Figma 원본 문구 "Bedroom 1" / "1 queen bed" / Queen Bed 아이콘(Q-03). */

export interface SleepCardProps {
  /** Figma 텍스트 148:2058 — 16pt Semibold 제목. */
  title?: string;
  /** Figma 텍스트 148:2057 — 14pt Regular 침대 설명. */
  beds?: string;
  /** SleepAreas 변형 선택 (인스턴스 234:3277 type=Queen Bed). */
  bedType?: "single" | "queen";
  className?: string;
}

export function SleepCard(props: SleepCardProps) {
  const title = props.title ?? "Bedroom 1";
  const beds = props.beds ?? "1 queen bed";
  const bedType = props.bedType ?? "queen";
  const classes = ["ds-sleep-card", props.className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-sleep-card">
      <span className="ds-sleep-card__icon">
        <SleepAreas type={bedType} />
      </span>
      <span className="ds-sleep-card__title">{title}</span>
      <span className="ds-sleep-card__beds">{beds}</span>
    </div>
  );
}
