/* =====================================================================
   Settings.jsx  —  THE THEMES WINDOW (theme picker; file name kept as Settings)
   =====================================================================
   How it works ("try on, then keep or cancel"):
     1. Tap a theme card (or "Surprise me"): the page switches to it right
        away so you can see it, and the bar at the bottom says which theme
        you're trying.
     2. "Apply" keeps it, closes the window and shows the ✓ PASS note.
     3. "Cancel", ×, Escape or a click on the dark backdrop put back the
        theme you had when you opened the window.
   The 4 visitor preferences (Preferences.jsx) sit at the top and work the
   same way: tried live, kept by Apply, put back by Cancel.
   On phones it slides up from the bottom as a sheet, with the bar pinned
   to the bottom. It never reopens the welcome screen.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { THEMES } from "../../data/themes";
import { findTheme } from "../../hooks/useTheme";
import { ThemePicker } from "./ThemePicker";
import { Preferences } from "./Preferences";
import { samePrefs } from "../../hooks/usePreferences";
import { useFocusTrap } from "../../hooks/useFocusTrap";

export function Settings({ themeId, prefs, onTryPrefs, onTry, onApply, onCancel }) {
  const closeRef = useRef(null);
  // Keep Tab inside this pop-up; give focus back to the opener on close
  const trapRef = useRef(null);
  useFocusTrap(trapRef);
  const [startId] = useState(themeId); // the theme when the window opened
  const [startPrefs] = useState(prefs); // and the preferences
  const prefsChanged = !samePrefs(prefs, startPrefs);
  const changed = themeId !== startId || prefsChanged;
  const cancel = () => onCancel(startId);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Escape = Cancel. (A ref keeps the latest cancel without re-adding the listener.)
  const cancelRef = useRef(cancel);
  useEffect(() => { cancelRef.current = cancel; });
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && cancelRef.current();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // A random theme that isn't the current one, revealed from the dice button
  function surprise(event) {
    const others = THEMES.filter((t) => t.id !== themeId);
    onTry(others[Math.floor(Math.random() * others.length)].id, event.currentTarget);
  }

  const current = findTheme(themeId);
  const original = findTheme(startId);

  return (
    <div
      ref={trapRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => e.target === e.currentTarget && cancel()}
      className="fixed inset-0 z-25 grid place-items-center bg-black/40 p-4 max-md:place-items-end max-md:p-0"
    >
      <div className="flex max-h-[calc(100svh-32px)] w-full max-w-[860px] flex-col overflow-hidden rounded-lg border border-line bg-bg text-ink max-md:max-h-[88svh] max-md:rounded-t-[10px] max-md:rounded-b-none">
        {/* Scrolling part: title, tips and the cards */}
        <div className="overflow-y-auto overscroll-contain px-[clamp(16px,3vw,32px)] pt-6 pb-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 id="settings-title" className="text-[2rem]">Themes &amp; preferences</h2>
            <button ref={closeRef} type="button" aria-label="Cancel and close" onClick={cancel} className="size-11 cursor-pointer rounded-[4px] border border-line bg-transparent text-[1.375rem] text-ink">
              ×
            </button>
          </div>
          <div className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-sm text-dim">
              Tap a theme to try it on the page.
              <span className="max-md:hidden"> Tip: press <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-ink">T</kbd> anywhere to cycle themes.</span>
            </p>
            <button type="button" onClick={surprise}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-panel px-4 text-sm font-medium text-ink transition hover:border-dim [&:hover>span]:rotate-[200deg]">
              <span aria-hidden="true" className="inline-block transition-transform duration-500">🎲</span> Surprise me
            </button>
          </div>
          <Preferences prefs={prefs} onChange={onTryPrefs} />
          <ThemePicker themeId={themeId} onChange={onTry} />
        </div>

        {/* Action bar: always visible at the bottom of the window */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line bg-panel px-[clamp(16px,3vw,32px)] py-3.5 max-md:pb-[max(14px,env(safe-area-inset-bottom))]">
          <p aria-live="polite" className="m-0 min-w-0 text-sm text-soft">
            {changed ? (
              themeId !== startId
                ? <>Trying <b className="font-semibold text-ink">{current.name}</b>{prefsChanged ? " and new preferences" : ""}. Apply to keep, or cancel to go back to {original.name}.</>
                : <>Trying new preferences with <b className="font-semibold text-ink">{current.name}</b>. Apply to keep them, or cancel to go back.</>
            ) : (
              <>Current theme: <b className="font-semibold text-ink">{current.name}</b></>
            )}
          </p>
          <div className="flex gap-2 max-md:w-full">
            <button type="button" onClick={cancel}
              className="min-h-11 cursor-pointer rounded-[4px] border border-line bg-transparent px-4 text-sm font-medium text-ink hover:border-dim max-md:flex-1">
              Cancel
            </button>
            <button type="button" onClick={() => onApply(prefs)}
              className="min-h-11 cursor-pointer rounded-[4px] border-0 bg-accent px-5 text-sm font-semibold text-on-accent transition hover:opacity-90 max-md:flex-1">
              {!changed ? "Done" : prefsChanged ? "Apply" : "Apply theme"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
