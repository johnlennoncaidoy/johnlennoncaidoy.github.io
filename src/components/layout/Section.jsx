/* =====================================================================
   Section.jsx  —  THE SHARED LAYOUT FOR EVERY MAIN SECTION
   =====================================================================
   Heading on the left (number, title, short note), content on the right.
   On wide screens the heading stays in view while you scroll.

   Props:
     id        anchor for the menu links, e.g. "work"
     number    small label above the title, e.g. "01"
     title     the big heading
     note      optional short line under the heading
     tone      "plain" (default), "panel" (slightly different shade)
               or "accent" (whole section in the accent colour)
     compact   true = less space above and below, and on wide screens the
               heading sits ABOVE the content (not beside it), so the
               content gets the full width. Used by Skills and Experience.
   ===================================================================== */
const TONES = {
  plain: "border-t border-line",
  panel: "border-t border-line bg-panel",
  accent: "accent-section",
};

export function Section({ id, number, title, note, tone = "plain", compact = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative page-x ${compact ? "py-[clamp(44px,5vw,72px)]" : "py-[clamp(56px,7vw,96px)]"} ${TONES[tone]}`}
    >
      <div className={`mx-auto grid max-w-[1360px] gap-x-[clamp(40px,6vw,96px)] ${compact ? "gap-y-6" : "gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]"}`}>
        <header className={compact ? "lg:flex lg:items-end lg:justify-between lg:gap-10" : "self-start lg:sticky lg:top-24"}>
          <div>
            <span aria-hidden="true" className={`mb-3.5 block font-mono text-[13px] font-semibold tracking-[0.08em] ${tone === "accent" ? "text-ink" : "text-accent"}`}>
              {number} /
            </span>
            <h2 id={`${id}-title`} className={tone === "accent" ? "text-[clamp(40px,5vw,64px)]" : "text-[clamp(34px,4vw,48px)]"}>{title}</h2>
          </div>
          {note && <p className={`mt-4 max-w-[36em] text-sm text-dim ${compact ? "lg:mt-0 lg:mb-1.5 lg:max-w-[30em]" : "lg:max-w-[22em]"}`}>{note}</p>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}
