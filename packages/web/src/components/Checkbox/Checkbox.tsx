import { forwardRef, useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { useControllableState } from "../../internal/useControllableState";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "children"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  size?: "sm" | "md";
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  {
    checked,
    defaultChecked = false,
    onCheckedChange,
    indeterminate = false,
    label,
    description,
    size = "md",
    disabled,
    className,
    type = "button",
    onClick,
    ...rest
  },
  ref,
) {
  const [current, setCurrent] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const [mixedDismissed, setMixedDismissed] = useState(false);
  useEffect(() => {
    if (indeterminate) setMixedDismissed(false);
  }, [indeterminate]);
  const showMixed = indeterminate && !mixedDismissed;
  const ariaChecked = showMixed ? ("mixed" as const) : current;
  return (
    <button
      ref={ref}
      type={type}
      role="checkbox"
      aria-checked={ariaChecked}
      disabled={disabled}
      className={cx("tl-checkbox", `tl-checkbox--${size}`, className)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        setMixedDismissed(true);
        setCurrent(showMixed ? true : !current);
      }}
      {...rest}
    >
      <span className="tl-checkbox__box" aria-hidden="true">
        {showMixed ? <Icon name="minus" size={14} /> : current ? <Icon name="check" size={14} /> : null}
      </span>
      {label || description ? (
        <span className="tl-checkbox__copy">
          {label ? <span className="tl-checkbox__label">{label}</span> : null}
          {description ? <span className="tl-checkbox__description">{description}</span> : null}
        </span>
      ) : null}
    </button>
  );
});
