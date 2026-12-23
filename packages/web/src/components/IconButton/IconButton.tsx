import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import type { ButtonSize, ButtonVariant } from "../Button/Button";
import "./IconButton.css";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> {
  /** Required accessible name; also used by docs and optional tooltip wrappers. */
  label: string;
  icon: ReactNode;
  variant?: Exclude<ButtonVariant, "outline">;
  size?: ButtonSize;
  /** Toggle-button state. Adds aria-pressed and a selected lens treatment. */
  pressed?: boolean;
  loading?: boolean;
}

const GLASS_VARIANTS = new Set(["glass", "accent", "lume", "danger"]);

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, variant = "glass", size = "md", pressed, loading = false, disabled, className, type = "button", ...rest },
  ref,
) {
  const glass = GLASS_VARIANTS.has(variant);
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cx(
        "tl-icon-button",
        `tl-button--${variant}`,
        `tl-button--${size}`,
        glass && "tl-glass",
        "tl-icon-button--square",
        size === "xs" && "tl-icon-button--xs",
        size === "sm" && "tl-icon-button--sm",
        size === "md" && "tl-icon-button--md",
        size === "lg" && "tl-icon-button--lg",
        pressed && "tl-icon-button--pressed",
        loading && "tl-button--loading",
        className,
      )}
      {...rest}
    >
      <span className={cx("tl-icon-button__icon", loading && "tl-button__spinner")} aria-hidden="true">
        {loading ? <span className="tl-icon-button__loading" /> : icon}
      </span>
    </button>
  );
});
