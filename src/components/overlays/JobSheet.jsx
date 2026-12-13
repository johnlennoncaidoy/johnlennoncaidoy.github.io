/* =====================================================================
   JobSheet.jsx  —  PHONE "BOTTOM SHEET" FOR ONE JOB'S DETAILS
   =====================================================================
   On phones and tablets, the Experience cards stay short. Tapping a
   card's side rail (or its heading) opens this sheet: it slides up from
   the bottom of the screen, like in a phone app, with that job's numbers,
   "What I do" points and skill labels.

   Ways to close it: the "Close" pill, tapping the dark backdrop, the
   Escape key, or dragging the sheet down by its top handle.

   It is drawn straight into <body> (a "portal"), so it always covers the
   whole screen, even though the card that opens it sits inside animated
   parts of the page.

   Props:
     job      the job from EXPERIENCE (content.js)
     children the details to show (passed in from Experience.jsx)
     onClose  called once the closing animation has finished
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const SLIDE_MS = 320; // keep in step with duration-[320ms] below

export function JobSheet({ job, children, onClose }) {
  const closeRef = useRef(null);
  const [shown, setShown] = useState(false); // false = sheet is below the screen
  const [drag, setDrag] = useState(0);       // how far it's being dragged down (px)
  const startY = useRef(null);
  const [dragging, setDragging] = useState(false); // finger on the handle?

  // Slide in on the next frame (so the browser animates from "below")
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Slide out, THEN tell the parent to remove the sheet
  const close = useCallback(() => {
    setShown(false);
    setDrag(0);
    setTimeout(onClose, SLIDE_MS);
  }, [onClose]);

  // Focus the close button, stop the page scrolling, Escape closes
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    document.body.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKey);
    };
  }, [close]);

  // Drag-to-close on the top handle: follow the finger down; let go after
  // 90px (or more) and it closes, otherwise it springs back.
  const onPointerDown = (e) => {
    startY.current = e.clientY;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (startY.current === null) return;
    setDrag(Math.max(0, e.clientY - startY.current));
  };
  const onPointerUp = () => {
    if (startY.current === null) return;
    startY.current = null;
    setDragging(false);
    if (drag > 90) close();
    else setDrag(0);
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${job.role}: details`}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={`fixed inset-0 z-25 flex items-end bg-black/60 transition-opacity duration-[320ms] ${shown ? "opacity-100" : "opacity-0"}`}
    >
      <div
        className={`max-h-[88svh] w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-t-2xl border-t border-accent/50 bg-panel pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(0,0,0,0.35)] ${
          !dragging ? "transition-transform duration-[320ms] ease-[cubic-bezier(.2,.8,.2,1)]" : ""
        }`}
        style={{ transform: shown ? `translateY(${drag}px)` : "translateY(105%)" }}
      >
        {/* Top: drag handle + title + Close. Stays put while the details scroll. */}
        <div
          className="sticky top-0 z-[1] touch-none bg-panel px-5 pt-2 pb-3"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line" />
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="text-[21px] leading-tight">{job.role}</h3>
              <p className="mt-0.5 mb-0 text-[13px] text-dim">{job.company}</p>
              {job.period && <p className="m-0 font-mono text-[11px] text-accent">{job.period}</p>}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              onPointerDown={(e) => e.stopPropagation()} // a tap here isn't a drag
              className="shrink-0 cursor-pointer rounded-full border border-line bg-transparent px-3 py-1 font-mono text-[11px] text-accent hover:border-accent"
            >
              Close
            </button>
          </div>
        </div>

        <div className="px-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
