/* =====================================================================
   Skills.jsx  —  SKILLS, WRITTEN AS A TEST RUN
   =====================================================================
   Each group in SKILL_GROUPS is a test suite. Used at work = PASS.
   Groups marked exploring = IN PROGRESS (learning, not yet professional).
   The summary line at the bottom is counted automatically.
   ===================================================================== */
import { SKILL_GROUPS } from "../../data/content";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";

function Suite({ group }) {
  const wide = group.exploring;
  return (
    <div className={wide ? "col-span-full border-t border-dashed border-line pt-5" : ""}>
      <p className="mb-2.5 text-[13px] font-semibold text-ink">
        ▸ {group.title}
        <span className="mt-0.5 block font-sans text-xs font-normal text-dim">{group.note}</span>
      </p>
      <ul className={`m-0 grid list-none gap-[5px] p-0 ${wide ? "gap-x-9 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]" : ""}`}>
        {group.items.map((item) => (
          <li key={item} className="grid grid-cols-[1.3em_minmax(0,1fr)_auto] items-baseline gap-1.5 text-[13px] text-soft">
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
  const passed = SKILL_GROUPS.filter((g) => !g.exploring).reduce((n, g) => n + g.items.length, 0);
  const inProgress = SKILL_GROUPS.filter((g) => g.exploring).reduce((n, g) => n + g.items.length, 0);

  return (
    <Section
      id="skills"
      number={number}
      title="Skills"
      tone="panel"
      note="Written as a test run. Pass means I've used it at work or in my studies. In progress means I'm learning it."
    >
      <Reveal className="rounded-[4px] border border-line bg-plate font-mono">
        <div aria-hidden="true" className="border-b border-line px-[18px] py-2.5 text-xs text-dim">$ run-tests --suite skills</div>
        <div className="grid gap-x-9 gap-y-7 p-[18px] sm:grid-cols-2 sm:p-[22px] lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => <Suite key={group.title} group={group} />)}
        </div>
        <p className="m-0 border-t border-line px-[22px] py-3 text-[12.5px] text-dim">
          <span className="text-pass">Tests: {passed} passed</span>, <span className="text-warn">{inProgress} in progress</span>, {passed + inProgress} total
        </p>
      </Reveal>
    </Section>
  );
}
