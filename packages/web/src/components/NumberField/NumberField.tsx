import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { clamp, cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { useControllableState } from "../../internal/useControllableState";
import "./NumberField.css";

export interface NumberFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "size"> {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Decimal places applied when a value is committed (blur / Enter / stepper). */
  precision?: number;
  suffix?: ReactNode;
  showSteppers?: boolean;
  containerClassName?: string;
}

function decimalsOf(step: number): number {
  if (!Number.isFinite(step)) return 0;
  const text = String(step);
  if (text.includes("e-")) return Number(text.split("e-")[1]) || 0;
  const dot = text.indexOf(".");
  return dot < 0 ? 0 : Math.min(6, text.length - dot - 1);
}

function roundTo(value: number, precision: number): number {
  const factor = 10 ** precision;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField(
  {
    id,
    label,
    description,
    error,
    value,
    defaultValue,
    onChange,
    min = Number.NEGATIVE_INFINITY,
    max = Number.POSITIVE_INFINITY,
    step = 1,
    precision: precisionProp,
    suffix,
    showSteppers = true,
    disabled,
    required,
    containerClassName,
    className,
    onBlur,
    onFocus,
    onKeyDown,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  forwardedRef,
) {
  const generatedId = useId();
  const inputId = id ?? `tl-number-${generatedId.replace(/:/g, "")}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const precision = Math.max(0, precisionProp ?? decimalsOf(step));
  const [current, setCurrent] = useControllableState<number>({
    value,
    defaultValue: defaultValue ?? (Number.isFinite(min) ? min : 0),
    onChange,
  });
  const format = (n: number) => (precision > 0 ? n.toFixed(precision) : String(roundTo(n, 0)));
  const [draft, setDraft] = useState(() => format(current));
  const [focused, setFocused] = useState(false);
  const currentRef = useRef(current);
  currentRef.current = current;
  const localInputRef = useRef<HTMLInputElement | null>(null);
  const setInputRef = (node: HTMLInputElement | null) => {
    localInputRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!focused) setDraft(format(current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, focused, precision]);

  const normalize = (raw: number) => roundTo(clamp(raw, min, max), precision);
  const commit = (rawDraft: string) => {
    const normalizedDraft = rawDraft.trim().replace(",", ".");
    if (normalizedDraft === "") {
      setDraft(format(currentRef.current));
      return;
    }
    const parsed = Number(normalizedDraft);
    if (!Number.isFinite(parsed)) {
      setDraft(format(currentRef.current));
      return;
    }
    const next = normalize(parsed);
    setDraft(format(next));
    setCurrent(next);
  };
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.currentTarget.value;
    setDraft(raw);
    const parsed = Number(raw.trim().replace(",", "."));
    if (raw.trim() !== "" && Number.isFinite(parsed) && parsed >= min && parsed <= max) {
      setCurrent(parsed);
    }
  };
  const nudge = (direction: -1 | 1) => {
    if (disabled) return;
    const parsed = Number(draft.trim().replace(",", "."));
    const base = Number.isFinite(parsed) ? parsed : currentRef.current;
    const next = normalize(base + direction * step);
    setDraft(format(next));
    setCurrent(next);
    localInputRef.current?.focus();
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "Enter") {
      event.preventDefault();
      commit(event.currentTarget.value);
      event.currentTarget.blur();
    } else if (event.key === "Escape") {
      setDraft(format(currentRef.current));
      event.currentTarget.blur();
    } else if (event.key === "ArrowUp" && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      nudge(1);
    } else if (event.key === "ArrowDown" && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      nudge(-1);
    }
  };

  return (
    <div className={cx("tl-field tl-number-field", containerClassName)}>
      {label ? (
        <label className="tl-field__label" htmlFor={inputId}>
          {label}
          {required ? <span className="tl-field__required" aria-hidden="true">*</span> : null}
        </label>
      ) : null}
      <div
        className="tl-field__control tl-field__control--md tl-number-field__control"
        data-invalid={error ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
      >
        <input
          ref={setInputRef}
          id={inputId}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={cx("tl-field__input tl-number-field__input", className)}
          value={draft}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            commit(event.currentTarget.value);
            setFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
        {suffix ? <span className="tl-number-field__suffix">{suffix}</span> : null}
        {showSteppers ? (
          <span className="tl-number-field__steppers">
            <button
              type="button"
              className="tl-number-field__step"
              aria-label="减少数值"
              tabIndex={-1}
              disabled={disabled || current <= min}
              onClick={() => nudge(-1)}
            >
              <Icon name="minus" size={12} />
            </button>
            <button
              type="button"
              className="tl-number-field__step"
              aria-label="增加数值"
              tabIndex={-1}
              disabled={disabled || current >= max}
              onClick={() => nudge(1)}
            >
              <Icon name="plus" size={12} />
            </button>
          </span>
        ) : null}
      </div>
      {description || error ? (
        <div className="tl-field__meta">
          {error ? (
            <span className="tl-field__error" id={errorId} role="alert">
              <Icon name="alert-circle" size={14} />
              {error}
            </span>
          ) : (
            <span className="tl-field__description" id={descriptionId}>{description}</span>
          )}
        </div>
      ) : null}
    </div>
  );
});
