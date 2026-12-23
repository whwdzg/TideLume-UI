import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import { Portal } from "../../internal/Portal";
import { createLayerId, useAnchoredPosition, useDismissableLayer, type FloatingPlacement } from "../../internal/overlay";
import { cloneTrigger } from "../../internal/trigger";
import { useControllableState } from "../../internal/useControllableState";
import "./Menu.css";

interface MenuContextValue {
  close: (returnFocus?: boolean) => void;
}
const MenuContext = createContext<MenuContextValue | null>(null);

export interface MenuProps {
  trigger: ReactElement;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: FloatingPlacement;
  offset?: number;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
}

const MENU_ITEM_SELECTOR = '[role^="menuitem"]:not(:disabled):not([aria-disabled="true"])';

export function Menu({
  trigger,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = "bottom-start",
  offset = 6,
  ariaLabel,
  ariaLabelledBy,
  className,
}: MenuProps) {
  const [open, setOpen] = useControllableState<boolean>({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const layerIdRef = useRef<string | null>(null);
  if (!layerIdRef.current) layerIdRef.current = createLayerId();
  const layerId = layerIdRef.current;
  const menuId = `tl-menu-${useId().replace(/:/g, "")}`;
  const position = useAnchoredPosition({ open, anchorRef: triggerRef, contentRef, placement, offset });

  const close = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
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

  const getItems = (): HTMLElement[] => Array.from(contentRef.current?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR) ?? []);
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => getItems()[0]?.focus({ preventScroll: true }), 0);
    return () => clearTimeout(timer);
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return;
    const items = getItems();
    if (items.length === 0) return;
    const active = document.activeElement as HTMLElement | null;
    let index = active ? items.indexOf(active) : -1;
    if (index < 0) index = items.indexOf((event.target as HTMLElement).closest<HTMLElement>('[role^="menuitem"]') as HTMLElement);
    if (event.key === "Tab") {
      event.preventDefault();
      close(true);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = items.length - 1;
    else index = (Math.max(index, -1) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[index]?.focus({ preventScroll: true });
  };

  const triggerNode = cloneTrigger(trigger, triggerRef, {
    onClick: () => setOpen(!open),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!open) setOpen(true);
        else getItems()[0]?.focus();
      }
    },
    "aria-haspopup": "menu",
    "aria-expanded": open,
    "aria-controls": open ? menuId : undefined,
  });

  return (
    <>
      {triggerNode}
      {open ? (
        <Portal>
          <MenuContext.Provider value={{ close }}>
            <div
              ref={contentRef}
              id={menuId}
              role="menu"
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              tabIndex={-1}
              data-tl-layer={layerId}
              data-placement={position.resolvedPlacement}
              className={cx("tl-glass tl-menu", className)}
              style={position.style}
              onKeyDown={handleKeyDown}
            >
              {children}
            </div>
          </MenuContext.Provider>
        </Portal>
      ) : null}
    </>
  );
}

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect" | "children"> {
  children: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
  shortcut?: ReactNode;
  danger?: boolean;
  /** When provided the item becomes a menuitemcheckbox with aria-checked. */
  checked?: boolean;
  /** Return false to keep the menu open after selection. */
  onSelect?: () => boolean | void;
}

export function MenuItem({
  children,
  icon,
  description,
  shortcut,
  danger = false,
  checked,
  onSelect,
  disabled,
  className,
  onClick,
  ...rest
}: MenuItemProps) {
  const context = useContext(MenuContext);
  const isCheckable = checked !== undefined;
  return (
    <button
      type="button"
      tabIndex={-1}
      role={isCheckable ? "menuitemcheckbox" : "menuitem"}
      aria-checked={isCheckable ? checked : undefined}
      disabled={disabled}
      className={cx("tl-menu__item", danger && "tl-menu__item--danger", className)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const result = onSelect?.();
        if (result !== false) context?.close(true);
      }}
      {...rest}
    >
      {isCheckable ? (
        <span className="tl-menu__check" aria-hidden="true">{checked ? <Icon name="check" size={16} /> : null}</span>
      ) : null}
      {icon ? <span className="tl-menu__icon" aria-hidden="true">{icon}</span> : null}
      <span className="tl-menu__copy">
        <span className="tl-menu__label">{children}</span>
        {description ? <span className="tl-menu__description">{description}</span> : null}
      </span>
      {shortcut ? <span className="tl-menu__shortcut">{shortcut}</span> : null}
    </button>
  );
}

export function MenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cx("tl-menu__separator", className)} {...rest} />;
}

export function MenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("tl-menu__heading", className)} aria-hidden="true" {...rest} />;
}
