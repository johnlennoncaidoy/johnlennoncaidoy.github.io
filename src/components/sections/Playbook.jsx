/* =====================================================================
   Playbook.jsx  —  "HOW I HANDLE ISSUES" (interactive)
   =====================================================================
   Two views, picked with the switch at the top (one at a time, so the
   page stays short):
     1. The support workflow: six stages from "Issue reported" to
        "Closure". Click a stage to see what happens in it.
     2. Command center: three SIMULATED incidents. Pick one, then switch
        between Description, Impact, Investigation, Validation, Resolution.
   Everything here is made up to show how I work: no real systems,
   members or data. Content: WORKFLOW, INCIDENTS, INCIDENT_TABS in content.js.

   Accessibility: both parts are "tabs" (role="tablist"), so arrow keys,
   Home and End move between items, and screen readers announce them.
   ===================================================================== */
import { useRef, useState } from "react";
import { INCIDENTS, INCIDENT_TABS, WORKFLOW } from "../../data/content";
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
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-dim px-2.5 py-0.5 font-mono text-[11px] tracking-[0.08em] text-soft uppercase">
      Simulated
    </span>
  );
}

/* ---------- 1. The workflow stepper ---------- */
function Workflow() {
  const [stage, setStage] = useState(0);
  const keys = useTabKeys(WORKFLOW.length, stage, setStage);
  const current = WORKFLOW[stage];

  return (
    <div>
      <p className="mt-0 mb-5 text-[15px] text-soft">The six stages every issue goes through. Click one to see what I do in it.</p>

      <div
        ref={keys.listRef}
        role="tablist"
        aria-label="Workflow stages"
        onKeyDown={keys.onKeyDown}
        className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0"
      >
        {/* The line connecting the stages (wide screens), filled up to the selected one */}
        <span aria-hidden="true" className="absolute top-[18px] right-[8%] left-[8%] hidden h-px bg-line lg:block" />
        <span aria-hidden="true" className="absolute top-[18px] left-[8%] hidden h-px origin-left bg-accent transition-transform duration-500 lg:block"
          style={{ width: "84%", transform: `scaleX(${stage / (WORKFLOW.length - 1)})` }} />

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
              aria-controls="stage-panel"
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
              <span className={`text-[13.5px] leading-tight font-medium ${active ? "text-ink" : "text-soft"}`}>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div
        key={stage}
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${stage}`}
        className="mt-5 animate-panel-in rounded-xl border border-line bg-panel p-5 sm:p-6"
      >
        <p className="m-0 font-mono text-[11px] tracking-[0.08em] text-dim uppercase">
          Stage {pad(stage + 1)} of {pad(WORKFLOW.length)}
        </p>
        <h4 className="mt-1.5 mb-1 font-display text-[24px] font-normal">{current.name}</h4>
        <p className="mt-0 mb-4 text-[15px] text-soft">{current.summary}</p>
        <ul className="m-0 grid list-none gap-2.5 p-0">
          {current.activities.map((a) => (
            <li key={a} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-3 text-[15px] text-soft">
              <span aria-hidden="true" className="mt-[9px] size-1.5 rounded-full bg-accent" />
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex justify-between gap-3">
          <button type="button" disabled={stage === 0} onClick={() => setStage(stage - 1)}
            className="cursor-pointer border-0 bg-transparent p-0 font-mono text-xs text-dim hover:text-ink disabled:invisible">← Previous stage</button>
          <button type="button" disabled={stage === WORKFLOW.length - 1} onClick={() => setStage(stage + 1)}
            className="cursor-pointer border-0 bg-transparent p-0 font-mono text-xs text-dim hover:text-ink disabled:invisible">Next stage →</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. The incident command center ---------- */
function CommandCenter() {
  const [pick, setPick] = useState(0);
  const [tab, setTab] = useState(0);
  const incidentKeys = useTabKeys(INCIDENTS.length, pick, (i) => { setPick(i); setTab(0); });
  const tabKeys = useTabKeys(INCIDENT_TABS.length, tab, setTab);
  const incident = INCIDENTS[pick];
  const tabName = INCIDENT_TABS[tab];
  const content = incident[tabName];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="m-0 text-[15px] text-soft">Pick an incident and walk through how I'd handle it.</p>
        </div>
        <SimulatedBadge />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]">
        {/* Incident list */}
        <div ref={incidentKeys.listRef} role="tablist" aria-label="Simulated incidents" aria-orientation="vertical"
          onKeyDown={incidentKeys.onKeyDown} className="grid content-start gap-2">
          {INCIDENTS.map((item, i) => {
            const active = i === pick;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`incident-tab-${item.id}`}
                aria-selected={active}
                aria-controls="incident-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => { setPick(i); setTab(0); }}
                className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors duration-300 ${
                  active ? "border-accent bg-panel" : "border-line bg-transparent hover:border-dim"
                }`}
              >
                <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] uppercase">
                  <span className={`size-2 rounded-full ${item.severity === "High" ? "bg-accent" : "bg-warn"}`} aria-hidden="true" />
                  <span className="text-dim">INC-{pad(i + 1)} · {item.severity} priority</span>
                </span>
                <span className={`mt-1 block text-[15px] leading-snug font-medium ${active ? "text-ink" : "text-soft"}`}>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Incident details */}
        <article id="incident-panel" role="tabpanel" aria-labelledby={`incident-tab-${incident.id}`}
          className="min-w-0 rounded-xl border border-line bg-panel">
          <header className="border-b border-line px-5 pt-4 pb-3 sm:px-6">
            <p className="m-0 font-mono text-[11px] tracking-[0.06em] text-dim uppercase">
              INC-{pad(pick + 1)} · {incident.app} · {incident.severity} priority
            </p>
            <h4 className="mt-1 mb-3 font-display text-[22px] leading-tight font-normal">{incident.title}</h4>
            <div ref={tabKeys.listRef} role="tablist" aria-label="Incident details" onKeyDown={tabKeys.onKeyDown}
              className="flex flex-wrap gap-1.5">
              {INCIDENT_TABS.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  id={`incident-detail-tab-${i}`}
                  aria-selected={i === tab}
                  aria-controls="incident-detail"
                  tabIndex={i === tab ? 0 : -1}
                  onClick={() => setTab(i)}
                  className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors duration-200 ${
                    i === tab ? "border-accent bg-accent text-on-accent" : "border-line bg-transparent text-soft hover:border-dim"
                  }`}
                >
                  {pad(i + 1)} {name}
                </button>
              ))}
            </div>
          </header>
          <div key={`${pick}-${tab}`} id="incident-detail" role="tabpanel" aria-labelledby={`incident-detail-tab-${tab}`}
            className="animate-panel-in px-5 py-5 sm:px-6">
            {typeof content === "string" ? (
              <p className="m-0 text-[15px] text-soft">{content}</p>
            ) : (
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {content.map((line) => (
                  <li key={line} className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-3 text-[15px] text-soft">
                    <span aria-hidden="true" className="mt-[9px] size-1.5 rounded-full bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-3">
              <span className="font-mono text-[11px] text-dim">Step {tab + 1} of {INCIDENT_TABS.length}</span>
              {tab < INCIDENT_TABS.length - 1 ? (
                <button type="button" onClick={() => setTab(tab + 1)}
                  className="cursor-pointer border-0 bg-transparent p-0 font-mono text-xs text-accent hover:underline">
                  Next: {INCIDENT_TABS[tab + 1]} →
                </button>
              ) : (
                <span className="font-mono text-xs text-accent">✓ Resolved</span>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

/* The two views, shown one at a time to keep the page short */
const VIEWS = [
  { id: "workflow", label: "Support workflow", Component: Workflow },
  { id: "incidents", label: "Command center", Component: CommandCenter },
];

export function Playbook({ number }) {
  const [view, setView] = useState(0);
  const keys = useTabKeys(VIEWS.length, view, setView);
  const { Component } = VIEWS[view];

  return (
    <Section
      id="playbook"
      number={number}
      title="How I handle issues"
      note="Interactive. The workflow is how I work; the incidents are simulated examples with made-up details, not real systems, members or data."
    >
      <Reveal>
        {/* Switch between the two views */}
        <div ref={keys.listRef} role="tablist" aria-label="Playbook views" onKeyDown={keys.onKeyDown}
          className="mb-7 inline-flex rounded-full border border-line bg-panel p-1 max-sm:flex">
          {VIEWS.map((v, i) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              id={`view-tab-${v.id}`}
              aria-selected={i === view}
              aria-controls="view-panel"
              tabIndex={i === view ? 0 : -1}
              onClick={() => setView(i)}
              className={`min-h-10 cursor-pointer rounded-full border-0 px-4 text-sm font-medium transition-colors duration-300 max-sm:flex-1 ${
                i === view ? "bg-accent text-on-accent" : "bg-transparent text-soft hover:text-ink"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div key={view} id="view-panel" role="tabpanel" aria-labelledby={`view-tab-${VIEWS[view].id}`} className="animate-panel-in">
          <Component />
        </div>
      </Reveal>
    </Section>
  );
}
