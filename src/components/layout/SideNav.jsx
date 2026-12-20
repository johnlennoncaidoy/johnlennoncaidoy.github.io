/* =====================================================================
   SideNav.jsx  —  THE FLOATING NAVIGATION
   =====================================================================
   Desktop and tablet: a slim rail floating on the right. Hover it (or
   tab into it with the keyboard) and it widens smoothly, revealing a
   label beside every icon.

   Phones: a bar floating at the bottom with the five section icons and
   a menu button. Tapping the menu button opens a labelled panel above
   the bar, with the Themes button.

   Also:
   - The section you're reading gets an accent marker that slides to it,
     and its icon spins in. The small label above the rail changes too.
   - Clicking any item scrolls smoothly to its section.

   The items come from data/sections.js (the same list App.jsx uses to
   draw the sections, so the order always matches the page, also in
   Recruiter mode). Each id needs an icon in navIcons.jsx.
   ===================================================================== */
import { useEffect, useMemo, useRef, useState } from "react";
import { useActiveSection } from "../../hooks/useActiveSection";
import { NavIcons } from "./navIcons";


const pad = (n) => String(n).padStart(2, "0");

/* Shared look for the label that slides in beside an icon (desktop rail).
   It shows while the rail is hovered, or while keyboard focus is inside it
   (focus-visible, so a mouse click doesn't leave the rail stuck open).
   "delay" staggers the labels so they appear one after another. */
function RailLabel({ children, delay }) {
  return (
    <span
      style={{ transitionDelay: `${delay}ms` }}
      className="pointer-events-none truncate pr-1 text-right text-sm font-medium whitespace-nowrap opacity-0 transition-[opacity,transform] duration-300 ease-out [transform:translateX(8px)] group-hover/rail:opacity-100 group-hover/rail:[transform:none] group-has-[:focus-visible]/rail:opacity-100 group-has-[:focus-visible]/rail:[transform:none]"
    >
      {children}
    </span>
  );
}

export function SideNav({ sections: NAV_ITEMS, onOpenSettings }) {
  const ids = useMemo(() => NAV_ITEMS.map((item) => item.id), [NAV_ITEMS]);
  const { active, scrollToId } = useActiveSection(ids);
  // Clicking an item: stop the browser's own jump, then scroll smoothly
  const goTo = (event, id) => { event.preventDefault(); scrollToId(id); };
  const index = ids.indexOf(active); // -1 while at the top of the page
  const current = NAV_ITEMS[index];
  // Back to top shows only after scrolling down more than ~half a screen
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const check = () => setAtTop(window.scrollY < window.innerHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  // Back to top: scroll to the very top. With no "behavior" given, the
  // browser uses the smooth scrolling set in index.css (and respects
  // reduced-motion settings).
  const toTop = () => { setMenuOpen(false); window.scrollTo({ top: 0 }); };

  // Phone menu panel: open / close, closes on Escape or a tap outside
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onTap = (e) => !navRef.current?.contains(e.target) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, [menuOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      className="fixed z-[6] flex items-center gap-2 max-md:bottom-[max(12px,env(safe-area-inset-bottom))] max-md:left-1/2 max-md:-translate-x-1/2 max-md:flex-col md:top-1/2 md:right-[max(16px,env(safe-area-inset-right))] md:-translate-y-1/2 md:flex-col md:items-end md:gap-3"
    >
      {/* "Now reading" label: number and name of the active section.
          Hidden at the top of the page and while the phone menu is open.
          The key makes React redraw it on every change, replaying the animation. */}
      <p
        aria-live="polite"
        className={`m-0 flex items-baseline gap-1.5 rounded-full border border-line bg-panel/95 px-3 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.08em] text-dim uppercase shadow-[0_4px_16px_rgb(0_0_0/0.12)] transition-opacity duration-300 md:flex-col md:items-end md:gap-1 md:rounded-xl md:px-2.5 md:py-1.5 md:text-[0.625rem] md:tracking-[0.06em] ${
          current && !menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span key={`n-${active}`} className="animate-label-in text-accent">
          {current ? pad(index + 1) : "00"}
          <span className="text-dim">/{pad(NAV_ITEMS.length)}</span>
        </span>
        <span key={`l-${active}`} className="animate-label-in text-ink [animation-delay:60ms]">
          {current ? current.label : "Intro"}
        </span>
      </p>

      {/* ---------- Phone menu panel (opens above the bar) ---------- */}
      <div
        id="nav-panel"
        className={`absolute bottom-full mb-3 w-[min(280px,calc(100vw-32px))] origin-bottom rounded-2xl border border-line bg-panel/95 p-2 shadow-[0_12px_40px_rgb(0_0_0/0.25)] backdrop-blur-md transition duration-300 ease-out md:hidden ${
          menuOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0"
        }`}
      >
        <ul className="m-0 list-none p-0">
          {NAV_ITEMS.map((item, i) => {
            const Icon = NavIcons[item.id];
            const isActive = i === index;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => { setMenuOpen(false); goTo(e, item.id); }}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-[0.9375rem] font-medium no-underline ${
                    isActive ? "bg-accent text-on-accent" : "text-ink active:bg-line/60"
                  }`}
                >
                  <Icon className="size-[19px]" />
                  <span className="flex-1">{item.label}</span>
                  <span className="font-mono text-[0.6875rem] opacity-70">{pad(i + 1)}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mx-3 my-2 h-px bg-ink/25" />
        {!atTop && <button type="button" onClick={toTop} className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl border-0 bg-transparent px-3 text-left text-[0.9375rem] font-medium text-ink active:bg-line/60">
          <NavIcons.top className="size-[19px]" /> Back to top
        </button>}
        <button type="button" onClick={() => { setMenuOpen(false); onOpenSettings(); }} className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl border-0 bg-transparent px-3 text-left text-[0.9375rem] font-medium text-ink active:bg-line/60">
          <NavIcons.themes className="size-[19px]" /> Themes
        </button>
      </div>

      {/* ---------- The rail (vertical on desktop, a bar on phones) ---------- */}
      {/* Performance: the rail and the section label above stay on screen
          while you scroll, so a backdrop blur behind them had to be redrawn
          on EVERY scroll frame. They use a 95% solid background instead,
          which looks the same (Liquid Glass themes still add their blur). */}
      <div className="group/rail flex items-center gap-1 rounded-[26px] border border-line bg-panel/95 p-1 shadow-[0_8px_30px_rgb(0_0_0/0.18)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[54px] md:flex-col md:items-stretch md:hover:w-[188px] md:has-[:focus-visible]:w-[188px]">
        {/* Desktop: "Back to top" arrow at the top of the rail.
            It folds open once you've scrolled past the first screen and folds
            away at the top. "inert" stops it being clicked or tabbed to while
            hidden. (Phones get a "Back to top" row in the menu panel instead,
            because the bottom bar has no room for another icon.) */}
        <div
          inert={atTop}
          className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] max-md:hidden ${
            atTop ? "invisible grid-rows-[0fr] opacity-0" : "visible grid-rows-[1fr] opacity-100"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <button
              type="button"
              aria-label="Back to top"
              onClick={toTop}
              className="group flex h-11 w-full cursor-pointer items-center justify-end rounded-full border-0 bg-transparent p-0 text-dim transition-colors hover:bg-line/60 hover:text-ink"
            >
              <RailLabel delay={60}>Back to top</RailLabel>
              <span className="grid size-11 shrink-0 place-items-center">
                <NavIcons.top className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </button>
            <span aria-hidden="true" className="mx-2.5 my-1.5 block h-px bg-ink/25" />
          </div>
        </div>

        <ul className="relative m-0 flex list-none gap-1 p-0 [--step:48px] max-[380px]:gap-0 max-[380px]:[--step:40px] md:flex-col">
          {/* Sliding marker behind the active item: 48px per item
              (44px item + 4px gap), down on desktop and sideways on phones.
              Very narrow phones (380px or less) use 40px items with no gap
              (--step), so all six sections fit in the bar.
              On desktop it is as wide as the rail, so it stretches too. */}
          <span
            aria-hidden="true"
            style={{ "--i": Math.max(index, 0) }}
            className={`absolute top-0 left-0 h-11 w-11 rounded-full bg-accent transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] max-md:duration-200 max-md:ease-out max-[380px]:size-10 max-md:translate-x-[calc(var(--i)*var(--step))] md:w-full md:translate-y-[calc(var(--i)*48px)] ${
              index < 0 ? "scale-50 opacity-0" : "opacity-100"
            }`}
          />
          {NAV_ITEMS.map((item, i) => {
            const isActive = i === index;
            const Icon = NavIcons[item.id];
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => goTo(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  aria-label={item.label}
                  className={`relative flex h-11 min-w-11 touch-manipulation items-center max-[380px]:h-10 max-[380px]:min-w-10 justify-end overflow-hidden rounded-full no-underline transition-colors duration-300 md:flex-row ${
                    isActive ? "text-on-accent" : "text-dim hover:bg-line/60 hover:text-ink"
                  }`}
                >
                  <span className="max-md:hidden"><RailLabel delay={60 + i * 40}>{item.label}</RailLabel></span>
                  {/* Key changes when this item becomes active, so the spin replays.
                      Phones skip the spin, and the marker moves faster there
                      (200ms): on a small bar a long slide + spin looked like the
                      highlight was jumping to other items before it landed. */}
                  <span className="grid size-11 shrink-0 place-items-center max-[380px]:size-10">
                    <span key={isActive ? `on-${active}` : "off"} className={isActive ? "md:animate-spin-in" : ""}>
                      <Icon className="size-[19px]" />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Divider: a line that separates the sections from Themes.
            Phones: a short vertical line. Desktop: a full-width line that
            stretches with the rail when it opens. */}
        <span aria-hidden="true" className="h-6 w-px bg-ink/25 md:mx-2.5 md:my-1.5 md:h-px md:w-auto" />

        {/* Phones: the button that opens the labelled menu panel */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-panel"
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-ink max-[380px]:size-10 md:hidden"
        >
          {menuOpen ? <NavIcons.close className="size-[20px]" /> : <NavIcons.menu className="size-[20px]" />}
        </button>

        {/* Desktop: Themes (opens the theme picker) */}
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label="Themes"
          onClick={onOpenSettings}
          className="group flex h-11 w-full cursor-pointer items-center justify-end rounded-full border-0 bg-transparent p-0 text-dim transition-colors hover:bg-line/60 hover:text-ink max-md:hidden"
        >
          <RailLabel delay={60 + NAV_ITEMS.length * 40}>Themes</RailLabel>
          <span className="grid size-11 shrink-0 place-items-center">
            <NavIcons.themes className="size-[18px] transition-transform duration-500 group-hover:-rotate-12" />
          </span>
        </button>
      </div>
    </nav>
  );
}
