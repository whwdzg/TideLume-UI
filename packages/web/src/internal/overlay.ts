import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { clamp } from "./cx";

// ---------------------------------------------------------------------------
// Layer stack. Only the top-most layer responds to Escape / outside presses.
// Keeping this module tiny and framework-agnostic makes nested overlays
// predictable (Menu inside Popover inside Dialog, etc.).
// ---------------------------------------------------------------------------

let layerSequence = 0;
const layerStack: string[] = [];

export function createLayerId(): string {
  layerSequence += 1;
  return `tl-layer-${layerSequence}`;
}

export function pushLayer(id: string) {
  const existing = layerStack.indexOf(id);
  if (existing >= 0) layerStack.splice(existing, 1);
  layerStack.push(id);
}

export function removeLayer(id: string) {
  const existing = layerStack.indexOf(id);
  if (existing >= 0) layerStack.splice(existing, 1);
}

export function isTopLayer(id: string): boolean {
  return layerStack[layerStack.length - 1] === id;
}

export function resetLayerStackForTests() {
  layerStack.length = 0;
}

// ---------------------------------------------------------------------------
// Body scroll lock with reference counting so nested Dialog/Drawer pairs
// restore scrolling only when the last layer closes.
// ---------------------------------------------------------------------------

let scrollLocks = 0;
let previousOverflow = "";
let previousPaddingRight = "";

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active || typeof document === "undefined") return;
    scrollLocks += 1;
    if (scrollLocks === 1) {
      previousOverflow = document.body.style.overflow;
      previousPaddingRight = document.body.style.paddingRight;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    }
    return () => {
      scrollLocks = Math.max(0, scrollLocks - 1);
      if (scrollLocks === 0) {
        document.body.style.overflow = previousOverflow;
        document.body.style.paddingRight = previousPaddingRight;
      }
    };
  }, [active]);
}

// ---------------------------------------------------------------------------
// Dismissable layer: Escape + pointer-down outside. Other TideLume portal layers
// are treated as "inside" so a Menu opened from a Popover never tears down the
// Popover on pointer-down.
// ---------------------------------------------------------------------------

export interface UseDismissableLayerOptions {
  open: boolean;
  layerId: string;
  contentRef: RefObject<HTMLElement | null>;
  triggerRef?: RefObject<HTMLElement | null>;
  onDismiss: (reason: "escape" | "outside") => void;
  outsidePointer?: boolean;
}

export function useDismissableLayer({
  open,
  layerId,
  contentRef,
  triggerRef,
  onDismiss,
  outsidePointer = true,
}: UseDismissableLayerOptions) {
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;

  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    pushLayer(layerId);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || !isTopLayer(layerId)) return;
      event.stopPropagation();
      dismissRef.current("escape");
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!outsidePointer || !isTopLayer(layerId)) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (contentRef.current?.contains(target)) return;
      if (triggerRef?.current?.contains(target)) return;
      const otherLayer = (target as Element).closest?.("[data-tl-layer]");
      if (otherLayer && otherLayer.getAttribute("data-tl-layer") !== layerId) return;
      dismissRef.current("outside");
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      removeLayer(layerId);
    };
  }, [open, layerId, contentRef, triggerRef, outsidePointer]);
}

// ---------------------------------------------------------------------------
// Anchored positioning with viewport flip + clamping. Used by Popover, Menu,
// Select and Tooltip so all floating surfaces share one collision strategy.
// ---------------------------------------------------------------------------

export type FloatingPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export interface UseAnchoredPositionOptions {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  placement?: FloatingPlacement;
  offset?: number;
  padding?: number;
  matchWidth?: boolean;
}

export interface AnchoredPosition {
  style: CSSProperties;
  resolvedPlacement: FloatingPlacement;
  /** False until the first layout measurement has completed. */
  ready: boolean;
}

function splitPlacement(placement: FloatingPlacement): { side: "top" | "bottom" | "left" | "right"; align: "start" | "center" | "end" } {
  const [side, align] = placement.split("-") as ["top" | "bottom" | "left" | "right", "start" | "end" | undefined];
  return { side, align: align ?? "center" };
}

function opposite(side: "top" | "bottom" | "left" | "right") {
  return ({ top: "bottom", bottom: "top", left: "right", right: "left" } as const)[side];
}

export function useAnchoredPosition({
  open,
  anchorRef,
  contentRef,
  placement = "bottom-start",
  offset = 8,
  padding = 8,
  matchWidth = false,
}: UseAnchoredPositionOptions): AnchoredPosition {
  const [state, setState] = useState<AnchoredPosition>(() => ({
    style: { position: "fixed", top: 0, left: 0, visibility: "hidden" },
    resolvedPlacement: placement,
    ready: false,
  }));

  const update = useCallback(() => {
    const anchor = anchorRef.current;
    const content = contentRef.current;
    if (!anchor || !content) return;
    const anchorRect = anchor.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const vh = window.innerHeight || document.documentElement.clientHeight || 768;
    const { side: preferredSide, align } = splitPlacement(placement);
    const horizontal = preferredSide === "left" || preferredSide === "right";

    let side = preferredSide;
    if (horizontal) {
      const fits = preferredSide === "right" ? anchorRect.right + offset + contentRect.width <= vw - padding : anchorRect.left - offset - contentRect.width >= padding;
      if (!fits) {
        const alt = opposite(preferredSide);
        const altFits = alt === "right" ? anchorRect.right + offset + contentRect.width <= vw - padding : anchorRect.left - offset - contentRect.width >= padding;
        if (altFits) side = alt;
      }
    } else {
      const fits = preferredSide === "bottom" ? anchorRect.bottom + offset + contentRect.height <= vh - padding : anchorRect.top - offset - contentRect.height >= padding;
      if (!fits) {
        const alt = opposite(preferredSide) as "top" | "bottom";
        const altFits = alt === "bottom" ? anchorRect.bottom + offset + contentRect.height <= vh - padding : anchorRect.top - offset - contentRect.height >= padding;
        if (altFits) side = alt;
        else if (preferredSide === "bottom") side = "top";
      }
    }

    let left = 0;
    let top = 0;
    const width = matchWidth ? anchorRect.width : undefined;
    const usedWidth = width ?? contentRect.width;
    if (side === "top" || side === "bottom") {
      top = side === "bottom" ? anchorRect.bottom + offset : anchorRect.top - offset - contentRect.height;
      const rawLeft = align === "start" ? anchorRect.left : align === "end" ? anchorRect.right - usedWidth : anchorRect.left + (anchorRect.width - usedWidth) / 2;
      left = clamp(rawLeft, padding, Math.max(padding, vw - padding - usedWidth));
      top = clamp(top, padding, Math.max(padding, vh - padding - contentRect.height));
    } else {
      left = side === "right" ? anchorRect.right + offset : anchorRect.left - offset - contentRect.width;
      const rawTop = align === "start" ? anchorRect.top : align === "end" ? anchorRect.bottom - contentRect.height : anchorRect.top + (anchorRect.height - contentRect.height) / 2;
      top = clamp(rawTop, padding, Math.max(padding, vh - padding - contentRect.height));
      left = clamp(left, padding, Math.max(padding, vw - padding - usedWidth));
    }

    const resolvedPlacement = `${side}${align === "center" ? "" : `-${align}`}` as FloatingPlacement;
    setState({
      style: { position: "fixed", top: Math.round(top), left: Math.round(left), width, maxHeight: `calc(100vh - ${padding * 2}px)` },
      resolvedPlacement,
      ready: true,
    });
  }, [anchorRef, contentRef, placement, offset, padding, matchWidth]);

  useLayoutEffect(() => {
    if (!open || typeof window === "undefined") {
      setState((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    update();
    let frame = 0;
    const onUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("resize", onUpdate);
    document.addEventListener("scroll", onUpdate, true);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onUpdate) : null;
    if (anchorRef.current) observer?.observe(anchorRef.current);
    if (contentRef.current) observer?.observe(contentRef.current);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onUpdate);
      document.removeEventListener("scroll", onUpdate, true);
      observer?.disconnect();
    };
  }, [open, update, anchorRef, contentRef]);

  return state;
}

// ---------------------------------------------------------------------------
// Focus trap + focus restoration for modal layers.
// ---------------------------------------------------------------------------

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "summary",
  "[contenteditable='true']",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.tabIndex !== -1 && el.getAttribute("aria-hidden") !== "true" && !el.hasAttribute("hidden"),
  );
}

export interface UseFocusTrapOptions {
  active: boolean;
  layerId: string;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  restoreFocus?: boolean;
  returnFocusRef?: RefObject<HTMLElement | null>;
}

export function useFocusTrap({ active, layerId, containerRef, initialFocusRef, restoreFocus = true, returnFocusRef }: UseFocusTrapOptions) {
  useEffect(() => {
    if (!active || typeof document === "undefined") return;
    const previous = (returnFocusRef?.current ?? (document.activeElement as HTMLElement | null)) || null;
    const container = containerRef.current;
    if (!container) return;
    const focusTarget = initialFocusRef?.current ?? getFocusable(container)[0] ?? container;
    // Wait one frame so entering animations/portals are attached before moving focus.
    const focusFrame = requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !isTopLayer(layerId)) return;
      const currentContainer = containerRef.current;
      if (!currentContainer) return;
      const focusable = getFocusable(currentContainer);
      if (focusable.length === 0) {
        event.preventDefault();
        currentContainer.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focused = document.activeElement;
      if (event.shiftKey) {
        if (focused === first || !currentContainer.contains(focused)) {
          event.preventDefault();
          last.focus();
        }
      } else if (focused === last || !currentContainer.contains(focused)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      if (restoreFocus && previous && previous.isConnected) {
        // Delay return until after unmount cleanup so aria-hidden/portal state settles.
        requestAnimationFrame(() => previous.focus({ preventScroll: true }));
      }
    };
  }, [active, layerId, containerRef, initialFocusRef, restoreFocus, returnFocusRef]);
}
