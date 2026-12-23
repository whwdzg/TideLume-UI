import { forwardRef, useId, useState, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import "./TextArea.css";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  showCount?: boolean;
  mono?: boolean;
  containerClassName?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  {
    id,
    label,
    description,
    error,
    showCount = false,
    mono = false,
    containerClassName,
    className,
    disabled,
    required,
    value,
    defaultValue,
    maxLength,
    rows = 4,
    onChange,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? `tl-textarea-${generatedId.replace(/:/g, "")}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const [count, setCount] = useState(() => String(value ?? defaultValue ?? "").length);
  const showCounter = showCount && maxLength !== undefined;

  return (
    <div className={cx("tl-field tl-textarea", containerClassName)}>
      {label ? (
        <label className="tl-field__label" htmlFor={inputId}>
          {label}
          {required ? <span className="tl-field__required" aria-hidden="true">*</span> : null}
        </label>
      ) : null}
      <div
        className="tl-field__control tl-textarea__control"
        data-invalid={error ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
      >
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={cx("tl-textarea__input", mono && "tl-textarea__input--mono", className)}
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
          {...rest}
        />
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
