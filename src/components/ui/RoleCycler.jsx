/* =====================================================================
   RoleCycler.jsx  —  CYCLES THROUGH YOUR JOB TITLES
   =====================================================================
   Shows one title at a time (PROFILE.roles in content.js, newest first;
   keep it to 4), with a soft cross-fade every 3.2 seconds. Four small
   dots after the title show which one you're on (style 12 from the demo).

   Hover over the title, focus it with the keyboard, or tap it on a phone:
   the rotation pauses and a small list shows all four titles, with the
   current one marked. Escape or tapping elsewhere closes it.

   All titles sit on top of each other, so the space is always as big as
   the longest one and nothing below it jumps. Screen readers get the
   whole list. With "reduce motion" on, it stays on the first title.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { isRecruiterMode, prefersReducedMotion } from "../../lib/browser";

const SWAP_EVERY_MS = 3200;

export function RoleCycler({ roles, className = "" }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);   // the "all titles" list
  const boxRef = useRef(null);

  // Rotate, unless the list is open
  useEffect(() => {
    if (open || roles.length < 2 || prefersReducedMotion()) return;
    // Recruiter mode and "Animations: Reduced" can be switched on later,
    // so the check runs on every tick: the title then simply stays put.
    const timer = setInterval(() => {
      if (prefersReducedMotion() || isRecruiterMode()) return;
      setI((n) => (n + 1) % roles.length);
    }, SWAP_EVERY_MS);
    return () => clearInterval(timer);
  }, [open, roles.length]);

  // Close the list on Escape or a tap outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onTap = (e) => !boxRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, [open]);

  return (
    <span
      ref={boxRef}
      className={`relative inline-flex items-baseline gap-2 ${className}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="all-roles"
        aria-label={`My roles: ${roles.join(", ")}. Show all`}
        onClick={(e) => setOpen((o) => (e.nativeEvent.pointerType === "mouse" ? true : !o))}
        onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
        onBlur={() => setOpen(false)}
        className="inline-grid cursor-help border-0 border-b border-dashed border-transparent bg-transparent p-0 text-left text-inherit transition-colors hover:border-line"
      >
        {roles.map((role, n) => (
          <span
            key={role}
            aria-hidden="true"
            className={`col-start-1 row-start-1 transition-opacity duration-500 ease-out motion-reduce:transition-none ${n === i ? "opacity-100" : "opacity-0"}`}
          >
            {role}
          </span>
        ))}
      </button>

      {/* Step dots: which title is showing */}
      <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-[5px] self-center">
        {roles.map((role, n) => (
          <span key={role} className={`h-1.5 rounded-full transition-all duration-300 ${n === i ? "w-4 bg-accent" : "w-1.5 bg-line"}`} />
        ))}
      </span>

      {/* All titles, shown on hover / focus / tap */}
      <span
        id="all-roles"
        role="tooltip"
        className={`absolute top-[calc(100%+8px)] left-0 z-10 w-max max-w-[min(320px,80vw)] rounded-lg border border-line bg-bg px-3.5 py-3 shadow-[0_10px_30px_rgb(0_0_0/0.3)] transition duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <span className="mb-1.5 block font-mono text-[0.6875rem] tracking-[0.08em] text-dim uppercase">All my roles, newest first</span>
        <span className="grid gap-1">
          {roles.map((role, n) => (
            <span key={role} className={`flex items-baseline gap-2 text-sm ${n === i ? "text-ink" : "text-soft"}`}>
              <span className={`font-mono text-[0.6875rem] ${n === i ? "text-accent" : "text-dim"}`}>0{n + 1}</span>
              {role}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
