/* =====================================================================
   useTheme.js  —  REMEMBERS AND APPLIES THE COLOUR THEME
   =====================================================================
   A "hook" is a reusable piece of React logic. This one:
     - reads the saved theme from the browser (or uses the default)
     - writes the theme's 10 colours into the CSS variables
     - updates the browser bar colour on phones (theme-color meta tag)
     - saves the new choice whenever it changes

   Use it like:  const [themeId, setThemeId, toggleMode] = useTheme();
   toggleMode() flips between light and dark. It remembers the last light
   theme and the last dark theme you used, so it switches back to those.
   ===================================================================== */
import { useEffect, useState } from "react";
import { DEFAULT_THEME_ID, THEMES, THEME_KEYS } from "../data/themes";
import { storage } from "../lib/browser";

const THEME_STORAGE_KEY = "portfolio.theme";
const LAST_THEME_KEY = { light: "portfolio.lastLight", dark: "portfolio.lastDark" };
const FALLBACK_THEME = { light: 2, dark: 3 }; // Clean white, Charcoal

/* Finds a theme by id, falling back to the default theme. */
export function findTheme(id) {
  return THEMES.find((t) => t.id === id) || THEMES.find((t) => t.id === DEFAULT_THEME_ID);
}

export function useTheme() {
  const [themeId, setThemeId] = useState(
    () => findTheme(Number(storage.get(THEME_STORAGE_KEY))).id
  );

  useEffect(() => {
    const theme = findTheme(themeId);
    const root = document.documentElement.style;
    THEME_KEYS.forEach((cssVariable, i) => root.setProperty(cssVariable, theme.colors[i]));
    root.colorScheme = theme.mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.colors[0]);
    storage.set(THEME_STORAGE_KEY, String(theme.id));
    storage.set(LAST_THEME_KEY[theme.mode], String(theme.id));
  }, [themeId]);

  // Switch to the other mode (light <-> dark)
  function toggleMode() {
    const next = findTheme(themeId).mode === "dark" ? "light" : "dark";
    const remembered = findTheme(Number(storage.get(LAST_THEME_KEY[next])));
    setThemeId(remembered.mode === next ? remembered.id : FALLBACK_THEME[next]);
  }

  return [themeId, setThemeId, toggleMode];
}
