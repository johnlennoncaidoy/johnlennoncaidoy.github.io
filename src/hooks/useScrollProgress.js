/* =====================================================================
   useScrollProgress.js  —  HOW FAR HAVE WE SCROLLED THROUGH A LIST?
   =====================================================================
   Returns [ref, progress] where progress goes from 0 to 1 as the
   element scrolls past. Used by the Experience timeline line.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/browser";

export function useScrollProgress() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const start = window.innerHeight * 0.75; // starts filling at 75% down the screen
      setProgress(Math.min(1, Math.max(0, (start - rect.top) / rect.height)));
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  return [ref, progress];
}
