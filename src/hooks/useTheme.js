/* =====================================================================
   useTheme.js  —  REMEMBERS, APPLIES AND ANIMATES THE COLOUR THEME
   =====================================================================
   A "hook" is a reusable piece of React logic. This one:
     - reads the saved theme from the browser (or uses the default)
     - writes the theme's 10 colours into the CSS variables, and its
       texture / highlight / font choices as data-... attributes on <html>
     - updates the browser bar colour on phones (theme-color meta tag)
     - saves the choice whenever it changes
     - animates the switch: a circle "ripple" from where you clicked, or a
       diagonal "wipe" (used by the T keyboard shortcut)

   It also remembers the Liquid Glass EFFECT: glass that can be added on
   top of any normal theme ({ on: true/false, variant: "apple" | "neon" |
   "tech" | "premium" }). The Liquid Glass THEMES (ids 21-28) are glass by
   themselves, so the effect switch only matters for the other themes.

   Use it like:
     const { themeId, changeTheme, glassFx, changeGlassFx } = useTheme();
     changeGlassFx({ on: true, variant: "neon" }, { from: switchElement })
     changeTheme(11, { from: buttonElement })   // ripple from that button
     changeTheme(11, { effect: "wipe" })        // diagonal wipe
     changeTheme(11, { effect: "none" })        // instant (used by Cancel)

   How the animation works: the browser's View Transitions feature takes a
   screenshot of the page, we switch the theme, and then we reveal the new
   page through a growing circle (or sliding diagonal). Browsers without the
   feature, and visitors who prefer reduced motion, just switch instantly.
   ===================================================================== */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { DEFAULT_THEME_ID, GLASS_BUTTONS, GLASS_VARIANTS, THEMES, THEME_KEYS } from "../data/themes";
import { storage } from "../lib/browser";

const THEME_STORAGE_KEY = "portfolio.theme";
const GLASS_FX_STORAGE_KEY = "portfolio.glassEffect"; // e.g. "on:neon:apple" (on/off : variation : button style)
const GLASS_KEYS = GLASS_VARIANTS.map((v) => v.key);
const BUTTON_KEYS = GLASS_BUTTONS.map((b) => b.key);
const SERIF = '"Newsreader", Georgia, "Times New Roman", serif'; // same as --font-display in index.css

/* Finds a theme by id, falling back to the default theme. */
export function findTheme(id) {
  return THEMES.find((t) => t.id === id) || THEMES.find((t) => t.id === DEFAULT_THEME_ID);
}

/* The 10 colours (and heading font) of a theme as CSS variables, e.g.
   { "--bg": "#16181d", ... }. Also used to paint the little preview cards. */
export function themeVars(theme) {
  const vars = Object.fromEntries(THEME_KEYS.map((key, i) => [key, theme.colors[i]]));
  // Heading font: the code font for "mono" themes, otherwise the normal serif.
  // Always set, so a preview card never inherits the page's font by mistake.
  vars["--font-display"] = theme.font === "mono" ? "var(--font-mono)" : SERIF;
  return vars;
}

/* The saved glass effect, e.g. "on:neon:apple" ->
   { on: true, variant: "neon", buttons: "apple" }. The button style is
   used by the Liquid Glass themes too. Anything unknown falls back to
   "off, Apple-inspired, standard buttons". */
function readGlassFx() {
  const [state, variant, buttons] = (storage.get(GLASS_FX_STORAGE_KEY) || "").split(":");
  return {
    on: state === "on",
    variant: GLASS_KEYS.includes(variant) ? variant : GLASS_KEYS[0],
    buttons: BUTTON_KEYS.includes(buttons) ? buttons : "standard",
  };
}

/* A hex colour with transparency: ("#1f2229", 0.72) -> "#1f2229b8" */
function seeThrough(hex, alpha) {
  return hex + Math.round(alpha * 255).toString(16).padStart(2, "0");
}

/* Which glass (if any) is on the page: a Liquid Glass theme brings its own;
   a normal theme gets the effect's variation, made from its own colours. */
function glassFor(theme, fx) {
  if (theme.glass) {
    return { variant: theme.glass, panel: theme.glassPanel, plate: theme.glassPlate, line: theme.glassLine, art: 1 };
  }
  if (!fx.on) return null;
  const [, , , , , , panel, line, , plate] = theme.colors;
  return {
    variant: fx.variant,
    // The theme's own panel colours, made partly see-through
    panel: seeThrough(panel, theme.mode === "dark" ? 0.72 : 0.7),
    plate: seeThrough(plate, 0.65),
    line: seeThrough(line, 0.85),
    art: theme.glassArt ?? 0.4, // softer art, so faint text stays readable (see themes.js)
  };
}

/* Puts a theme (plus the glass effect, if on) on the page */
function applyTheme(theme, fx) {
  const root = document.documentElement;
  Object.entries(themeVars(theme)).forEach(([key, value]) => root.style.setProperty(key, value));
  root.style.colorScheme = theme.mode;
  root.dataset.texture = theme.texture || "none";
  root.dataset.highlight = theme.highlight || "marker";
  // Liquid Glass: which variation, plus its see-through colours. Without
  // glass these are removed, so the page goes back to solid panels.
  const glass = glassFor(theme, fx);
  if (glass) {
    root.dataset.glass = glass.variant;
    root.dataset.glassArt = `${glass.variant}-${theme.mode}`; // background art, see index.css
    root.style.setProperty("--glass-panel", glass.panel);
    root.style.setProperty("--glass-plate", glass.plate);
    root.style.setProperty("--glass-line", glass.line);
    root.style.setProperty("--glass-art-strength", String(glass.art));
    root.dataset.glassButtons = fx.buttons; // the visitor's button style, see index.css
  } else {
    delete root.dataset.glass;
    delete root.dataset.glassArt;
    delete root.dataset.glassButtons;
    ["--glass-panel", "--glass-plate", "--glass-line", "--glass-art-strength"].forEach((key) => root.style.removeProperty(key));
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.colors[0]);
}

/* Gets the reveal animation ready. The animation itself lives in index.css
   (section 4b, "vt-ripple" / "vt-wipe"); here we only say where the circle
   starts and how big it must grow, using CSS variables. Doing it in CSS
   (instead of starting it from JavaScript after the screenshot) means it
   starts on the very first frame, so the switch feels instant. */
function prepareReveal(effect, from) {
  const root = document.documentElement;
  if (effect === "ripple") {
    // A circle growing from the clicked element (or the screen centre)
    const w = window.innerWidth;
    const h = window.innerHeight;
    const box = from?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : w / 2;
    const y = box ? box.top + box.height / 2 : h / 2;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, w - x), Math.max(y, h - y))}px`);
  }
  root.classList.add(`vt-${effect}`); // vt-ripple or vt-wipe
}

export function useTheme() {
  const [themeId, setThemeId] = useState(() => findTheme(Number(storage.get(THEME_STORAGE_KEY))).id);
  const [glassFx, setGlassFx] = useState(readGlassFx);

  // useLayoutEffect (not useEffect) so the colours change in the same frame
  // as the React update; the animation needs that.
  useLayoutEffect(() => {
    applyTheme(findTheme(themeId), glassFx);
  }, [themeId, glassFx]);

  // Remember the choices on this device
  useEffect(() => {
    storage.set(THEME_STORAGE_KEY, String(themeId));
  }, [themeId]);
  useEffect(() => {
    storage.set(GLASS_FX_STORAGE_KEY, `${glassFx.on ? "on" : "off"}:${glassFx.variant}:${glassFx.buttons}`);
  }, [glassFx]);

  // The animation that is playing right now (if any)
  const runningRef = useRef(null);

  /* Runs update() (a state change) with the switch animation */
  const animateSwitch = useCallback((update, { from = null, effect = "ripple" } = {}) => {
    const animate =
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Quick taps: if a ripple is still playing, finish it at once and switch
    // straight away. Waiting for each ripple is what made fast clicking feel slow.
    // Many buttons and cards fade their colours (CSS "transition"). During a
    // theme switch that made every colour crawl to its new value AFTER the
    // switch, which felt laggy. So we turn those fades off for the switch
    // and back on once the new theme is fully on screen.
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const fadesBackOn = () => requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));

    const busy = runningRef.current;
    if (busy) busy.skipTransition();

    if (!animate || effect === "none" || busy) {
      flushSync(update);
      fadesBackOn();
      return;
    }
    prepareReveal(effect, from);
    const transition = document.startViewTransition(() => flushSync(update));
    runningRef.current = transition;
    transition.finished.finally(() => {
      root.classList.remove("vt-ripple", "vt-wipe");
      fadesBackOn();
      if (runningRef.current === transition) runningRef.current = null;
    });
  }, []);

  const changeTheme = useCallback((id, options) => animateSwitch(() => setThemeId(id), options), [animateSwitch]);
  const changeGlassFx = useCallback((fx, options) => animateSwitch(() => setGlassFx(fx), options), [animateSwitch]);

  return { themeId, changeTheme, glassFx, changeGlassFx };
}
