/* =====================================================================
   Focus.jsx  —  "WHERE I'M FOCUSED" (shown at the bottom of About)
   =====================================================================
   1. A highlighted card for the long-term goal (AI Engineering).
   2. Two short lists side by side:
        "Doing now"             what you do in your work today
        "Backed by experience"  areas you have real job experience in
   Content: FOCUS in src/data/content.js. No animations on purpose,
   apart from the gentle fade-in that every section uses.
   ===================================================================== */
import { FOCUS } from "../../data/content";
import { Reveal } from "../ui/Reveal";

/* One short list: a small heading, then name + one line each */
function FocusList({ list, marker }) {
  if (!list?.items?.length) return null;
  return (
    <div>
      <h4 className="mb-3 font-mono text-[0.71875rem] font-normal tracking-[0.08em] text-dim uppercase">{list.title}</h4>
      <ul className="m-0 list-none border-t border-line p-0">
        {list.items.map((item) => (
          <li key={item.name} className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-3 border-b border-line py-3.5">
            <span aria-hidden="true" className={`mt-[7px] size-2 rounded-full ${marker}`} />
            <div>
              <p className="m-0 font-medium text-ink">{item.name}</p>
              <p className="m-0 mt-0.5 text-sm text-soft">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Focus() {
  const { goal, now, base } = FOCUS;
  return (
    <div className="mt-[clamp(48px,6vw,72px)]">
      <h3 className="mb-6 text-[clamp(1.625rem,2.6vw,2rem)]">Where I'm focused</h3>

      {/* ---------- Long-term goal: the highlighted card ---------- */}
      <Reveal className="rounded-xl border border-accent/50 bg-panel p-[clamp(20px,3vw,32px)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.08em] text-on-accent uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-on-accent" /> {goal.tag}
        </span>
        <div className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="m-0 font-display text-[clamp(2rem,3.4vw,2.625rem)] leading-none text-balance">
              {goal.title}<span className="text-accent">.</span>
            </p>
            <p className="m-0 mt-3 max-w-[30em] text-soft">{goal.text}</p>
          </div>
          <ul aria-label={`${goal.title}: areas`} className="m-0 flex list-none flex-wrap content-start gap-2 p-0">
            {goal.items.map((item) => (
              <li key={item} className="rounded-[16px] border border-accent/50 px-3 py-1 text-sm text-ink">{item}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* ---------- Doing now + Backed by experience ---------- */}
      <Reveal delay={70} className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <FocusList list={now} marker="bg-accent" />
        <FocusList list={base} marker="border border-dim bg-transparent" />
      </Reveal>
    </div>
  );
}
