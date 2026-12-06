import { forwardRef } from "react";
import type { ReactNode } from "react";
import "./Icon.css";

export type IconName = "add" | "close" | "search" | "earth" | "menu" | "profile" | "redirect";
export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";

export interface IconProps {
  /** One name from a fixed list of icons whose source has been checked. */
  name: IconName;
  /** Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size. */
  size?: IconSize;
  /** With inherit, the icon follows the parent's semantic color. */
  tone?: IconTone;
  /** Decorative icons are hidden from screen readers; meaningful mode (false) requires a label. */
  decorative?: boolean;
  /** The accessible name in meaningful mode. Do not provide it in decorative mode. */
  label?: string;
}

/**
 * Original sources for the approved spec Icon revision 3. Each entry keeps its own viewBox and geometry.
 * add: src/components/IconButton/IconButton.stories.tsx (0 0 16 16)
 * close: src/components/Modal/Modal.tsx (0 0 16 16)
 * search: src/components/Search/Search.tsx (0 0 16 16)
 * earth: my-assets/icons/earth.svg (0 0 18 18)
 * menu: my-assets/icons/menu.svg (0 0 14 10 — non-square, ratio preserved)
 * profile: my-assets/icons/typeprofile.svg (0 0 24 24)
 * redirect: my-assets/icons/typeredirect.svg (0 0 24 24)
 * The student exports' fixed #222222 stroke becomes currentColor; every other value is unchanged.
 */
const glyphs: Record<IconName, { viewBox: string; node: ReactNode }> = {
  add: {
    viewBox: "0 0 16 16",
    node: <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" />,
  },
  close: {
    viewBox: "0 0 16 16",
    node: <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />,
  },
  search: {
    viewBox: "0 0 16 16",
    node: <>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </>,
  },
  earth: {
    viewBox: "0 0 18 18",
    node: <>
      <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth={1.5} fill="none" />
    </>,
  },
  menu: {
    viewBox: "0 0 14 10",
    node: <>
      <line x1="6.55671e-08" y1="0.75" x2="14" y2="0.750001" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <line x1="6.55671e-08" y1="4.75" x2="14" y2="4.75" stroke="currentColor" strokeWidth={1.5} fill="none" />
      <line x1="6.55671e-08" y1="8.75" x2="14" y2="8.75" stroke="currentColor" strokeWidth={1.5} fill="none" />
    </>,
  },
  profile: {
    viewBox: "0 0 24 24",
    node: <>
      <path
        d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
        stroke="currentColor"
        strokeWidth={1.5}
        fill="none"
      />
      <path
        d="M19.8451 19.215C18.6601 17.1075 16.6501 15.54 14.2501 14.9175V14.3775C15.5926 13.5975 16.5001 12.1575 16.5001 10.5C16.5001 8.0175 14.4826 6 12.0001 6C9.51756 6 7.50006 8.0175 7.50006 10.5C7.50006 12.165 8.40756 13.605 9.75006 14.3775V14.9175C7.38006 15.5325 5.37756 17.07 4.18506 19.1475"
        stroke="currentColor"
        strokeWidth={1.5}
        fill="none"
      />
    </>,
  },
  redirect: {
    viewBox: "0 0 24 24",
    node: (
      <path
        d="M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21"
        stroke="currentColor"
        strokeWidth={1.5}
        fill="none"
      />
    ),
  },
};

/** A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", tone = "inherit", decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`Icon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("Icon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("Icon: meaningful mode needs a non-empty label.");
  }

  return (
    <svg
      ref={ref}
      className={`ds-icon ds-icon--${size} ds-icon--${tone}`}
      data-testid="ds-icon"
      viewBox={glyphs[name].viewBox}
      fill="currentColor"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyphs[name].node}
    </svg>
  );
});
