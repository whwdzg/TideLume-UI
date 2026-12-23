import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import "./Button.css";

export type ButtonVariant = "accent" | "glass" | "lume" | "subtle" | "outline" | "danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
}

const GLASS_VARIANTS = new Set<ButtonVariant>(["accent", "glass", "lume", "danger"]);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "glass",
    size = "md",
    loading = false,
    loadingLabel = "正在处理",
    leadingIcon,
    trailingIcon,
    fullWidth = false,
    disabled,
    className,
    children,
    type = "button",
    ...rest
  },
  ref,
) {
  const glass = GLASS_VARIANTS.has(variant);
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "tl-button",
        `tl-button--${variant}`,
        `tl-button--${size}`,
        glass && "tl-glass",
        loading && "tl-button--loading",
        fullWidth && "tl-button--full",
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="tl-button__icon tl-button__spinner" aria-hidden="true">
          <Icon name="loader" size={18} />
        </span>
      ) : leadingIcon ? (
        <span className="tl-button__icon" aria-hidden="true">{leadingIcon}</span>
      ) : null}
      <span className="tl-button__label">{children}</span>
      {loading && loadingLabel ? <span className="tl-visually-hidden">{loadingLabel}</span> : null}
      {trailingIcon ? (
        <span className="tl-button__icon tl-button__icon--trailing" aria-hidden="true">{trailingIcon}</span>
      ) : null}
    </button>
  );
});
