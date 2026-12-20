/* =====================================================================
   Work.jsx  —  CASE STUDIES AND PROJECTS
   =====================================================================
   1. Three case studies (CASE_STUDIES in src/data/content.js), each
      told as Situation, Action, Result and Tools.
   2. A numbered list of other projects (PROJECTS in content.js). Add a link to a project to show
   "View project ↗" instead of "Ask me about it →".
   A project's screenshot shows as a small clickable thumbnail; clicking
   it opens the full-size image in a drawer that slides down from the top
   (overlays/ImageDrawer.jsx).
   ===================================================================== */
import { useState } from "react";
import { CASE_STUDIES, PROJECTS } from "../../data/content";
import { publicFile } from "../../lib/browser";
import { Stats } from "./Experience";
import { Section } from "../layout/Section";
import { ImageDrawer } from "../overlays/ImageDrawer";
import { Reveal } from "../ui/Reveal";
import { TextLink } from "../ui/TextLink";

/* One case study card: title, where/when, then Situation / Action / Result / Tools */
function CaseStudy({ study, index }) {
  const id = `case-${index + 1}`;
  return (
    <Reveal as="li" delay={index * 70} className="flex">
      <article aria-labelledby={id} className="flex w-full flex-col rounded-xl border border-line bg-panel p-6 sm:p-7">
        <p className="m-0 mb-2 font-mono text-[0.71875rem] tracking-[0.06em] text-dim uppercase">
          Case {String(index + 1).padStart(2, "0")} · {study.context}
        </p>
        <h3 id={id} className="m-0 mb-5 text-[1.625rem] leading-[1.2]">{study.title}</h3>
        <dl className="m-0 grid gap-4 text-[0.9375rem]">
          {[["Situation", study.situation], ["Action", study.action], ["Result", study.result]].map(([label, text]) => (
            <div key={label}>
              <dt className={`mb-1 text-[0.8125rem] font-semibold ${label === "Result" ? "text-accent" : "text-ink"}`}>{label}</dt>
              <dd className="m-0 text-soft">{text}</dd>
            </div>
          ))}
          <div>
            <dt className="mb-1 text-[0.8125rem] font-semibold text-ink">Tools</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {study.tools.map((tool) => (
                  <li key={tool} className="rounded-[4px] border border-line px-2 py-0.5 font-mono text-[0.75rem] text-soft">{tool}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </article>
    </Reveal>
  );
}

function ProjectEntry({ project, index, onOpenImage }) {
  const featured = false; // all projects the same size (the case studies lead now)
  return (
    <Reveal
      as="li"
      delay={(index % 4) * 70}
      className="group grid gap-1 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-4"
    >
      <span className="mb-2 font-display text-[2.125rem] leading-none text-accent transition-transform duration-300 group-hover:translate-x-1.5 sm:mb-0 sm:text-[2.75rem]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="mb-1.5 text-[0.8125rem] text-dim">{project.owner}</p>
        <h4 className={`mb-3 font-display font-normal tracking-[-0.02em] [text-wrap:balance] transition-colors group-hover:text-accent ${featured ? "text-[clamp(2rem,3.6vw,2.75rem)]" : "text-[1.625rem] leading-[1.2]"}`}>
          {project.title}
        </h4>
        {/* Optional big numbers (stats) and screenshot (image) from content.js */}
        <Stats stats={project.stats} className="mb-5 max-w-[40em]" />
        <p className={`mb-4 max-w-[40em] text-soft ${featured ? "text-lg" : ""}`}>{project.description}</p>
        {project.image && (
          // Thumbnail: click to see it big
          <button
            type="button"
            onClick={() => onOpenImage(project)}
            // Start preparing the big image as soon as the pointer is over it,
            // so the drawer can open smoothly the very first time
            onPointerEnter={() => { const img = new Image(); img.src = publicFile(project.image); img.decode().catch(() => {}); }}
            aria-label={`Enlarge screenshot: ${project.title}`}
            className="group/thumb relative mb-5 block w-full max-w-[15rem] cursor-zoom-in sm:max-w-[22rem] overflow-hidden rounded-lg border border-line bg-transparent p-0 transition-colors hover:border-accent"
          >
            <img
              src={publicFile(project.image)}
              alt={project.imageAlt || ""}
              loading="lazy"
              width="1280"
              height="800"
              className="block h-auto w-full transition-transform duration-300 group-hover/thumb:scale-[1.03]"
            />
            <span aria-hidden="true" className="absolute right-2 bottom-2 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-[0.6875rem] text-ink">
              ⤢ Enlarge
            </span>
          </button>
        )}
        <p className="mb-4 max-w-[40em] text-[0.9375rem] text-soft">
          <span className="mr-1.5 font-semibold text-ink">My part</span>
          {project.myPart}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <ul className="m-0 flex list-none flex-wrap p-0 font-mono text-[0.8125rem] text-dim">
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
  const [openImage, setOpenImage] = useState(null); // the project whose screenshot is enlarged
  return (
    <Section
      id="work"
      number={number}
      title="Case studies"
      note="Work stories are anonymized: no internal screens, member data or business logic. Numbers are approximate."
    >
      <ol className="m-0 mb-[clamp(48px,6vw,80px)] grid list-none gap-4 p-0 lg:grid-cols-3">
        {CASE_STUDIES.map((study, i) => <CaseStudy key={study.title} study={study} index={i} />)}
      </ol>
      <h3 className="mb-6 font-mono text-[0.8125rem] font-normal tracking-[0.08em] text-dim uppercase">Other projects</h3>
      <ol className="m-0 list-none p-0">
        {PROJECTS.map((project, i) => <ProjectEntry key={project.title} project={project} index={i} onOpenImage={setOpenImage} />)}
      </ol>
      {/* To add personal projects, add entries to PROJECTS in src/data/content.js */}
      {openImage && (
        <ImageDrawer
          project={openImage}
          position={`Project ${String(PROJECTS.indexOf(openImage) + 1).padStart(2, "0")} of ${String(PROJECTS.length).padStart(2, "0")}`}
          onClose={() => setOpenImage(null)}
        />
      )}
    </Section>
  );
}
