/* Footer: the copyright line and a small "back to top" arrow.

   The arrow is a link to #top that scrolls smoothly to the very top
   (see "scroll-behavior: smooth" in index.css). It works with keyboard
   and screen readers, and respects reduced-motion settings.
   The tooltip uses the same look as the chat button's tooltip:
   "peer" on the link lets the tooltip react to its hover and focus. */
import { PROFILE } from "../../data/content";
import { NavIcons } from "./navIcons";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="page-x pt-5 pb-[max(20px,env(safe-area-inset-bottom))] max-md:pb-36 text-[13px] text-dim">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-x-6">
        <p className="m-0">© {YEAR} {PROFILE.fullName}</p>

        <div className="relative flex-none">
          <a
            href="#top"
            aria-label="Back to top"
            aria-describedby="top-tip"
            // Scroll to the very top (above the greeting). With no "behavior"
            // given, the browser uses the smooth scrolling set in index.css.
            onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0 }); }}
            className="peer grid size-9 place-items-center rounded-full border border-line text-dim no-underline transition-colors duration-200 hover:border-ink/40 hover:text-ink"
          >
            <NavIcons.top className="size-4" />
          </a>
          <span
            id="top-tip"
            role="tooltip"
            className="pointer-events-none absolute top-1/2 right-full mr-2.5 -translate-y-1/2 translate-x-1 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-bg opacity-0 shadow-lg transition duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100"
          >
            Back to Top
          </span>
        </div>
      </div>
    </footer>
  );
}
