/* =====================================================================
   Preferences.jsx  —  THE 4 VISITOR PREFERENCES (in the Themes window)
   =====================================================================
   Recruiter mode (an on/off switch), Text size, Animations and Spacing
   (each a small group of options; arrow keys move between them).
   Changes show on the page straight away; the window's Apply keeps them
   and Cancel puts the saved ones back (see Settings.jsx / App.jsx).
   ===================================================================== */
import { useRef } from "react";

const CHOICES = [
  { key: "text", label: "Text size", options: [["small", "Small"], ["default", "Default"], ["large", "Large"]] },
  { key: "motion", label: "Animations", options: [["system", "System"], ["reduced", "Reduced"], ["on", "On"]],
    note: "System and On follow your device's reduce motion setting." },
  { key: "density", label: "Spacing", options: [["comfortable", "Comfortable"], ["compact", "Compact"]] },
];

/* A row of options that behaves like radio buttons (one Tab stop, arrows move) */
function Choice({ choice, value, onChange }) {
  const groupRef = useRef(null);
  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const keys = choice.options.map(([key]) => key);
    const next = keys[(keys.indexOf(value) + step + keys.length) % keys.length];
    onChange(next);
    groupRef.current.querySelector(`[data-value="${next}"]`)?.focus();
  }
  const labelId = `pref-${choice.key}`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5">
      <div className="min-w-0">
        <p id={labelId} className="m-0 text-[0.9375rem] font-semibold">{choice.label}</p>
        {choice.note && <p className="m-0 text-xs text-dim">{choice.note}</p>}
      </div>
      <div ref={groupRef} role="radiogroup" aria-labelledby={labelId} onKeyDown={onKeyDown}
        className="inline-flex rounded-full border border-line p-0.5">
        {choice.options.map(([key, name]) => {
          const on = value === key;
          return (
            <button key={key} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} data-value={key}
              onClick={() => onChange(key)}
              className={`min-h-9 cursor-pointer rounded-full border-0 px-3.5 text-sm font-medium transition-colors ${
                on ? "bg-accent text-on-accent" : "bg-transparent text-dim hover:text-ink"
              }`}>
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Preferences({ prefs, onChange }) {
  const set = (key, value) => onChange({ ...prefs, [key]: value });
  return (
    <section aria-labelledby="prefs-title" className="mb-6 rounded-md border border-line bg-panel px-4 py-2">
      <h3 id="prefs-title" className="sr-only">Preferences</h3>
      {/* Recruiter mode: an on / off switch */}
      <div className="flex items-center justify-between gap-4 border-b border-line py-2.5">
        <div className="min-w-0">
          <p id="pref-recruiter" className="m-0 text-[0.9375rem] font-semibold">Recruiter mode</p>
          <p id="pref-recruiter-hint" className="m-0 text-xs text-dim">Experience, skills and projects first, CV always at hand, fewer moving parts. Nothing is hidden.</p>
        </div>
        <button type="button" role="switch" aria-checked={prefs.recruiter}
          aria-labelledby="pref-recruiter" aria-describedby="pref-recruiter-hint"
          onClick={() => set("recruiter", !prefs.recruiter)}
          className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border transition-colors after:absolute after:-inset-2 after:content-[""] ${
            prefs.recruiter ? "border-accent bg-accent" : "border-line bg-plate"
          }`}>
          <span aria-hidden="true" className={`absolute top-1/2 left-0.5 size-5.5 -translate-y-1/2 rounded-full transition-transform ${
            prefs.recruiter ? "translate-x-5 bg-on-accent" : "bg-dim"
          }`} />
        </button>
      </div>
      {CHOICES.map((choice) => (
        <Choice key={choice.key} choice={choice} value={prefs[choice.key]} onChange={(value) => set(choice.key, value)} />
      ))}
    </section>
  );
}
