import { useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./SwatchPicker.css";

export interface SwatchOption {
  value: string;
  label: string;
  color?: string;
  background?: string;
  icon?: ReactNode;
}

export interface SwatchPickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: SwatchOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Describes the palette; e.g. "画笔颜色". */
  ariaLabel: string;
  customColor?: { value?: string; onChange: (color: string) => void; label?: string };
  ref?: Ref<HTMLDivElement>;
}

export function SwatchPicker({
  options,
  value,
  defaultValue,
  onChange,
  ariaLabel,
  customColor,
  className,
  ref,
  ...rest
}: SwatchPickerProps) {
  const [current, setCurrent] = useControllableState<string | undefined>({
    value,
    defaultValue: defaultValue ?? options[0]?.value,
    onChange: onChange as ((value: string | undefined) => void) | undefined,
  });
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = options.findIndex((option) => option.value === current);
  const customSelected = Boolean(customColor && current !== undefined && !options.some((option) => option.value === current));
  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    setCurrent(option.value);
    buttonsRef.current[index]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length === 0) return;
    if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") choose(0);
    else if (event.key === "End") choose(options.length - 1);
    else {
      const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      choose((index + direction + options.length) % options.length);
    }
  };
  return (
    <div ref={ref} className={cx("tl-swatch-picker", className)} role="radiogroup" aria-label={ariaLabel} {...rest}>
      {options.map((option, index) => {
        const selected = index === selectedIndex;
        return (
          <button
            key={option.value}
            ref={(node) => {
              buttonsRef.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.label}
            title={option.label}
            tabIndex={selected || (selectedIndex < 0 && index === 0) ? 0 : -1}
            className="tl-swatch"
            data-value={option.value}
            onClick={() => choose(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span
              className="tl-swatch__color"
              style={{ background: option.background ?? option.color ?? "var(--tl-color-surface-sunken)" }}
              aria-hidden="true"
            >
              {option.icon}
            </span>
          </button>
        );
      })}
      {customColor ? (
        <label
          className={cx("tl-swatch", "tl-swatch--custom")}
          data-selected={customSelected ? "true" : undefined}
          title={customColor.label ?? "自定义颜色"}
        >
          <input
            type="color"
            className="tl-swatch__input"
            value={customColor.value ?? "#0D6776"}
            aria-label={customColor.label ?? "自定义颜色"}
            onChange={(event) => customColor.onChange(event.currentTarget.value)}
          />
        </label>
      ) : null}
    </div>
  );
}
