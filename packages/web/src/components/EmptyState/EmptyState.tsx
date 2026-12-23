import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./EmptyState.css";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  compact?: boolean;
}

export function EmptyState({ icon, title, description, action, secondaryAction, compact = false, className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx("tl-empty-state", className)} data-compact={compact ? "true" : undefined} {...rest}>
      {icon ? <div className="tl-empty-state__icon" aria-hidden="true">{icon}</div> : null}
      <div className="tl-empty-state__title">{title}</div>
      {description ? <p className="tl-empty-state__description">{description}</p> : null}
      {action || secondaryAction ? (
        <div className="tl-empty-state__actions">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
