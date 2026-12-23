import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon, type IconName } from "../../internal/Icon";
import "./Alert.css";

export type AlertTone = "info" | "success" | "warning" | "danger";
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}
const TONE_ICON: Record<AlertTone, IconName> = {
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  danger: "alert-circle",
};

export function Alert({
  tone = "info",
  title,
  children,
  action,
  onDismiss,
  dismissLabel = "关闭提示",
  className,
  role,
  ...rest
}: AlertProps) {
  return (
    <div
      className={cx("tl-alert", className)}
      data-tone={tone}
      role={role ?? (tone === "danger" || tone === "warning" ? "alert" : "status")}
      {...rest}
    >
      <span className="tl-alert__icon" aria-hidden="true"><Icon name={TONE_ICON[tone]} size={18} /></span>
      <div className="tl-alert__copy">
        {title ? <div className="tl-alert__title">{title}</div> : null}
        {children ? <div className="tl-alert__description">{children}</div> : null}
      </div>
      {action ? <div className="tl-alert__action">{action}</div> : null}
      {onDismiss ? (
        <button type="button" className="tl-alert__dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <Icon name="x" size={16} />
        </button>
      ) : null}
    </div>
  );
}
