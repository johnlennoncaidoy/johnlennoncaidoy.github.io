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

  // Slide in on the next frame (so the browser sees the "before" position)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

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
        className={`mx-auto w-full max-w-[1200px] rounded-b-xl border border-t-0 border-line bg-bg px-[clamp(12px,2.5vw,28px)] pt-3 pb-[clamp(12px,2.5vw,28px)] shadow-2xl transition-transform duration-[320ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          shown ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="m-0 min-w-0 truncate text-sm font-semibold text-ink">{title}</p>
          <button ref={closeRef} type="button" aria-label="Close screenshot" onClick={close}
            className="size-11 shrink-0 cursor-pointer rounded-[4px] border border-line bg-transparent text-[22px] text-ink hover:border-dim">
            ×
          </button>
        </div>
        {/* Full-size image, scaled down only if the screen is smaller */}
        <img
          src={src}
          alt={alt}
          className="mx-auto block h-auto max-h-[calc(100svh-110px)] w-auto max-w-full rounded-lg border border-line object-contain"
        />
      </div>
    </div>
  );
}
