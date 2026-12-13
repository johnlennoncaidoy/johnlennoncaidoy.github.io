/* =====================================================================
   Experience.jsx  —  CAREER TIMELINE (newest first)
   =====================================================================
   Wide screens (1024px and up):
     Left: the timeline. A line fills with the accent colour as you
     scroll, and each job's marker lights up when the line reaches it.
     Right: a panel that stays in place (sticky) and shows the full
     details of the job you're on, so the text never scrolls away while
     you read it. Under it: dots, a "Role 02 of 05" counter and
     previous / next arrows. Click a job, a dot or an arrow to go there.

   Phones and tablets:
     Each job is a compact card in the timeline. Tap the "side rail" on
     the right edge of a card to open its details in a bottom sheet (all start closed, to keep the page short).
     A row of numbered chips above shows how many roles there are;
     tapping one scrolls to that card.

   The current job is highlighted. Content: EXPERIENCE in content.js.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE } from "../../data/content";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Section } from "../layout/Section";
import { Placeholder, ValueOr } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { JobSheet } from "../overlays/JobSheet";

const pad = (n) => String(n).padStart(2, "0");

/* Duration, dates and any "add dates" placeholder, in one row */
function Meta({ job }) {
  return (
    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
      {job.current && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] tracking-[0.08em] text-on-accent uppercase">
          <span className="size-1.5 rounded-full bg-on-accent" /> Current role
        </span>
      )}
      {job.duration && <span className="font-mono text-xs text-accent">{job.duration}</span>}
      {job.period && <span className="text-sm text-dim">{job.period}</span>}
      {job.todo && <span className="text-sm"><Placeholder>{job.todo}</Placeholder></span>}
    </div>
  );
}

/* Responsibilities as small rounded labels */
function Focus({ job, compact = false }) {
  if (!job.focus?.length) return null;
  return (
    <ul aria-label="Key responsibilities" className={`m-0 flex list-none flex-wrap p-0 ${compact ? "mt-3 gap-1" : "mt-4 gap-1.5"}`}>
      {job.focus.map((item) => (
        <li key={item} className={`rounded-full border font-mono ${compact ? "px-2 text-[11px] leading-5" : "px-2.5 py-0.5 text-xs leading-5"} ${job.current ? "border-accent/50 text-ink" : "border-line text-soft"}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

/* A stat like "800+", "~180" or "≤1 day": the number part counts up once
   when it scrolls into view; the symbols and words around it stay put. */
function StatValue({ value }) {
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);
  if (!match) return value;
  const [, before, number, after] = match;
  return <>{before}<CountUp to={Number(number)} />{after}</>;
}

/* Big numbers for a job (stats in content.js). Shown at the top. */
export function Stats({ stats, className = "", compact = false }) {
  if (!stats?.length) return null;
  // strip (phone sheet): one row of small chips you can swipe sideways
  if (compact === "strip") {
    return (
      <dl className={`-mx-5 my-0 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] ${className}`}>
        {stats.map((stat) => (
          <div key={stat.label} className="flex shrink-0 items-baseline gap-1.5 rounded-lg border border-line px-2.5 py-1.5">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="m-0 font-display text-[18px] leading-none text-accent-2"><StatValue value={stat.value} /></dd>
            <dd className="m-0 text-[11px] whitespace-nowrap text-dim" aria-hidden="true">{stat.label}</dd>
          </div>
        ))}
      </dl>
    );
  }
  // compact: always 2 small tiles per row, number above label
  if (compact) {
    return (
      <dl className={`m-0 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line ${className}`}>
        {stats.map((stat) => (
          <div key={stat.label} className="bg-panel px-2.5 py-2">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="m-0 font-display text-[20px] leading-none text-accent-2"><StatValue value={stat.value} /></dd>
            <dd className="m-0 mt-1 text-[11px] leading-snug text-dim" aria-hidden="true">{stat.label}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className={`m-0 grid gap-px overflow-hidden rounded-lg border border-line bg-line ${stats.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"} ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-baseline gap-3 bg-panel px-3 py-2.5 sm:block sm:py-3">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="m-0 min-w-[3.2em] shrink-0 font-display text-[clamp(22px,2.4vw,28px)] leading-none text-accent-2"><StatValue value={stat.value} /></dd>
          <dd className="m-0 text-xs leading-snug text-dim sm:mt-1.5" aria-hidden="true">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/* What you do in a job: short bold lead + one line each */
function Highlights({ job, compact = false }) {
  if (!job.highlights?.length) return null;
  return (
    <ul aria-label="What I do" className={`m-0 grid list-none p-0 ${compact ? "mt-3 gap-2" : "mt-5 gap-3"}`}>
      {job.highlights.map((item) => (
        <li key={item.title} className={`grid grid-cols-[10px_minmax(0,1fr)] ${compact ? "gap-x-2 text-[14px] leading-snug" : "gap-x-3 text-[15px]"}`}>
          <span aria-hidden="true" className={`${compact ? "mt-[7px]" : "mt-[9px]"} size-1.5 rounded-full bg-accent`} />
          <p className="m-0 text-soft"><b className="font-semibold text-ink">{item.title}.</b> {item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* The full details of one job (used in the sticky panel and the phone cards) */
function JobDetails({ job, big = false }) {
  return (
    <>
      <Meta job={job} />
      <h3 className={big || job.current ? "text-[clamp(26px,3vw,32px)]" : "text-[26px]"}>{job.role}</h3>
      <p className="mt-1 mb-0 font-semibold"><ValueOr value={job.company} hint="Add company" /></p>
      {job.note && <p className="mt-1 mb-0 text-sm text-dim italic">{job.note}</p>}
      <Stats stats={job.stats} className="mt-5" />
      <Highlights job={job} />
      <Focus job={job} />
    </>
  );
}

/* Small section label with a line after it, e.g. "WHAT I DO ———" */
function SheetLabel({ children }) {
  return (
    <p className="mt-4 mb-0 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-dim uppercase after:h-px after:flex-1 after:bg-line">
      {children}
    </p>
  );
}

/* Phones / tablets: a compact job card that never grows.
   The dates, role, company and note always show. The whole right edge of
   the card is a "side rail" button (arrow + "Details" written sideways).
   Tapping it (or the heading) opens a bottom sheet with the rest:
   numbers, "What I do" points and skill labels (overlays/JobSheet.jsx). */
function PhoneJob({ job }) {
  const [open, setOpen] = useState(false);
  const hasMore = job.stats?.length || job.highlights?.length || job.focus?.length;
  return (
    <div
      className={`flex overflow-hidden rounded-lg border ${job.current ? "border-accent/50 bg-panel" : "border-line bg-panel/30"}`}
    >
      {/* Heading: tapping it opens the sheet too (keyboard users use the rail button) */}
      <div className={`min-w-0 flex-1 p-4 ${hasMore ? "cursor-pointer" : ""}`} onClick={hasMore ? () => setOpen(true) : undefined}>
        <Meta job={job} />
        <h3 className={`leading-tight ${job.current ? "text-[24px]" : "text-[21px]"}`}>{job.role}</h3>
        <p className="mt-0.5 mb-0 text-[15px] font-semibold"><ValueOr value={job.company} hint="Add company" /></p>
        {job.note && <p className="mt-0.5 mb-0 text-[13px] leading-snug text-dim italic">{job.note}</p>}
      </div>

      {hasMore ? (
        <>
          {/* The side rail: a strip down the full right edge of the card */}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label={`Show details for ${job.role}`}
            onClick={() => setOpen(true)}
            className={`flex w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-2 border-0 border-l border-dashed border-line text-accent transition-colors duration-300 ${
              open ? "bg-accent/10" : "bg-transparent hover:bg-accent/5"
            }`}
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 rotate-180">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span aria-hidden="true" className="font-mono text-[10px] tracking-[0.14em] text-dim uppercase [writing-mode:vertical-rl]">
              Details
            </span>
          </button>

          {open && (
            <JobSheet job={job} onClose={() => setOpen(false)}>
              <Stats stats={job.stats} compact="strip" className="mt-1" />
              {job.highlights?.length ? <SheetLabel>What I do</SheetLabel> : null}
              <Highlights job={job} compact />
              {job.focus?.length ? <SheetLabel>Skills</SheetLabel> : null}
              <Focus job={job} compact />
            </JobSheet>
          )}
        </>
      ) : null}
    </div>
  );
}

/* Marker on the line: step number, filled once reached */
function Marker({ index, lit, current }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-0 -left-10 z-[1] grid size-8 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500 sm:-left-12 ${
        lit ? "border-accent bg-accent text-on-accent" : "border-line bg-bg text-dim"
      } ${current && lit ? "animate-status" : ""}`}
    >
      {pad(index + 1)}
    </span>
  );
}

/* Round dots, one per job. The selected one stretches into a pill.
   Clicking a dot calls onPick(i). Used in the sticky panel (desktop). */
function Dots({ count, selected, onPick }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onPick(i)}
          aria-label={`Show role ${i + 1} of ${count}`}
          aria-current={i === selected ? "step" : undefined}
          className="grid h-6 cursor-pointer place-items-center border-0 bg-transparent p-0"
        >
          <span
            className={`block h-2 rounded-full transition-all duration-300 ${
              i === selected ? "w-6 bg-accent" : "w-2 bg-line hover:bg-dim"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* Small round previous / next button */
function StepButton({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-transparent text-ink transition-colors hover:border-ink/40 disabled:cursor-default disabled:opacity-30 disabled:hover:border-line"
    >
      {children}
    </button>
  );
}

export function Experience({ number }) {
  const [listRef, progress] = useScrollProgress();
  const [selected, setSelected] = useState(0);   // which job the panel shows
  const [reached, setReached] = useState(-1);    // furthest job the line has reached
  const itemRefs = useRef([]);

  // While you scroll, the job whose entry has reached the middle of the
  // screen is selected (and marked "reached" on the line).
  // We measure on every scroll (once per frame) instead of waiting for an
  // entry to cross a thin line in the middle: a fast scroll could jump
  // right over that line and skip a job (the old bug: 02 and 03 only
  // showed after a click).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.5;
      let current = -1;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= middle) current = i;
      });
      if (current < 0) return; // the timeline hasn't reached the middle yet
      setSelected((old) => (old === current ? old : current));
      setReached((r) => Math.max(r, current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const job = EXPERIENCE[selected];
  const total = EXPERIENCE.length;

  // Go to job i: scroll its timeline entry to the middle of the screen.
  // The scroll check above then selects it, so the panel, the line and the
  // markers all stay in step with the page (no jumping back on scroll).
  const goToJob = (i) => {
    setSelected(i);
    // The first role starts the grid, so bring it to the top of the screen:
    // that way its (long) panel fits fully. Others go to the middle.
    itemRefs.current[i]?.scrollIntoView({ block: i === 0 ? "start" : "center" });
  };

  return (
    <Section id="experience" number={number} title="Experience" compact note="Most recent first, from where I am now back to my first job.">
      {/* Phones / tablets: a row of numbered chips, so visitors see straight
          away how many roles there are. Tapping one scrolls to that card. */}
      <nav aria-label="Jump to a role" className="mb-5 flex flex-wrap items-center gap-2 lg:hidden">
        <span className="mr-1 font-mono text-xs tracking-[0.06em] text-dim uppercase">{total} roles</span>
        {EXPERIENCE.map((item, i) => (
          <button
            key={item.role}
            type="button"
            onClick={() => goToJob(i)}
            aria-label={`Role ${i + 1}: ${item.role}`}
            className={`grid size-9 cursor-pointer place-items-center rounded-full border font-mono text-xs transition-colors duration-300 ${
              i <= reached ? "border-accent bg-accent text-on-accent" : "border-line bg-transparent text-dim"
            }`}
          >
            {pad(i + 1)}
          </button>
        ))}
      </nav>

      <div className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
        {/* ---------- Timeline ---------- */}
        <ol ref={listRef} className="relative m-0 list-none py-0 pr-0 pl-10 sm:pl-12">
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-4 w-px bg-line" />
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-4 w-px origin-top bg-linear-to-b from-accent to-accent-2" style={{ transform: `scaleY(${progress})` }} />

          {EXPERIENCE.map((item, i) => (
            <li
              key={item.role}
              ref={(el) => (itemRefs.current[i] = el)}
              data-index={i}
              className={`relative scroll-mt-[72px] pb-4 last:pb-0 lg:pb-0 ${i === 0 ? "lg:min-h-[50vh]" : "lg:min-h-[34vh]"}`}
            >
              <Marker index={i} lit={i <= reached} current={item.current} />

              {/* Phones / tablets: the full card, always readable */}
              <Reveal className="lg:hidden">
                <PhoneJob job={item} />
              </Reveal>

              {/* Wide screens: a compact entry. Click to show its details. */}
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className={`-mt-1 hidden w-full cursor-pointer rounded-lg border-0 px-3 py-2 text-left transition duration-300 lg:block ${
                  selected === i ? "bg-panel" : "bg-transparent opacity-70 hover:bg-panel/60 hover:opacity-100"
                }`}
              >
                <span className="block font-mono text-xs text-accent">
                  {item.current ? "Now" : item.duration || item.period}
                </span>
                <span className="mt-0.5 block font-display text-[22px] leading-tight text-ink">{item.role}</span>
                <span className="mt-0.5 block text-sm text-dim">{item.company || "Company to add"}</span>
              </button>
            </li>
          ))}
        </ol>

        {/* ---------- Sticky details panel (wide screens) ---------- */}
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <article
              key={selected}
              aria-live="polite"
              className={`animate-panel-in max-h-[calc(100vh-12rem)] overflow-y-auto overscroll-contain rounded-xl border p-7 ${job.current ? "border-accent/50 bg-panel" : "border-line bg-panel/60"}`}
            >
              <p className="mb-4 font-mono text-[11px] tracking-[0.08em] text-dim uppercase">
                Role {pad(selected + 1)} of {pad(total)}
              </p>
              <JobDetails job={job} big />
            </article>

            {/* Counter, dots and arrows: always visible under the panel, so
                it's clear there are more roles and how to reach them. */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <Dots count={total} selected={selected} onPick={goToJob} />
              <div className="flex items-center gap-2">
                <span className="mr-1 font-mono text-xs text-dim">
                  {selected === 0 ? "Current role" : selected < total - 1 ? "Scroll or use the arrows" : "First role"}
                </span>
                <StepButton label="Previous role" disabled={selected === 0} onClick={() => goToJob(selected - 1)}>←</StepButton>
                <StepButton label="Next role" disabled={selected === total - 1} onClick={() => goToJob(selected + 1)}>→</StepButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
