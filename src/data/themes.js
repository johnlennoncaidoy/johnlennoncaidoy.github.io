/* =====================================================================
   themes.js  —  THE COLOUR THEMES
   =====================================================================

   Each theme is a list of 10 colours. They fill the CSS variables
   defined in src/index.css (section 1). The order always matches THEME_KEYS.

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
  "--accent-2", // 6. second accent (supporting colour)
  "--panel",  // 7. card and box background
  "--line",   // 8. borders
  "--on-accent", // 9. text that sits on top of the accent colour
  "--plate",  // 10. terminal and test report background
];

// mode: "dark" or "light" tells the browser how to draw scrollbars and form controls.
export const THEMES = [
  { id: 2,  name: "Clean white",        mode: "light", colors: ["#ffffff", "#111827", "#374151", "#6b7280", "#2457d6", "#93b4f5", "#f3f5f9", "#e2e6ee", "#ffffff", "#eef2fb"] },
  { id: 3,  name: "Charcoal",           mode: "dark",  colors: ["#16181d", "#f5f6f8", "#c9ced6", "#8b929e", "#4fd1c5", "#3d6f73", "#1f2229", "#2f343d", "#0f1714", "#111318"] },
  { id: 4,  name: "Deep navy",          mode: "dark",  colors: ["#0b1433", "#ffffff", "#c8d1ea", "#8a97bf", "#4fc1c6", "#3b4fd8", "#121d45", "#24306a", "#0b1433", "#08102a"] },
  { id: 5,  name: "Light grey",         mode: "light", colors: ["#eef0f3", "#14171c", "#3b414b", "#6b7280", "#e4002b", "#9aa3b1", "#ffffff", "#d7dbe2", "#ffffff", "#e3e6eb"] },
  { id: 6,  name: "Forest",             mode: "dark",  colors: ["#0f1f17", "#f2f7f3", "#c7d9cd", "#8aa596", "#7ddc9b", "#3e7a57", "#16291f", "#24402f", "#0f1f17", "#0b1711"] },
  { id: 8,  name: "Graphite and coral", mode: "dark",  colors: ["#0e0e10", "#ffffff", "#d0d0d4", "#8e8e96", "#ff6b4a", "#6b6b75", "#18181b", "#2a2a2f", "#0e0e10", "#0a0a0c"] },
  { id: 9,  name: "Sand",               mode: "light", colors: ["#f3ece2", "#1f1a14", "#4a4137", "#7a6f62", "#6d28d9", "#c4b59f", "#fbf7f1", "#e2d7c6", "#ffffff", "#ebe2d4"] },
  { id: 10, name: "Emerald and white",  mode: "light", colors: ["#ffffff", "#0b1f17", "#2f4a3e", "#62786d", "#00a86b", "#9fdcc3", "#f1faf6", "#d6ece2", "#ffffff", "#e7f6ef"] },
];
