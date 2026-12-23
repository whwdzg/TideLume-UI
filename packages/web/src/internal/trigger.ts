import { cloneElement, type ReactElement, type Ref } from "react";

export function assignRef<T>(ref: Ref<T> | undefined | null, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

/**
 * Clones a trigger element, merging our ref and composing its click / keydown
 * handlers with the consumer's own handlers. Used by Popover, Menu and Select.
 */
export function cloneTrigger(trigger: ReactElement, ref: Ref<HTMLElement>, extra: Record<string, unknown>): ReactElement {
  const element = trigger as ReactElement<Record<string, unknown> & { ref?: Ref<HTMLElement> }>;
  const childProps = (element.props ?? {}) as Record<string, unknown> & { ref?: Ref<HTMLElement> };
  const mergedRef = (node: HTMLElement | null) => {
    assignRef(childProps.ref, node);
    assignRef(ref, node);
  };
  const nextProps: Record<string, unknown> = { ...extra, ref: mergedRef };
  for (const handler of ["onClick", "onKeyDown"]) {
    const ours = extra[handler];
    if (typeof ours === "function") {
      nextProps[handler] = (event: { defaultPrevented: boolean }) => {
        const theirs = childProps[handler];
        if (typeof theirs === "function") (theirs as (e: unknown) => void)(event);
        if (!event.defaultPrevented) (ours as (e: unknown) => void)(event);
      };
    }
  }
  return cloneElement(element, nextProps);
}
