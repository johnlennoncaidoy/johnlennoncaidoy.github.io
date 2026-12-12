/* TextLink: an underlined link with an arrow that nudges on hover.
   Pass external to open in a new tab, or download to download a file. */
export function TextLink({ href, children, arrow = "→", external = false, download = false, className = "" }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...(download ? { download: true } : {})}
      className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline decoration-line decoration-1 underline-offset-[5px] transition-colors hover:decoration-accent ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-[3px]">
        {arrow}
      </span>
    </a>
  );
}
