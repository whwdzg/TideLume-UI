import { useEffect, useId, useRef, type ReactElement, type ReactNode, type RefObject } from "react";
import { cx } from "../../internal/cx";
import { Portal } from "../../internal/Portal";
import {
  createLayerId,
  getFocusable,
  useAnchoredPosition,
  useDismissableLayer,
  type FloatingPlacement,
} from "../../internal/overlay";
import { cloneTrigger } from "../../internal/trigger";
import { useControllableState } from "../../internal/useControllableState";
import "./Popover.css";

export interface PopoverRenderHelpers {
  close: () => void;
}

export interface PopoverProps {
  trigger: ReactElement;
  children: ReactNode | ((helpers: PopoverRenderHelpers) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: FloatingPlacement;
  offset?: number;
  /** Accessible name for the floating dialog. Use ariaLabelledBy when a heading is inside. */
  ariaLabel?: string;
  ariaLabelledBy?: string;
  role?: "dialog" | "region" | "menu" | "listbox";
  className?: string;
  autoFocus?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  matchWidth?: boolean;
}

export function Popover({
  trigger,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = "bottom-start",
  offset = 8,
  ariaLabel,
  ariaLabelledBy,
  role = "dialog",
  className,
  autoFocus = true,
  initialFocusRef,
  matchWidth = false,
}: PopoverProps) {
  const [open, setOpen] = useControllableState<boolean>({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const contentId = `tl-popover-${useId().replace(/:/g, "")}`;
  const position = useAnchoredPosition({ open, anchorRef: triggerRef, contentRef, placement, offset, matchWidth });

  const closeAndReturnFocus = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };
  useDismissableLayer({
    open,
    layerId,
    contentRef,
    triggerRef,
    onDismiss: (reason) => {
      setOpen(false);
      if (reason === "escape") requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    },
  });

  useEffect(() => {
    if (!open || !autoFocus || !position.ready) return;
    let frame = 0;
    let attempts = 0;
    const focusWhenVisible = () => {
      const content = contentRef.current;
      if (!content) return;
      const target = initialFocusRef?.current ?? getFocusable(content)[0] ?? content;
      // In Chromium, freshly-unhidden descendants can lag one frame behind the
      // panel's visibility recalc (especially under prefers-reduced-motion).
      if (typeof getComputedStyle === "function" && getComputedStyle(target).visibility === "hidden" && attempts < 20) {
        attempts += 1;
        frame = requestAnimationFrame(focusWhenVisible);
        return;
      }
      target.focus({ preventScroll: true });
    };
    frame = requestAnimationFrame(focusWhenVisible);
    return () => cancelAnimationFrame(frame);
  }, [open, autoFocus, initialFocusRef, position.ready]);

  const clonedTrigger = cloneTrigger(trigger, triggerRef, {
    onClick: () => setOpen(!open),
    "aria-haspopup": role,
    "aria-expanded": open,
    "aria-controls": open ? contentId : undefined,
  });

  return (
    <>
      {clonedTrigger}
      {open ? (
        <Portal>
          <div
            ref={contentRef}
            id={contentId}
            role={role}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            tabIndex={-1}
            data-tl-layer={layerId}
            data-placement={position.resolvedPlacement}
            className={cx("tl-popover tl-glass", className)}
            style={position.style}
          >
            {typeof children === "function" ? children({ close: closeAndReturnFocus }) : children}
          </div>
        </Portal>
      ) : null}
    </>
  );
}
