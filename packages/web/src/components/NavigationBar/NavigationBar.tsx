import { useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./NavigationBar.css";

export interface NavigationItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
}

export interface NavigationBarProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: NavigationItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel: string;
  fullWidth?: boolean;
}

export function NavigationBar({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel,
  fullWidth = false,
  className,
  ...rest
}: NavigationBarProps) {
  const initial = defaultValue ?? items.find((item) => !item.disabled)?.value ?? "";
  const [current, setCurrent] = useControllableState<string>({ value, defaultValue: initial, onChange: onValueChange });
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (from: number, direction: 1 | -1) => {
    if (items.length === 0) return;
    for (let step = 1; step <= items.length; step += 1) {
      const index = (from + direction * step + items.length) % items.length;
      if (!items[index].disabled) {
        setCurrent(items[index].value);
        buttons.current[index]?.focus();
        return;
      }
    }
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(index, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(index, -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const ordered = event.key === "Home" ? items : [...items].reverse();
      const target = ordered.find((item) => !item.disabled);
      if (target) {
        setCurrent(target.value);
        buttons.current[items.indexOf(target)]?.focus();
      }
    }
  };
  return (
    <nav
      aria-label={ariaLabel}
      className={cx("tl-glass tl-navigation-bar", fullWidth && "tl-navigation-bar--full", className)}
      {...rest}
    >
      {items.map((item, index) => {
        const selected = item.value === current;
        return (
          <button
            key={item.value}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            className="tl-navigation-bar__item"
            aria-current={selected ? "page" : undefined}
            aria-label={typeof item.label === "string" ? item.label : undefined}
            disabled={item.disabled}
            tabIndex={selected ? 0 : -1}
            onClick={() => setCurrent(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span className="tl-navigation-bar__icon" aria-hidden="true">
              {item.icon}
              {item.badge ? <span className="tl-navigation-bar__badge">{item.badge}</span> : null}
            </span>
            <span className="tl-navigation-bar__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
