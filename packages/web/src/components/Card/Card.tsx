import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./Card.css";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  as?: ElementType;
  variant?: "solid" | "glass" | "outline";
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  media?: ReactNode;
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
}

export function Card({
  as: Component = "div",
  variant = "solid",
  interactive = false,
  padding = "md",
  media,
  eyebrow,
  title,
  description,
  actions,
  footer,
  children,
  className,
  ...rest
}: CardProps) {
  const hasContent = eyebrow || title || description || actions || footer || children;
  return (
    <Component
      className={cx("tl-card", variant === "glass" && "tl-glass", interactive && "tl-card--interactive", className)}
      data-variant={variant}
      data-padding={padding}
      {...rest}
    >
      {media ? <div className="tl-card__media">{media}</div> : null}
      {hasContent ? (
        <div className="tl-card__content">
          {eyebrow || title || description || children ? (
            <div className="tl-card__main">
              {eyebrow ? <div className="tl-card__eyebrow">{eyebrow}</div> : null}
              {title ? <div className="tl-card__title">{title}</div> : null}
              {description ? <p className="tl-card__description">{description}</p> : null}
              {children}
            </div>
          ) : null}
          {actions || footer ? (
            <div className="tl-card__footer">
              {footer ? <div className="tl-card__footer-note">{footer}</div> : null}
              {actions ? <div className="tl-card__actions">{actions}</div> : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </Component>
  );
}
