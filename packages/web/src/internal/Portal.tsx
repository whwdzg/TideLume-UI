import { createContext, useContext, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useTideLume } from "../theme/context";

export const PortalContainerContext = createContext<HTMLElement | null>(null);

export interface PortalProps {
  children: ReactNode;
  container?: HTMLElement | null;
}

/** Renders only after mount so SSR never touches `document`. */
export function Portal({ children, container }: PortalProps) {
  const contextContainer = useContext(PortalContainerContext);
  const { resolvedTheme, material, motion } = useTideLume();
  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      className="tl-portal"
      data-tl-theme={resolvedTheme}
      data-tl-glass={material}
      data-tl-motion={motion === "reduced" ? "reduced" : undefined}
    >
      {children}
    </div>,
    container ?? contextContainer ?? document.body,
  );
}
