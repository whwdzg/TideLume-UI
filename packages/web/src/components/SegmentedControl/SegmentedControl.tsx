import { useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./SegmentedControl.css";

export interface SegmentOption<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  /** Overrides the accessible name when label is icon-only. */
  ariaLabel?: string;
}

export interface SegmentedControlProps<T extends string = string>
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  options: SegmentOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** Required: describes the choice set, e.g. "主题" or "画笔类型". */
  ariaLabel: string;
  size?: "sm" | "md";
  fullWidth?: boolean;
  ref?: Ref<HTMLDivElement>;
}

const GAP = 4; // keep in sync with --tl-component-segmented-gap (4px)

export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  ariaLabel,
  size = "md",
  fullWidth = false,
  className,
  ref,
  ...rest
}: SegmentedControlProps<T>) {
  const firstEnabled = options.find((option) => !option.disabled) ?? options[0];
  const [current, setCurrent] = useControllableState<T>({
    value,
    defaultValue: (defaultValue ?? firstEnabled?.value ?? "") as T,
    onChange,
  });
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = options.findIndex((option) => option.value === current);
  const count = options.length;

  const selectAt = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    setCurrent(option.value);
    buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (count === 0) return;
    const order = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!order.includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home" || event.key === "End") {
      let target = event.key === "Home" ? 0 : count - 1;
      for (let step = 0; step < count; step += 1) {
        const candidate = event.key === "Home" ? target + step : target - step;
        if (candidate >= 0 && candidate < count && !options[candidate].disabled) {
          selectAt(candidate);
          return;
        }
      }
      return;
    }
    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    for (let step = 1; step <= count; step += 1) {
      const candidate = (index + direction * step + count) % count;
      if (!options[candidate].disabled) {
        selectAt(candidate);
        return;
      }
    }
  };

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cx("tl-glass", "tl-segmented", `tl-segmented--${size}`, fullWidth && "tl-segmented--full", className)}
      data-count={count}
      {...rest}
    >
      <div className="tl-segmented__track">
        {count > 0 && selectedIndex >= 0 ? (
          <span
            className="tl-segmented__thumb"
            aria-hidden="true"
            style={{
              width: `calc((100% - ${GAP * (count - 1)}px) / ${count})`,
              transform: `translateX(calc(${selectedIndex * 100}% + ${selectedIndex * GAP}px))`,
            }}
          />
        ) : null}
        {options.map((option, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={option.value}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={option.ariaLabel}
              tabIndex={selected || (selectedIndex < 0 && index === options.findIndex((item) => !item.disabled)) ? 0 : -1}
              disabled={option.disabled}
              className="tl-segmented__option"
              data-selected={selected ? "true" : undefined}
              onClick={() => selectAt(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {option.icon ? <span className="tl-segmented__icon" aria-hidden="true">{option.icon}</span> : null}
              <span className="tl-segmented__label">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
