import { useEffect, useRef } from "react";

export const useClickRef = <T extends HTMLElement>(
  handler: (e: MouseEvent) => void
) => {
  const elementRef = useRef<T | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;
    elementRef.current.addEventListener("click", handler);
    return () => elementRef.current?.removeEventListener("click", handler);
  });

  return elementRef;
};
