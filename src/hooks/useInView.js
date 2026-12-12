/* =====================================================================
   useInView.js  —  "HAS THIS SCROLLED INTO VIEW YET?"
   =====================================================================
   Returns [ref, inView]. Put ref on an element; inView turns true the
   first time it appears on screen and stays true.
   Used by <Reveal> (rise-in effect) and the count-up number.
   With "reduce motion" on, it is true straight away.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/browser";

export function useInView(options = { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(
    () => prefersReducedMotion() || !("IntersectionObserver" in window)
  );

  useEffect(() => {
    if (inView || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(ref.current);
    // Safety net: show everything after 4 seconds even if never scrolled to
    const timer = setTimeout(() => setInView(true), 4000);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, inView];
}
