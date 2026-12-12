/* =====================================================================
   ThemePicker.jsx  —  THE GRID OF THEME PREVIEW CARDS
   =====================================================================
   Used on the welcome screen and in the Themes window. Each card is a tiny
   drawing of the page in that theme's colours.
   Works with mouse, touch and arrow keys (it's a radio group).
   ===================================================================== */
import { useRef } from "react";
import { DEFAULT_THEME_ID, THEMES } from "../../data/themes";

function ThemeCard({ theme, selected, onSelect }) {
  const [bg, ink, soft, dim, accent, accent2, panel, line] = theme.colors;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={selected ? 0 : -1}
      data-id={theme.id}
      onClick={() => onSelect(theme.id)}
      className={`block w-full cursor-pointer overflow-hidden rounded-md border bg-panel p-0 text-left text-sm font-medium text-ink transition-colors ${
        selected ? "border-ink ring-1 ring-ink" : "border-line hover:border-dim"
      }`}
    >
      {/* The mini page preview, drawn with the theme's own colours */}
      <span className="flex aspect-[16/10] flex-col gap-1.5 px-3 py-2.5" style={{ background: bg }}>
        <span className="h-2 rounded-[2px]" style={{ background: panel, border: `1px solid ${line}` }} />
        <span className="mt-1.5 h-2.5 w-[62%] rounded-[2px]" style={{ background: ink }} />
        <span className="h-[5px] w-[82%] rounded-[2px] opacity-80" style={{ background: soft }} />
        <span className="h-[5px] w-[52%] rounded-[2px] opacity-80" style={{ background: dim }} />
        <span className="mt-0.5 h-3 w-[40%] rounded-[2px]" style={{ background: accent }} />
        <span className="mt-auto flex gap-1">
          <i className="h-3.5 flex-1 rounded-[2px]" style={{ background: accent }} />
          <i className="h-3.5 flex-1 rounded-[2px]" style={{ background: accent2 }} />
          <i className="h-3.5 flex-1 rounded-[2px]" style={{ background: panel, border: `1px solid ${line}` }} />
        </span>
      </span>
      <span className="flex justify-between gap-2 border-t border-line px-3 py-2">
        <span>{theme.name}</span>
        <em className="text-xs text-dim not-italic">{theme.id === DEFAULT_THEME_ID ? "Default" : ""}</em>
      </span>
    </button>
  );
}

export function ThemePicker({ themeId, onChange }) {
  const gridRef = useRef(null);

  // Arrow keys move to the next / previous theme
  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = THEMES.findIndex((t) => t.id === themeId);
    const next = THEMES[(index + step + THEMES.length) % THEMES.length];
    onChange(next.id);
    gridRef.current.querySelector(`[data-id="${next.id}"]`)?.focus();
  }

  return (
    <div ref={gridRef} role="radiogroup" aria-label="Theme" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {THEMES.map((theme) => (
        <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} onSelect={onChange} />
      ))}
    </div>
  );
}
