/* =====================================================================
   Hero.jsx  —  THE FIRST SCREEN
   =====================================================================
   Name, pitch, intro, buttons and photo, then the quick facts row and
   the typing terminal. All text comes from src/data/content.js.
   ===================================================================== */
import { PROFILE, QUICK_FACTS } from "../../data/content";
import { publicFile, splitStars } from "../../lib/browser";
import { Button } from "../ui/Button";
import { CountUp } from "../ui/CountUp";
import { RoleCycler } from "../ui/RoleCycler";
import { Reveal } from "../ui/Reveal";
import { TextLink } from "../ui/TextLink";
import { Terminal } from "../fun/Terminal";
import { QuickView } from "../overlays/QuickView";
import { useCallback, useState } from "react";

/* Your photo, with a solid accent block offset behind it.
   On phones it sits below the intro, so your name is read first. */
function Portrait() {
  return (
    <figure className="group m-0 animate-fade max-md:hidden">
      <picture className="mr-2.5 mb-2.5 block md:mr-4 md:mb-4">
        {PROFILE.photoWebp && <source srcSet={publicFile(PROFILE.photoWebp)} type="image/webp" />}
        <img
          src={publicFile(PROFILE.photo)}
          alt={PROFILE.photoAlt}
          width="720"
          height="825"
          className="block aspect-[720/825] h-auto w-full rounded-[2px] object-cover shadow-[10px_10px_0_var(--accent)] [filter:saturate(0.88)_contrast(1.04)] transition duration-300 md:shadow-[16px_16px_0_var(--accent)] md:group-hover:-translate-x-1 md:group-hover:-translate-y-1 md:group-hover:shadow-[20px_20px_0_var(--accent)]"
        />
      </picture>
    </figure>
  );
}

/* Phones only: a small round copy of your photo that sits beside your name,
   so the intro is read first and the photo doesn't take a whole screen.
   "float-right" lets the name, "Lennon." and pitch wrap around it. */
function MiniPortrait() {
  return (
    <picture className="float-right mt-1 mr-1.5 mb-3 ml-4 block w-[clamp(84px,25vw,112px)] md:hidden">
      {PROFILE.photoWebp && <source srcSet={publicFile(PROFILE.photoWebp)} type="image/webp" />}
      <img
        src={publicFile(PROFILE.photo)}
        alt={PROFILE.photoAlt}
        width="720"
        height="825"
        className="block aspect-square h-auto w-full rounded-full object-cover object-[50%_20%] [filter:saturate(0.88)_contrast(1.04)]"
      />
    </picture>
  );
}

/* One quick fact. If countTo is set, that number counts up. */
function QuickFact({ fact }) {
  let value = fact.value;
  if (fact.countTo) {
    const [before, after] = fact.value.split(String(fact.countTo));
    value = <>{before}<CountUp to={fact.countTo} />{after}</>;
  }
  return (
    <div className="border-line py-5 pr-3 max-lg:[&:nth-child(n+3)]:border-t lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0 max-lg:even:border-l max-lg:even:pl-4">
      <dt className="font-mono text-[11.5px] tracking-[0.06em] text-dim uppercase">{fact.label}</dt>
      <dd className="m-0 mt-1.5 font-display text-[clamp(20px,2.2vw,26px)] leading-tight">{value}</dd>
    </div>
  );
}

export function Hero({ welcomeOpen }) {
  const [quickOpen, setQuickOpen] = useState(false); // the "60-second summary" window
  const closeQuick = useCallback(() => setQuickOpen(false), []);
  return (
    <header id="top" className="relative page-x pt-[clamp(48px,7vw,96px)] pb-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid items-end gap-x-[clamp(40px,7vw,96px)] gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(220px,340px)]">
          <div className="[&>*]:animate-enter">
            <MiniPortrait />
            {/* "Open to new roles" badge: the first thing under the header, on every screen size */}
            {PROFILE.availability && (
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 text-sm text-soft">
                <span className="size-2 flex-none animate-status rounded-full bg-pass" />
                {PROFILE.availability}
              </p>
            )}
            <p className="relative z-[5] mb-3 flex flex-wrap items-baseline gap-x-2.5 text-[15px]">
              <span className="font-medium text-ink">{PROFILE.fullName}</span>
              <span aria-hidden="true" className="text-line max-sm:hidden">/</span>
              <RoleCycler roles={PROFILE.roles} className="text-dim max-sm:basis-full" />
            </p>
            <h1 className="text-[clamp(64px,12vw,156px)] leading-[0.9] tracking-[-0.035em] [animation-delay:60ms]">
              {PROFILE.name}<span className="text-accent">.</span>
            </h1>
            <p className="my-5 max-w-[18em] font-display text-[clamp(24px,3vw,36px)] leading-[1.2] italic [animation-delay:120ms]">
              {splitStars(PROFILE.pitch).map((part, i) =>
                part.mark ? <mark key={i} className="highlight text-inherit">{part.text}</mark> : part.text
              )}
            </p>
            <p className="max-w-[32em] text-lg text-soft [animation-delay:180ms]">{PROFILE.headline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 [animation-delay:180ms]">
              <Button href="#work" className="max-[400px]:w-full">See my work</Button>
              <TextLink href="#contact">Get in touch</TextLink>
              {PROFILE.cvFile && (
                <TextLink href={publicFile(PROFILE.cvFile)} download arrow="↓">Download CV</TextLink>
              )}
              {/* Opens a compact one-screen summary (QuickView.jsx) */}
              <button type="button" onClick={() => setQuickOpen(true)} aria-haspopup="dialog"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-mono text-[13px] text-dim transition-colors hover:text-ink">
                <span aria-hidden="true" className="text-accent">⏱</span> 60-second summary
              </button>
            </div>
          </div>
          <Portrait />
        </div>

        <Reveal as="dl" className="mt-[clamp(48px,6vw,80px)] mb-0 grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {QUICK_FACTS.map((fact) => <QuickFact key={fact.label} fact={fact} />)}
        </Reveal>

        <Terminal paused={welcomeOpen} />
        {quickOpen && <QuickView onClose={closeQuick} />}
      </div>
    </header>
  );
}
