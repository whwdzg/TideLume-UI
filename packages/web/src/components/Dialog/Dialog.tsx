import { useId, useRef, type ReactNode, type RefObject } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { Portal } from "../../internal/Portal";
import { createLayerId, useDismissableLayer, useFocusTrap, useScrollLock } from "../../internal/overlay";
import { IconButton } from "../IconButton/IconButton";
import "./Dialog.css";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  closeLabel?: string;
  /** Escape / scrim dismissal. Defaults to true. */
  dismissible?: boolean;
  showClose?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  eyebrow,
  children,
  footer,
  size = "md",
  closeLabel = "关闭",
  dismissible = true,
  showClose = dismissible,
  initialFocusRef,
  className,
}: DialogProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const generatedId = useId().replace(/:/g, "");
  const titleId = `tl-dialog-title-${generatedId}`;
  const descriptionId = description ? `tl-dialog-description-${generatedId}` : undefined;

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
      <div className="tl-dialog-layer" data-tl-layer={layerId}>
        <div className="tl-dialog__scrim" aria-hidden="true" />
        <div
          ref={contentRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className={cx("tl-glass tl-dialog", className)}
          data-size={size}
        >
          <header className="tl-dialog__header">
            <div className="tl-dialog__heading">
              {eyebrow ? <div className="tl-dialog__eyebrow">{eyebrow}</div> : null}
              <h2 id={titleId} className="tl-dialog__title">{title}</h2>
              {description ? <p id={descriptionId} className="tl-dialog__description">{description}</p> : null}
            </div>
            {showClose ? (
              <IconButton
                className="tl-dialog__close"
                variant="subtle"
                size="sm"
                label={closeLabel}
                icon={<Icon name="x" size={18} />}
                onClick={() => onOpenChange(false)}
              />
            ) : null}
          </header>
          {children ? <div className="tl-dialog__body">{children}</div> : null}
          {footer ? <footer className="tl-dialog__footer">{footer}</footer> : null}
        </div>
      </div>
    </Portal>
  );
}
