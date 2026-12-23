import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import "./TextField.css";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  leadingIcon?: ReactNode;
  trailingSlot?: ReactNode;
  size?: "sm" | "md";
  showCount?: boolean;
  containerClassName?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    id,
    label,
    description,
    error,
    leadingIcon,
    trailingSlot,
    size = "md",
    showCount = false,
    containerClassName,
    className,
    disabled,
    required,
    value,
    defaultValue,
    maxLength,
    onChange,
    onInput,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? `tl-field-${generatedId.replace(/:/g, "")}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const [count, setCount] = useState(() => String(value ?? defaultValue ?? "").length);
  const showCounter = showCount && maxLength !== undefined;

  return (
    <div className={cx("tl-field tl-text-field", containerClassName)}>
      {label ? (
        <label className="tl-field__label" htmlFor={inputId}>
          {label}
          {required ? <span className="tl-field__required" aria-hidden="true">*</span> : null}
        </label>
      ) : null}
      <div
        className={cx("tl-field__control", `tl-field__control--${size}`)}
        data-invalid={error ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
      >
        {leadingIcon ? <span className="tl-field__leading" aria-hidden="true">{leadingIcon}</span> : null}
        <input
          ref={ref}
          id={inputId}
          className={cx("tl-field__input", className)}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => {
            setCount(event.currentTarget.value.length);
            onChange?.(event);
          }}
          onInput={onInput}
          {...rest}
        />
        {trailingSlot ? <span className="tl-field__trailing">{trailingSlot}</span> : null}
      </div>
      {description || error || showCounter ? (
        <div className="tl-field__meta">
          <span>
            {error ? (
              <span className="tl-field__error" id={errorId} role="alert">
                <Icon name="alert-circle" size={14} />
                {error}
              </span>
            ) : description ? (
              <span className="tl-field__description" id={descriptionId}>{description}</span>
            ) : null}
          </span>
          {showCounter ? (
            <span className={cx("tl-field__count", count > (maxLength ?? Infinity) && "tl-field__count--over")} aria-hidden="true">
              {count}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
