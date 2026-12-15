import { useEffect, useRef, useState } from "react";

/**
 * Reveals content once it enters the viewport.
 *
 * The observer disconnects after the first intersection so the element stays
 * revealed — no flicker when scrolling back up. Falls back to "visible" when
 * IntersectionObserver is unavailable (older jsdom, ancient browsers) so
 * content is never permanently hidden.
 *
 * Pass a stable number for `threshold`; it is the only dependency.
 */
export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
