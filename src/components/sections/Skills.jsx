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

   On phones each group is a short card (title, pass count, one-line
   preview of its skills) with a "Details" side rail on the right. Tapping
   it opens a bottom sheet with all of that group's skills, so the section
   stays short and doesn't overwhelm. On bigger screens every group shows
   all its chips, as before.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { SKILL_GROUPS } from "../../data/content";
import { isRecruiterMode, prefersReducedMotion } from "../../lib/browser";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";
import { SideRail } from "../ui/SideRail";
import { BottomSheet } from "../overlays/BottomSheet";

const STEP_MS = 22;        // delay between chips during a run

/* The "7/7 PASS" (or "6 IN PROGRESS") count for a group */
function Count({ group }) {
  const n = group.items.length;
  return group.exploring
    ? <span className="shrink-0 text-[0.6875rem] text-warn">{n} IN PROGRESS</span>
    : <span className="shrink-0 text-[0.6875rem] text-pass">{n}/{n} PASS</span>;
}

/* A group's skills as chips. run/offset make them tick in during a run. */
function Chips({ group, run = 0, offset = 0, id }) {
  const learning = group.exploring;
  return (
    <ul id={id} aria-label={group.title} className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
      {group.items.map((item, i) => (
        <li
          key={`${run}-${item}`}
          style={run ? { animationDelay: `${(offset + i) * STEP_MS}ms` } : undefined}
          className={`${run ? "animate-test" : ""} inline-flex max-w-full items-baseline gap-1.5 rounded-[4px] border px-2 py-1 font-mono text-[0.78125rem] leading-snug text-soft ${
            learning ? "border-dashed border-line" : "border-line bg-panel"
          }`}
        >
          <span aria-hidden="true" className={`text-[0.6875rem] ${learning ? "text-warn" : "text-pass"}`}>{learning ? "○" : "✓"}</span>
          {item}
          <span className="sr-only">{learning ? ": in progress" : ": pass"}</span>
        </li>
      ))}
    </ul>
  );
}

/* Wide screens: one group = title + count, then all its chips */
function Suite({ group, run, offset }) {
  return (
    <div className={group.exploring ? "mt-2 border-t border-dashed border-line pt-4" : "mb-4 break-inside-avoid sm:mb-5"}>
      <p className="m-0 flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="text-[0.8125rem] font-semibold text-ink">{group.title}</span>
          <span className="mt-0.5 block font-sans text-xs text-dim">{group.note}</span>
        </span>
        <Count group={group} />
      </p>
      <Chips group={group} run={run} offset={offset} />
    </div>
  );
}

/* Phones: one group = a short card. Title + count, the note, and a
   one-line preview of its skills (cut off with "…"). The side rail (or
   tapping the card) opens a bottom sheet with every skill in the group. */
function PhoneSuite({ group, index, run }) {
  const [open, setOpen] = useState(false);
  return (
    <li
      key={run}
      style={run ? { animationDelay: `${index * 90}ms` } : undefined}
      className={`${run ? "animate-test" : ""} flex overflow-hidden rounded-[6px] border ${
        group.exploring ? "border-dashed border-line" : "border-line bg-panel"
      }`}
    >
      {/* Tapping the text opens the sheet too (keyboard users use the rail) */}
      <div className="min-w-0 flex-1 cursor-pointer px-3.5 py-3" onClick={() => setOpen(true)}>
        <p className="m-0 flex items-start justify-between gap-3">
          <span className="text-[0.8125rem] font-semibold text-ink">{group.title}</span>
          <Count group={group} />
        </p>
        <p className="m-0 mt-0.5 font-sans text-xs leading-snug text-dim">{group.note}</p>
        {/* One line only: whatever doesn't fit ends in "…" (the sheet has them all) */}
        <p className="m-0 mt-1.5 truncate text-[0.75rem] text-soft">{group.items.join(" · ")}</p>
      </div>
      <SideRail label={`Show all ${group.title} skills`} open={open} onClick={() => setOpen(true)} />

      {open && (
        <BottomSheet
          title={group.title}
          subtitle={group.note}
          meta={group.exploring ? `${group.items.length} in progress` : `${group.items.length}/${group.items.length} pass`}
          onClose={() => setOpen(false)}
        >
          <Chips group={group} />
        </BottomSheet>
      )}
    </li>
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
      // Recruiter mode: no auto-play (the Run tests button still works)
      if (!isRecruiterMode() && !prefersReducedMotion()) setRun((r) => (r === 0 ? 1 : r)); // only if nobody pressed "Run tests" yet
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
    // Phones animate whole cards (fewer steps), so the run is shorter there
    const length = isPhone ? SKILL_GROUPS.length * 90 + 300 : total * STEP_MS + 300;
    const timer = setTimeout(() => setRunning(false), length);
    return () => clearTimeout(timer);
  }, [run, total, isPhone]);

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
          {isPhone ? (
            /* Phones: short cards; each opens a bottom sheet */
            <ul className="m-0 grid list-none gap-2 p-0">
              {SKILL_GROUPS.map((group, gi) => (
                <PhoneSuite key={group.title} group={group} index={gi} run={run} />
              ))}
            </ul>
          ) : (
            <>
              {/* Groups flow into columns like a newspaper (CSS columns), so a
                  short group sits under another instead of leaving a gap. */}
              <div className="sm:columns-[240px] sm:gap-x-7">
                {SKILL_GROUPS.map((group, gi) => !group.exploring && (
                  <Suite key={group.title} group={group} run={run} offset={offsets[gi]} />
                ))}
              </div>
              {/* "Learning now" runs full width underneath */}
              {SKILL_GROUPS.map((group, gi) => group.exploring && (
                <Suite key={group.title} group={group} run={run} offset={offsets[gi]} />
              ))}
            </>
          )}
        </div>
        <p aria-live="polite" className="m-0 border-t border-line px-4 py-2.5 text-[0.78125rem] text-dim sm:px-5">
          {running ? <span>Running {total} tests…</span> : <>
          <span className="text-pass">Tests: {passed} passed</span>, <span className="text-warn">{inProgress} in progress</span>, {passed + inProgress} total
          </>}
        </p>
        </div>
      </Reveal>
    </Section>
  );
}
