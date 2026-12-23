import { createContext, useContext } from "react";

export type TideThemeMode = "light" | "dark" | "system";
export type TideResolvedTheme = "light" | "dark";
export type TideMaterialMode = "glass" | "solid";
export type TideMotionMode = "system" | "reduced";

export interface TideLumeContextValue {
  theme: TideThemeMode;
  resolvedTheme: TideResolvedTheme;
  setTheme: (theme: TideThemeMode) => void;
  material: TideMaterialMode;
  setMaterial: (material: TideMaterialMode) => void;
  motion: TideMotionMode;
  portalContainer: HTMLElement | null;
}

const fallback: TideLumeContextValue = {
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => undefined,
  material: "glass",
  setMaterial: () => undefined,
  motion: "system",
  portalContainer: null,
};

export const TideLumeContext = createContext<TideLumeContextValue>(fallback);

export function useTideLume(): TideLumeContextValue {
  return useContext(TideLumeContext);
}
