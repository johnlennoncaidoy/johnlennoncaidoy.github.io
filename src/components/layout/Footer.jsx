/* Footer: copyright and the "built with" line. */
import { PROFILE } from "../../data/content";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="page-x pt-5 pb-[max(20px,env(safe-area-inset-bottom))] max-md:pb-36 text-[13px] text-dim">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="m-0">© {YEAR} {PROFILE.fullName}. {PROFILE.colophon}</p>
        <a href="#top" className="inline-flex min-h-11 items-center">Back to top</a>
      </div>
    </footer>
  );
}
