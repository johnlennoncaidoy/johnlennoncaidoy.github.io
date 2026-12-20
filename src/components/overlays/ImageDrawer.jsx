/* =====================================================================
   ImageDrawer.jsx  —  A BIG VIEW OF A PROJECT SCREENSHOT
   =====================================================================
   Opened by clicking a project's thumbnail in "Selected work".
   Slides DOWN from the top of the screen like a drawer, over a dark
   backdrop. Inside:
     - a small "browser window": three dots, an address bar (the
       project's siteUrl, if it has one) and the screenshot
     - a Desktop / Mobile switch, if the project has a phone screenshot
       too (imageMobile in content.js); the phone one is shown in a
       phone-shaped frame
     - an info strip: project name, description, tech chips and the
       Source / Visit site buttons

   Closes (sliding back up) with the Close button, a click on the dark
   backdrop, or the Escape key.

   On phones the desktop screenshot is shown much bigger (about 2.4× the
   screen width) in a box you can swipe around in.

   Props:
     project   one entry of PROJECTS in content.js
     position  e.g. "Project 04 of 04", shown in the top bar
     onClose   called once the closing animation has finished
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";
import { publicFile } from "../../lib/browser";
import { useFocusTrap } from "../../hooks/useFocusTrap";

const SLIDE_MS = 320; // keep in step with duration-[320ms] below

/* Lets the browser fully prepare ("decode") an image before we animate.
   Without this the first opening stuttered. */
function decode(src) {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
}

export function ImageDrawer({ project, position, onClose }) {
  const closeRef = useRef(null);
  // Keep Tab inside this pop-up; give focus back to the opener on close
  const trapRef = useRef(null);
  useFocusTrap(trapRef);
  const [shown, setShown] = useState(false);      // false = drawer is up, out of view
  const [view, setView] = useState("desktop");    // "desktop" or "mobile"

  const desktopSrc = publicFile(project.image);
  const mobileSrc = project.imageMobile ? publicFile(project.imageMobile) : null;
  const host = project.siteUrl ? project.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  // Prepare the image(s), then slide in on the next frame
  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    decode(desktopSrc).then(() => {
      if (!cancelled) frame = requestAnimationFrame(() => setShown(true));
    });
    if (mobileSrc) decode(mobileSrc); // ready for when the switch is used
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [desktopSrc, mobileSrc]);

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

  const tab = (id, label) => (
    <button
      type="button"
      role="tab"
      aria-selected={view === id}
      onClick={() => setView(id)}
      className={`min-h-8 cursor-pointer rounded-full border-0 px-3 font-mono text-[0.6875rem] transition-colors ${
        view === id ? "bg-accent text-on-accent" : "bg-transparent text-dim hover:text-ink"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      ref={trapRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot: ${project.title}`}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={`fixed inset-0 z-25 overflow-y-auto overscroll-contain bg-black/60 transition-opacity duration-[320ms] ${shown ? "opacity-100" : "opacity-0"}`}
    >
      {/* The drawer: pinned to the top, slides down into view */}
      <div
        className={`mx-auto w-full max-w-[1200px] rounded-b-xl border border-t-0 border-line bg-bg px-[clamp(12px,2.5vw,28px)] pt-3 pb-[clamp(14px,2.5vw,24px)] shadow-2xl transition-transform duration-[320ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform ${
          shown ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Top bar: where we are + Close */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="m-0 min-w-0 truncate font-mono text-xs text-dim">{position}</p>
          <button ref={closeRef} type="button" aria-label="Close screenshot" onClick={close}
            className="group/close inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-0 bg-accent py-1.5 pr-1.5 pl-4 text-sm font-semibold text-on-accent shadow-lg transition hover:brightness-110 active:scale-95">
            Close
            <kbd className="rounded border border-current/30 px-1.5 font-mono text-[0.625rem] font-normal opacity-75 max-md:hidden">Esc</kbd>
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-on-accent/15 transition-transform duration-300 group-hover/close:rotate-90">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </span>
          </button>
        </div>

        {/* ---------- The browser window ---------- */}
        <div className="overflow-hidden rounded-[10px] border border-line bg-plate">
          {/* Browser bar: dots, address, Desktop / Mobile switch */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2">
            <span aria-hidden="true" className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-[#ef6b6b]" />
              <i className="size-2.5 rounded-full bg-warn" />
              <i className="size-2.5 rounded-full bg-pass" />
            </span>
            {host && (
              <span className="order-3 flex min-w-0 flex-[1_1_100%] items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1 font-mono text-[0.71875rem] text-ink sm:order-none sm:mx-auto sm:max-w-[440px] sm:flex-1">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3 shrink-0 text-pass" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                <span className="truncate">{host}</span>
              </span>
            )}
            {mobileSrc && (
              <span role="tablist" aria-label="Screen size" className="ml-auto flex gap-1 rounded-full border border-line p-0.5">
                {tab("desktop", "Desktop")}
                {tab("mobile", "Mobile")}
              </span>
            )}
          </div>

          {view === "desktop" ? (
            /* Desktop screenshot: whole image on computers; on phones it is
               shown bigger inside a box you can swipe around in */
            <div className="max-sm:overflow-auto max-sm:overscroll-contain">
              <img
                src={desktopSrc}
                alt={project.imageAlt || ""}
                className="mx-auto block h-auto max-h-[calc(100svh-230px)] w-auto max-w-full object-contain max-sm:max-h-none max-sm:w-[240%] max-sm:max-w-none"
              />
            </div>
          ) : (
            /* Phone screenshot in a phone-shaped frame, on a dotted canvas */
            <div className="grid place-items-center bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] [background-size:14px_14px] px-4 py-5">
              <div className="rounded-[28px] border-[6px] border-line bg-bg p-1 shadow-[0_18px_40px_rgb(0_0_0/0.4)]">
                <img
                  src={mobileSrc}
                  alt={project.imageMobileAlt || ""}
                  className="block h-auto max-h-[calc(100svh-290px)] w-auto max-w-full rounded-[20px]"
                />
              </div>
            </div>
          )}
        </div>
        {view === "desktop" && (
          <p className="mt-2 mb-0 text-center text-xs text-dim sm:hidden">Swipe to look around · pinch to zoom</p>
        )}

        {/* ---------- Project info strip ---------- */}
        <div className="mt-4 grid items-end gap-4 border-t border-line pt-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h3 className="text-[clamp(1.25rem,2.4vw,1.625rem)]">{project.title}</h3>
            <p className="mt-1 mb-2.5 max-w-[62ch] text-sm text-dim">{project.description}</p>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-[4px] border border-line bg-panel px-2 py-1 font-mono text-[0.71875rem] leading-none text-soft">{tag}</li>
              ))}
            </ul>
          </div>
          {(project.link || project.siteUrl) && (
            <div className="flex flex-wrap gap-2">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-line px-4 text-sm font-semibold text-ink no-underline transition-colors hover:border-dim">
                  Source <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.siteUrl && (
                <a href={project.siteUrl} target="_blank" rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border-0 bg-ink px-4 text-sm font-semibold text-bg no-underline transition-opacity hover:opacity-90">
                  Visit site <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
