import { useCallback, useRef, useState } from "react";

export interface ControllableStateOptions<T> {
  value?: T;
  defaultValue: T;
  onChange?: (next: T) => void;
}

/**
 * Small controlled/uncontrolled state primitive shared by form controls.
 * `onChange` fires once for interactive updates in both modes.
 */
export function useControllableState<T>({ value, defaultValue, onChange }: ControllableStateOptions<T>) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<T>(defaultValue);
  const current = isControlled ? (value as T) : internal;
  const currentRef = useRef(current);
  currentRef.current = current;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      if (!Object.is(currentRef.current, next)) onChangeRef.current?.(next);
      currentRef.current = next;
    },
    [isControlled],
  );

  return [current, setValue] as const;
}
