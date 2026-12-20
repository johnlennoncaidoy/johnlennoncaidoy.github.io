/* About: a big opening line, a few paragraphs, a small facts list,
   then "Where I'm focused" (Focus.jsx).
   Content: ABOUT in src/data/content.js. */
import { ABOUT } from "../../data/content";
import { Section } from "../layout/Section";
import { ValueOr } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";
import { Focus } from "./Focus";

export function About({ number }) {
  return (
    <Section id="about" number={number} title="About">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
        <Reveal>
          <p className="mb-6 max-w-[30em] font-display text-[clamp(1.375rem,2.3vw,1.75rem)] leading-[1.4]">{ABOUT.lead}</p>
          {ABOUT.paragraphs.map((text) => (
            <p key={text.slice(0, 20)} className="mb-4 max-w-[36em] text-soft">{text}</p>
          ))}
        </Reveal>
        <Reveal as="dl" delay={70} className="m-0 self-start border-t border-line">
          {ABOUT.facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-4 border-b border-line py-3.5 text-[0.9375rem]">
              <dt className="text-dim">{fact.label}</dt>
              <dd className="m-0 text-right"><ValueOr value={fact.value} hint={fact.hint} /></dd>
            </div>
          ))}
        </Reveal>
      </div>
      <Focus />
    </Section>
  );
}
