import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cx } from "../internal/cx";
import { ToastProvider, type ToastPosition } from "../components/Toast/ToastProvider";
import {
  TideLumeContext,
  type TideLumeContextValue,
  type TideMaterialMode,
  type TideMotionMode,
  type TideResolvedTheme,
  type TideThemeMode,
} from "./context";

export interface TideLumeProviderProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode;
  /** Controlled theme preference. Omit to use internal state seeded by defaultTheme. */
  theme?: TideThemeMode;
  defaultTheme?: TideThemeMode;
  onThemeChange?: (theme: TideThemeMode) => void;
  /** Controlled material mode. `solid` degrades all glass to opaque fallback surfaces. */
  material?: TideMaterialMode;
  defaultMaterial?: TideMaterialMode;
  onMaterialChange?: (material: TideMaterialMode) => void;
  motion?: TideMotionMode;
  /** Element that receives TideLume portals (defaults to document.body). */
  portalContainer?: HTMLElement | null;
  toastPosition?: ToastPosition;
}

function systemPrefersDark(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function TideLumeProvider({
  children,
  theme: themeProp,
  defaultTheme = "system",
  onThemeChange,
  material: materialProp,
  defaultMaterial = "glass",
  onMaterialChange,
  motion = "system",
  portalContainer: portalContainerProp,
  toastPosition = "bottom-right",
  className,
  ...rest
}: TideLumeProviderProps) {
  const parent = useContext(TideLumeContext);
  const [uncontrolledTheme, setUncontrolledTheme] = useState<TideThemeMode>(defaultTheme);
  const [uncontrolledMaterial, setUncontrolledMaterial] = useState<TideMaterialMode>(defaultMaterial);
  const theme = themeProp ?? uncontrolledTheme;
  const material = materialProp ?? uncontrolledMaterial;
  const [systemTheme, setSystemTheme] = useState<TideResolvedTheme>(() => (systemPrefersDark() ? "dark" : "light"));

  useEffect(() => {
    if (theme !== "system" || typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemTheme(query.matches ? "dark" : "light");
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, [theme]);

  const resolvedTheme: TideResolvedTheme = theme === "system" ? systemTheme : theme;
  const setTheme = useCallback(
    (next: TideThemeMode) => {
      if (themeProp === undefined) setUncontrolledTheme(next);
      onThemeChange?.(next);
    },
    [themeProp, onThemeChange],
  );
  const setMaterial = useCallback(
    (next: TideMaterialMode) => {
      if (materialProp === undefined) setUncontrolledMaterial(next);
      onMaterialChange?.(next);
    },
    [materialProp, onMaterialChange],
  );
  const portalContainer = portalContainerProp !== undefined ? portalContainerProp : parent.portalContainer;
  const contextValue = useMemo<TideLumeContextValue>(
    () => ({ theme, resolvedTheme, setTheme, material, setMaterial, motion, portalContainer }),
    [theme, resolvedTheme, setTheme, material, setMaterial, motion, portalContainer],
  );

  return (
    <TideLumeContext.Provider value={contextValue}>
      <div
        className={cx("tl-root", className)}
        data-tl-theme={resolvedTheme}
        data-tl-glass={material}
        data-tl-motion={motion === "reduced" ? "reduced" : undefined}
        {...rest}
      >
        <ToastProvider position={toastPosition}>{children}</ToastProvider>
      </div>
    </TideLumeContext.Provider>
  );
}
