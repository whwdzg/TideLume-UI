import { forwardRef, useState, type ChangeEvent } from "react";
import { Icon } from "../../internal/Icon";
import { TextField, type TextFieldProps } from "../TextField/TextField";
import { cx } from "../../internal/cx";
import "./SearchField.css";

export interface SearchFieldProps extends Omit<TextFieldProps, "type" | "leadingIcon" | "trailingSlot" | "onChange"> {
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  clearLabel?: string;
  trailingSlot?: TextFieldProps["trailingSlot"];
}

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { value, defaultValue, onChange, onValueChange, onClear, clearLabel = "清除搜索", trailingSlot, containerClassName, ...rest },
  ref,
) {
  const controlled = value !== undefined;
  const [local, setLocal] = useState(() => String(defaultValue ?? ""));
  const current = controlled ? String(value ?? "") : local;
  return (
    <TextField
      ref={ref}
      {...rest}
      type="search"
      value={current}
      leadingIcon={<Icon name="search" size={18} />}
      containerClassName={cx("tl-search-field", containerClassName)}
      trailingSlot={
        current ? (
          <button
            type="button"
            className="tl-field__clear"
            aria-label={clearLabel}
            onClick={() => {
              if (!controlled) setLocal("");
              onValueChange?.("");
              onClear?.();
            }}
          >
            <Icon name="x" />
          </button>
        ) : (
          trailingSlot
        )
      }
      onChange={(event) => {
        if (!controlled) setLocal(event.currentTarget.value);
        onChange?.(event);
        onValueChange?.(event.currentTarget.value);
      }}
    />
  );
});
