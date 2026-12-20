/* =====================================================================
   useActiveSection.js  —  WHICH SECTION IS THE VISITOR READING?
   =====================================================================
   Give it a list of section ids. It returns:
     active      the id of the section crossing the middle of the screen
                 ("" while still at the top of the page)
     scrollToId  smooth-scrolls to a section (used by the navigation)

   Why scrollToId exists: during a long smooth scroll the page passes
   through every section in between. Without care, the highlight would
   hop through each one (and each icon would spin). So when you click,
   the target is highlighted straight away and the in-between sections
   are ignored until the scroll has settled. Then it checks it really
   landed on the section, and nudges it into place if the page moved
   (for example when fonts or images finished loading mid-scroll).

   At the very bottom of the page the last section wins (Contact is short
   and might never reach the middle on tall screens).
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/browser";

// Where a section lands: the page's scroll-padding-top from index.css
// (24px, or more in Recruiter mode so the summary bar doesn't cover it)
const landingOffset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 24;

/* For 2 seconds after landing, keep the section where it landed if the page
   above it changes height (for example a picture finishing loading), so its
   heading never ends up under the Recruiter summary bar. Stops at once if
   the visitor scrolls, taps or presses a key themselves. */
function holdInPlace(el) {
  if (!("ResizeObserver" in window)) return;
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((type) => window.removeEventListener(type, stop));
  };
  const observer = new ResizeObserver(() => {
    const off = el.getBoundingClientRect().top - landingOffset();
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (Math.abs(off) > 4 && !atBottom) window.scrollBy({ top: off, behavior: "auto" });
  });
  observer.observe(document.body);
  const timer = setTimeout(stop, 2000);
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((type) => window.addEventListener(type, stop, { passive: true }));
}

export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const lockedTo = useRef("");        // section we're scrolling to, if any
  const pickRef = useRef(() => {});   // lets scrollToId re-run the normal check
  const activeRef = useRef("");       // same value as "active", readable without re-rendering

  useEffect(() => {
    const visible = new Set();

    const pick = () => {
      if (lockedTo.current) return; // a click-scroll is in progress
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const next = atBottom ? ids[ids.length - 1] : ids.find((id) => visible.has(id)) || "";
      if (next === activeRef.current) return; // unchanged: no React update at all
      activeRef.current = next;
      setActive(next);
    };
    pickRef.current = pick;

    // A thin band across the middle of the screen: a section is "active" while it overlaps it
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        pick();
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // PERFORMANCE: the scroll check runs at most once per frame. Running it
    // on every scroll event (several per frame) forced the browser to
    // re-measure the whole page each time (reading scrollHeight), which
    // was the biggest cost while scrolling.
    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; pick(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    lockedTo.current = id;
    activeRef.current = id;
    setActive(id);

    const smooth = !prefersReducedMotion();
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    try { history.replaceState(null, "", `#${id}`); } catch { /* some embeds block this; harmless */ }

    // Wait until scrolling has stopped for 150ms (or 3s at most), then finish up
    let quietTimer;
    const startedAt = performance.now();
    const settle = () => {
      window.removeEventListener("scroll", onScroll);
      const off = el.getBoundingClientRect().top - landingOffset();
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (Math.abs(off) > 4 && !atBottom) window.scrollBy({ top: off, behavior: "auto" }); // nudge into place
      lockedTo.current = "";
      requestAnimationFrame(() => pickRef.current());
      holdInPlace(el);
    };
    const onScroll = () => {
      clearTimeout(quietTimer);
      quietTimer = setTimeout(settle, performance.now() - startedAt > 3000 ? 0 : 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    quietTimer = setTimeout(settle, 400); // in case no scrolling was needed (or it starts late)
  }, []);

  return { active, scrollToId };
}
