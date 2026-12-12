/* =====================================================================
   browser.js  —  SMALL HELPERS FOR BROWSER FEATURES
   ===================================================================== */

/* Saved settings (theme, welcome seen). Wrapped in try/catch because
   some browsers block storage in private mode; the site still works. */
export const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* ignore */ }
  },
};

/* True when the visitor asked their device for less motion.
   We then skip typing, counting and sliding effects. */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Turns "I find the *bug*" into pieces: text, and highlighted text.
   Returns [{ text, mark }]. Used by the hero pitch. */
export function splitStars(text) {
  return text.split(/\*(.+?)\*/g).map((part, i) => ({ text: part, mark: i % 2 === 1 }));
}

/* Public folder files need the site's base path in front (see vite.config.js). */
export function publicFile(name) {
  return import.meta.env.BASE_URL + name;
}
