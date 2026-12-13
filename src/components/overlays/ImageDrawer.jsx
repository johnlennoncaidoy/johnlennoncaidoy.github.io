/* =====================================================================
   ImageDrawer.jsx  —  A BIG VIEW OF A PROJECT SCREENSHOT
   =====================================================================
   Opened by clicking a project's thumbnail in "Selected work".
   The screenshot slides DOWN from the top of the screen like a drawer,
   over a dark backdrop, at full quality (the original image file).

   Closes (sliding back up) with:
     - the × button
     - a click on the dark backdrop
     - the Escape key

   Props:
     src      the image file (full size)
     alt      what the image shows (for screen readers)
     title    the project name, shown above the image
     onClose  called once the closing animation has finished
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";

const SLIDE_MS = 320; // keep in step with duration-[320ms] below

export function ImageDrawer({ src, alt, title, onClose }) {
  const closeRef = useRef(null);
  const [shown, setShown] = useState(false); // false = drawer is up, out of view

  // Before sliding in, let the browser fully prepare ("decode") the big
  // image. Without this, the first opening stuttered: the browser was busy
  // decoding the image while the drawer was moving. The second time it was
  // smooth because the image was already prepared.
  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    const start = () => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => setShown(true)); // next frame, so the "before" position is seen
    };
    const img = new Image();
    img.src = src;
    img.decode().then(start, start); // if decoding fails, open anyway
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [src]);

  // Slide out, THEN tell the parent to remove the drawer
  const close = useCallback(() => {
    setShown(false);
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Screenshot: ${title}` : "Screenshot"}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={`fixed inset-0 z-25 bg-black/60 transition-opacity duration-[320ms] ${shown ? "opacity-100" : "opacity-0"}`}
    >
      {/* The drawer: pinned to the top, slides down into view */}
      <div
        className={`mx-auto w-full max-w-[1200px] rounded-b-xl border border-t-0 border-line bg-bg px-[clamp(12px,2.5vw,28px)] pt-3 pb-[clamp(12px,2.5vw,28px)] shadow-2xl transition-transform duration-[320ms] will-change-transform ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          shown ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="m-0 min-w-0 truncate text-sm font-semibold text-ink">{title}</p>
          {/* Close: a round accent button whose × turns on hover, plus an
              "Esc" hint on computers */}
          <button ref={closeRef} type="button" aria-label="Close screenshot" onClick={close}
            className="group/close inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-0 bg-accent py-1.5 pr-1.5 pl-4 text-sm font-semibold text-on-accent shadow-lg transition hover:brightness-110 active:scale-95">
            Close
            <kbd className="rounded border border-current/30 px-1.5 font-mono text-[10px] font-normal opacity-75 max-md:hidden">Esc</kbd>
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-on-accent/15 transition-transform duration-300 group-hover/close:rotate-90">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </span>
          </button>
        </div>
        {/* Computers and tablets: the whole image, scaled down only if the
            screen is smaller.
            Phones: the image is shown much bigger (about 2.4× the screen
            width) inside a box you can swipe around in, so it really is
            larger than the thumbnail. */}
        <div className="overflow-hidden rounded-lg border border-line max-sm:overflow-auto max-sm:overscroll-contain">
          <img
            src={src}
            alt={alt}
            className="mx-auto block h-auto max-h-[calc(100svh-110px)] w-auto max-w-full object-contain max-sm:max-h-none max-sm:w-[240%] max-sm:max-w-none"
          />
        </div>
        <p className="mt-2 mb-0 text-center text-xs text-dim sm:hidden">Swipe to look around · pinch to zoom</p>
      </div>
    </div>
  );
}
