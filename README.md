# Lennon's portfolio (React + Vite + Tailwind CSS)

This is the React version of the portfolio. It looks and works the same as the
plain HTML version: welcome screen, 8 themes, Settings and the typing terminal,
plus a floating side navigation. The difference is how it is built:

- **React** splits the page into small reusable components (`Hero`, `Work`, `Skills` ...)
- **Vite** runs a local dev server that updates the page as soon as you save, and builds the final site
- **Tailwind CSS** styles everything with class names written right in the components

The plain HTML version is kept separately in `portfolio-site/`. This copy does not change it.

---

## 1. First-time setup (once)

1. Install **Node.js 22 LTS** (or newer) from https://nodejs.org. Restart VS Code afterwards.
2. In VS Code: **File > Open Folder...** and pick this `portfolio-react` folder.
3. Open the terminal: **Terminal > New Terminal** (or Ctrl + `).
4. Run:

   ```
   npm install
   ```

   This downloads React, Vite and Tailwind into a `node_modules` folder (about 1 minute).

Recommended VS Code extension: **Tailwind CSS IntelliSense** (by Tailwind Labs). It
suggests class names as you type and shows the CSS behind each one when you hover.

## 2. Everyday use

| Command           | What it does                                                         |
|-------------------|----------------------------------------------------------------------|
| `npm run dev`     | Starts the site at http://localhost:5173. Saves show up instantly.   |
| `npm run build`   | Makes the final site in the `dist` folder, ready to upload.          |
| `npm run preview` | Shows the built `dist` site, to check it before publishing.          |
| `npm run lint`    | Checks the code for common mistakes.                                 |

Stop the dev server with **Ctrl + C** in the terminal.

> Unlike the plain HTML version, you can't double-click `index.html` here.
> Always use `npm run dev` while working.

---

## 3. Where everything is

```
portfolio-react/
├── index.html                 The page shell (title, fonts). React fills <div id="root">.
├── inbox.html                 Your private chat inbox page (see section 7)
├── supabase/schema.sql        Chat database, security rules, live updates
├── public/                    Files used as-is: your photo, favicon, résumé PDF
├── src/
│   ├── data/
│   │   ├── content.js         ★ YOUR CONTENT: text, jobs, projects, skills, links
│   │   └── themes.js          The 8 colour themes and the default (Charcoal)
│   ├── index.css              Tailwind setup, theme colours, fonts, animations
│   ├── App.jsx                Puts the page together: section order and numbers
│   ├── main.jsx               Starting point (you rarely touch this)
│   ├── hooks/                 Reusable logic
│   │   ├── useTheme.js        Applies and saves the chosen theme
│   │   ├── useInView.js       "Has this scrolled into view?" (for reveals)
│   │   └── useScrollProgress.js  How far a list has been scrolled (timeline line)
│   ├── lib/browser.js         Small helpers: saved settings, reduce motion, *stars*
│   └── components/
│       ├── layout/            SideNav (floating nav), Header, Section (shared layout), Footer
│       ├── sections/          Hero, Ticker, Work, About, Skills, Experience, Contact
│       ├── overlays/          Welcome screen, Settings window, ThemePicker cards
│       ├── fun/               Terminal (typing intro)
│       └── ui/                Small pieces: Button, TextLink, Placeholder, Reveal, CountUp
├── vite.config.js             Build settings (React + Tailwind plugins)
└── .github/workflows/deploy.yml   Auto-publishes to GitHub Pages
```

How a section gets on the page:

```
content.js  ──►  sections/Work.jsx  ──►  App.jsx
(your words)     (how it looks,           (where it goes
                  Tailwind classes)        on the page)
```

---

## 4. Common edits

| I want to...                     | Edit this                                                     |
|----------------------------------|---------------------------------------------------------------|
| Change my intro, jobs, skills    | `src/data/content.js`                                         |
| Add a project                    | Copy a `{ ... }` block in `PROJECTS` (content.js)             |
| Add my email, LinkedIn           | `CONTACT.links` in content.js (fill in `value`)               |
| Update my CV                     | Replace `public/John-Lennon-Caidoy-CV.pdf` (same name), or change `PROFILE.cvFile` and the CV row in `CONTACT.links` |
| Change my photo                  | Replace `public/lennon.jpg` and `public/lennon.webp`          |
| Highlight words in the pitch     | Wrap them in `*stars*` in `PROFILE.pitch`                     |
| Change the terminal lines        | `TERMINAL_LINES` in content.js                                |
| Change the "built with" line     | `PROFILE.colophon` in content.js                              |
| Reorder or remove sections       | Move or delete the lines in `src/App.jsx`                     |
| Change the side navigation       | `NAV_ITEMS` in `src/components/layout/SideNav.jsx`            |
| Change my job titles             | `PROFILE.roles` in content.js (newest first)                  |
| Change the default theme         | `DEFAULT_THEME_ID` in `src/data/themes.js`                    |
| Change a theme's colours         | `THEMES` in `src/data/themes.js`                              |
| Change fonts or animations       | `src/index.css`                                               |
| Change a section's look          | Its file in `src/components/sections/`                        |

## 5. Reading the Tailwind classes

Each class does one small thing. A few you'll see often:

| Class                    | Means                                                      |
|--------------------------|------------------------------------------------------------|
| `text-ink`, `text-dim`, `bg-accent` | Theme colours (they change with the theme)      |
| `font-display` / `font-mono` | The serif heading font / the code font                 |
| `mt-4`, `px-6`, `gap-3`  | Spacing: margin-top, padding left+right, gap (1 = 4px)     |
| `grid`, `flex`           | Layout                                                     |
| `md:...`, `lg:...`       | Only on screens at least 768px / 1024px wide               |
| `max-md:...`             | Only on screens narrower than 768px (phones)               |
| `hover:...`              | Only while the mouse is over it                            |
| `text-[26px]`            | A one-off exact value, written in square brackets          |

Hover any class with the Tailwind IntelliSense extension to see its exact CSS.

---

## 6. Publish on GitHub Pages (free)

1. Create a repository on GitHub (for example `portfolio`) and push this folder to it.
   The `node_modules` and `dist` folders are skipped automatically by `.gitignore`.
2. On GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. Every push to `main` now builds and publishes the site. The address appears in
   the **Actions** tab when it's done, usually `https://<your-username>.github.io/portfolio/`.

GitHub may suggest newer versions of the actions in `deploy.yml` over time.
Accepting them is safe.

## 7. Live chat (Supabase)

Visitors chat with you from the round button in the bottom-right corner. You answer
from your private inbox at `<your site>/inbox.html`. Messages are saved in Supabase
and appear live on both sides, with times, unread counts, "Seen" receipts and
browser notifications while the page is open.

**One-time setup**

1. Create a free project at https://supabase.com.
2. **Authentication > Sign In / Providers**: turn on **Anonymous sign-ins** (visitors chat without an account).
3. **Authentication > Users > Add user**: create your owner login (email + password).
4. **SQL Editor > New query**: paste all of `supabase/schema.sql` and press **Run**.
   Then run the last step at the bottom of that file with your email, to make yourself the owner.
5. **Project Settings > API**: copy the **Project URL** and the **anon / publishable** key.
   - For your computer: copy `.env.example` to `.env.local` and paste them in, then restart `npm run dev`.
   - For the live site: GitHub repo > **Settings > Secrets and variables > Actions > Variables**,
     add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then re-run the deploy in the **Actions** tab.
   Never use the **service_role** key in the website.

**How it's kept safe** (`supabase/schema.sql`): each visitor can only read and write their own
conversation; only the owner sees all of them; the database decides who sent each message, so
nobody can pose as you; there's a limit of 20 messages per minute per person.

| File | What it does |
|------|--------------|
| `src/lib/supabase.js` | Connects to Supabase, time formatting, notifications |
| `src/components/chat/useVisitorChat.js` | Visitor logic: sign-in, load, live updates, send, unread |
| `src/components/chat/ChatWidget.jsx` | The floating chat window visitors see |
| `src/inbox/Inbox.jsx` | Your inbox page (sign in, conversations, replies) |
| `supabase/schema.sql` | Tables, security rules and live updates |

Notifications reach you while the inbox is open in a browser tab. For email alerts when it's
closed, a Supabase Database Webhook can call an email service; ask if you want that added.

## 8. Mobile and accessibility

- Floating side navigation (bottom bar on phones), bottom-sheet Settings, sticky "Get started", 44px tap targets
- Hover effects only on devices with a mouse
- Respects "reduce motion": no typing, counting, sliding or ticker movement
- The active section is tracked with IntersectionObserver (no work on every scroll pixel)
- Keyboard: arrow keys move through themes, Escape closes windows
