import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { Portal } from "../../internal/Portal";
import { createLayerId, useAnchoredPosition, useDismissableLayer, type FloatingPlacement } from "../../internal/overlay";
import { useControllableState } from "../../internal/useControllableState";
import "./Select.css";

export interface SelectOption<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  /** Optional text used for typeahead when label is not a plain string. */
  textValue?: string;
}

export interface SelectProps<T extends string = string>
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  options: SelectOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  placeholder?: string;
  label?: ReactNode;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  invalid?: boolean;
  error?: ReactNode;
  description?: ReactNode;
  name?: string;
  placement?: FloatingPlacement;
}

function optionText<T extends string>(option: SelectOption<T>): string {
  if (option.textValue) return option.textValue;
  if (typeof option.label === "string" || typeof option.label === "number") return String(option.label);
  return option.value;
}

export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "请选择",
  label,
  ariaLabel,
  size = "md",
  disabled = false,
  invalid = false,
  error,
  description,
  name,
  placement = "bottom-start",
  className,
  id,
  ...rest
}: SelectProps<T>) {
  const [uncontrolled, setUncontrolled] = useState<T | undefined>(defaultValue);
  const current = value !== undefined ? value : uncontrolled;
  const [open, setOpen] = useControllableState<boolean>({ defaultValue: false });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const generatedId = useId().replace(/:/g, "");
  const triggerId = id ?? `tl-select-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;
  const errorId = error ? `${triggerId}-error` : undefined;
  const descriptionId = description ? `${triggerId}-description` : undefined;
  const selectedOption = options.find((option) => option.value === current);
  const position = useAnchoredPosition({ open, anchorRef: triggerRef, contentRef, placement, offset: 6, matchWidth: true });
  const typeahead = useRef({ text: "", at: 0 });

  const commit = (next: T) => {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };
  useDismissableLayer({
    open,
    layerId,
    contentRef,
    triggerRef,
    onDismiss: (reason) => {
      setOpen(false);
      if (reason === "escape") requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    },
  });

  const getOptionElements = (): HTMLElement[] =>
    Array.from(contentRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not(:disabled)') ?? []);
  const focusOption = (index: number) => getOptionElements()[index]?.focus({ preventScroll: true });
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      const selectedIndex = options.findIndex((option) => option.value === current && !option.disabled);
      const buttons = contentRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [];
      if (selectedIndex >= 0) {
        Array.from(buttons).find((button) => button.dataset.index === String(selectedIndex))?.focus({ preventScroll: true });
      } else {
        getOptionElements()[0]?.focus({ preventScroll: true });
      }
    }, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return;
    const items = getOptionElements();
    if (items.length === 0) return;
    const active = document.activeElement as HTMLElement | null;
    let index = active ? items.indexOf(active) : -1;
    if (index < 0) index = items.indexOf((event.target as HTMLElement).closest<HTMLElement>('[role="option"]') as HTMLElement);
    if (event.key === "Tab") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "Home") index = 0;
      else if (event.key === "End") index = items.length - 1;
      else index = (Math.max(index, -1) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items[index]?.focus({ preventScroll: true });
      return;
    }
    if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const now = Date.now();
      typeahead.current.text = now - typeahead.current.at > 500 ? event.key.toLowerCase() : typeahead.current.text + event.key.toLowerCase();
      typeahead.current.at = now;
      const match = options.findIndex((option) => !option.disabled && optionText(option).toLowerCase().startsWith(typeahead.current.text));
      if (match >= 0) {
        event.preventDefault();
        const start = Math.max(index, 0);
        let target = options.findIndex((option, i) => i >= start && !option.disabled && optionText(option).toLowerCase().startsWith(typeahead.current.text));
        if (target < 0) target = match;
        const targetIndex = items.findIndex((item) => item.dataset.index === String(target));
        if (targetIndex >= 0) items[targetIndex].focus({ preventScroll: true });
      }
    }
  };

  return (
    <div className={cx("tl-field tl-select", className)} {...rest}>
      {label ? (
        <label className="tl-field__label" htmlFor={triggerId} id={`${triggerId}-label`}>{label}</label>
      ) : null}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className={cx("tl-field__control", `tl-field__control--${size}`, "tl-select__trigger")}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel ?? (label ? undefined : placeholder)}
        aria-labelledby={label && !ariaLabel ? `${triggerId}-label ${triggerId}` : undefined}
        aria-invalid={invalid || Boolean(error) ? true : undefined}
        aria-describedby={[errorId, descriptionId].filter(Boolean).join(" ") || undefined}
        data-invalid={invalid || Boolean(error) ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        data-placeholder={selectedOption ? undefined : "true"}
        onClick={() => {
          if (!disabled) setOpen(!open);
        }}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="tl-select__value">
          {selectedOption?.icon ? <span className="tl-select__icon" aria-hidden="true">{selectedOption.icon}</span> : null}
          <span className="tl-select__value-label">{selectedOption ? selectedOption.label : placeholder}</span>
        </span>
        <span className="tl-select__chevron" aria-hidden="true"><Icon name="chevron-down" size={16} /></span>
      </button>
      {name ? <input type="hidden" name={name} value={current ?? ""} /> : null}
      {error || description ? (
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
      {open ? (
        <Portal>
          <div
            ref={contentRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel ?? (typeof label === "string" ? label : "选项列表")}
            tabIndex={-1}
            data-tl-layer={layerId}
            data-placement={position.resolvedPlacement}
            className="tl-glass tl-select__listbox"
            style={position.style}
            onKeyDown={handleListKeyDown}
          >
            {options.map((option, index) => {
              const selected = option.value === current;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  id={`${listboxId}-opt-${index}`}
                  data-index={index}
                  data-selected={selected ? "true" : undefined}
                  aria-selected={selected}
                  disabled={option.disabled}
                  tabIndex={-1}
                  className="tl-select__option"
                  onClick={() => commit(option.value)}
                >
                  {option.icon ? <span className="tl-select__icon" aria-hidden="true">{option.icon}</span> : null}
                  <span className="tl-select__option-copy">
                    <span className="tl-select__option-label">{option.label}</span>
                    {option.description ? <span className="tl-select__option-description">{option.description}</span> : null}
                  </span>
                  {selected ? <span className="tl-select__check" aria-hidden="true"><Icon name="check" size={16} /></span> : null}
                </button>
              );
            })}
          </div>
        </Portal>
      ) : null}
    </div>
  );
}
