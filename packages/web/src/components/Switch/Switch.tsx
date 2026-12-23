import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./Switch.css";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "children"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  size?: "sm" | "md";
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked,
    defaultChecked = false,
    onCheckedChange,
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
  return (
    <button
      ref={ref}
      type={type}
      role="switch"
      aria-checked={current}
      disabled={disabled}
      className={cx("tl-switch", `tl-switch--${size}`, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setCurrent(!current);
      }}
      {...rest}
    >
      <span className="tl-switch__track" aria-hidden="true">
        <span className="tl-switch__thumb" />
      </span>
      {label || description ? (
        <span className="tl-switch__copy">
          {label ? <span className="tl-switch__label">{label}</span> : null}
          {description ? <span className="tl-switch__description">{description}</span> : null}
        </span>
      ) : null}
    </button>
  );
});
