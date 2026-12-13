/* =====================================================================
   Skills.jsx  —  SKILLS, WRITTEN AS A TEST RUN
   =====================================================================
   Each group in SKILL_GROUPS is a test suite. Used at work = PASS.
   Groups marked exploring = IN PROGRESS (learning, not yet professional).
   The summary line at the bottom is counted automatically.
   "▶ Run tests" replays the run: each line ticks in one after another,
   then the summary appears. (Visitors who prefer less motion see it at once.)
   ===================================================================== */
import { useEffect, useState } from "react";
import { SKILL_GROUPS } from "../../data/content";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";

const STEP_MS = 22; // delay between lines during a run

function Suite({ group, run, offset }) {
  const wide = group.exploring;
  return (
    <div className={wide ? "col-span-full border-t border-dashed border-line pt-5" : ""}>
      <p className="mb-2.5 text-[13px] font-semibold text-ink">
        ▸ {group.title}
        <span className="mt-0.5 block font-sans text-xs font-normal text-dim">{group.note}</span>
      </p>
      <ul className={`m-0 grid list-none gap-[5px] p-0 ${wide ? "gap-x-9 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]" : ""}`}>
        {group.items.map((item, i) => (
          <li
            key={`${run}-${item}`}
            style={run ? { animationDelay: `${(offset + i) * STEP_MS}ms` } : undefined}
            className={`${run ? "animate-test" : ""} grid grid-cols-[1.3em_minmax(0,1fr)_auto] items-baseline gap-1.5 text-[13px] text-soft`}
          >
            <span className={wide ? "text-warn" : "text-pass"}>{wide ? "○" : "✓"}</span>
            <span>{item}</span>
            <span className="text-[11px] text-dim">{wide ? "IN PROGRESS" : "PASS"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills({ number }) {
  const [run, setRun] = useState(0);         // how many times "Run tests" was pressed
  const [running, setRunning] = useState(false);
  const passed = SKILL_GROUPS.filter((g) => !g.exploring).reduce((n, g) => n + g.items.length, 0);
  const inProgress = SKILL_GROUPS.filter((g) => g.exploring).reduce((n, g) => n + g.items.length, 0);

  // Where each group's lines start in the overall run order
  const offsets = SKILL_GROUPS.map((_, gi) => SKILL_GROUPS.slice(0, gi).reduce((n, g) => n + g.items.length, 0));
  const total = passed + inProgress;

  // Hide the summary until the last line has ticked in
  useEffect(() => {
    if (!run) return;
    setRunning(true); // eslint-disable-line react-hooks/set-state-in-effect
    const timer = setTimeout(() => setRunning(false), total * STEP_MS + 300);
    return () => clearTimeout(timer);
  }, [run, total]);

  return (
    <Section
      id="skills"
      number={number}
      title="Skills"
      tone="panel"
      note="Written as a test run. Pass means I've used it at work or in my studies. In progress means I'm learning it."
    >
      <Reveal className="rounded-[4px] border border-line bg-plate font-mono">
        <div className="flex items-center justify-between gap-3 border-b border-line px-[18px] py-1.5 text-xs text-dim">
          <span aria-hidden="true">$ run-tests --suite skills</span>
          <button type="button" onClick={() => setRun(run + 1)} disabled={running}
            className="min-h-9 cursor-pointer rounded-[4px] border border-line bg-transparent px-2.5 font-mono text-xs text-ink transition-colors hover:border-accent disabled:cursor-default disabled:opacity-50">
            {running ? "Running…" : "▶ Run tests"}
          </button>
        </div>
        <div className="grid gap-x-9 gap-y-7 p-[18px] sm:grid-cols-2 sm:p-[22px] lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => <Suite key={group.title} group={group} run={run} offset={offsets[gi]} />)}
        </div>
        <p aria-live="polite" className="m-0 border-t border-line px-[22px] py-3 text-[12.5px] text-dim">
          {running ? <span>Running {total} tests…</span> : <>
          <span className="text-pass">Tests: {passed} passed</span>, <span className="text-warn">{inProgress} in progress</span>, {passed + inProgress} total
          </>}
        </p>
      </Reveal>
    </Section>
  );
}
