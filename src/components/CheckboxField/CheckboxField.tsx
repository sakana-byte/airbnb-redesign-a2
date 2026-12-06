import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";
import { Checkbox } from "../Checkbox";
import "./CheckboxField.css";

export interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Figma: Invalid — passed through to Checkbox */
  invalid?: boolean;
  /** Figma: Indeterminate — passed through to Checkbox */
  indeterminate?: boolean;
  /** The text next to the box. Clicking it toggles the checkbox. */
  label: string;
  /** Figma: Size=Medium (default) or Small (smaller label). */
  size?: "medium" | "small";
  /**
   * Figma: Sub Text — the smaller explanation line under the label.
   * Do not use with size="small": the Figma set has no Small + Sub Text variant
   * (documented rule, plan rev 2 Q-05 — the kit catalog cannot parse union props).
   */
  description?: string;
}

/**
 * A checkbox with a label and an optional description line (Figma: Checkboxes with labels, 209:1419).
 *
 * The box itself is the kit Checkbox part — it is rendered inside the root, never copied.
 * Hover/focus/checked visuals all come from Checkbox; this part only owns the label layout.
 */
export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(function CheckboxField(
  props,
  ref,
) {
  const {
    size = "medium",
    label,
    description,
    invalid,
    indeterminate,
    className,
    id: idProp,
    ...rest
  } = props;

  const autoId = useId();
  const id = idProp ?? autoId;
  const descriptionId = description ? `${id}-description` : undefined;

  const classes = [
    "ds-checkbox-field",
    size === "small" && "ds-checkbox-field--small",
    description && "ds-checkbox-field--with-description",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-checkbox-field">
      <Checkbox
        ref={ref}
        id={id}
        invalid={invalid}
        indeterminate={indeterminate}
        aria-describedby={descriptionId}
        {...rest}
      />
      <label className="ds-checkbox-field__text" htmlFor={id}>
        <span className="ds-checkbox-field__label">{label}</span>
        {description ? (
          <span className="ds-checkbox-field__description" id={descriptionId}>
            {description}
          </span>
        ) : null}
      </label>
    </div>
  );
});
