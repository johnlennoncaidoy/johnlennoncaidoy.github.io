/* =====================================================================
   Settings.jsx  —  THE SETTINGS WINDOW (theme picker)
   =====================================================================
   Opens from the gear button. Closes with ×, Escape, or a click on the
   dark backdrop. On phones it slides up from the bottom as a sheet.
   ===================================================================== */
import { useEffect, useRef } from "react";
import { ThemePicker } from "./ThemePicker";

export function Settings({ themeId, onThemeChange, onClose, onShowWelcome }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-25 grid place-items-center bg-black/55 p-4 max-md:place-items-end max-md:p-0"
    >
      <div className="max-h-[calc(100svh-32px)] w-full max-w-[860px] overflow-y-auto overscroll-contain rounded-lg border border-line bg-bg px-[clamp(16px,3vw,32px)] pt-6 pb-7 text-ink max-md:max-h-[88svh] max-md:rounded-t-[10px] max-md:rounded-b-none max-md:pb-[max(24px,env(safe-area-inset-bottom))]">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 id="settings-title" className="text-[32px]">Settings</h2>
          <button ref={closeRef} type="button" aria-label="Close settings" onClick={onClose} className="size-11 cursor-pointer rounded-[4px] border border-line bg-transparent text-[22px] text-ink">
            ×
          </button>
        </div>
        <h3 className="mt-3 mb-1 font-sans text-[15px] font-semibold tracking-normal">Theme</h3>
        <p className="mb-4 text-sm text-dim">Your choice is saved on this device.</p>
        <ThemePicker themeId={themeId} onChange={onThemeChange} />
        <button type="button" onClick={onShowWelcome} className="mt-3 min-h-11 cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-soft underline underline-offset-4">
          Show the welcome screen again
        </button>
      </div>
    </div>
  );
}
