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
   - Arrow keys move between themes (the cards are radio groups).
   - Below the classic themes: the "Liquid Glass" group, which works in
     two ways:
       1. As an EFFECT on top of the theme you picked: the "Glass effect"
          switch turns it on or off, and the 4 small buttons below it pick
          the variation. (Only shown when onGlassFx is passed in.)
       2. As a full THEME: the 4 cards. The Dark / Light switch next to the
          title picks their mode (and, if a glass theme is on, switches it
          straight away).
   - showTip: a small, dismissible tip above the cards that says the glass
     effect can be combined with the current theme (Themes window only).
     Once closed (or once the effect is used), it stays away.
   ===================================================================== */
import { useRef, useState } from "react";
import { storage } from "../../lib/browser";
import { DEFAULT_THEME_ID, GLASS_BUTTONS, GLASS_VARIANTS, THEMES, findGlassTheme } from "../../data/themes";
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
        <span className="min-w-0 leading-tight">{theme.short || theme.name}</span>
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

const CLASSIC = THEMES.filter((t) => !t.glass);

/* "Button style": how buttons look while Liquid Glass is on. The chips
   are outlined buttons themselves, so they already show the chosen style. */
function GlassButtons({ fx, onChange, glassOn }) {
  return (
    <div className="mb-5">
      <p id="glass-btn-label" className="m-0 text-[15px] font-semibold">Button style</p>
      <p className="mt-0 mb-2.5 text-sm text-dim">
        {glassOn ? "Pick how buttons look with Liquid Glass." : "Shows when Liquid Glass is on (a glass theme or the glass effect)."}
      </p>
      <div role="group" aria-labelledby="glass-btn-label" className="flex flex-wrap gap-2">
        {GLASS_BUTTONS.map((b) => {
          const active = fx.buttons === b.key;
          return (
            <button
              key={b.key}
              type="button"
              aria-pressed={active}
              onClick={(e) => onChange({ ...fx, buttons: b.key }, e.currentTarget)}
              className={`min-h-9 cursor-pointer rounded-full border border-line bg-transparent px-3 text-sm transition-colors ${
                active ? "font-semibold text-ink ring-2 ring-accent" : "text-soft hover:border-dim hover:text-ink"
              }`}
            >
              {active && <span aria-hidden="true" className="mr-1 text-accent">✓</span>}
              {b.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
const TIP_STORAGE_KEY = "portfolio.glassTip"; // "hidden" once closed

/* The "Glass effect" on / off switch plus its 4 variation buttons */
function GlassEffect({ fx, onChange, themeName, themeIsGlass }) {
  return (
    <div className="mb-5 rounded-md border border-line bg-panel p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p id="glass-fx-label" className="m-0 text-[15px] font-semibold">Glass effect on my theme</p>
          <p id="glass-fx-hint" className="m-0 text-sm text-dim">
            {themeIsGlass
              ? "Your current theme is already Liquid Glass. Pick a theme above to combine it with the effect."
              : fx.on
                ? <>Adding glass to <b className="font-medium text-soft">{themeName}</b>.</>
                : <>Keeps <b className="font-medium text-soft">{themeName}</b> and adds see-through panels.</>}
          </p>
        </div>
        {/* An on / off switch (role="switch" tells screen readers it is one) */}
        <button
          type="button"
          role="switch"
          aria-checked={fx.on}
          aria-labelledby="glass-fx-label"
          aria-describedby="glass-fx-hint"
          onClick={(e) => onChange({ ...fx, on: !fx.on }, e.currentTarget)}
          className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border transition-colors after:absolute after:-inset-2 after:content-[""] ${
            fx.on ? "border-accent bg-accent" : "border-line bg-plate"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-1/2 left-0.5 size-5.5 -translate-y-1/2 rounded-full shadow transition-transform ${
              fx.on ? "translate-x-5 bg-on-accent" : "bg-dim"
            }`}
          />
        </button>
      </div>
      {/* Which variation the effect uses. Picking one also turns it on. */}
      <div role="group" aria-label="Glass effect variation" className="mt-3 flex flex-wrap gap-2">
        {GLASS_VARIANTS.map((v) => {
          const active = fx.on && fx.variant === v.key;
          return (
            <button
              key={v.key}
              type="button"
              aria-pressed={active}
              onClick={(e) => onChange({ ...fx, on: true, variant: v.key }, e.currentTarget)}
              className={`min-h-9 cursor-pointer rounded-full border px-3 text-sm transition-colors ${
                active ? "border-accent bg-accent font-medium text-on-accent" : "border-line bg-transparent text-soft hover:border-dim hover:text-ink"
              }`}
            >
              {v.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ThemePicker({ themeId, onChange, glassFx, onGlassFx, showTip = false }) {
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

  // Each of the two card groups has one Tab stop: the selected card, or
  // (if the selected theme isn't in that group) its first card.
  const classicFocusId = CLASSIC.some((t) => t.id === themeId) ? themeId : CLASSIC[0].id;
  const glassFocusId = glassCards.some((t) => t.id === themeId) ? themeId : glassCards[0].id;

  // The tip: only while the effect is off on a normal theme, until closed
  const [tipClosed, setTipClosed] = useState(() => storage.get(TIP_STORAGE_KEY) === "hidden");
  const tipVisible = showTip && onGlassFx && !tipClosed && !glassFx.on && !current?.glass;
  function closeTip() {
    storage.set(TIP_STORAGE_KEY, "hidden");
    setTipClosed(true);
  }
  function enableFromTip(button) {
    onGlassFx({ ...glassFx, on: true }, button);
    closeTip();
  }

  return (
    <div ref={gridRef} onKeyDown={onKeyDown}>
      {tipVisible && (
        <div role="note" className="mb-4 flex items-center gap-3 rounded-md border border-dashed border-line px-3.5 py-2.5 text-sm text-soft">
          <span aria-hidden="true" className="text-accent">✦</span>
          <p className="m-0 min-w-0 flex-1">
            <b className="font-semibold text-ink">Tip:</b> Enhance your current theme with Liquid Glass. Enable it to combine both styles.
          </p>
          <button type="button" onClick={(e) => enableFromTip(e.currentTarget)}
            className="min-h-9 shrink-0 cursor-pointer rounded-full border border-accent bg-transparent px-3 text-sm font-medium text-ink hover:bg-accent hover:text-on-accent">
            Enable
          </button>
          <button type="button" aria-label="Close tip" onClick={closeTip}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-lg text-dim hover:text-ink">
            ×
          </button>
        </div>
      )}
      <div role="radiogroup" aria-label="Theme" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CLASSIC.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} focusable={theme.id === classicFocusId} onSelect={onChange} />
        ))}
      </div>

      {/* ---------- Liquid Glass group ---------- */}
      <div className="mt-6 border-t border-line pt-5">
        <h3 className="m-0 text-[22px]">Liquid Glass</h3>
        <p className="mt-0 mb-3 text-sm text-dim">Frosted, see-through panels. Add it to the theme you picked, or use one as a full theme.</p>
      </div>
      {onGlassFx && (
        <GlassEffect fx={glassFx} onChange={onGlassFx} themeName={current?.name} themeIsGlass={Boolean(current?.glass)} />
      )}
      {onGlassFx && <GlassButtons fx={glassFx} onChange={onGlassFx} glassOn={Boolean(current?.glass) || glassFx.on} />}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-[15px] font-semibold">Full glass themes <span className="font-normal text-dim">(slate and coral)</span></p>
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
      <div role="radiogroup" aria-label="Full glass theme" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {glassCards.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} selected={theme.id === themeId} focusable={theme.id === glassFocusId} onSelect={onChange} />
        ))}
      </div>
    </div>
  );
}
