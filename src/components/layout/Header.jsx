/* Header: a friendly greeting at the very top.
   (Navigation lives in SideNav.jsx, floating on the right.)
   The hand waves twice when the page opens, and again on hover. */
import { PROFILE } from "../../data/content";

/* recruiter / onToggleRecruiter: the "Recruiter mode" pill on the right.
   Same setting as the switch in the Themes & preferences window; tapping
   it switches and keeps it right away (usePreferences.js). */
export function Header({ recruiter = false, onToggleRecruiter }) {
  return (
    <>
      <div className="page-x">
        <div className="mx-auto flex min-h-16 max-w-[1360px] items-center justify-between gap-4">
          <a href="#top" className="group inline-flex min-h-11 items-center gap-2 font-display text-[1.375rem] font-medium tracking-[-0.01em] no-underline">
            Hi there!
            <span
              aria-hidden="true"
              className="inline-block origin-[70%_70%] animate-wave group-hover:animate-[wave_1.6s_ease-in-out_1]"
            >
              👋
            </span>
          </a>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-dim uppercase max-sm:hidden">{PROFILE.roles[0]}</span>
            {onToggleRecruiter && (
              <button
                type="button"
                aria-pressed={recruiter}
                onClick={onToggleRecruiter}
                title={recruiter ? "Back to the normal layout" : "Experience, skills and CV first, fewer moving parts"}
                // Same small mono caps as the job title beside it. Active: the
                // dot turns accent and the outline and text get stronger.
                // The ::after keeps a 44px tap area around the small pill.
                className={`relative inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-full border bg-transparent px-3 font-mono text-[0.6875rem] tracking-[0.08em] uppercase transition-colors after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[""] ${
                  recruiter ? "border-accent text-ink" : "border-line text-dim hover:border-dim hover:text-ink"
                }`}
              >
                <span aria-hidden="true" className={`size-1.5 rounded-full ${recruiter ? "bg-accent shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_25%,transparent)]" : "border border-dim"}`} />
                Recruiter mode
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
