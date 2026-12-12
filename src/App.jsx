/* =====================================================================
   App.jsx  —  PUTS THE WHOLE PAGE TOGETHER
   =====================================================================
   The order of the components below is the order on the page.
   To move a section, move its line. To hide one, delete its line.
   Section numbers (01, 02, ...) are set here, so keep them in order.

   It also keeps track of three things ("state"):
     themeId       which colour theme is on (saved, see useTheme)
     welcomeOpen   whether the first-visit welcome screen is showing
     settingsOpen  whether the Themes window is open
     toast         the "$ theme apply ..." note after a theme switch

   Keyboard: press T anywhere (outside text boxes) to cycle themes.
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "./data/content";
import { findTheme, useTheme } from "./hooks/useTheme";
import { THEMES } from "./data/themes";
import { storage } from "./lib/browser";
import { Header } from "./components/layout/Header";
import { SideNav } from "./components/layout/SideNav";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Ticker } from "./components/sections/Ticker";
import { Work } from "./components/sections/Work";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Contact } from "./components/sections/Contact";
import { Welcome } from "./components/overlays/Welcome";
import { Settings } from "./components/overlays/Settings";
import { ThemeToast } from "./components/overlays/ThemeToast";
import { ChatWidget } from "./components/chat/ChatWidget";

const WELCOME_STORAGE_KEY = "portfolio.welcomed";

export default function App() {
  const { themeId, changeTheme, previewTheme } = useTheme();
  const [toast, setToast] = useState(null);

  // Switch theme with an animation, then show the "PASS" toast.
  // from = the element that was clicked (the ripple starts there).
  const switchTheme = useCallback((id, from = null, effect = "ripple") => {
    changeTheme(id, { from, effect });
    setToast({ theme: findTheme(id), key: Date.now() });
  }, [changeTheme]);

  // T cycles to the next theme with the diagonal wipe.
  // A ref keeps the latest theme id without re-adding the listener.
  const themeRef = useRef(themeId);
  useEffect(() => { themeRef.current = themeId; }, [themeId]);
  useEffect(() => {
    function onKey(e) {
      if (e.key !== "t" && e.key !== "T") return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const index = THEMES.findIndex((t) => t.id === themeRef.current);
      switchTheme(THEMES[(index + 1) % THEMES.length].id, null, "wipe");
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [switchTheme]);
  const [welcomeOpen, setWelcomeOpen] = useState(() => !storage.get(WELCOME_STORAGE_KEY));
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Stop the page behind from scrolling while a window is open
  useEffect(() => {
    document.body.classList.toggle("no-scroll", welcomeOpen || settingsOpen);
  }, [welcomeOpen, settingsOpen]);

  function closeWelcome() {
    storage.set(WELCOME_STORAGE_KEY, "1");
    previewTheme(null);
    setWelcomeOpen(false);
    window.scrollTo(0, 0);
  }

  // Browser tab title uses your full name
  useEffect(() => {
    document.title = `${PROFILE.fullName} · ${PROFILE.roles[0]}`;
  }, []);

  const closeSettings = useCallback(() => {
    previewTheme(null);
    setSettingsOpen(false);
  }, [previewTheme]);

  // On the welcome screen: same ripple, but no toast (it's a first visit)
  const changeThemeQuiet = useCallback((id, from) => changeTheme(id, { from }), [changeTheme]);

  return (
    <>
      <Header />
      <SideNav
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main>
        <Hero welcomeOpen={welcomeOpen} />
        <Ticker />
        <Work number="01" />
        <About number="02" />
        <Skills number="03" />
        <Experience number="04" />
        <Contact number="05" />
      </main>

      <Footer />

      <ChatWidget hidden={welcomeOpen} />
      <ThemeToast toast={toast} />

      {welcomeOpen && <Welcome themeId={themeId} onThemeChange={changeThemeQuiet} onPreview={previewTheme} onClose={closeWelcome} />}
      {settingsOpen && (
        <Settings
          themeId={themeId}
          onThemeChange={switchTheme}
          onPreview={previewTheme}
          onClose={closeSettings}
        />
      )}
    </>
  );
}
