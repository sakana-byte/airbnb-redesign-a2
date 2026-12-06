import { forwardRef, useId, useState } from "react";
import type { HTMLAttributes, MouseEvent, ReactElement, ReactNode, Ref } from "react";
import "./Tile.css";

export type TileVariant = "base" | "clickable" | "selectable" | "expandable" | "property";

export type TileProperty = "house" | "apartment" | "guesthouse" | "hotel";

/* Geometry copied as-is from the Figma "Property Type" icon set (node 234:3911,
   variants 234:3912 / 234:3914 / 234:3933 / 234:3942); monochrome currentColor is
   user-approved (plan docs/plans/components/Tile.md Q-07). Mask ids are renamed per
   icon so several tiles can render on one page. */
const PROPERTY_ICONS: Record<TileProperty, ReactElement> = {
  house: (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden focusable="false">
      <g transform="translate(0.4864 1.0016)">
        <path
          d="M17.782 0.749685L17.9634 0.919678L31.5131 14.231L30.0599 15.7091L28.1941 13.8765L28.1951 27.9269C28.1951 29.0194 27.3493 29.915 26.2765 29.9938L26.122 30H5.39108C4.29856 30 3.40298 29.1542 3.32317 28.0814L3.31799 27.9269L3.31695 13.8776L1.45324 15.7091L0 14.231L13.5352 0.933154C14.6889 -0.244364 16.5495 -0.309666 17.782 0.749685ZM15.1015 2.30865L15.0019 2.39883L5.39004 11.8407L5.39108 27.9269L10.5728 27.9259L10.5738 17.5614C10.5738 16.4689 11.4196 15.5733 12.4925 15.4935L12.6469 15.4883H18.8662C19.9587 15.4883 20.8543 16.3342 20.9341 17.407L20.9393 17.5614L20.9382 27.9259L26.122 27.9269L26.121 11.8397L16.4821 2.36981C16.1048 1.99976 15.5161 1.97696 15.1015 2.30865ZM18.8662 17.5614H12.6469L12.6459 27.9259H18.8652L18.8662 17.5614Z"
          fill="currentColor"
        />
      </g>
    </svg>
  ),
  apartment: (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" overflow="visible" aria-hidden focusable="false">
      <rect x="0.875" y="0.875" width="18.6176" height="30.25" rx="1.4453" strokeWidth="1.75" stroke="currentColor" />
      <circle cx="6.48827" cy="6.57778" r="1" fill="currentColor" />
      <circle cx="6.48827" cy="11.2323" r="1" fill="currentColor" />
      <circle cx="6.48827" cy="15.8869" r="1" fill="currentColor" />
      <circle cx="13.4867" cy="6.57778" r="1" fill="currentColor" />
      <circle cx="13.4867" cy="11.2323" r="1" fill="currentColor" />
      <circle cx="25.0434" cy="11.2323" r="1" fill="currentColor" />
      <circle cx="13.4867" cy="15.8869" r="1" fill="currentColor" />
      <circle cx="25.0434" cy="15.8729" r="1" fill="currentColor" />
      <mask id="ds-tile-apt-stroke0" fill="white">
        <path d="M5.7668 24.4807C5.7668 23.1992 6.80564 22.1604 8.0871 22.1604H12.2034C13.4849 22.1604 14.5237 23.1992 14.5237 24.4807V32H5.7668V24.4807Z" />
      </mask>
      <path
        d="M14.5237 32V24.4807C14.5237 23.1992 13.4849 22.1604 12.2034 22.1604H8.0871C6.80564 22.1604 5.7668 23.1992 5.7668 24.4807V32H14.5237Z"
        strokeWidth="3.5"
        stroke="currentColor"
        mask="url(#ds-tile-apt-stroke0)"
      />
      <path
        d="M18.8633 7.49162H29.8523C30.1727 7.49162 30.4324 7.75133 30.4324 8.0717V29.6801C30.4322 30.0003 30.1725 30.2602 29.8523 30.2602H18.5845C18.3268 31.2607 17.4184 32 16.3374 32H14.1257H14.1179L14.1257 32.0004H29.8523L30.0896 31.9877C31.1816 31.877 32.0498 31.0093 32.1609 29.9174L32.1726 29.6801V8.0717C32.1726 6.79023 31.1338 5.75139 29.8523 5.75139H18.8633V7.49162Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
    </svg>
  ),
  guesthouse: (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden focusable="false">
      <g transform="translate(0.9829 1.6364)">
        <line y1="3.85999" x2="30.0342" y2="3.85999" strokeWidth="1.75" stroke="currentColor" />
        <line x1="11.9067" y1="23.9103" x2="18.0848" y2="23.9103" strokeWidth="1.75" stroke="currentColor" />
        <line x1="10.0548" y1="27.8522" x2="19.942" y2="27.8522" strokeWidth="1.75" stroke="currentColor" />
        <line x1="26.978" y1="4.73499" x2="26.978" y2="3.82475e-08" strokeWidth="1.75" stroke="currentColor" />
        <mask id="ds-tile-gh-stroke0" fill="white">
          <path d="M2.02875 3.43488H27.853V19.7847C27.853 20.337 27.4053 20.7847 26.853 20.7847H3.02875C2.47646 20.7847 2.02875 20.337 2.02875 19.7847V3.43488Z" />
        </mask>
        <path
          d="M2.02875 3.43488H27.853V19.7847C27.853 20.337 27.4053 20.7847 26.853 20.7847H3.02875C2.47646 20.7847 2.02875 20.337 2.02875 19.7847V3.43488Z"
          strokeWidth="3.5"
          stroke="currentColor"
          mask="url(#ds-tile-gh-stroke0)"
        />
        <mask id="ds-tile-gh-stroke1" fill="white">
          <path d="M11.1277 11.0427C11.1277 10.4904 11.5755 10.0427 12.1277 10.0427H17.8826C18.4349 10.0427 18.8826 10.4904 18.8826 11.0427V20.7847H11.1277V11.0427Z" />
        </mask>
        <path
          d="M18.8826 20.7847V11.0427C18.8826 10.4904 18.4349 10.0427 17.8826 10.0427H12.1277C11.5755 10.0427 11.1277 10.4904 11.1277 11.0427V20.7847H18.8826Z"
          strokeWidth="3.5"
          stroke="currentColor"
          mask="url(#ds-tile-gh-stroke1)"
        />
        <circle cx="23.04" cy="7.92371" r="1" fill="currentColor" />
      </g>
    </svg>
  ),
  hotel: (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden focusable="false">
      <g transform="translate(2.1731 2.196)">
        <mask id="ds-tile-hotel-stroke0" fill="white">
          <path d="M10.0385 20.9663C10.0385 19.8617 10.9339 18.9663 12.0385 18.9663H15.7933C16.8979 18.9663 17.7933 19.8617 17.7933 20.9663V27.249H10.0385V20.9663Z" />
        </mask>
        <path
          d="M17.7933 27.249V20.9663C17.7933 19.8617 16.8979 18.9663 15.7933 18.9663H12.0385C10.9339 18.9663 10.0385 19.8617 10.0385 20.9663V27.249H17.7933Z"
          strokeWidth="3.5"
          stroke="currentColor"
          mask="url(#ds-tile-hotel-stroke0)"
        />
        <mask id="ds-tile-hotel-stroke1" fill="white">
          <path d="M0 1C0 0.447715 0.447715 0 1 0H26.6537C27.206 0 27.6537 0.447715 27.6537 1V26.608C27.6537 27.1603 27.206 27.608 26.6537 27.608H1C0.447716 27.608 0 27.1603 0 26.608V1Z" />
        </mask>
        <rect width="27.6537" height="27.608" rx="1" strokeWidth="3.5" stroke="currentColor" mask="url(#ds-tile-hotel-stroke1)" />
        <line x1="0.594238" y1="6.66693" x2="10.6959" y2="6.66693" strokeWidth="1.75" stroke="currentColor" />
        <line x1="16.7631" y1="6.66693" x2="26.8647" y2="6.66693" strokeWidth="1.75" stroke="currentColor" />
        <line x1="14.2129" y1="3.18027" x2="10.1013" y2="6.89182" strokeWidth="1.75" stroke="currentColor" />
        <line x1="17.334" y1="6.88161" x2="13.0712" y2="3.16618" strokeWidth="1.75" stroke="currentColor" />
        <circle cx="5.85272" cy="11.7556" r="1" fill="currentColor" />
        <circle cx="13.8676" cy="11.7556" r="1" fill="currentColor" />
        <circle cx="21.8824" cy="11.7556" r="1" fill="currentColor" />
        <circle cx="21.8824" cy="15.7512" r="1" fill="currentColor" />
        <circle cx="21.8824" cy="19.7467" r="1" fill="currentColor" />
        <circle cx="5.85272" cy="15.7512" r="1" fill="currentColor" />
        <circle cx="5.85272" cy="19.7467" r="1" fill="currentColor" />
      </g>
    </svg>
  ),
};

const PROPERTY_LABELS: Record<TileProperty, string> = {
  house: "House",
  apartment: "Apartment",
  guesthouse: "Guesthouse",
  hotel: "Hotel",
};

export interface TileProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Variant */
  variant?: TileVariant;
  /** Figma: Disabled */
  disabled?: boolean;
  /** Figma: Selected — whether a selectable tile is selected (controlled). */
  selected?: boolean;
  /** Whether a selectable tile starts out selected (uncontrolled). */
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Set this when a clickable tile goes to another page. If set, the tile is drawn as an `<a>` link. */
  href?: string;
  /** Content shown when an expandable tile is opened. */
  details?: ReactNode;
  defaultExpanded?: boolean;
  /** Figma: Property Type icon set (234:3911) — which icon a `property` tile shows. */
  property?: TileProperty;
  /** Label under the icon of a `property` tile. Defaults to the property name ("House", "Apartment", …). */
  label?: string;
  children?: ReactNode;
}

/**
 * Tile — a surface that holds content. Each variant behaves differently.
 *
 *   base        plain surface
 *   clickable   the whole tile is one link/button (`<a>` if href is set, otherwise role=button)
 *   selectable  role=checkbox — click to select; Space also toggles it
 *   expandable  a title button (aria-expanded) opens the details
 *   property    Figma "Property Type": role=checkbox like selectable (no checkmark),
 *               renders its own icon + label from `property`/`label`; `children` is not rendered
 */
export const Tile = forwardRef<HTMLElement, TileProps>(function Tile(
  { variant = "base", disabled = false, selected, defaultSelected = false, onSelectedChange, href, details, defaultExpanded = false, property = "house", label, className, children, onClick, onKeyDown, ...rest },
  ref,
) {
  const panelId = useId();
  const [innerSelected, setInnerSelected] = useState(defaultSelected);
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isSelected = selected ?? innerSelected;

  const classes = [
    "ds-tile",
    `ds-tile--${variant}`,
    disabled && "ds-tile--disabled",
    isSelected && "ds-tile--selected",
    variant === "expandable" && expanded && "ds-tile--expanded",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (variant === "clickable" && href && !disabled) {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} href={href} className={classes} data-testid="ds-tile" onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  if (variant === "clickable" || variant === "selectable" || variant === "property") {
    const isSelectable = variant === "selectable" || variant === "property";
    const activate = (e: MouseEvent<HTMLElement>) => {
      if (disabled) return;
      if (isSelectable) {
        if (selected === undefined) setInnerSelected(!isSelected);
        onSelectedChange?.(!isSelected);
      }
      onClick?.(e);
    };
    return (
      <div
        ref={ref as Ref<HTMLDivElement>}
        className={classes}
        data-testid="ds-tile"
        role={isSelectable ? "checkbox" : "button"}
        aria-checked={isSelectable ? isSelected : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onClick={activate}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          // role=button 은 Enter·Space, role=checkbox 는 Space 로 동작한다(APG).
          // 클릭과 같은 경로를 타도록 click() 을 부른다.
          if (e.key === " " || (e.key === "Enter" && variant === "clickable")) {
            e.preventDefault();
            e.currentTarget.click();
          }
        }}
        {...rest}
      >
        {variant === "selectable" ? (
          <span className="ds-tile__check" aria-hidden>
            <svg viewBox="0 0 16 16" width="12" height="12" focusable="false">
              <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        ) : null}
        {variant === "property" ? (
          <>
            <span className="ds-tile__property-icon" aria-hidden>
              {PROPERTY_ICONS[property]}
            </span>
            <span className="ds-tile__property-label">{label ?? PROPERTY_LABELS[property]}</span>
          </>
        ) : (
          children
        )}
      </div>
    );
  }

  if (variant === "expandable") {
    return (
      <div ref={ref as Ref<HTMLDivElement>} className={classes} data-testid="ds-tile" aria-disabled={disabled || undefined} {...rest}>
        <button
          type="button"
          className="ds-tile__summary"
          aria-expanded={expanded}
          aria-controls={panelId}
          disabled={disabled}
          onClick={() => setExpanded((v) => !v)}
        >
          <span className="ds-tile__title">{children}</span>
          <svg className="ds-tile__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div id={panelId} className="ds-tile__details" hidden={!expanded}>
          {details}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes} data-testid="ds-tile" aria-disabled={disabled || undefined} onClick={onClick} onKeyDown={onKeyDown} {...rest}>
      {children}
    </div>
  );
});
