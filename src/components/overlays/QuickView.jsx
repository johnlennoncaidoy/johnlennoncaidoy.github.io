/* =====================================================================
   QuickView.jsx  —  "LENNON IN 60 SECONDS" (a small window)
   =====================================================================
   Opened from the "60-second summary" button in the hero. One compact
   card for busy recruiters: what I do now, before, strengths, tools,
   where I'm heading, plus CV / email / chat / LinkedIn buttons.
   Closes with ×, Escape or a click on the dark backdrop.
   On phones it slides up from the bottom as a sheet.
   Content: QUICK_VIEW (and CONTACT links) in content.js.
   ===================================================================== */
import { useEffect, useRef } from "react";
import { CONTACT, PROFILE, QUICK_VIEW } from "../../data/content";
import { publicFile } from "../../lib/browser";
import { useFocusTrap } from "../../hooks/useFocusTrap";

const link = (type) => CONTACT.links.find((l) => l.type === type && l.value);
const linkedIn = CONTACT.links.find((l) => l.label === "LinkedIn" && l.value);

export function QuickView({ onClose }) {
  const closeRef = useRef(null);
  // Keep Tab inside this pop-up; give focus back to the opener on close
  const trapRef = useRef(null);
  useFocusTrap(trapRef);

  // Focus the close button, stop the page scrolling, Escape closes
  useEffect(() => {
    closeRef.current?.focus();
    document.body.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const email = link("email");
  const openChat = () => { onClose(); window.dispatchEvent(new Event("open-chat")); };
  const action = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] border px-4 text-sm font-semibold no-underline transition-colors";

  return (
    <div
      ref={trapRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-25 grid place-items-center bg-black/45 p-4 max-md:place-items-end max-md:p-0"
    >
      <div className="max-h-[calc(100svh-32px)] w-full max-w-[600px] animate-panel-in overflow-y-auto overscroll-contain rounded-lg border border-line bg-bg px-[clamp(18px,3vw,30px)] pt-6 pb-6 text-ink max-md:max-h-[88svh] max-md:rounded-t-[10px] max-md:rounded-b-none max-md:pb-[max(24px,env(safe-area-inset-bottom))]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={publicFile(PROFILE.photo)} alt="" className="size-12 rounded-full object-cover object-[50%_20%]" />
            <div>
              <h2 id="quick-title" className="text-[1.625rem]">{QUICK_VIEW.title}</h2>
              <p className="m-0 text-xs text-dim">{PROFILE.fullName}</p>
            </div>
          </div>
          <button ref={closeRef} type="button" aria-label="Close summary" onClick={onClose}
            className="size-11 shrink-0 cursor-pointer rounded-[4px] border border-line bg-transparent text-[1.375rem] text-ink">×</button>
        </div>

        <p className="mt-4 mb-4 text-[0.9375rem] text-soft">{QUICK_VIEW.lead}</p>

        <dl className="m-0 grid border-t border-line">
          {QUICK_VIEW.rows.map((row) => (
            <div key={row.label} className="grid gap-x-4 gap-y-0.5 border-b border-line py-2.5 sm:grid-cols-[6.5em_minmax(0,1fr)]">
              <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-dim uppercase sm:pt-[3px]">{row.label}</dt>
              <dd className="m-0 text-[0.90625rem] text-soft">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {PROFILE.cvFile && (
            <a href={publicFile(PROFILE.cvFile)} download className={`${action} border-accent bg-accent text-on-accent hover:opacity-90`}>Download CV ↓</a>
          )}
          {email && <a href={`mailto:${email.value}`} className={`${action} border-line text-ink hover:border-dim`}>Email me</a>}
          <button type="button" onClick={openChat} className={`${action} cursor-pointer border-line bg-transparent text-ink hover:border-dim`}>Chat</button>
          {linkedIn && <a href={linkedIn.value} target="_blank" rel="noopener" className={`${action} border-line text-ink hover:border-dim`}>LinkedIn ↗</a>}
        </div>
      </div>
    </div>
  );
}
