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
   ===================================================================== */
const TONES = {
  plain: "border-t border-line",
  panel: "border-t border-line bg-panel",
  accent: "accent-section",
};

export function Section({ id, number, title, note, tone = "plain", children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative page-x py-[clamp(64px,9vw,120px)] ${TONES[tone]}`}
    >
      <div className="mx-auto grid max-w-[1100px] gap-x-[clamp(40px,6vw,96px)] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
        <header className="self-start lg:sticky lg:top-24">
          <span aria-hidden="true" className={`mb-3.5 block font-mono text-[13px] font-semibold tracking-[0.08em] ${tone === "accent" ? "text-ink" : "text-accent"}`}>
            {number} /
          </span>
          <h2 id={`${id}-title`} className={tone === "accent" ? "text-[clamp(40px,5vw,64px)]" : "text-[clamp(34px,4vw,48px)]"}>{title}</h2>
          {note && <p className="mt-4 max-w-[36em] text-sm text-dim lg:max-w-[22em]">{note}</p>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}
