/* =====================================================================
   useTheme.js  —  REMEMBERS, APPLIES AND ANIMATES THE COLOUR THEME
   =====================================================================
   A "hook" is a reusable piece of React logic. This one:
     - reads the saved theme from the browser (or uses the default)
     - writes the theme's 10 colours into the CSS variables, and its
       texture / highlight / font choices as data-... attributes on <html>
     - updates the browser bar colour on phones (theme-color meta tag)
     - saves the choice whenever it changes
     - can PREVIEW a theme without saving it (hovering a theme card)
     - animates the switch: a circle "ripple" from where you clicked, or a
       diagonal "wipe" (used by the T keyboard shortcut)

   Use it like:
     const { themeId, changeTheme, previewTheme } = useTheme();
     changeTheme(11, { from: buttonElement })   // ripple from that button
     changeTheme(11, { effect: "wipe" })        // diagonal wipe
     previewTheme(11) ... previewTheme(null)    // try on, then put back

   How the animation works: the browser's View Transitions feature takes a
   screenshot of the page, we switch the theme, and then we reveal the new
   page through a growing circle (or sliding diagonal). Browsers without the
   feature, and visitors who prefer reduced motion, just switch instantly.
   ===================================================================== */
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import { DEFAULT_THEME_ID, THEMES, THEME_KEYS } from "../data/themes";
import { storage } from "../lib/browser";

const THEME_STORAGE_KEY = "portfolio.theme";
const DURATION = 650; // ms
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

/* Puts a theme on the page */
function applyTheme(theme) {
  const root = document.documentElement;
  Object.entries(themeVars(theme)).forEach(([key, value]) => root.style.setProperty(key, value));
  root.style.colorScheme = theme.mode;
  root.dataset.texture = theme.texture || "none";
  root.dataset.highlight = theme.highlight || "marker";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.colors[0]);
}

/* Runs the reveal animation on the new page snapshot */
function animateReveal(effect, from) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  let clipPath;
  if (effect === "wipe") {
    // A diagonal edge sweeping from the top-left corner to the bottom-right
    clipPath = ["polygon(0 0, 0 0, 0 0)", "polygon(0 0, 200% 0, 0 200%)"];
  } else {
    // A circle growing from the clicked element (or the screen centre)
    const box = from?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : w / 2;
    const y = box ? box.top + box.height / 2 : h / 2;
    const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
  }
  document.documentElement.animate(
    { clipPath },
    { duration: DURATION, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
  );
}

export function useTheme() {
  const [themeId, setThemeId] = useState(() => findTheme(Number(storage.get(THEME_STORAGE_KEY))).id);
  const [previewId, setPreviewId] = useState(null); // a theme being tried on (not saved)

  // useLayoutEffect (not useEffect) so the colours change in the same frame
  // as the React update; the animation needs that.
  useLayoutEffect(() => {
    applyTheme(findTheme(previewId ?? themeId));
  }, [themeId, previewId]);

  // Save only real choices, never previews
  useEffect(() => {
    storage.set(THEME_STORAGE_KEY, String(themeId));
  }, [themeId]);

  const changeTheme = useCallback((id, { from = null, effect = "ripple" } = {}) => {
    const animate =
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate) {
      setPreviewId(null);
      setThemeId(id);
      return;
    }
    // Put the saved theme back first, so the animation goes old -> new
    // (otherwise a hover preview would already show the new one).
    flushSync(() => setPreviewId(null));
    const transition = document.startViewTransition(() => flushSync(() => setThemeId(id)));
    transition.ready.then(() => animateReveal(effect, from)).catch(() => {});
  }, []);

  const previewTheme = useCallback((id) => setPreviewId(id), []);

  return { themeId, changeTheme, previewTheme };
}
