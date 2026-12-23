import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  type FocusEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { Portal } from "../../internal/Portal";
import {
  createLayerId,
  useAnchoredPosition,
  useDismissableLayer,
  type FloatingPlacement,
} from "../../internal/overlay";
import { useControllableState } from "../../internal/useControllableState";
import "./Tooltip.css";

export interface TooltipProps {
  /** Single interactive element. Its aria-describedby is managed while the tooltip is open. */
  children: ReactElement;
  content: ReactNode;
  placement?: FloatingPlacement;
  delay?: number;
  closeDelay?: number;
  disabled?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Tooltip({
  children,
  content,
  placement = "top",
  delay = 420,
  closeDelay = 100,
  disabled = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: TooltipProps) {
  const [open, setOpen] = useControllableState<boolean>({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const tooltipId = `tl-tooltip-${useId().replace(/:/g, "")}`;
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpen = open && !disabled && content != null;
  const position = useAnchoredPosition({ open: isOpen, anchorRef, contentRef, placement, offset: 8 });

  const clearTimers = () => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    showTimer.current = null;
    hideTimer.current = null;
  };
  const scheduleOpen = (wait: number) => {
    if (disabled) return;
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (showTimer.current) clearTimeout(showTimer.current);
    showTimer.current = setTimeout(() => setOpen(true), wait);
  };
  const scheduleClose = (wait: number) => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setOpen(false), wait);
  };
  useEffect(() => clearTimers, []);

  useDismissableLayer({
    open: isOpen,
    layerId,
    contentRef,
    triggerRef: anchorRef,
    onDismiss: () => {
      clearTimers();
      setOpen(false);
    },
  });

  const child = children as ReactElement<Record<string, unknown>>;
  const childDescribedBy = typeof child.props["aria-describedby"] === "string" ? (child.props["aria-describedby"] as string) : undefined;
  const describedBy = [childDescribedBy, isOpen ? tooltipId : undefined].filter(Boolean).join(" ") || undefined;
  const trigger = cloneElement(child, { "aria-describedby": describedBy });

  return (
    <>
      <span
        ref={anchorRef}
        className="tl-tooltip__anchor"
        onPointerEnter={(event: PointerEvent<HTMLSpanElement>) => {
          if (event.pointerType === "touch") return;
          scheduleOpen(delay);
        }}
        onPointerLeave={() => scheduleClose(closeDelay)}
        onPointerDown={() => {
          clearTimers();
          setOpen(false);
        }}
        onFocus={() => scheduleOpen(120)}
        onBlur={(event: FocusEvent<HTMLSpanElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            clearTimers();
            setOpen(false);
          }
        }}
      >
        {trigger}
      </span>
      {isOpen ? (
        <Portal>
          <div
            ref={contentRef}
            id={tooltipId}
            role="tooltip"
            data-tl-layer={layerId}
            data-placement={position.resolvedPlacement}
            className="tl-tooltip tl-glass"
            style={position.style}
          >
            {content}
          </div>
        </Portal>
      ) : null}
    </>
  );
}
