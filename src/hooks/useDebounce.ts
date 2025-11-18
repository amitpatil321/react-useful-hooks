import { useCallback, useRef } from "react";

export interface DebounceFn<Args extends unknown[]> {
  (fn: (...args: Args) => void, delay: number): (...args: Args) => void;
}

export const useDebounce: DebounceFn<unknown[]> = (fn, delay) => {
  const timer = useRef<number | null>(null);

  return useCallback(
    (...args) => {
      if (timer.current) clearTimeout(timer.current);

      timer.current = window.setTimeout(() => {
        fn(...args);
      }, delay);
    },
    [fn, delay]
  );
};
