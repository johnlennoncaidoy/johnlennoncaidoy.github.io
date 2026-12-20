/* =====================================================================
   Ticker.jsx  —  THE MOVING STRIP OF TOOLS
   =====================================================================
   Lists every skill used at work (groups marked exploring are left out).
   The list is drawn twice and slides left by exactly half its width,
   so the loop has no visible jump. Hover to pause.
   Hidden from screen readers: the Skills section lists the same things.
   ===================================================================== */
import { SKILL_GROUPS } from "../../data/content";

export function Ticker() {
  const tools = SKILL_GROUPS.filter((g) => !g.exploring).flatMap((g) => g.items);
  return (
    <div aria-hidden="true" className="group overflow-hidden bg-accent text-on-accent">
      <div className="flex w-max animate-ticker group-hover:[animation-play-state:paused]">
        {[...tools, ...tools].map((tool, i) => (
          <span key={i} className="py-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.08em] whitespace-nowrap uppercase after:mx-7 after:opacity-60 after:content-['✱']">
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}
