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
   - Below the classic themes: the "Liquid Glass" group. Its 4 cards are
     the variations; the Dark / Light switch next to its title picks the
     mode (and, if a glass theme is on, switches it straight away).
   ===================================================================== */
import { useRef, useState } from "react";
import { DEFAULT_THEME_ID, GLASS_VARIANTS, THEMES, findGlassTheme } from "../../data/themes";
import { themeVars } from "../../hooks/useTheme";

function ThemeCard({ theme, selected, focusable, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={focusable ? 0 : -1}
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
        data-glass-art={theme.glass ? `${theme.glass}-${theme.mode}` : undefined}
        className={`flex aspect-[16/10] flex-col bg-bg px-3 py-2.5 text-ink tex-${theme.texture || "none"} ${theme.glass ? "glass-preview" : ""}`}
      >
        <span className="h-1.5 w-full rounded-[2px] border border-line bg-panel" />
        <span className="mt-2 font-display text-[1.375rem] leading-none tracking-[-0.03em]">
          Lennon<span className="text-accent">.</span>
        </span>
        <span className="mt-1.5 font-display text-[0.6875rem] text-soft italic">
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
        <span className="min-w-0 leading-tight">{theme.short || theme.name}</span>
        {selected ? (
          // Just a ✓ in a small circle. Screen readers already hear
          // "selected" from aria-checked on the card, so no hidden text here
          // (some browsers showed that hidden "Selected" text inside the badge).
          <em aria-hidden="true" className="grid size-5 shrink-0 place-items-center overflow-hidden rounded-full bg-accent text-[0.6875rem] leading-none font-bold text-on-accent not-italic">
            ✓
          </em>
        ) : (
          <em className="shrink-0 text-xs text-dim not-italic">{theme.id === DEFAULT_THEME_ID ? "Default" : ""}</em>
        )}
      </span>
    </button>
  );
}

const CLASSIC = THEMES.filter((t) => !t.glass);

export function ThemePicker({ themeId, onChange }) {
  const gridRef = useRef(null);
  const current = THEMES.find((t) => t.id === themeId);
  // Which mode the Liquid Glass cards show: the current glass theme's mode,
  // otherwise dark. The visitor can flip it with the switch.
  const [glassMode, setGlassMode] = useState(current?.glass ? current.mode : "dark");
  const glassCards = GLASS_VARIANTS.map((v) => findGlassTheme(v.key, glassMode));
  const cards = [...CLASSIC, ...glassCards]; // the order arrow keys follow

  // Dark / Light switch: if a glass theme is on, switch it to the same
  // variation in the other mode right away.
  function pickMode(mode, button) {
    setGlassMode(mode);
    if (current?.glass && current.mode !== mode) onChange(findGlassTheme(current.glass, mode).id, button);
  }

  // Arrow keys move to the next / previous theme
  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step || event.target.getAttribute("role") !== "radio") return;
    event.preventDefault();
    const index = cards.findIndex((t) => t.id === themeId);
    const next = cards[(index + step + cards.length) % cards.length];
    const card = gridRef.current.querySelector(`[data-id="${next.id}"]`);
    onChange(next.id, card);
    card?.focus();
  }

  // If the current theme isn't among the visible cards (e.g. a glass theme
  // in the other mode), the first card takes keyboard focus instead.
  const focusId = cards.some((t) => t.id === themeId) ? themeId : cards[0].id;

  return (
    <div ref={gridRef} role="radiogroup" aria-label="Theme" onKeyDown={onKeyDown}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CLASSIC.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} focusable={theme.id === focusId} onSelect={onChange} />
        ))}
      </div>

      {/* ---------- Liquid Glass group ---------- */}
      <div className="mt-6 mb-3 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-5">
        <div>
          <h3 className="m-0 text-[1.375rem]">Liquid Glass</h3>
          <p className="m-0 text-sm text-dim">Frosted, see-through panels in slate and coral. Four variations.</p>
        </div>
        <div role="group" aria-label="Liquid Glass mode" className="inline-flex rounded-full border border-line p-0.5">
          {["dark", "light"].map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={glassMode === mode}
              onClick={(e) => pickMode(mode, e.currentTarget)}
              className={`min-h-9 cursor-pointer rounded-full border-0 px-3.5 text-sm font-medium capitalize transition-colors ${
                glassMode === mode ? "bg-accent text-on-accent" : "bg-transparent text-dim hover:text-ink"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {glassCards.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} focusable={theme.id === focusId} onSelect={onChange} />
        ))}
      </div>
    </div>
  );
}
