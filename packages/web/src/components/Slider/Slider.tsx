import { forwardRef, useId, useRef, type CSSProperties, type InputHTMLAttributes, type ReactNode } from "react";
import { clamp, cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./Slider.css";

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "size"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Fires on pointer release or after keyboard adjustments — useful for seek/commit semantics. */
  onCommit?: (value: number) => void;
  label?: ReactNode;
  hideLabel?: boolean;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  /** Optional buffered position (same scale as value) painted behind the fill. */
  buffered?: number;
  tone?: "accent" | "lume";
  size?: "sm" | "md";
  containerClassName?: string;
}

type SliderVars = CSSProperties & {
  "--tl-slider-progress": string;
  "--tl-slider-buffered": string;
};

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    id,
    value,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    onChange,
    onCommit,
    label,
    hideLabel = false,
    showValue = false,
    formatValue,
    buffered,
    tone = "accent",
    size = "md",
    disabled,
    containerClassName,
    className,
    onKeyUp,
    onPointerUp,
    onBlur,
    style: inputStyle,
    "aria-label": ariaLabel,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? `tl-slider-${generatedId.replace(/:/g, "")}`;
  const initial = clamp(defaultValue ?? (Number.isFinite(min) ? min : 0), min, max);
  const [current, setCurrent] = useControllableState<number>({ value, defaultValue: initial, onChange });
  const currentRef = useRef(current);
  currentRef.current = current;
  const range = max - min || 1;
  const progress = clamp(((current - min) / range) * 100, 0, 100);
  const bufferedValue = buffered === undefined ? undefined : clamp(((buffered - min) / range) * 100, 0, 100);
  const text = formatValue ? formatValue(current) : String(Math.round(current * 100) / 100);
  const vars: SliderVars = {
    "--tl-slider-progress": `${progress}%`,
    "--tl-slider-buffered": `${bufferedValue ?? 0}%`,
  };
  const commit = () => onCommit?.(currentRef.current);

  return (
    <div className={cx("tl-slider", `tl-slider--${size}`, `tl-slider--${tone}`, className)}>
      {label || showValue ? (
        <div className={cx("tl-slider__header", !label && "tl-slider__header--value-only")}>
          {label ? (
            <label className={cx("tl-slider__label", hideLabel && "tl-visually-hidden")} htmlFor={inputId}>{label}</label>
          ) : null}
          {showValue ? <span className="tl-slider__value" aria-hidden="true">{text}</span> : null}
        </div>
      ) : null}
      <div className={cx("tl-slider__track-wrap", containerClassName)}>
        <div className="tl-slider__rail" aria-hidden="true">
          {bufferedValue !== undefined ? <span className="tl-slider__buffer" /> : null}
          <span className="tl-slider__fill" />
        </div>
        <input
          ref={ref}
          id={inputId}
          type="range"
          className="tl-slider__input"
          value={current}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          style={{ ...inputStyle, ...vars }}
          aria-label={ariaLabel ?? (hideLabel && typeof label === "string" ? label : undefined)}
          aria-valuetext={formatValue ? text : undefined}
          onChange={(event) => setCurrent(Number(event.currentTarget.value))}
          onPointerUp={(event) => {
            commit();
            onPointerUp?.(event);
          }}
          onKeyUp={(event) => {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(event.key)) commit();
            onKeyUp?.(event);
          }}
          onBlur={onBlur}
          {...rest}
        />
      </div>
    </div>
  );
});
