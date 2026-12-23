import { useCallback, type MutableRefObject, type Ref } from "react";

type PossibleRef<T> = Ref<T> | undefined | null;

function setRef<T>(ref: PossibleRef<T>, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as MutableRefObject<T | null>).current = value;
}

export function useMergedRefs<T>(...refs: PossibleRef<T>[]) {
  return useCallback(
    (node: T | null) => {
      for (const ref of refs) setRef(ref, node);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    refs,
  );
}
