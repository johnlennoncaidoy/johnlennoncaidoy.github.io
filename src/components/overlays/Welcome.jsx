/* =====================================================================
   Welcome.jsx  —  THE FIRST-VISIT INTRO SCREEN
   =====================================================================
   Shown once per device (App.jsx remembers it). Introduces you and lets
   the visitor pick a theme before entering. "Get started", "Skip intro"
   or the Escape key all close it. Words: WELCOME in content.js.
   ===================================================================== */
import { useEffect, useRef } from "react";
import { PROFILE, WELCOME } from "../../data/content";
import { Button } from "../ui/Button";
import { ThemePicker } from "./ThemePicker";
import { useFocusTrap } from "../../hooks/useFocusTrap";

export function Welcome({ themeId, onThemeChange, onClose }) {
  const boxRef = useRef(null);
  // Keep Tab inside this pop-up; give focus back to the opener on close
  const trapRef = useRef(null);
  useFocusTrap(trapRef);

  // Put keyboard focus on the selected theme when the screen opens
  useEffect(() => {
    boxRef.current?.querySelector('[aria-checked="true"]')?.focus();
  }, []);

  // Escape skips the intro, same as "Get started" (keeps the chosen theme)
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div ref={trapRef} role="dialog" aria-modal="true" aria-labelledby="welcome-title" className="fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-bg">
      <div ref={boxRef} className="mx-auto grid max-w-[1000px] gap-6 px-[max(5vw,20px)] pt-[clamp(32px,7vh,80px)] pb-[max(32px,env(safe-area-inset-bottom))]">
        {/* Name on the left, a small "Skip intro" on the right for visitors
            who want to go straight to the site (on a phone the main button
            sits far down the screen) */}
        <div className="flex items-center justify-between gap-4">
          <div className="font-display text-[1.375rem] font-medium">{PROFILE.fullName}</div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 shrink-0 cursor-pointer rounded-full border border-line bg-transparent px-3.5 font-mono text-xs text-dim transition-colors hover:border-ink/40 hover:text-ink"
          >
            Skip intro <span aria-hidden="true">→</span>
          </button>
        </div>
        <h1 id="welcome-title" className="text-[clamp(2.75rem,6.5vw,4.5rem)]">
          Welcome, I'm <b className="font-normal text-accent italic">{PROFILE.name}</b>.
        </h1>
        <p className="m-0 max-w-[32em] text-lg text-soft">{WELCOME.message}</p>
        <ul className="m-0 grid list-none border-y border-line p-0 md:grid-cols-3">
          {WELCOME.highlights.map((item) => (
            <li key={item.title} className="border-line py-4 text-[0.9375rem] text-soft max-md:border-t max-md:first:border-t-0 md:border-l md:px-5 md:first:border-l-0 md:first:pl-0">
              <b className="mb-0.5 block font-semibold text-ink">{item.title}</b>
              {item.text}
            </li>
          ))}
        </ul>
        <div>
          <h2 className="mt-2 mb-1 text-[1.625rem]">Choose your look</h2>
          <p className="m-0 text-[0.9375rem] text-dim">Tap a theme to preview it. You can change it any time from Themes in the menu.</p>
        </div>
        <ThemePicker themeId={themeId} onChange={onThemeChange} />
        <Button onClick={onClose} className="z-[2] min-w-[180px] justify-self-start max-md:sticky max-md:bottom-[max(12px,env(safe-area-inset-bottom))] max-md:justify-self-stretch">
          Get started
        </Button>
      </div>
    </div>
  );
}
