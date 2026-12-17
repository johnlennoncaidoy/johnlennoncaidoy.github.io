/* =====================================================================
   useFocusTrap.js  —  KEEPS KEYBOARD FOCUS INSIDE A POP-UP
   =====================================================================
   For pop-ups that cover the page (screenshot drawer, bottom sheets,
   themes window, 60-second summary, welcome screen):
     - Tab / Shift+Tab cycle through the pop-up's own buttons and links,
       instead of wandering to the page hidden behind it
     - when the pop-up closes, focus goes back to whatever opened it
       (e.g. the "Details" rail), so keyboard users keep their place

   Usage:
     const boxRef = useRef(null);
     useFocusTrap(boxRef);          // while the component is shown
     <div ref={boxRef} role="dialog" aria-modal="true"> … </div>
   ===================================================================== */
import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useFocusTrap(ref, active = true) {
  useEffect(() => {
    if (!active) return;
    const opener = document.activeElement; // what had focus before opening

    const onKey = (e) => {
      const box = ref.current;
      if (e.key !== "Tab" || !box) return;
      // Only things you can actually see and reach (skips hidden / inert parts)
      const items = [...box.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null && !el.closest("[inert]")
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = box.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      // Give focus back to the opener, if it's still on the page
      if (opener && opener !== document.body && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [ref, active]);
}
