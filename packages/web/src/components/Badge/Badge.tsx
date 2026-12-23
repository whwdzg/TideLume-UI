import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./Badge.css";

export type BadgeTone = "neutral" | "accent" | "lume" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: "soft" | "solid" | "outline";
  size?: "sm" | "md";
  dot?: boolean;
  leadingIcon?: ReactNode;
}

export function Badge({
  tone = "neutral",
  variant = "soft",
  size = "md",
  dot = false,
  leadingIcon,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cx("tl-badge", `tl-badge--${size}`, className)}
      data-tone={tone}
      data-variant={variant}
      {...rest}
    >
      {dot ? <span className="tl-badge__dot" aria-hidden="true" /> : null}
      {leadingIcon ? <span className="tl-badge__icon" aria-hidden="true">{leadingIcon}</span> : null}
      {children}
    </span>
  );
}
