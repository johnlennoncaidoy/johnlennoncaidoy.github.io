/* =====================================================================
   App.jsx  —  PUTS THE WHOLE PAGE TOGETHER
   =====================================================================
   The main sections, their order and numbers (01, 02, ...) come from
   data/sections.js, the same list the side navigation uses. In Recruiter
   mode that list puts Experience and Skills first.

   It also keeps track of three things ("state"):
     themeId       which colour theme is on (saved, see useTheme)
     welcomeOpen   whether the first-visit welcome screen is showing
     settingsOpen  whether the Themes window is open
     toast         the "$ theme apply ..." note after a theme switch

     prefs         the visitor's preferences (see usePreferences)

   Keyboard: press T anywhere (outside text boxes) to cycle themes.
   ===================================================================== */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { findTheme, useTheme } from "./hooks/useTheme";
import { THEMES } from "./data/themes";
import { storage } from "./lib/browser";
import { usePreferences } from "./hooks/usePreferences";
import { orderedSections } from "./data/sections";
import { RecruiterBar } from "./components/sections/RecruiterBar";
import { Header } from "./components/layout/Header";
import { SideNav } from "./components/layout/SideNav";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Ticker } from "./components/sections/Ticker";
import { Work } from "./components/sections/Work";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Playbook } from "./components/sections/Playbook";
import { Contact } from "./components/sections/Contact";
import { Welcome } from "./components/overlays/Welcome";
import { Settings } from "./components/overlays/Settings";
import { ThemeToast } from "./components/overlays/ThemeToast";
import { ChatWidget } from "./components/chat/ChatWidget";

const WELCOME_STORAGE_KEY = "portfolio.welcomed";
const SHOW_WELCOME_ON_FIRST_VISIT = false; // see welcomeOpen below

// Which component draws each section id (see data/sections.js)
const SECTION_COMPONENTS = { work: Work, about: About, skills: Skills, experience: Experience, playbook: Playbook, contact: Contact };

export default function App() {
  const { themeId, changeTheme } = useTheme();
  const { prefs, saved: savedPrefs, tryPrefs, savePrefs, restorePrefs } = usePreferences();
  const sections = useMemo(() => orderedSections(prefs.recruiter), [prefs.recruiter]);
  const [toast, setToast] = useState(null);
  // Recruiter mode skips the "theme apply" note (one less distraction)
  const showToast = useCallback((theme) => {
    if (document.documentElement.dataset.recruiter !== "on") setToast({ theme, key: Date.now() });
  }, []);

  // Switch theme with an animation, then show the "PASS" toast.
  // from = the element that was clicked (the ripple starts there).
  const switchTheme = useCallback((id, from = null, effect = "ripple") => {
    changeTheme(id, { from, effect });
    showToast(findTheme(id));
  }, [changeTheme, showToast]);

  // T cycles to the next theme with the diagonal wipe (not while a window is open).
  // Refs keep the latest values without re-adding the listener.
  const themeRef = useRef(themeId);
  const windowOpenRef = useRef(false);
  useEffect(() => { themeRef.current = themeId; }, [themeId]);
  useEffect(() => {
    function onKey(e) {
      if (e.key !== "t" && e.key !== "T") return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (windowOpenRef.current || document.body.classList.contains("no-scroll")) return; // a window is open
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const index = THEMES.findIndex((t) => t.id === themeRef.current);
      switchTheme(THEMES[(index + 1) % THEMES.length].id, null, "wipe");
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [switchTheme]);
  // The welcome window used to cover the whole site on a first visit. It's
  // off now, so recruiters land straight on your name and achievements.
  // Set SHOW_WELCOME_ON_FIRST_VISIT (top of this file) to true to bring it back.
  const [welcomeOpen, setWelcomeOpen] = useState(() => SHOW_WELCOME_ON_FIRST_VISIT && !storage.get(WELCOME_STORAGE_KEY));
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Stop the page behind from scrolling while a window is open
  useEffect(() => {
    document.body.classList.toggle("no-scroll", welcomeOpen || settingsOpen);
    windowOpenRef.current = welcomeOpen || settingsOpen;
  }, [welcomeOpen, settingsOpen]);

  function closeWelcome() {
    storage.set(WELCOME_STORAGE_KEY, "1");
    setWelcomeOpen(false);
    window.scrollTo(0, 0);
  }

  // The browser tab title is set in index.html (same text search engines see)

  // Themes window: try a theme (live, with the ripple), Apply keeps it and
  // shows the PASS note, Cancel puts back the theme from before (no animation).
  const tryTheme = useCallback((id, from) => changeTheme(id, { from }), [changeTheme]);
  // Apply also keeps the preferences tried in the window; Cancel puts back
  // the saved ones.
  const applyTheme = useCallback((pendingPrefs) => {
    savePrefs(pendingPrefs);
    setSettingsOpen(false);
    showToast(findTheme(themeRef.current));
  }, [savePrefs, showToast]);
  const cancelTheme = useCallback((originalId) => {
    changeTheme(originalId, { effect: "none" });
    restorePrefs(savedPrefs);
    setSettingsOpen(false);
  }, [changeTheme, restorePrefs, savedPrefs]);
  // The Recruiter mode pill in the header: switch and keep straight away
  const toggleRecruiter = useCallback(() => savePrefs({ ...savedPrefs, recruiter: !savedPrefs.recruiter }), [savePrefs, savedPrefs]);

  // On the welcome screen: same ripple, but no toast (it's a first visit)
  const changeThemeQuiet = useCallback((id, from) => changeTheme(id, { from }), [changeTheme]);

  return (
    <>
      <Header recruiter={prefs.recruiter} onToggleRecruiter={toggleRecruiter} />
      <SideNav
        sections={sections}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main>
        <Hero welcomeOpen={welcomeOpen} />
        {prefs.recruiter && <RecruiterBar />}
        <Ticker />
        {sections.map(({ id, number }) => {
          const SectionComponent = SECTION_COMPONENTS[id];
          return <SectionComponent key={id} number={number} />;
        })}
      </main>

      <Footer />

      <ChatWidget hidden={welcomeOpen} />
      <ThemeToast toast={toast} />

      {welcomeOpen && <Welcome themeId={themeId} onThemeChange={changeThemeQuiet} onClose={closeWelcome} />}
      {settingsOpen && (
        <Settings
          themeId={themeId}
          prefs={prefs}
          onTryPrefs={tryPrefs}
          onTry={tryTheme}
          onApply={applyTheme}
          onCancel={cancelTheme}
        />
      )}
    </>
  );
}
