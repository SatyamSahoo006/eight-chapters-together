import { useEffect, useRef } from "react";

/**
 * Pointer-driven parallax for atmospheric background plates.
 *
 * Writes CSS custom properties straight onto the element instead of going
 * through state, so continuous pointer movement never triggers a React
 * re-render. Fully inert on the server, on touch devices and for anyone who
 * has asked for reduced motion.
 *
 * Returns a ref to attach to the layer that should drift.
 */
export function useParallax(depth = 24) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reduceMotion.matches || coarsePointer.matches) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        element.style.setProperty("--parallax-x", `${(-x * depth).toFixed(2)}px`);
        element.style.setProperty("--parallax-y", `${(-y * depth).toFixed(2)}px`);
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [depth]);

  return ref;
}
