import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon, type IconName } from "../../internal/Icon";
import { Portal } from "../../internal/Portal";
import "./Toast.css";

export type ToastTone = "neutral" | "success" | "warning" | "danger" | "info";
export type ToastPosition = "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "bottom-center";

export interface ToastAction {
  label: ReactNode;
  onClick: () => void;
}

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** Milliseconds before auto-dismiss; 0 keeps the toast until closed. */
  duration?: number;
  action?: ToastAction;
}

interface ToastRecord extends Required<Pick<ToastOptions, "title" | "tone" | "duration">> {
  id: string;
  description?: ReactNode;
  action?: ToastAction;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);
let toastSequence = 0;

const DEFAULT_DURATION: Record<ToastTone, number> = {
  neutral: 3400,
  info: 3800,
  success: 3800,
  warning: 4600,
  danger: 5200,
};
const TONE_ICON: Record<ToastTone, IconName> = {
  neutral: "info",
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  danger: "alert-circle",
};

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  max?: number;
}

export function ToastProvider({ children, position = "bottom-right", max = 3 }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const clearTimer = (id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
  };
  const dismiss = useCallback((id: string) => {
    clearTimer(id);
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);
  const dismissAll = useCallback(() => {
    for (const timer of timers.current.values()) clearTimeout(timer);
    timers.current.clear();
    setToasts([]);
  }, []);
  const toast = useCallback(
    (options: ToastOptions) => {
      toastSequence += 1;
      const id = `tl-toast-${toastSequence}`;
      const tone = options.tone ?? "neutral";
      const duration = options.duration ?? DEFAULT_DURATION[tone];
      const record: ToastRecord = { id, title: options.title, description: options.description, tone, duration, action: options.action };
      setToasts((current) => {
        const next = [...current, record];
        while (next.length > max) {
          const removed = next.shift();
          if (removed) clearTimer(removed.id);
        }
        return next;
      });
      if (duration > 0) {
        clearTimer(id);
        timers.current.set(
          id,
          setTimeout(() => {
            timers.current.delete(id);
            setToasts((current) => current.filter((item) => item.id !== id));
          }, duration),
        );
      }
      return id;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [max],
  );
  useEffect(
    () => () => {
      for (const timer of timers.current.values()) clearTimeout(timer);
      timers.current.clear();
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss, dismissAll }}>
      {children}
      <Portal>
        <div
          className="tl-toast-region"
          data-position={position}
          role="region"
          aria-label="通知"
          aria-live="polite"
          aria-atomic="false"
        >
          {toasts.map((item) => (
            <div
              key={item.id}
              className="tl-glass tl-toast"
              data-tone={item.tone}
              role={item.tone === "danger" ? "alert" : "status"}
            >
              <span className="tl-toast__icon" aria-hidden="true"><Icon name={TONE_ICON[item.tone]} size={18} /></span>
              <span className="tl-toast__copy">
                <span className="tl-toast__title">{item.title}</span>
                {item.description ? <span className="tl-toast__description">{item.description}</span> : null}
              </span>
              {item.action ? (
                <button
                  type="button"
                  className="tl-toast__action"
                  onClick={() => {
                    item.action?.onClick();
                    dismiss(item.id);
                  }}
                >
                  {item.action.label}
                </button>
              ) : null}
              <button type="button" className="tl-toast__close" aria-label="关闭通知" onClick={() => dismiss(item.id)}>
                <Icon name="x" size={16} />
              </button>
            </div>
          ))}
        </div>
      </Portal>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <TideLumeProvider> (or a standalone <ToastProvider>).");
  return context;
}
