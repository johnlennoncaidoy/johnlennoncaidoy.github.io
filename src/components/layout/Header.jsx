/* Header: the draft notice and a friendly greeting at the very top.
   (Navigation lives in SideNav.jsx, floating on the right.)
   The hand waves twice when the page opens, and again on hover. */
import { PROFILE } from "../../data/content";

export function Header() {
  return (
    <>
      <div className="page-x border-b border-line py-2 text-center text-[13px] text-dim">
        Draft. Dashed boxes mark details still to add.
      </div>
      <div className="page-x">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-4">
          <a href="#top" className="group inline-flex min-h-11 items-center gap-2 font-display text-[22px] font-medium tracking-[-0.01em] no-underline">
            Hi there!
            <span
              aria-hidden="true"
              className="inline-block origin-[70%_70%] animate-wave group-hover:animate-[wave_1.6s_ease-in-out_1]"
            >
              👋
            </span>
          </a>
          <span className="font-mono text-[11px] tracking-[0.08em] text-dim uppercase max-sm:hidden">{PROFILE.roles[0]}</span>
        </div>
      </div>
    </>
  );
}
