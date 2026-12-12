/* =====================================================================
   Settings.jsx  —  THE THEMES WINDOW (theme picker; file name kept as Settings)
   =====================================================================
   Opens from the gear button. Closes with ×, Escape, or a click on the
   dark backdrop. On phones it slides up from the bottom as a sheet.
   Picking a theme applies it straight away and never reopens the
   welcome screen (that only shows on a visitor's first visit).
   Extras: hover a card to preview it on the page behind, "Surprise me"
   picks a random theme, and a tip mentions the T keyboard shortcut.
   ===================================================================== */
import { useEffect, useRef } from "react";
import { THEMES } from "../../data/themes";
import { ThemePicker } from "./ThemePicker";

export function Settings({ themeId, onThemeChange, onPreview, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // A random theme that isn't the current one, revealed from the dice button
  function surprise(event) {
    const others = THEMES.filter((t) => t.id !== themeId);
    onThemeChange(others[Math.floor(Math.random() * others.length)].id, event.currentTarget);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-25 grid place-items-center bg-black/40 p-4 max-md:place-items-end max-md:p-0"
    >
      <div className="max-h-[calc(100svh-32px)] w-full max-w-[860px] overflow-y-auto overscroll-contain rounded-lg border border-line bg-bg px-[clamp(16px,3vw,32px)] pt-6 pb-7 text-ink max-md:max-h-[88svh] max-md:rounded-t-[10px] max-md:rounded-b-none max-md:pb-[max(24px,env(safe-area-inset-bottom))]">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 id="settings-title" className="text-[32px]">Themes</h2>
          <button ref={closeRef} type="button" aria-label="Close themes" onClick={onClose} className="size-11 cursor-pointer rounded-[4px] border border-line bg-transparent text-[22px] text-ink">
            ×
          </button>
        </div>
        <div className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-sm text-dim">
            Your choice is saved on this device.
            <span className="max-md:hidden"> Hover a theme to preview it. Tip: press <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-ink">T</kbd> anywhere to cycle themes.</span>
          </p>
          <button type="button" onClick={surprise}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-panel px-4 text-sm font-medium text-ink transition hover:border-dim [&:hover>span]:rotate-[200deg]">
            <span aria-hidden="true" className="inline-block transition-transform duration-500">🎲</span> Surprise me
          </button>
        </div>
        <ThemePicker themeId={themeId} onChange={onThemeChange} onPreview={onPreview} />
      </div>
    </div>
  );
}
