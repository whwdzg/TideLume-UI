import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { useControllableState } from "../../internal/useControllableState";
import "./Chip.css";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "children"> {
  children: ReactNode;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  leadingIcon?: ReactNode;
  /** Renders a separate remove button after the main toggle. */
  onRemove?: () => void;
  removeLabel?: string;
  size?: "sm" | "md";
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  {
    children,
    selected,
    defaultSelected = false,
    onSelectedChange,
    leadingIcon,
    onRemove,
    removeLabel = "移除",
    size = "md",
    disabled,
    className,
    onClick,
    type = "button",
    ...rest
  },
  ref,
) {
  const [current, setCurrent] = useControllableState<boolean>({
    value: selected,
    defaultValue: defaultSelected,
    onChange: onSelectedChange,
  });
  return (
    <span className={cx("tl-chip-wrap", className)} data-selected={current ? "true" : undefined} data-size={size} data-disabled={disabled ? "true" : undefined}>
      <button
        ref={ref}
        type={type}
        className="tl-chip"
        aria-pressed={current}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setCurrent(!current);
        }}
        {...rest}
      >
        {leadingIcon ? <span className="tl-chip__icon" aria-hidden="true">{leadingIcon}</span> : null}
        <span className="tl-chip__label">{children}</span>
      </button>
      {onRemove ? (
        <button
          type="button"
          className="tl-chip__remove"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={onRemove}
        >
          <Icon name="x" size={13} />
        </button>
      ) : null}
    </span>
  );
});
