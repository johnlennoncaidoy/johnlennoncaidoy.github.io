/* =====================================================================
   ThemePicker.jsx  —  THE GRID OF THEME PREVIEW CARDS
   =====================================================================
   Used on the welcome screen and in the Themes window. Each card is a tiny
   drawing of the page in that theme: its colours, texture, heading font
   and highlight style ("I find the bug").
   - Click / tap a card to switch (with the ripple animation from that card).
     The chosen card gets a ring and a round ✓ badge. Every card uses the
     same 1px border + 2px ring and the same label row height, so long names
     (like "Graphite and coral") look the same as short ones.
   - Arrow keys move between themes (it's a radio group).
   ===================================================================== */
import { useRef } from "react";
import { DEFAULT_THEME_ID, THEMES } from "../../data/themes";
import { themeVars } from "../../hooks/useTheme";

function ThemeCard({ theme, selected, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={selected ? 0 : -1}
      data-id={theme.id}
      onClick={(e) => onSelect(theme.id, e.currentTarget)}
      className={`group block w-full cursor-pointer overflow-hidden rounded-md border bg-panel p-0 text-left text-sm font-medium text-ink transition-transform duration-200 hover:-translate-y-0.5 ${
        selected ? "border-accent ring-2 ring-accent" : "border-line hover:border-dim"
      }`}
    >
      {/* The mini page, painted with this theme's own variables. Inside this
          box, bg-bg / text-ink / bg-accent ... use the card's theme. */}
      <span
        style={themeVars(theme)}
        className={`flex aspect-[16/10] flex-col bg-bg px-3 py-2.5 text-ink tex-${theme.texture || "none"}`}
      >
        <span className="h-1.5 w-full rounded-[2px] border border-line bg-panel" />
        <span className="mt-2 font-display text-[22px] leading-none tracking-[-0.03em]">
          Lennon<span className="text-accent">.</span>
        </span>
        <span className="mt-1.5 font-display text-[11px] text-soft italic">
          I find the <mark className={`hl-${theme.highlight || "marker"} text-inherit`}>bug</mark>
        </span>
        <span className="mt-auto flex items-center gap-1.5">
          <i className="h-3 w-9 rounded-[2px] bg-accent" />
          <i className="size-3 rounded-full bg-accent-2" />
          <i className="h-3 flex-1 rounded-[2px] border border-line bg-panel" />
        </span>
      </span>
      {/* Label row: same height on every card (room for a name on 2 lines on
          small phones), and centred so the badge never stretches */}
      <span className="flex min-h-12 items-center justify-between gap-2 border-t border-line px-3 py-1.5">
        <span className="min-w-0 leading-tight">{theme.name}</span>
        {selected ? (
          <em className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] leading-none font-bold text-on-accent not-italic">
            <span aria-hidden="true">✓</span>
            <span className="sr-only">Selected</span>
          </em>
        ) : (
          <em className="shrink-0 text-xs text-dim not-italic">{theme.id === DEFAULT_THEME_ID ? "Default" : ""}</em>
        )}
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
    const card = gridRef.current.querySelector(`[data-id="${next.id}"]`);
    onChange(next.id, card);
    card?.focus();
  }

  return (
    <div
      ref={gridRef}
      role="radiogroup"
      aria-label="Theme"
      onKeyDown={onKeyDown}
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {THEMES.map((theme) => (
        <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} onSelect={onChange} />
      ))}
    </div>
  );
}
