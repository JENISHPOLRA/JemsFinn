import { useSyncExternalStore } from "react";

// the month chosen in the header, shared between sections
let month = "";
const listeners = new Set<() => void>();

export function setViewMonth(next: string) {
  month = next;
  listeners.forEach((notify) => notify());
}

export function useViewMonth() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => month,
    () => ""
  );
}
