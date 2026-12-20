/* =====================================================================
   ThemeToast.jsx  —  "$ theme apply blueprint ✓ PASS"
   =====================================================================
   A small terminal-style note that pops up for a moment after you switch
   themes, matching the test-run look of the Skills section.
   App.jsx shows it by changing `toast` ({ theme, key }); a new key
   restarts it. It removes itself after 2.6 seconds.
   ===================================================================== */
import { useEffect, useState } from "react";
import { themeSlug } from "../../data/themes";

export function ThemeToast({ toast }) {
  const [visible, setVisible] = useState(null);

  useEffect(() => {
    if (!toast) return;
    setVisible(toast); // eslint-disable-line react-hooks/set-state-in-effect
    const timer = setTimeout(() => setVisible(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  if (!visible) return null;
  return (
    <p
      key={visible.key}
      role="status"
      className="fixed z-[26] m-0 animate-toast rounded-lg border border-line bg-plate px-3.5 py-2.5 font-mono text-[0.78125rem] leading-snug text-soft shadow-[0_10px_30px_rgb(0_0_0/0.25)] max-md:top-[max(12px,env(safe-area-inset-top))] max-md:left-1/2 max-md:w-max max-md:max-w-[calc(100vw-24px)] max-md:-translate-x-1/2 md:bottom-6 md:left-6"
    >
      <span className="text-dim">$</span> theme apply <span className="text-ink">{themeSlug(visible.theme)}</span>
      <span className="ml-3 text-accent">✓ PASS</span>
    </p>
  );
}
