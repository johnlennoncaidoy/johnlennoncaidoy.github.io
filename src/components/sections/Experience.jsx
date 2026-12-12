/* =====================================================================
   Experience.jsx  —  CAREER TIMELINE (oldest first)
   =====================================================================
   Wide screens (1024px and up):
     Left: the timeline. A line fills with the accent colour as you
     scroll, and each job's marker lights up when the line reaches it.
     Right: a panel that stays in place (sticky) and shows the full
     details of the job you're on, so the text never scrolls away while
     you read it. Click a job to show it straight away.

   Phones and tablets:
     Each job is a full card in the timeline, always fully visible.

   The current job is highlighted. Content: EXPERIENCE in content.js.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE } from "../../data/content";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Section } from "../layout/Section";
import { Placeholder, ValueOr } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";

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

/* The full details of one job (used in the sticky panel and the phone cards) */
function JobDetails({ job, big = false }) {
  return (
    <>
      <Meta job={job} />
      <h3 className={big || job.current ? "text-[clamp(26px,3vw,32px)]" : "text-[26px]"}>{job.role}</h3>
      <p className="mt-1 mb-0 font-semibold"><ValueOr value={job.company} hint="Add company" /></p>
      {job.note && <p className="mt-1 mb-0 text-sm text-dim italic">{job.note}</p>}
      <Focus job={job} />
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

export function Experience({ number }) {
  const [listRef, progress] = useScrollProgress();
  const [selected, setSelected] = useState(0);   // which job the panel shows
  const [reached, setReached] = useState(-1);    // furthest job the line has reached
  const itemRefs = useRef([]);

  // As each job crosses the middle of the screen, select it and mark it reached
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = Number(entry.target.dataset.index);
          setSelected(i);
          setReached((r) => Math.max(r, i));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const job = EXPERIENCE[selected];

  return (
    <Section id="experience" number={number} title="Experience" note="Oldest first, from my first job to where I am now.">
      <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        {/* ---------- Timeline ---------- */}
        <ol ref={listRef} className="relative m-0 list-none py-0 pr-0 pl-10 sm:pl-12">
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-4 w-px bg-line" />
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-4 w-px origin-top bg-accent" style={{ transform: `scaleY(${progress})` }} />

          {EXPERIENCE.map((item, i) => (
            <li
              key={item.role}
              ref={(el) => (itemRefs.current[i] = el)}
              data-index={i}
              className="relative pb-10 last:pb-0 lg:min-h-[34vh] lg:pb-0 lg:last:min-h-0"
            >
              <Marker index={i} lit={i <= reached} current={item.current} />

              {/* Phones / tablets: the full card, always readable */}
              <Reveal className={`lg:hidden ${item.current ? "rounded-lg border border-accent/50 bg-panel p-5 sm:p-6" : ""}`}>
                <JobDetails job={item} />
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
              className={`animate-panel-in rounded-xl border p-7 ${job.current ? "border-accent/50 bg-panel" : "border-line bg-panel/60"}`}
            >
              <p className="mb-4 font-mono text-[11px] tracking-[0.08em] text-dim uppercase">
                Role {pad(selected + 1)} of {pad(EXPERIENCE.length)}
              </p>
              <JobDetails job={job} big />
            </article>
          </div>
        </div>
      </div>
    </Section>
  );
}
