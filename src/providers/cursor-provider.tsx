"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type CursorVariant = "default" | "pointer" | "view" | "text";

interface CursorContextValue {
  x: number;
  y: number;
  variant: CursorVariant;
  label: string;
  isClicking: boolean;
  isEnabled: boolean;
}

const CursorContext = createContext<CursorContextValue>({
  x: 0,
  y: 0,
  variant: "default",
  label: "",
  isClicking: false,
  isEnabled: false,
});

function resolveCursorTarget(target: EventTarget | null): {
  variant: CursorVariant;
  label: string;
} {
  if (!(target instanceof Element)) {
    return { variant: "default", label: "" };
  }

  const interactive = target.closest<HTMLElement>(
    "[data-cursor], a, button, [role='button'], input, textarea, select, label"
  );

  if (!interactive) {
    return { variant: "default", label: "" };
  }

  if (
    interactive.matches("input, textarea, select, label") ||
    interactive.dataset.cursor === "text"
  ) {
    return { variant: "text", label: "" };
  }

  const customVariant = interactive.dataset.cursor as CursorVariant | undefined;
  const label = interactive.dataset.cursorLabel ?? "";

  if (customVariant === "view") {
    return { variant: "view", label: "" };
  }

  if (
    customVariant === "pointer" ||
    interactive.matches("a, button, [role='button']")
  ) {
    return { variant: "pointer", label: "" };
  }

  if (customVariant) {
    return { variant: customVariant, label };
  }

  return { variant: "default", label: "" };
}

function getCursorEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  return !reduced && !touch;
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<CursorContextValue, "isEnabled">>({
    x: 0,
    y: 0,
    variant: "default",
    label: "",
    isClicking: false,
  });
  const [isEnabled] = useState(getCursorEnabled);
  const frame = useRef<number | null>(null);
  const pending = useRef({ x: 0, y: 0, target: null as EventTarget | null });

  const flush = useCallback(() => {
    frame.current = null;
    const { x, y, target } = pending.current;
    const { variant, label } = resolveCursorTarget(target);
    setState((prev) => {
      if (
        prev.x === x &&
        prev.y === y &&
        prev.variant === variant &&
        prev.label === label
      ) {
        return prev;
      }
      return { ...prev, x, y, variant, label };
    });
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      pending.current = { x: e.clientX, y: e.clientY, target: e.target };
      if (frame.current === null) {
        frame.current = requestAnimationFrame(flush);
      }
    };

    const onDown = () =>
      setState((prev) => ({ ...prev, isClicking: true }));
    const onUp = () =>
      setState((prev) => ({ ...prev, isClicking: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [flush, isEnabled]);

  const value = useMemo(
    () => ({ ...state, isEnabled }),
    [state, isEnabled]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursor(): CursorContextValue {
  return useContext(CursorContext);
}
