/* =====================================================================
   RoleCycler.jsx  —  CYCLES THROUGH YOUR JOB TITLES
   =====================================================================
   Shows one title at a time (PROFILE.roles in content.js, newest first),
   swapping every few seconds with a short slide-up. Screen readers get
   the whole list at once. With "reduce motion" on, it stays on the first.
   ===================================================================== */
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../lib/browser";

const SWAP_EVERY_MS = 2600;

export function RoleCycler({ roles, className = "" }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (roles.length < 2 || prefersReducedMotion()) return;
    const timer = setInterval(() => setI((n) => (n + 1) % roles.length), SWAP_EVERY_MS);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <span className={className}>
      <span className="sr-only">{roles.join(", ")}</span>
      {/* The key makes React redraw the title on each swap, replaying the animation */}
      <span key={i} aria-hidden="true" className="inline-block animate-label-in">
        {roles[i]}
      </span>
    </span>
  );
}
