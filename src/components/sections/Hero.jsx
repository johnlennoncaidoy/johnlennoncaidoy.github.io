/* =====================================================================
   Hero.jsx  —  THE FIRST SCREEN
   =====================================================================
   Name and job title, pitch, specialty, value statement, buttons (CV, contact,
   email, LinkedIn, GitHub) and photo, then four achievement cards and
   the typing terminal. All text comes from src/data/content.js.

   Headings: the <h1> is your FULL NAME + job title (what search
   engines and screen readers read first). The giant "Lennon." is
   decoration only, so it's hidden from screen readers.
   ===================================================================== */
import { ACHIEVEMENTS, PROFILE } from "../../data/content";
import { publicFile, splitStars } from "../../lib/browser";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Terminal } from "../fun/Terminal";
import { QuickView } from "../overlays/QuickView";
import { useCallback, useState } from "react";

/* Your photo inside a small "terminal window": a title bar with three
   dots and the file name, the photo, and a "$ whoami" line underneath
   with a blinking cursor. It matches the Skills terminal and uses the
   theme's colours. It lifts a little on hover.
   Desktop and tablet only. Phones show the small round photo instead. */
function Portrait() {
  return (
    <figure className="group m-0 animate-fade max-md:hidden">
      <div className="overflow-hidden rounded-lg border border-line bg-plate shadow-[0_18px_40px_rgb(0_0_0/0.35)] transition duration-300 md:group-hover:-translate-y-1 md:group-hover:shadow-[0_24px_48px_rgb(0_0_0/0.4)]">
        {/* Title bar */}
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <i className="size-2.5 rounded-full bg-[#ef6b6b]" />
          <i className="size-2.5 rounded-full bg-warn" />
          <i className="size-2.5 rounded-full bg-pass" />
          <span className="ml-auto font-mono text-[0.6875rem] text-dim">lennon.jpg</span>
        </div>
        <picture className="block">
          {PROFILE.photoWebp && <source srcSet={publicFile(PROFILE.photoWebp)} type="image/webp" />}
          <img
            src={publicFile(PROFILE.photo)}
            alt={PROFILE.photoAlt}
            width="720"
            height="825"
            className="block aspect-[720/825] h-auto w-full object-cover [filter:saturate(0.88)_contrast(1.04)]"
          />
        </picture>
        {/* Command line under the photo */}
        <p aria-hidden="true" className="m-0 border-t border-line px-3 py-2 font-mono text-xs text-accent">
          $ whoami <span className="text-dim">→</span> lennon<span className="ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[2px] animate-blink bg-accent" />
        </p>
      </div>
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

/* One achievement card: a big number and what it counts */
function Achievement({ item }) {
  return (
    <li className="flex flex-col rounded-lg border border-line bg-panel p-5">
      <p className="m-0 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-none text-ink">{item.value}</p>
      <p className="m-0 mt-2 text-[0.9375rem] leading-snug text-soft">{item.label}</p>
      <p className="m-0 mt-auto pt-3 font-mono text-[0.6875rem] tracking-[0.06em] text-dim uppercase">{item.source}</p>
    </li>
  );
}

/* A small outlined button (Email, LinkedIn, GitHub) */
const PILL =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.875rem] font-medium text-ink " +
  "no-underline transition-colors hover:border-accent hover:text-accent";

export function Hero({ welcomeOpen }) {
  const [quickOpen, setQuickOpen] = useState(false); // the "60-second summary" window
  const closeQuick = useCallback(() => setQuickOpen(false), []);
  return (
    <header id="top" className="relative page-x pt-[clamp(48px,7vw,96px)] pb-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1360px]">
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
            {/* The real page heading: full name + job title */}
            <h1 className="relative z-[5] mb-3 flex flex-wrap items-baseline gap-x-2.5 font-sans text-[0.9375rem] leading-normal font-normal tracking-normal">
              <span className="font-medium text-ink">{PROFILE.fullName}</span>
              <span aria-hidden="true" className="text-line max-sm:hidden">/</span>
              <span className="text-dim max-sm:basis-full">{PROFILE.title}</span>
            </h1>
            {/* The giant nickname: decoration (the name is already in the h1) */}
            <p aria-hidden="true" className="m-0 font-display text-[clamp(4rem,12vw,9.75rem)] leading-[0.9] tracking-[-0.035em] [animation-delay:60ms]">
              {PROFILE.name}<span className="text-accent">.</span>
            </p>
            <p className="my-5 max-w-[18em] font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] italic [animation-delay:120ms]">
              {splitStars(PROFILE.pitch).map((part, i) =>
                part.mark ? <mark key={i} className="highlight text-inherit">{part.text}</mark> : part.text
              )}
            </p>
            {/* Specialty (bold) + value statement. The job title is only in the h1 above. */}
            <p className="mb-3 max-w-[32em] text-[1.1875rem] leading-snug font-semibold text-ink [animation-delay:150ms]">{PROFILE.specialty}</p>
            <p className="max-w-[34em] text-lg text-soft [animation-delay:180ms]">{PROFILE.headline}</p>
            {/* Main actions: CV first, then a clear call to action */}
            <div className="mt-7 flex flex-wrap items-center gap-3 [animation-delay:180ms]">
              {PROFILE.cvFile && (
                <Button href={publicFile(PROFILE.cvFile)} download className="max-[400px]:w-full">
                  Download CV <span aria-hidden="true" className="ml-2">↓</span>
                </Button>
              )}
              <a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-[4px] border border-ink px-6 text-[0.9375rem] font-semibold text-ink no-underline transition-colors hover:border-accent hover:text-accent max-[400px]:w-full">
                Contact me
              </a>
            </div>
            {/* Direct links: no chat needed */}
            <ul aria-label="Contact links" className="m-0 mt-4 flex list-none flex-wrap items-center gap-2 p-0 [animation-delay:200ms]">
              <li><a className={PILL} href={`mailto:${PROFILE.email}`}><span aria-hidden="true">✉</span> Email</a></li>
              <li>
                <a className={PILL} href={PROFILE.linkedinUrl} target="_blank" rel="noopener">
                  <span aria-hidden="true" className="font-semibold">in</span> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className={PILL} href={PROFILE.githubUrl} target="_blank" rel="noopener">
                  <span aria-hidden="true">⌥</span> GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                {/* Opens a compact one-screen summary (QuickView.jsx) */}
                <button type="button" onClick={() => setQuickOpen(true)} aria-haspopup="dialog"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-2 font-mono text-[0.8125rem] text-dim transition-colors hover:text-ink">
                  <span aria-hidden="true" className="text-accent">⏱</span> 60-second summary
                </button>
              </li>
            </ul>
          </div>
          <Portrait />
        </div>

        {/* Key achievements: four cards (ACHIEVEMENTS in content.js) */}
        <h2 className="sr-only">Key achievements</h2>
        <Reveal as="ul" className="mt-[clamp(40px,5vw,64px)] mb-0 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => <Achievement key={item.label} item={item} />)}
        </Reveal>

        <Terminal paused={welcomeOpen} />
        {quickOpen && <QuickView onClose={closeQuick} />}
      </div>
    </header>
  );
}
