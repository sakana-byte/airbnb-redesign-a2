import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, FocusEvent, KeyboardEvent, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size — l = Full Width spec, s = Small spec (Button plan rev2 Q-05) */
  size?: ButtonSize;
  /** Figma: Has icon — secondary에서 camera 아이콘(16×16)을 라벨 앞에 표시 */
  hasIcon?: boolean;
  /** Figma: State=Loading — 라벨 대신 3-dot SVG, native disabled + aria-busy (Q-06) */
  isLoading?: boolean;
  children?: ReactNode;
}

// Figma 238:2204 "Camera alt" — facts SVG 기하 그대로, 단색 white → currentColor (Q-09)
function CameraIcon() {
  return (
    <svg
      className="ds-button__icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g clipPath="url(#ds-button-camera-clip)">
        <path
          d="M8 10.1333C9.17821 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 9.17821 5.86667 8 5.86667C6.82179 5.86667 5.86667 6.82179 5.86667 8C5.86667 9.17821 6.82179 10.1333 8 10.1333Z"
          fill="currentColor"
        />
        <path
          d="M6 1.33333L4.78 2.66667H2.66667C1.93333 2.66667 1.33333 3.26667 1.33333 4V12C1.33333 12.7333 1.93333 13.3333 2.66667 13.3333H13.3333C14.0667 13.3333 14.6667 12.7333 14.6667 12V4C14.6667 3.26667 14.0667 2.66667 13.3333 2.66667H11.22L10 1.33333H6ZM8 11.3333C6.16 11.3333 4.66667 9.84 4.66667 8C4.66667 6.16 6.16 4.66667 8 4.66667C9.84 4.66667 11.3333 6.16 11.3333 8C11.3333 9.84 9.84 11.3333 8 11.3333Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="ds-button-camera-clip">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

// Figma "ellipses" — 2색 asset(white/#EBEBEB), fill 원본 보존 (계획 §7)
// 36×8: 238:2170 외 · 36×12 viewBox variant: 238:2265 (tertiary Loading Small)
function LoadingDots({ tall }: { tall?: boolean }) {
  return (
    <svg
      className="ds-button__dots"
      width="36"
      height={tall ? 12 : 8}
      viewBox={tall ? "0 0 36 12" : "0 0 36 8"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="4" cy="4" r="4" fill="#EBEBEB" />
      <circle cx="18" cy="4" r="4" fill="white" />
      <circle cx="32" cy="4" r="4" fill="white" />
    </svg>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "m",
    hasIcon = false,
    isLoading = false,
    className,
    children,
    type = "button",
    disabled,
    onKeyDown,
    onKeyUp,
    onBlur,
    ...rest
  },
  ref,
) {
  // Enter는 keydown 즉시 click을 발화하고 브라우저가 :active를 적용하지 않으므로,
  // Enter/Space를 누르는 동안 pressed 시각을 내부 클래스로 미러링한다 (계획 rev3 Q-12).
  const [pressed, setPressed] = useState(false);
  const pressable = !disabled && !isLoading;
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (pressable && (e.key === "Enter" || e.key === " ")) setPressed(true);
    onKeyDown?.(e);
  };
  const handleKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    setPressed(false);
    onKeyUp?.(e);
  };
  const handleBlur = (e: FocusEvent<HTMLButtonElement>) => {
    setPressed(false);
    onBlur?.(e);
  };

  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    isLoading && "ds-button--loading",
    pressed && "ds-button--pressed",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Figma 사실: camera는 secondary Icon=On 셀에만 존재, disabled(238:2221)·loading(238:2247)에서는 숨김
  const showIcon = hasIcon && variant === "secondary" && !isLoading && !disabled;

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      {...rest}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={handleBlur}
    >
      {isLoading ? (
        <LoadingDots tall={variant === "tertiary" && size === "s"} />
      ) : (
        <>
          {showIcon && <CameraIcon />}
          {children}
        </>
      )}
    </button>
  );
});
