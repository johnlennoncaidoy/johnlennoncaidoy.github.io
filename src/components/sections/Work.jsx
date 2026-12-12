/* =====================================================================
   Work.jsx  —  SELECTED WORK
   =====================================================================
   A numbered list from PROJECTS in src/data/content.js. The first
   entry is shown larger. Add a link to a project to show
   "View project ↗" instead of "Ask me about it →".
   ===================================================================== */
import { PROJECTS } from "../../data/content";
import { Section } from "../layout/Section";
import { Placeholder } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";
import { TextLink } from "../ui/TextLink";

function ProjectEntry({ project, index }) {
  const featured = index === 0;
  return (
    <Reveal
      as="li"
      delay={(index % 4) * 70}
      className="group grid gap-1 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-4"
    >
      <span className="mb-2 font-display text-[34px] leading-none text-accent transition-transform duration-300 group-hover:translate-x-1.5 sm:mb-0 sm:text-[44px]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="mb-1.5 text-[13px] text-dim">{project.owner}</p>
        <h3 className={`mb-3 transition-colors group-hover:text-accent ${featured ? "text-[clamp(32px,3.6vw,44px)]" : "text-[26px] leading-[1.2]"}`}>
          {project.title}
        </h3>
        <p className={`mb-4 max-w-[40em] text-soft ${featured ? "text-lg" : ""}`}>{project.description}</p>
        <p className="mb-4 max-w-[40em] text-[15px] text-soft">
          <span className="mr-1.5 font-semibold text-ink">My part</span>
          {project.myPart}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <ul className="m-0 flex list-none flex-wrap p-0 font-mono text-[13px] text-dim">
            {project.tags.map((tag) => (
              <li key={tag} className="[&+&]:before:mx-2 [&+&]:before:text-line [&+&]:before:content-['/']">{tag}</li>
            ))}
          </ul>
          {project.link
            ? <TextLink href={project.link} external arrow="↗">View project</TextLink>
            : <TextLink href="#contact">Ask me about it</TextLink>}
        </div>
      </div>
    </Reveal>
  );
}

export function Work({ number }) {
  return (
    <Section
      id="work"
      number={number}
      title="Selected work"
      note="Enterprise work is anonymized and company-owned. Each entry says what my part was. No internal screens, member data or business logic."
    >
      <ol className="m-0 list-none p-0">
        {PROJECTS.map((project, i) => <ProjectEntry key={project.title} project={project} index={i} />)}
      </ol>
      <p className="mt-8 mb-0 text-[15px] text-dim">
        <Placeholder>Add your personal projects</Placeholder> in src/data/content.js: a name, one line, the stack and a repo link.
      </p>
    </Section>
  );
}
