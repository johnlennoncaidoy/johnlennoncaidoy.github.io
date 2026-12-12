/* =====================================================================
   RoleCycler.jsx  —  CYCLES THROUGH YOUR JOB TITLES
   =====================================================================
   Shows one title at a time (PROFILE.roles in content.js, newest first;
   keep it to 4), swapping every 3.2 seconds with a soft cross-fade.

   How it stays steady: all titles sit on top of each other in the same
   spot, and only the current one is visible. The space is always as big
   as the LONGEST title, so the text below never jumps up and down when
   a shorter or longer title comes in (this mattered most on phones).

   Screen readers get the whole list at once. With "reduce motion" on,
   it stays on the first title.
   ===================================================================== */
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../lib/browser";

const SWAP_EVERY_MS = 3200;

export function RoleCycler({ roles, className = "" }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (roles.length < 2 || prefersReducedMotion()) return;
    const timer = setInterval(() => setI((n) => (n + 1) % roles.length), SWAP_EVERY_MS);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <span className={`inline-grid ${className}`}>
      <span className="sr-only">{roles.join(", ")}</span>
      {roles.map((role, n) => (
        <span
          key={role}
          aria-hidden="true"
          className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
            n === i ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
          }`}
        >
          {role}
        </span>
      ))}
    </span>
  );
}
