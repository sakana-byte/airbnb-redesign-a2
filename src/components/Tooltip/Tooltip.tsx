import { forwardRef, useId, useState } from "react";
import type { HTMLAttributes } from "react";
import "./Tooltip.css";

export type TooltipAlign = "top" | "bottom" | "left" | "right";
export type TooltipColor = "white" | "black";

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: State — the direction the bubble arrow points. */
  align?: TooltipAlign;
  /** Figma: Title — optional semibold heading above the body text. */
  title?: string;
  /** Figma: Color */
  color?: TooltipColor;
  /** The body text shown in the bubble. */
  label?: string;
  /** Called when the close (clear) button is clicked; the card then hides. */
  onClose?: () => void;
}

/* Figma 235:2877 Union — horizontal bubble 253×121 (Top/Bottom). */
const BUBBLE_HORIZONTAL_PATH =
  "M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z";

/* Figma 235:2951/235:2960 Union — vertical bubble 112×263 (Left/Right). */
const BUBBLE_VERTICAL_PATH =
  "M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V246.558C0 255.394 7.16345 262.558 16 262.558H96C104.837 262.558 112 255.394 112 246.558V24.5578C112 15.7212 104.837 8.55778 96 8.55778H58.6603L50.7206 0.306625Z";

/* Figma 235:2860 clear — close X 32×32. */
const CLOSE_PATH =
  "M22 11.2086L20.7914 10L16 14.7914L11.2086 10L10 11.2086L14.7914 16L10 20.7914L11.2086 22L16 17.2086L20.7914 22L22 20.7914L17.2086 16L22 11.2086Z";

/**
 * A card-style bubble with an arrow, body text, an optional title and a close button.
 *
 * Always visible; clicking the close (X) button hides the card and calls `onClose`.
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  { align = "top", title, color = "white", label, onClose, className, ...rest },
  ref,
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pathId = `ds-tooltip-bubble-${uid}`;
  const maskId = `ds-tooltip-bubble-mask-${uid}`;
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  const horizontal = align === "top" || align === "bottom";
  const classes = [
    "ds-tooltip",
    `ds-tooltip--${align}`,
    `ds-tooltip--${color}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-tooltip" {...rest}>
      <div className="ds-tooltip__shape" aria-hidden="true">
        <div className="ds-tooltip__shape-inner">
          <svg
            className="ds-tooltip__bubble"
            viewBox={horizontal ? "0 0 253 121" : "0 0 112 263"}
            preserveAspectRatio="none"
            focusable="false"
          >
            <defs>
              <path
                id={pathId}
                fillRule="evenodd"
                clipRule="evenodd"
                d={horizontal ? BUBBLE_HORIZONTAL_PATH : BUBBLE_VERTICAL_PATH}
              />
            </defs>
            <use href={`#${pathId}`} className="ds-tooltip__bubble-fill" />
            <mask id={maskId} fill="white">
              <use href={`#${pathId}`} />
            </mask>
            <use
              href={`#${pathId}`}
              mask={`url(#${maskId})`}
              className="ds-tooltip__bubble-stroke"
              fill="none"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
      <div className="ds-tooltip__content">
        {title ? <p className="ds-tooltip__title">{title}</p> : null}
        {label ? <p className="ds-tooltip__text">{label}</p> : null}
      </div>
      <button
        type="button"
        className="ds-tooltip__close"
        aria-label="Close"
        onClick={() => {
          setClosed(true);
          onClose?.();
        }}
      >
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
          <path d={CLOSE_PATH} fill="currentColor" />
        </svg>
      </button>
    </div>
  );
});
