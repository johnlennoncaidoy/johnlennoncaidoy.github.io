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
     Each job is a card in the timeline. Tap the "View responsibilities"
     dropdown bar to open its details (all start closed, to keep the page short).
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
function Focus({ job }) {
  if (!job.focus?.length) return null;
  return (
    <ul aria-label="Key responsibilities" className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0">
      {job.focus.map((item) => (
        <li key={item} className={`rounded-full border px-2.5 py-0.5 font-mono text-xs leading-5 ${job.current ? "border-accent/50 text-ink" : "border-line text-soft"}`}>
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
export function Stats({ stats, className = "" }) {
  if (!stats?.length) return null;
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
function Highlights({ job }) {
  if (!job.highlights?.length) return null;
  return (
    <ul aria-label="What I do" className="m-0 mt-5 grid list-none gap-3 p-0">
      {job.highlights.map((item) => (
        <li key={item.title} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-3 text-[15px]">
          <span aria-hidden="true" className="mt-[9px] size-1.5 rounded-full bg-accent" />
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

/* Phones / tablets: a job card that opens and closes.
   The role, company and dates always show; the "View responsibilities" dropdown reveals
   the numbers, highlights and focus labels. All start closed. */
function PhoneJob({ job, index }) {
  const [open, setOpen] = useState(false);
  const detailsId = `job-details-${index}`;
  const hasMore = job.stats?.length || job.highlights?.length || job.focus?.length;
  // A short line under the button, e.g. "4 highlights · 6 skills used"
  const summary = [
    job.highlights?.length && `${job.highlights.length} highlight${job.highlights.length > 1 ? "s" : ""}`,
    job.focus?.length && `${job.focus.length} skill${job.focus.length > 1 ? "s" : ""}`,
  ].filter(Boolean).join(" · ") || "Key numbers";
  return (
    <>
      <Meta job={job} />
      <h3 className={job.current ? "text-[clamp(26px,3vw,32px)]" : "text-[26px]"}>{job.role}</h3>
      <p className="mt-1 mb-0 font-semibold"><ValueOr value={job.company} hint="Add company" /></p>
      {job.note && <p className="mt-1 mb-0 text-sm text-dim italic">{job.note}</p>}
      {hasMore ? (
        <>
          {/* A full-width dropdown bar (easy to spot and to tap on a phone).
              It says how much is inside, and the round arrow flips when open. */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen(!open)}
            className={`mt-4 flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors duration-300 ${
              open ? "border-accent/60 bg-accent/10" : "border-line bg-panel/60 hover:border-ink/30"
            }`}
          >
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-ink">{open ? "Hide responsibilities" : "View responsibilities"}</span>
              <span className="font-mono text-[11px] text-dim">{summary}</span>
            </span>
            <span
              aria-hidden="true"
              className={`grid size-8 shrink-0 place-items-center rounded-full border text-sm transition-transform duration-300 ${
                open ? "rotate-180 border-accent bg-accent text-on-accent" : "border-line text-accent"
              }`}
            >
              ▾
            </span>
          </button>
          {/* The grid-rows trick animates the height smoothly from 0 to auto */}
          <div id={detailsId} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="min-h-0 overflow-hidden" inert={!open}>
              <Stats stats={job.stats} className="mt-3" />
              <Highlights job={job} />
              <Focus job={job} />
            </div>
          </div>
        </>
      ) : null}
    </>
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
      <nav aria-label="Jump to a role" className="mb-8 flex flex-wrap items-center gap-2 lg:hidden">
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
              className={`relative scroll-mt-[72px] pb-10 last:pb-0 lg:pb-0 ${i === 0 ? "lg:min-h-[50vh]" : "lg:min-h-[34vh]"}`}
            >
              <Marker index={i} lit={i <= reached} current={item.current} />

              {/* Phones / tablets: the full card, always readable */}
              <Reveal className={`lg:hidden ${item.current ? "rounded-lg border border-accent/50 bg-panel p-5 sm:p-6" : ""}`}>
                <PhoneJob job={item} index={i} />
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
