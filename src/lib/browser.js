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

/* True when the visitor asked for less motion: in their device settings,
   or with Animations = Reduced in the Themes & preferences window
   (data-motion="reduce" on <html>, see usePreferences.js).
   We then skip typing, counting and sliding effects. */
export function prefersReducedMotion() {
  return document.documentElement.dataset.motion === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* True in Recruiter mode (see usePreferences.js): auto-playing extras
   (role cycling, the skills auto-run, typing) stay still. */
export function isRecruiterMode() {
  return document.documentElement.dataset.recruiter === "on";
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
