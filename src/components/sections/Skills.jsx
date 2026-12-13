/* =====================================================================
   Skills.jsx  —  SKILLS, WRITTEN AS A TEST RUN
   =====================================================================
   Each group in SKILL_GROUPS is a test suite, shown as a box of small
   "chips" (one chip per skill) with ONE pass count for the whole group.
   Used at work = PASS (✓, solid chip).
   Groups marked exploring = IN PROGRESS (○, dashed chip: learning, not yet
   professional). The summary line at the bottom is counted automatically.

   The first time the box scrolls into view, the test run plays by itself.
   "▶ Run tests" replays it: each chip ticks in one after another, then the
   summary appears. (Visitors who prefer less motion see it all at once.)

   On phones each group folds (tap its title to open it), with the first
   two open, so the section stays about one screen tall. On bigger screens
   every group is always open.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { SKILL_GROUPS } from "../../data/content";
import { prefersReducedMotion } from "../../lib/browser";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";

const STEP_MS = 22;        // delay between chips during a run
const OPEN_ON_PHONE = 2;   // how many groups start open on phones

/* The "7/7 PASS" (or "6 IN PROGRESS") count for a group */
function Count({ group }) {
  const n = group.items.length;
  return group.exploring
    ? <span className="shrink-0 text-[11px] text-warn">{n} IN PROGRESS</span>
    : <span className="shrink-0 text-[11px] text-pass">{n}/{n} PASS</span>;
}

/* One group: title + count, then its chips */
function Suite({ group, index, run, offset, isPhone }) {
  const learning = group.exploring;
  const [open, setOpen] = useState(index < OPEN_ON_PHONE);
  const showChips = !isPhone || open;
  const listId = `skills-${index}`;

  const titleRow = (
    <>
      <span className="min-w-0">
        <span className="text-[13px] font-semibold text-ink">
          <span aria-hidden="true" className={`mr-1.5 inline-block text-dim transition-transform ${isPhone && open ? "rotate-90" : ""}`}>▸</span>
          {group.title}
        </span>
        <span className="mt-0.5 block font-sans text-xs text-dim">{group.note}</span>
      </span>
      <Count group={group} />
    </>
  );

  return (
    <div className={learning ? "mt-2 border-t border-dashed border-line pt-4" : "mb-4 break-inside-avoid sm:mb-5"}>
      {isPhone ? (
        // Phones: the title is a button that folds the chips
        <button type="button" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}
          className="flex min-h-11 w-full cursor-pointer items-start justify-between gap-3 border-0 bg-transparent p-0 text-left font-mono">
          {titleRow}
        </button>
      ) : (
        <p className="m-0 flex items-start justify-between gap-3">{titleRow}</p>
      )}

      {showChips && (
        <ul id={listId} aria-label={group.title} className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
          {group.items.map((item, i) => (
            <li
              key={`${run}-${item}`}
              style={run ? { animationDelay: `${(offset + i) * STEP_MS}ms` } : undefined}
              className={`${run ? "animate-test" : ""} inline-flex max-w-full items-baseline gap-1.5 rounded-[4px] border px-2 py-1 text-[12.5px] leading-snug text-soft ${
                learning ? "border-dashed border-line" : "border-line bg-panel"
              }`}
            >
              <span aria-hidden="true" className={`text-[11px] ${learning ? "text-warn" : "text-pass"}`}>{learning ? "○" : "✓"}</span>
              {item}
              <span className="sr-only">{learning ? ": in progress" : ": pass"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Skills({ number }) {
  const isPhone = useMediaQuery("(max-width: 639px)");
  const [run, setRun] = useState(0);         // how many times the test run has played
  const boxRef = useRef(null);

  // Play the run once, by itself, when the box first scrolls into view.
  // (Same moment the box fades in, so the chips tick in as it appears.)
  useEffect(() => {
    const box = boxRef.current;
    if (!box || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRun((r) => (r === 0 ? 1 : r)); // only if nobody pressed "Run tests" yet
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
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
      compact
      note="Written as a test run. Pass means I've used it at work or in my studies. In progress means I'm learning it."
    >
      <Reveal className="rounded-[4px] border border-line bg-plate font-mono">
        <div ref={boxRef}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-1.5 text-xs sm:px-5 text-dim">
          <span aria-hidden="true">$ run-tests --suite skills</span>
          <button type="button" onClick={() => setRun(run + 1)} disabled={running}
            className="min-h-9 cursor-pointer rounded-[4px] border border-line bg-transparent px-2.5 font-mono text-xs text-ink transition-colors hover:border-accent disabled:cursor-default disabled:opacity-50">
            {running ? "Running…" : "▶ Run tests"}
          </button>
        </div>
        <div className="p-4 sm:px-5 sm:py-[18px]">
          {/* Groups flow into columns like a newspaper (CSS columns), so a
              short group sits under another instead of leaving a gap. */}
          <div className="sm:columns-[240px] sm:gap-x-7">
            {SKILL_GROUPS.map((group, gi) => !group.exploring && (
              <Suite key={group.title} group={group} index={gi} run={run} offset={offsets[gi]} isPhone={isPhone} />
            ))}
          </div>
          {/* "Learning now" runs full width underneath */}
          {SKILL_GROUPS.map((group, gi) => group.exploring && (
            <Suite key={group.title} group={group} index={gi} run={run} offset={offsets[gi]} isPhone={isPhone} />
          ))}
        </div>
        <p aria-live="polite" className="m-0 border-t border-line px-4 py-2.5 text-[12.5px] text-dim sm:px-5">
          {running ? <span>Running {total} tests…</span> : <>
          <span className="text-pass">Tests: {passed} passed</span>, <span className="text-warn">{inProgress} in progress</span>, {passed + inProgress} total
          </>}
        </p>
        </div>
      </Reveal>
    </Section>
  );
}
