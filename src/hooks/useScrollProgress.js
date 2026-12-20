/* =====================================================================
   useScrollProgress.js  —  HOW FAR HAVE WE SCROLLED THROUGH A LIST?
   =====================================================================
   Fills the Experience timeline line as the list scrolls past
   (0 = empty, 1 = full).

   Returns [ref, barRef]:
     - ref    → put on the list we measure
     - barRef → put on the line we stretch (scaleY 0 → 1)

   PERFORMANCE NOTE: this used to keep the progress in React state,
   which re-rendered the WHOLE Experience section on every scroll frame
   while it was on screen. Now we write the transform straight onto the
   line element, so scrolling costs one small style change per frame and
   no React work at all.
   ===================================================================== */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/browser";

export function useScrollProgress() {
  const ref = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    // Reduced motion: show the line full, no scroll effect
    if (prefersReducedMotion()) {
      bar.style.transform = "scaleY(1)";
      return;
    }
    let frame = 0;
    let last = -1; // last value written, so we skip identical writes
    const update = () => {
      frame = 0;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const start = window.innerHeight * 0.75; // starts filling at 75% down the screen
      const progress = Math.min(1, Math.max(0, (start - rect.top) / rect.height));
      // Round to 3 decimals: smaller changes are invisible on screen
      const rounded = Math.round(progress * 1000) / 1000;
      if (rounded === last) return; // above or below the list: nothing changes
      last = rounded;
      bar.style.transform = `scaleY(${rounded})`;
    };
    // At most one update per frame, however many scroll events arrive
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return [ref, barRef];
}
