import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";

export type TextInputSize = "sm" | "md" | "lg";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Figma에는 사이즈 변형이 없다. sm/lg는 기존 상대 높이를 유지한다(계획 §8). */
  size?: TextInputSize;
  /** Figma: Status=Error */
  invalid?: boolean;
  helperText?: string;
  /** invalid일 때 helperText 대신 렌더되는 오류 행(Figma "Error message", 208:2060). */
  errorMessage?: string;
  label?: string;
  /** 상자 안 오른쪽 16×16 trailing 슬롯(Figma Icon=on). */
  icon?: ReactNode;
  children?: ReactNode;
}

/* Figma 오류 아이콘 — Inputs 세트 208:2159, 노드 208:1675 "Vector"의 원본 geometry.
   단색(#C13515 = --color-danger)이라 currentColor로 토큰 연결(계획 §6·§7). */
function ErrorIcon() {
  return (
    <svg
      className="ds-textinput__error-icon"
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 0C3.58011 0 0 3.58003 0 8C0 12.42 3.58003 16 8 16C12.42 16 16 12.4197 16 8C16 3.58035 12.42 0 8 0ZM7.1161 4.0663H8.8839V9.0165H7.1161V4.0663ZM8 11.9337C7.5138 11.9337 7.1161 11.536 7.1161 11.0498C7.1161 10.5636 7.51382 10.1659 8 10.1659C8.48618 10.1659 8.8839 10.5636 8.8839 11.0498C8.8839 11.536 8.48618 11.9337 8 11.9337Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Single-line text input — Figma "Inputs" 세트(208:2159) 기준.
 *
 * 라벨은 테두리 상자 안쪽 상단에 있고, 상자가 1px(--color-border-strong) 테두리를 그린다.
 * 포커스 시각은 상자 테두리가 2px --color-border-dark로 바뀌는 것 자체다(별도 ring 없음).
 * Hover에는 시각 변화가 없다(Figma 사실). Filled는 "포커스 + 값 입력"으로 매핑되고
 * Figma의 가짜 caret(imgLine2)은 구현하지 않는다(native caret 사용).
 *
 * The ref points to the `<input>`, so form libraries (register) and focus() work as they are.
 * `className` goes on the outer wrapper, which also holds the helper/error text.
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    size = "md",
    invalid = false,
    helperText,
    errorMessage,
    label,
    icon,
    className,
    children,
    id: idProp,
    "aria-describedby": describedBy,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const showError = invalid && !!errorMessage;
  const noteId = showError || helperText ? helpId : null;
  const classes = ["ds-textinput", `ds-textinput--${size}`, className].filter(Boolean).join(" ");
  const boxClasses = ["ds-textinput__box", label ? null : "ds-textinput__box--bare"]
    .filter(Boolean)
    .join(" ");
  const described = [describedBy, noteId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textinput">
      <div className={boxClasses}>
        {label ? (
          <label className="ds-textinput__label" htmlFor={id}>
            {label}
          </label>
        ) : null}
        <div className="ds-textinput__row">
          <input
            ref={ref}
            id={id}
            className="ds-textinput__field"
            aria-invalid={invalid || undefined}
            aria-describedby={described}
            {...rest}
          />
          {icon ? (
            <span className="ds-textinput__icon" aria-hidden="true">
              {icon}
            </span>
          ) : null}
        </div>
      </div>
      {showError ? (
        <span id={helpId} className="ds-textinput__error">
          <ErrorIcon />
          <span className="ds-textinput__error-text">{errorMessage}</span>
        </span>
      ) : helperText ? (
        <span id={helpId} className="ds-textinput__help">
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
