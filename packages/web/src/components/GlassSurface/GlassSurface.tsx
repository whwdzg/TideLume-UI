import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../../internal/cx";
import "./GlassSurface.css";

export interface GlassSurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  tone?: "neutral" | "accent" | "lume" | "danger";
  elevation?: "sm" | "md" | "lg";
  radius?: "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
  blur?: "sm" | "md" | "lg";
}

export function GlassSurface({
  as: Component = "div",
  tone = "neutral",
  elevation = "sm",
  radius = "2xl",
  blur = "md",
  className,
  ...rest
}: GlassSurfaceProps) {
  return (
    <Component
      className={cx("tl-glass", "tl-glass-surface", className)}
      data-tone={tone}
      data-elevation={elevation}
      data-radius={radius}
      data-blur={blur}
      {...rest}
    />
  );
}
