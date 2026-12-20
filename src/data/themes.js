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
     glass:     makes it a Liquid Glass theme: "apple", "neon", "tech" or
                "premium" (see GLASS_VARIANTS below). The 10 colours are
                then the SOLID fallback (old browsers, and people who turn
                on "reduce transparency"); glassPanel / glassPlate /
                glassLine are the see-through versions used everywhere else.
                Background art and blur strength live in index.css
                (section "Liquid Glass").
     glassArt:  (normal themes only) how strong the Liquid Glass background
                art may be when the glass EFFECT is added on top of this
                theme, from 0 to 1. Worked out per theme so faint text still
                passes the 4.5:1 readability check over the brightest part
                of every variation's art (Wireframe's faint text is close to
                the limit already, so it gets almost no art).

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
  { id: 3,  name: "Charcoal",           mode: "dark", glassArt: .4,  highlight: "marker",
    colors: ["#16181d", "#f5f6f8", "#c9ced6", "#8b929e", "#4fd1c5", "#f0b76b", "#1f2229", "#2f343d", "#0f1714", "#111318"] },
  { id: 11, name: "Wireframe",          mode: "light", glassArt: .1, highlight: "marker", texture: "grid",
    colors: ["#f7f9fc", "#0f2747", "#34507a", "#5a7196", "#1f5fd1", "#b45309", "#ffffff", "#cfdaec", "#ffffff", "#eef3fa"] },
  { id: 12, name: "Terminal",           mode: "dark", glassArt: .6,  highlight: "block",  texture: "scanlines", font: "mono",
    colors: ["#0a0f0b", "#d4f5d6", "#a6d9aa", "#76a97b", "#4ade80", "#facc15", "#101912", "#21382a", "#04110a", "#060a07"] },
  { id: 13, name: "Bug report",         mode: "light", glassArt: .35, highlight: "pen",    texture: "paper",
    colors: ["#f6f1e6", "#1c1a17", "#45403a", "#665f55", "#c62828", "#1d55a3", "#fffdf8", "#e0d6c3", "#ffffff", "#eee6d6"] },
  { id: 4,  name: "Night shift",        mode: "dark", glassArt: .6,  highlight: "marker",
    colors: ["#0b1433", "#ffffff", "#c8d1ea", "#929fc6", "#f5b942", "#8fb0ff", "#121d45", "#2a3672", "#1a1405", "#08102a"] },
  { id: 6,  name: "Forest",             mode: "dark", glassArt: .6,  highlight: "marker",
    colors: ["#0f1f17", "#f2f7f3", "#c7d9cd", "#8aa596", "#7ddc9b", "#e9c46a", "#16291f", "#2a4a37", "#0f1f17", "#0b1711"] },
  { id: 8,  name: "Graphite and coral", mode: "dark", glassArt: .5,  highlight: "marker",
    colors: ["#0e0e10", "#ffffff", "#d0d0d4", "#8e8e96", "#ff6b4a", "#7dd3fc", "#18181b", "#2a2a2f", "#0e0e10", "#0a0a0c"] },
  { id: 2,  name: "Clean white",        mode: "light", glassArt: .55, highlight: "marker",
    colors: ["#ffffff", "#111827", "#374151", "#626a77", "#2457d6", "#c2410c", "#f3f5f9", "#e2e6ee", "#ffffff", "#eef2fb"] },

  /* ---------- Liquid Glass: 4 variations, each in dark and light ----------
     Slate and coral throughout. Shown in the Themes window as their own
     "Liquid Glass" group with a Dark / Light switch. Each one has its own
     id, so the exact choice (variation + mode) is remembered. */
  { id: 21, name: "Liquid Glass: Apple-inspired", short: "Apple-inspired", glass: "apple", mode: "dark", highlight: "marker",
    colors: ["#10131a", "#f6f7f9", "#cfd4dc", "#a3abb8", "#ff6b4a", "#ffb199", "#1a1e27", "#333a47", "#1a0904", "#0c0f14"],
    glassPanel: "rgba(255, 255, 255, 0.07)", glassPlate: "rgba(10, 12, 18, 0.55)", glassLine: "rgba(255, 255, 255, 0.15)" },
  { id: 22, name: "Liquid Glass: Apple-inspired", short: "Apple-inspired", glass: "apple", mode: "light", highlight: "marker",
    colors: ["#eef1f6", "#101521", "#364152", "#556072", "#c2401f", "#a3361a", "#ffffff", "#d5dbe5", "#ffffff", "#f4f6fa"],
    glassPanel: "rgba(255, 255, 255, 0.62)", glassPlate: "rgba(255, 255, 255, 0.55)", glassLine: "rgba(15, 23, 42, 0.10)" },
  { id: 23, name: "Liquid Glass: Dark neon", short: "Dark neon", glass: "neon", mode: "dark", highlight: "marker",
    colors: ["#07080b", "#f4f4f6", "#c9c9d0", "#a6a6b0", "#ff6b4a", "#ff9a82", "#121318", "#3a2420", "#140603", "#050608"],
    glassPanel: "rgba(20, 20, 26, 0.58)", glassPlate: "rgba(6, 6, 9, 0.6)", glassLine: "rgba(255, 107, 74, 0.28)" },
  { id: 24, name: "Liquid Glass: Dark neon", short: "Dark neon", glass: "neon", mode: "light", highlight: "marker",
    colors: ["#e9ecf1", "#121826", "#3b4456", "#4f596c", "#b8391b", "#a3361a", "#f8f9fb", "#e6c4ba", "#ffffff", "#f1f3f6"],
    glassPanel: "rgba(255, 255, 255, 0.6)", glassPlate: "rgba(255, 255, 255, 0.55)", glassLine: "rgba(184, 57, 27, 0.26)" },
  { id: 25, name: "Liquid Glass: Technical", short: "Technical glass", glass: "tech", mode: "dark", highlight: "block", texture: "grid",
    colors: ["#0c0f14", "#eef1f5", "#c2c9d3", "#a1aab7", "#ff6b4a", "#7dd3fc", "#141922", "#2b3442", "#160704", "#090c10"],
    glassPanel: "rgba(16, 21, 30, 0.6)", glassPlate: "rgba(8, 11, 15, 0.6)", glassLine: "rgba(148, 163, 184, 0.28)" },
  { id: 26, name: "Liquid Glass: Technical", short: "Technical glass", glass: "tech", mode: "light", highlight: "block", texture: "grid",
    colors: ["#eef2f7", "#0f1726", "#334055", "#556175", "#c2401f", "#0369a1", "#fbfcfe", "#cbd3df", "#ffffff", "#f3f6fa"],
    glassPanel: "rgba(255, 255, 255, 0.6)", glassPlate: "rgba(255, 255, 255, 0.55)", glassLine: "rgba(51, 65, 85, 0.22)" },
  { id: 27, name: "Liquid Glass: Premium gradient", short: "Premium gradient", glass: "premium", mode: "dark", highlight: "marker",
    colors: ["#0d1017", "#f7f7f9", "#d3d6dd", "#9aa0ac", "#ff7a5c", "#ffc2b0", "#1a1e28", "#343a48", "#1a0804", "#0a0d13"],
    glassPanel: "rgba(255, 255, 255, 0.08)", glassPlate: "rgba(10, 13, 19, 0.5)", glassLine: "rgba(255, 255, 255, 0.14)" },
  { id: 28, name: "Liquid Glass: Premium gradient", short: "Premium gradient", glass: "premium", mode: "light", highlight: "marker",
    colors: ["#f3f0ee", "#151a24", "#3d4556", "#525b6b", "#c2401f", "#9a3412", "#fffaf8", "#e3d9d4", "#ffffff", "#f8f4f2"],
    glassPanel: "rgba(255, 255, 255, 0.6)", glassPlate: "rgba(255, 255, 255, 0.55)", glassLine: "rgba(120, 60, 40, 0.14)" },
];

/* The 4 Liquid Glass variations, in the order the Themes window shows them */
export const GLASS_VARIANTS = [
  { key: "apple",   name: "Apple-inspired" },
  { key: "neon",    name: "Dark neon" },
  { key: "tech",    name: "Technical glass" },
  { key: "premium", name: "Premium gradient" },
];

/* Button styles a visitor can pick while Liquid Glass is on (see index.css,
   "Glass buttons"). "standard" keeps the normal buttons. */
export const GLASS_BUTTONS = [
  { key: "standard", name: "Standard" },
  { key: "clear",    name: "Clear pill" },
  { key: "bezel",    name: "Glass bezel" },
  { key: "gel",      name: "Gel" },
  { key: "frost",    name: "Frosted outlines" },
  { key: "lens",     name: "Liquid lens" },
  { key: "apple",    name: "Apple glass" },
];

/* The theme for a glass variation in a mode, e.g. findGlassTheme("neon", "light") */
export const findGlassTheme = (key, mode) => THEMES.find((t) => t.glass === key && t.mode === mode);

/* A theme's name as a command-line word, e.g. "Bug report" -> "bug-report".
   Used in the "$ theme apply ..." toast. */
export const themeSlug = (theme) => theme.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
