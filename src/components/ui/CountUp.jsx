/* CountUp: a number that counts from 0 up to "to" when it scrolls into view. */
import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";
import { prefersReducedMotion } from "../../lib/browser";

export function CountUp({ to, duration = 900 }) {
  const [ref, inView] = useInView();
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0));

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3)))); // ease-out
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return <span ref={ref}>{value}</span>;
}
