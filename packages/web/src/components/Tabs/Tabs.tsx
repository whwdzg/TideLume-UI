import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";
import "./Tabs.css";

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  orientation: "horizontal" | "vertical";
  variant: "line" | "pill";
  tabId: (value: string) => string;
  panelId: (value: string) => string;
}
const TabsContext = createContext<TabsContextValue | null>(null);
function useTabsContext(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) throw new Error(`<${component}> must be rendered inside <Tabs>.`);
  return context;
}
const encode = (value: string) => encodeURIComponent(value).replaceAll("%", "_");

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  variant?: "line" | "pill";
  children: ReactNode;
}

export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  orientation = "horizontal",
  variant = "line",
  children,
  className,
  ...rest
}: TabsProps) {
  const [current, setCurrent] = useControllableState<string>({ value, defaultValue, onChange: onValueChange });
  const baseId = `tl-tabs-${useId().replace(/:/g, "")}`;
  const context = useMemo<TabsContextValue>(
    () => ({
      value: current,
      setValue: setCurrent,
      baseId,
      orientation,
      variant,
      tabId: (value: string) => `${baseId}-tab-${encode(value)}`,
      panelId: (value: string) => `${baseId}-panel-${encode(value)}`,
    }),
    [current, setCurrent, baseId, orientation, variant],
  );
  return (
    <TabsContext.Provider value={context}>
      <div
        className={cx("tl-tabs", className)}
        data-orientation={orientation}
        data-variant={variant}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function TabList({ children, className, onKeyDown, ...rest }: TabListProps) {
  const context = useTabsContext("TabList");
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const target = (event.target as HTMLElement).closest<HTMLElement>('[role="tab"]');
    if (!target) return;
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)'));
    if (tabs.length === 0) return;
    let index = tabs.indexOf(target as HTMLElement);
    if (index < 0) return;
    const horizontal = context.orientation === "horizontal";
    const nextKey = horizontal ? "ArrowRight" : "ArrowDown";
    const prevKey = horizontal ? "ArrowLeft" : "ArrowUp";
    if (![nextKey, prevKey, "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = tabs.length - 1;
    else index = (index + (event.key === nextKey ? 1 : -1) + tabs.length) % tabs.length;
    const next = tabs[index];
    next.focus({ preventScroll: true });
    const value = next.dataset.value;
    if (value !== undefined) context.setValue(value);
  };
  return (
    <div
      role="tablist"
      aria-orientation={context.orientation}
      className={cx("tl-tabs__list", context.variant === "pill" && "tl-glass", className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onClick"> {
  value: string;
  icon?: ReactNode;
  badge?: ReactNode;
}

export function Tab({ value, icon, badge, children, className, disabled, ...rest }: TabProps) {
  const context = useTabsContext("Tab");
  const selected = context.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={context.tabId(value)}
      aria-selected={selected}
      aria-controls={context.panelId(value)}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      data-value={value}
      data-selected={selected ? "true" : undefined}
      className={cx("tl-tabs__tab", className)}
      onClick={() => context.setValue(value)}
      {...rest}
    >
      {icon ? <span className="tl-tabs__icon" aria-hidden="true">{icon}</span> : null}
      <span className="tl-tabs__label">{children}</span>
      {badge ? <span className="tl-tabs__badge">{badge}</span> : null}
    </button>
  );
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabPanel({ value, className, children, ...rest }: TabPanelProps) {
  const context = useTabsContext("TabPanel");
  const selected = context.value === value;
  return (
    <div
      role="tabpanel"
      id={context.panelId(value)}
      aria-labelledby={context.tabId(value)}
      hidden={!selected}
      tabIndex={0}
      className={cx("tl-tabs__panel", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
