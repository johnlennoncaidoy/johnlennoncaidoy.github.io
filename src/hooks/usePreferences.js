/* =====================================================================
   usePreferences.js  —  THE VISITOR'S DISPLAY PREFERENCES
   =====================================================================
   Four optional preferences, saved on this device (localStorage key
   "portfolio.prefs"):
     recruiter  true / false                   Recruiter mode
     text       "small" | "default" | "large"  Text size
     motion     "system" | "reduced" | "on"    Animations
     density    "comfortable" | "compact"      Spacing

   Each one is written on <html> as a data attribute (data-recruiter,
   data-text, data-motion, data-density) and index.css does the rest.
   The default values add no attribute, so the page is exactly as before.

   Two copies are kept:
     prefs   what is on the page right now (may be a "try" in the window)
     saved   what is stored on this device
   The Themes & preferences window changes `prefs` live; Apply saves them,
   Cancel puts `saved` back. The header's Recruiter mode pill changes and
   saves in one go (it is outside the window).
   ===================================================================== */
import { useCallback, useLayoutEffect, useState } from "react";
import { storage } from "../lib/browser";

const PREFS_STORAGE_KEY = "portfolio.prefs";

export const DEFAULT_PREFS = { recruiter: false, text: "default", motion: "system", density: "comfortable" };

// The allowed values of each preference (anything else falls back to the default)
const ALLOWED = {
  recruiter: [false, true],
  text: ["small", "default", "large"],
  motion: ["system", "reduced", "on"],
  density: ["comfortable", "compact"],
};

function readPrefs() {
  let stored = {};
  try { stored = JSON.parse(storage.get(PREFS_STORAGE_KEY) || "{}") || {}; } catch { stored = {}; }
  return Object.fromEntries(
    Object.entries(DEFAULT_PREFS).map(([key, fallback]) => [key, ALLOWED[key].includes(stored[key]) ? stored[key] : fallback])
  );
}

/* Writes the preferences on <html>. Defaults remove the attribute. */
function applyPrefs(prefs) {
  const root = document.documentElement;
  const set = (name, value, isDefault) => (isDefault ? delete root.dataset[name] : (root.dataset[name] = value));
  set("recruiter", "on", !prefs.recruiter);
  set("text", prefs.text, prefs.text === "default");
  // Only "reduced" needs an attribute: "system" and "on" both follow the
  // device setting, so a visitor's "reduce motion" accessibility setting
  // is never overridden.
  set("motion", "reduce", prefs.motion !== "reduced");
  set("density", "compact", prefs.density !== "compact");
}

export const samePrefs = (a, b) => Object.keys(DEFAULT_PREFS).every((key) => a[key] === b[key]);

export function usePreferences() {
  const [saved, setSaved] = useState(readPrefs);
  const [prefs, setPrefs] = useState(saved);

  useLayoutEffect(() => applyPrefs(prefs), [prefs]);

  const save = useCallback((next) => {
    storage.set(PREFS_STORAGE_KEY, JSON.stringify(next));
    setSaved(next);
    setPrefs(next);
  }, []);

  return {
    prefs,
    saved,
    tryPrefs: setPrefs,                     // change on the page only (window)
    savePrefs: save,                        // change and keep (Apply, header pill)
    restorePrefs: useCallback((value) => setPrefs(value), []), // Cancel
  };
}
