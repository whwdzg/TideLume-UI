import type { HTMLAttributes } from "react";
import { cx } from "../../internal/cx";
import "./Spinner.css";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "xs" | "sm" | "md" | "lg";
  /** Empty string makes the spinner decorative (aria-hidden) inside a labelled control. */
  label?: string;
}

export function Spinner({ size = "md", label = "加载中", className, ...rest }: SpinnerProps) {
  return (
    <span
      className={cx("tl-spinner", `tl-spinner--${size}`, className)}
      role={label ? "status" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <span className="tl-spinner__ring" aria-hidden="true" />
    </span>
  );
}
