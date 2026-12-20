/* Footer: just the copyright line.
   ("Back to top" lives in the sidebar, see SideNav.jsx.) */
import { PROFILE } from "../../data/content";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="page-x pt-5 pb-[max(20px,env(safe-area-inset-bottom))] max-md:pb-36 text-[0.8125rem] text-dim">
      <div className="mx-auto max-w-[1360px]">
        <p className="m-0 flex min-h-11 items-center">© {YEAR} {PROFILE.fullName}</p>
      </div>
    </footer>
  );
}
