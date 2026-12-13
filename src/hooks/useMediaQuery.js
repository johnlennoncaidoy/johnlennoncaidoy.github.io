/* =====================================================================
   useMediaQuery.js  —  "IS THE SCREEN THIS SIZE RIGHT NOW?"
   =====================================================================
   Returns true or false for a CSS media query, and updates when the
   window is resized or a phone is rotated.

   Use it like:
     const isPhone = useMediaQuery("(max-width: 639px)");
   ===================================================================== */
import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query) {
  // Tells React how to listen for changes to this query
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
