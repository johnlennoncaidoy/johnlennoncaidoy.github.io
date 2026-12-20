/* =====================================================================
   RecruiterBar.jsx  —  THE COMPACT SUMMARY STRIP (Recruiter mode only)
   =====================================================================
   A slim bar pinned to the top of the screen. It appears once the hero
   (which already shows the same facts and buttons) has scrolled out of
   view, so the key facts and the CV are always one tap away without
   repeating what is on screen. It only reuses existing content:
   the current role and Java years from QUICK_FACTS, the CV file, and the
   60-second summary window.
   ===================================================================== */
import { useCallback, useEffect, useState } from "react";
import { PROFILE, QUICK_FACTS } from "../../data/content";
import { publicFile } from "../../lib/browser";
import { QuickView } from "../overlays/QuickView";

export function RecruiterBar() {
  const [shown, setShown] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const closeQuick = useCallback(() => setQuickOpen(false), []);

  // Show the bar only while the hero (#top) is out of view
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const [role, java] = QUICK_FACTS; // "Current role" and "Java development"
  const button = "inline-flex min-h-10 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-sm font-semibold no-underline max-sm:px-3 max-sm:text-[0.8125rem]";

  return (
    <>
      <div
        role="region"
        aria-label="Recruiter summary"
        inert={!shown}
        className={`fixed inset-x-0 top-0 z-20 border-b border-line bg-bg shadow-[0_6px_24px_rgb(0_0_0/0.18)] transition-transform duration-300 ${
          shown ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="page-x">
          <div className="mx-auto flex min-h-14 max-w-[1360px] items-center justify-between gap-3">
            <p className="m-0 min-w-0 flex-1 truncate text-sm text-soft">
              <b className="font-semibold text-ink"><span className="max-sm:hidden">{PROFILE.fullName}</span><span className="sm:hidden">{PROFILE.name}</span></b>
              <span className="text-dim"> · </span>{role.value}
              <span className="max-md:hidden"><span className="text-dim"> · </span>{java.label}: {java.value}</span>
            </p>
            <div className="flex shrink-0 items-center gap-2 max-sm:gap-1.5">
              <button type="button" onClick={() => setQuickOpen(true)} aria-haspopup="dialog"
                className={`${button} border border-line bg-transparent text-ink hover:border-dim`}>
                <span className="max-sm:hidden">60-second summary</span>
                <span className="sm:hidden">Summary</span>
              </button>
              {PROFILE.cvFile && (
                <a href={publicFile(PROFILE.cvFile)} download className={`${button} bg-accent text-on-accent hover:opacity-90`}>
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      {quickOpen && <QuickView onClose={closeQuick} />}
    </>
  );
}
