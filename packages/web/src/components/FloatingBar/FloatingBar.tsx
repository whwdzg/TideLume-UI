import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./FloatingBar.css";

export interface FloatingBarProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** aria-label for the toolbar. Pass a label whenever there is more than one toolbar. */
  label?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  elevation?: "sm" | "md" | "lg";
  tone?: "neutral" | "accent" | "lume";
  fullWidth?: boolean;
  /** Roving arrow-key focus between button controls. Defaults to true. */
  roving?: boolean;
}

export const FloatingBar = forwardRef<HTMLDivElement, FloatingBarProps>(function FloatingBar(
  {
    orientation = "horizontal",
    label,
    leading,
    trailing,
    elevation = "md",
    tone = "neutral",
    fullWidth = false,
    roving = true,
    className,
    children,
    onKeyDown,
    role = "toolbar",
    ...rest
  },
  ref,
) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const setRef = (node: HTMLDivElement | null) => {
    localRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !roving) return;
    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    if (![nextKey, prevKey, "Home", "End"].includes(event.key)) return;
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, select, [role='slider'], [role='radiogroup']")) return;
    const items = Array.from(
      localRef.current?.querySelectorAll<HTMLElement>("button:not([role='radio']):not([role='tab']), [role='button'], a[href]") ?? [],
    ).filter(
      (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-disabled") !== "true",
    );
    if (items.length === 0) return;
    const active = document.activeElement as HTMLElement | null;
    let index = active ? items.indexOf(active) : -1;
    if (index < 0 && !items.includes(target)) return;
    event.preventDefault();
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = items.length - 1;
    else index = (index + (event.key === nextKey ? 1 : -1) + items.length) % items.length;
    items[index]?.focus();
  };

  return (
    <div
      ref={setRef}
      role={role}
      aria-label={label}
      aria-orientation={role === "toolbar" ? orientation : undefined}
      className={cx("tl-glass", "tl-floating-bar", className)}
      data-orientation={orientation}
      data-elevation={elevation}
      data-tone={tone}
      data-full-width={fullWidth ? "true" : undefined}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {leading ? <div className="tl-floating-bar__slot tl-floating-bar__slot--leading">{leading}</div> : null}
      <div className="tl-floating-bar__items">{children}</div>
      {trailing ? <div className="tl-floating-bar__slot tl-floating-bar__slot--trailing">{trailing}</div> : null}
    </div>
  );
});

export function FloatingBarDivider({ orientation = "vertical", className }: { orientation?: "vertical" | "horizontal"; className?: string }) {
  return <span role="separator" aria-orientation={orientation} className={cx("tl-floating-bar__divider", className)} data-orientation={orientation} />;
}

export function FloatingBarLabel({ children, className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx("tl-floating-bar__label", className)} {...rest}>{children}</span>;
}
