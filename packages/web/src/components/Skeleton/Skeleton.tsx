import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../internal/cx";
import "./Skeleton.css";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  shape?: "text" | "rect" | "circle" | "card";
  width?: string | number;
  height?: string | number;
  /** Renders a stack of text lines; the last line is shortened like prose. */
  lines?: number;
  /** When provided, announces loading instead of being purely decorative. */
  label?: string;
}

function px(value: string | number | undefined): string | undefined {
  return typeof value === "number" ? `${value}px` : value;
}

export function Skeleton({ shape = "text", width, height, lines = 1, label, className, style, ...rest }: SkeletonProps) {
  const baseStyle: CSSProperties = { width: px(width), height: px(height), ...style };
  if (shape === "text" && lines > 1) {
    return (
      <span
        className={cx("tl-skeleton-stack", className)}
        role={label ? "status" : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        {...rest}
      >
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className="tl-skeleton tl-skeleton--text"
            style={{ width: index === lines - 1 ? "68%" : "100%", height: px(height) }}
            aria-hidden="true"
          />
        ))}
      </span>
    );
  }
  return (
    <span
      className={cx("tl-skeleton", `tl-skeleton--${shape}`, className)}
      style={baseStyle}
      role={label ? "status" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      {...rest}
    />
  );
}
