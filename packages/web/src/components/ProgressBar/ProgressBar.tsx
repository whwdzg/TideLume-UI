import { useId, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { clamp, cx } from "../../internal/cx";
import "./ProgressBar.css";

export type ProgressTone = "accent" | "lume" | "success" | "danger";
export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  label?: ReactNode;
  showValue?: boolean;
  indeterminate?: boolean;
  tone?: ProgressTone;
  size?: "sm" | "md";
  valueText?: string;
}

export function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  indeterminate = false,
  tone = "accent",
  size = "sm",
  valueText,
  className,
  "aria-label": ariaLabel,
  ...rest
}: ProgressBarProps) {
  const labelId = `tl-progress-label-${useId().replace(/:/g, "")}`;
  const safeMax = max > 0 ? max : 100;
  const clamped = clamp(value, 0, safeMax);
  const percent = (clamped / safeMax) * 100;
  const readable = valueText ?? `${Math.round(percent)}%`;
  return (
    <div className={cx("tl-progress", className)} data-tone={tone} data-size={size} {...rest}>
      {label || showValue ? (
        <div className="tl-progress__header">
          {label ? <span className="tl-progress__label" id={labelId}>{label}</span> : null}
          {showValue && !indeterminate ? <span className="tl-progress__value" aria-hidden="true">{readable}</span> : null}
        </div>
      ) : null}
      <div
        className="tl-progress__track"
        role="progressbar"
        aria-label={!label ? ariaLabel : undefined}
        aria-labelledby={label && typeof label === "string" ? labelId : undefined}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuetext={indeterminate ? undefined : readable}
      >
        <span
          className="tl-progress__fill"
          style={indeterminate ? undefined : ({ "--tl-progress-value": `${percent}%` } as CSSProperties)}
        />
      </div>
    </div>
  );
}
