/* =====================================================================
   themes.js  —  THE COLOUR THEMES
   =====================================================================

   Each theme is a list of 10 colours. They fill the CSS variables
   defined in src/index.css (section 1). The order always matches THEME_KEYS.

   Besides colours, a theme can set:
     texture:   "grid" (blueprint lines), "paper" (paper grain),
                "scanlines" (old monitor lines) or leave it out for none
     highlight: how the highlighted word in your pitch looks:
                "marker" (highlighter, the default), "pen" (red-pen circle)
                or "block" (terminal-style selection)
     font:      "mono" makes the big headings use the code font

   Every colour pair is checked for readability (WCAG AA, 4.5:1 or more).

   TO CHANGE A COLOUR: edit a hex code (for example "#16181d").
   TO ADD A THEME:     copy one { ... } block, give it a new id and name.
   TO CHANGE THE DEFAULT THEME: change DEFAULT_THEME_ID below.
   ===================================================================== */

// The theme used the first time someone visits (3 = Charcoal).
export const DEFAULT_THEME_ID = 3;

// Which CSS variable each colour in the list fills, in order.
export const THEME_KEYS = [
  "--bg",     // 1. page background
  "--ink",    // 2. main text
  "--soft",   // 3. softer text (paragraphs)
  "--dim",    // 4. faint text (labels, notes)
  "--accent", // 5. accent colour (buttons, highlights)
  "--accent-2", // 6. second accent (big stat numbers, end of the timeline line)
  "--panel",  // 7. card and box background
  "--line",   // 8. borders
  "--on-accent", // 9. text that sits on top of the accent colour
  "--plate",  // 10. terminal and test report background
];

// mode: "dark" or "light" tells the browser how to draw scrollbars and form controls.
export const THEMES = [
  { id: 3,  name: "Charcoal",           mode: "dark",  highlight: "marker",
    colors: ["#16181d", "#f5f6f8", "#c9ced6", "#8b929e", "#4fd1c5", "#f0b76b", "#1f2229", "#2f343d", "#0f1714", "#111318"] },
  { id: 11, name: "Blueprint",          mode: "dark",  highlight: "marker", texture: "grid",
    colors: ["#123d73", "#ffffff", "#d6e4f7", "#a9c2e4", "#8fe3ff", "#ffd166", "#174a86", "#3d6aa5", "#0b2a52", "#0d3262"] },
  { id: 12, name: "Terminal",           mode: "dark",  highlight: "block",  texture: "scanlines", font: "mono",
    colors: ["#0a0f0b", "#d4f5d6", "#a6d9aa", "#76a97b", "#4ade80", "#facc15", "#101912", "#21382a", "#04110a", "#060a07"] },
  { id: 13, name: "Bug report",         mode: "light", highlight: "pen",    texture: "paper",
    colors: ["#f6f1e6", "#1c1a17", "#45403a", "#665f55", "#c62828", "#1d55a3", "#fffdf8", "#e0d6c3", "#ffffff", "#eee6d6"] },
  { id: 4,  name: "Night shift",        mode: "dark",  highlight: "marker",
    colors: ["#0b1433", "#ffffff", "#c8d1ea", "#929fc6", "#f5b942", "#8fb0ff", "#121d45", "#2a3672", "#1a1405", "#08102a"] },
  { id: 6,  name: "Forest",             mode: "dark",  highlight: "marker",
    colors: ["#0f1f17", "#f2f7f3", "#c7d9cd", "#8aa596", "#7ddc9b", "#e9c46a", "#16291f", "#2a4a37", "#0f1f17", "#0b1711"] },
  { id: 8,  name: "Graphite and coral", mode: "dark",  highlight: "marker",
    colors: ["#0e0e10", "#ffffff", "#d0d0d4", "#8e8e96", "#ff6b4a", "#7dd3fc", "#18181b", "#2a2a2f", "#0e0e10", "#0a0a0c"] },
  { id: 2,  name: "Clean white",        mode: "light", highlight: "marker",
    colors: ["#ffffff", "#111827", "#374151", "#626a77", "#2457d6", "#c2410c", "#f3f5f9", "#e2e6ee", "#ffffff", "#eef2fb"] },
];

/* A theme's name as a command-line word, e.g. "Bug report" -> "bug-report".
   Used in the "$ theme apply ..." toast. */
export const themeSlug = (theme) => theme.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
