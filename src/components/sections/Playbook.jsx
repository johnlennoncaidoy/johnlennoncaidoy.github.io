/* =====================================================================
   Playbook.jsx  —  "HOW I HANDLE ISSUES" (interactive)
   =====================================================================
   1. Pick one of three SIMULATED incidents.
   2. Step through the six stages of the support workflow for it, from
      "Issue reported" to "Closure". Each stage shows what happened in this
      incident, plus (folded away) my usual checklist for that stage.
   3. A ticket card follows along: its status moves New -> ... -> Closed
      and its activity log gains one line per stage. (Wide screens: beside
      the details. Phones: a status label, with the log folded away.)
   Everything here is made up to show how I work: no real systems,
   members or data. Content: WORKFLOW and INCIDENTS in content.js.

   Accessibility: the incidents and the stages are "tabs" (role="tablist"),
   so arrow keys, Home and End move between them.
   ===================================================================== */
import { useRef, useState } from "react";
import { INCIDENTS, TICKET_STATUS, WORKFLOW } from "../../data/content";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";

const pad = (n) => String(n).padStart(2, "0");

/* Arrow keys / Home / End inside a tab list: pick the next tab and focus it */
function useTabKeys(count, selected, onSelect) {
  const listRef = useRef(null);
  function onKeyDown(event) {
    const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next;
    if (event.key in moves) next = (selected + moves[event.key] + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    onSelect(next);
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  }
  return { listRef, onKeyDown };
}

/* Small "SIMULATED" label, used on every incident */
function SimulatedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-dim px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.08em] text-soft uppercase">
      Simulated
    </span>
  );
}

/* A list of short lines with accent dots */
function Bullets({ items }) {
  return (
    <ul className="m-0 grid list-none gap-2.5 p-0">
      {items.map((line) => (
        <li key={line} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-3 text-[0.9375rem] text-soft">
          <span aria-hidden="true" className="mt-[9px] size-1.5 rounded-full bg-accent" />
          {line}
        </li>
      ))}
    </ul>
  );
}

/* The ticket: status, priority and the activity log up to this stage */
function TicketLog({ incident, stage }) {
  return (
    <ol className="m-0 grid list-none gap-2 p-0">
      {incident.log.slice(0, stage + 1).map((line, i) => (
        <li key={line} className={`grid grid-cols-[12px_minmax(0,1fr)] gap-x-2 font-mono text-[0.71875rem] leading-snug ${
          i === stage ? "animate-test text-ink" : "text-dim"
        }`}>
          <span aria-hidden="true" className={`mt-[5px] size-1.5 rounded-full ${i === stage ? "bg-accent" : "bg-line"}`} />
          {line}
        </li>
      ))}
    </ol>
  );
}

function StatusChip({ stage }) {
  const closed = stage === TICKET_STATUS.length - 1;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.06em] uppercase ${
      closed ? "border border-accent text-accent" : "bg-accent text-on-accent"
    }`}>
      {closed ? "✓ " : ""}{TICKET_STATUS[stage]}
    </span>
  );
}

export function Playbook({ number }) {
  const [pick, setPick] = useState(0);   // which incident
  const [stage, setStage] = useState(0); // which workflow stage
  const choose = (i) => { setPick(i); setStage(0); };
  const incidentKeys = useTabKeys(INCIDENTS.length, pick, choose);
  const stageKeys = useTabKeys(WORKFLOW.length, stage, setStage);

  const incident = INCIDENTS[pick];
  const step = WORKFLOW[stage];
  const detail = incident.stages[stage];
  const last = WORKFLOW.length - 1;

  return (
    <Section
      id="playbook"
      number={number}
      title="How I handle issues"
      note="Pick an incident and follow it through my support workflow, stage by stage. The incidents are simulated, with made-up details: no real systems, members or data."
    >
      <Reveal>
        {/* ---------- 1. Pick an incident ---------- */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 font-mono text-xs tracking-[0.06em] text-dim uppercase">1 · Pick an incident</p>
          <SimulatedBadge />
        </div>
        <div ref={incidentKeys.listRef} role="tablist" aria-label="Simulated incidents" onKeyDown={incidentKeys.onKeyDown}
          className="grid gap-2 sm:grid-cols-3">
          {INCIDENTS.map((item, i) => {
            const active = i === pick;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`incident-tab-${item.id}`}
                aria-selected={active}
                aria-controls="playbook-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => choose(i)}
                className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors duration-300 ${
                  active ? "border-accent bg-panel" : "border-line bg-transparent hover:border-dim"
                }`}
              >
                <span className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
                  <span className={`size-2 rounded-full ${item.severity === "High" ? "bg-accent" : "bg-warn"}`} aria-hidden="true" />
                  <span className="text-dim">INC-{pad(i + 1)} · {item.severity}</span>
                </span>
                <span className={`mt-1 block text-[0.9375rem] leading-snug font-medium ${active ? "text-ink" : "text-soft"}`}>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* ---------- 2. Follow it through the workflow ---------- */}
        <p className="mt-9 mb-3 font-mono text-xs tracking-[0.06em] text-dim uppercase">2 · Follow it through the workflow</p>
        <div ref={stageKeys.listRef} role="tablist" aria-label="Workflow stages" onKeyDown={stageKeys.onKeyDown}
          className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
          {/* The line connecting the stages (wide screens), filled up to the selected one */}
          <span aria-hidden="true" className="absolute top-[18px] right-[8%] left-[8%] hidden h-px bg-line lg:block" />
          <span aria-hidden="true" className="absolute top-[18px] left-[8%] hidden h-px origin-left bg-accent transition-transform duration-500 lg:block"
            style={{ width: "84%", transform: `scaleX(${stage / last})` }} />
          {WORKFLOW.map((item, i) => {
            const active = i === stage;
            const done = i < stage;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                id={`stage-tab-${i}`}
                aria-selected={active}
                aria-controls="playbook-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setStage(i)}
                className={`relative flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors duration-300 lg:flex-col lg:gap-2 lg:border-0 lg:bg-transparent lg:px-1 lg:py-0 lg:text-center ${
                  active ? "border-accent bg-panel" : "border-line bg-transparent hover:border-dim"
                }`}
              >
                <span className={`z-[1] grid size-9 shrink-0 place-items-center rounded-full border font-mono text-xs transition-colors duration-300 ${
                  active ? "border-accent bg-accent text-on-accent" : done ? "border-accent bg-bg text-accent" : "border-line bg-bg text-dim"
                }`}>
                  {done ? "✓" : pad(i + 1)}
                </span>
                <span className={`text-[0.84375rem] leading-tight font-medium ${active ? "text-ink" : "text-soft"}`}>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* ---------- What happened at this stage ---------- */}
        <article
          key={`${pick}-${stage}`}
          id="playbook-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${stage}`}
          className="mt-5 grid animate-panel-in gap-6 rounded-xl border border-line bg-panel p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_230px]"
        >
          <div className="min-w-0">
          <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-dim uppercase">
            <span className="lg:hidden"><StatusChip stage={stage} /></span>
            INC-{pad(pick + 1)} · {incident.app} · Stage {pad(stage + 1)} of {pad(WORKFLOW.length)}
          </p>
          <h3 className="mt-1.5 mb-1 text-[1.5rem]">{step.name}</h3>
          <p className="mt-0 mb-4 text-sm text-dim italic">{step.summary}</p>
          {typeof detail === "string" ? <p className="m-0 text-[0.9375rem] text-soft">{detail}</p> : <Bullets items={detail} />}

          {/* My usual checklist for this stage, folded away to keep it short */}
          <details className="group mt-5 border-t border-line pt-3">
            <summary className="cursor-pointer list-none font-mono text-xs text-dim hover:text-ink [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="mr-1.5 inline-block transition-transform group-open:rotate-90">▸</span>
              My usual checklist for this stage
            </summary>
            <div className="mt-3"><Bullets items={step.activities} /></div>
          </details>

          {/* Phones / tablets: the ticket log, folded away */}
          <details className="group mt-3 border-t border-line pt-3 lg:hidden">
            <summary className="cursor-pointer list-none font-mono text-xs text-dim hover:text-ink [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="mr-1.5 inline-block transition-transform group-open:rotate-90">▸</span>
              Ticket log ({stage + 1} {stage ? "entries" : "entry"})
            </summary>
            <div className="mt-3"><TicketLog incident={incident} stage={stage} /></div>
          </details>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" disabled={stage === 0} onClick={() => setStage(stage - 1)}
              className="cursor-pointer border-0 bg-transparent p-0 font-mono text-xs text-dim hover:text-ink disabled:invisible">← Previous</button>
            {stage < last ? (
              <button type="button" onClick={() => setStage(stage + 1)}
                className="cursor-pointer border-0 bg-transparent p-0 font-mono text-xs text-accent hover:underline">
                Next: {WORKFLOW[stage + 1].name} →
              </button>
            ) : (
              <span className="font-mono text-xs text-accent">✓ Closed</span>
            )}
          </div>
          </div>

          {/* Wide screens: the ticket card beside the details */}
          <aside aria-label="Ticket" className="hidden self-start rounded-lg border border-line bg-bg p-4 lg:block">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink">INC-{pad(pick + 1)}</span>
              <StatusChip stage={stage} />
            </div>
            <dl className="mt-3 mb-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 font-mono text-[0.6875rem]">
              <dt className="text-dim">Priority</dt><dd className="m-0 text-soft">{incident.severity}</dd>
              <dt className="text-dim">App</dt><dd className="m-0 text-soft">{incident.app.replace(" (fictional)", "")}</dd>
            </dl>
            <p className="mt-0 mb-2 font-mono text-[0.6875rem] tracking-[0.06em] text-dim uppercase">Activity</p>
            <TicketLog incident={incident} stage={stage} />
          </aside>
        </article>
      </Reveal>
    </Section>
  );
}
