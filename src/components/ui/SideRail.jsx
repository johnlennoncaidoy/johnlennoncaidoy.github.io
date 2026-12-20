/* =====================================================================
   SideRail.jsx  —  THE "DETAILS" STRIP ON THE RIGHT OF A PHONE CARD
   =====================================================================
   A full-height strip down the right edge of a card: an up arrow and the
   word "Details" written sideways. Tapping it opens a bottom sheet
   (overlays/BottomSheet.jsx). Used by the Experience and Skills cards.

   Props:
     label    what screen readers hear, e.g. "Show details for Data Encoder"
     open     true while its sheet is showing (tints the strip)
     onClick  opens the sheet
   ===================================================================== */
export function SideRail({ label, open, onClick }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label={label}
      onClick={onClick}
      className={`flex w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-2 border-0 border-l border-dashed border-line text-accent transition-colors duration-300 ${
        open ? "bg-accent/10" : "bg-transparent hover:bg-accent/5"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 rotate-180">
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span aria-hidden="true" className="font-mono text-[0.625rem] tracking-[0.14em] text-dim uppercase [writing-mode:vertical-rl]">
        Details
      </span>
    </button>
  );
}
