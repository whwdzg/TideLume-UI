import { useId, useRef, type ReactNode, type RefObject } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { Portal } from "../../internal/Portal";
import { createLayerId, useDismissableLayer, useFocusTrap, useScrollLock } from "../../internal/overlay";
import { IconButton } from "../IconButton/IconButton";
import "./Drawer.css";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  side?: "left" | "right" | "bottom";
  size?: "sm" | "md" | "lg";
  closeLabel?: string;
  dismissible?: boolean;
  showClose?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  /** default true: left/right drawers become full-screen sheets on phones, bottom drawers stay bottom sheets. */
  fullscreenOnMobile?: boolean;
}

export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  eyebrow,
  children,
  footer,
  side = "right",
  size = "md",
  closeLabel = "关闭",
  dismissible = true,
  showClose = dismissible,
  initialFocusRef,
  className,
  fullscreenOnMobile = true,
}: DrawerProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const generatedId = useId().replace(/:/g, "");
  const titleId = `tl-drawer-title-${generatedId}`;
  const descriptionId = description ? `tl-drawer-description-${generatedId}` : undefined;

  useDismissableLayer({
    open,
    layerId,
    contentRef,
    onDismiss: () => {
      if (dismissible) onOpenChange(false);
    },
  });
  useFocusTrap({ active: open, layerId, containerRef: contentRef, initialFocusRef, restoreFocus: true });
  useScrollLock(open);

  if (!open) return null;
  return (
    <Portal>
      <div className="tl-drawer-layer" data-side={side} data-fullscreen-mobile={fullscreenOnMobile ? "true" : "false"} data-tl-layer={layerId}>
        <div className="tl-drawer__scrim" aria-hidden="true" />
        <div
          ref={contentRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className={cx("tl-glass tl-drawer", className)}
          data-side={side}
          data-size={size}
        >
          <header className="tl-drawer__header">
            <div className="tl-drawer__heading">
              {eyebrow ? <div className="tl-drawer__eyebrow">{eyebrow}</div> : null}
              <h2 id={titleId} className="tl-drawer__title">{title}</h2>
              {description ? <p id={descriptionId} className="tl-drawer__description">{description}</p> : null}
            </div>
            {showClose ? (
              <IconButton
                className="tl-drawer__close"
                variant="subtle"
                size="sm"
                label={closeLabel}
                icon={<Icon name="x" size={18} />}
                onClick={() => onOpenChange(false)}
              />
            ) : null}
          </header>
          {children ? <div className="tl-drawer__body">{children}</div> : null}
          {footer ? <footer className="tl-drawer__footer">{footer}</footer> : null}
        </div>
      </div>
    </Portal>
  );
}
