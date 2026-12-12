/* =====================================================================
   App.jsx  —  PUTS THE WHOLE PAGE TOGETHER
   =====================================================================
   The order of the components below is the order on the page.
   To move a section, move its line. To hide one, delete its line.
   Section numbers (01, 02, ...) are set here, so keep them in order.

   It also keeps track of three things ("state"):
     themeId       which colour theme is on (saved, see useTheme)
     welcomeOpen   whether the first-visit welcome screen is showing
     settingsOpen  whether the Settings window is open
   ===================================================================== */
import { useCallback, useEffect, useState } from "react";
import { PROFILE } from "./data/content";
import { findTheme, useTheme } from "./hooks/useTheme";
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
import { ChatWidget } from "./components/chat/ChatWidget";

const WELCOME_STORAGE_KEY = "portfolio.welcomed";

export default function App() {
  const [themeId, setThemeId, toggleMode] = useTheme();
  const [welcomeOpen, setWelcomeOpen] = useState(() => !storage.get(WELCOME_STORAGE_KEY));
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Stop the page behind from scrolling while a window is open
  useEffect(() => {
    document.body.classList.toggle("no-scroll", welcomeOpen || settingsOpen);
  }, [welcomeOpen, settingsOpen]);

  function closeWelcome() {
    storage.set(WELCOME_STORAGE_KEY, "1");
    setWelcomeOpen(false);
    window.scrollTo(0, 0);
  }

  // Browser tab title uses your full name
  useEffect(() => {
    document.title = `${PROFILE.fullName} · ${PROFILE.roles[0]}`;
  }, []);

  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  return (
    <>
      <Header />
      <SideNav
        onOpenSettings={() => setSettingsOpen(true)}
        mode={findTheme(themeId).mode}
        onToggleMode={toggleMode}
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

      {welcomeOpen && <Welcome themeId={themeId} onThemeChange={setThemeId} onClose={closeWelcome} />}
      {settingsOpen && (
        <Settings
          themeId={themeId}
          onThemeChange={setThemeId}
          onClose={closeSettings}
          onShowWelcome={() => { setSettingsOpen(false); setWelcomeOpen(true); }}
        />
      )}
    </>
  );
}
