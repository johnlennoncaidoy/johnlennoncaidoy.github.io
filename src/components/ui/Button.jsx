/* Button: solid ink-coloured button that turns accent on hover.
   Renders a link if you pass href, otherwise a <button>. */
const STYLE =
  "inline-flex min-h-12 items-center justify-center rounded-[4px] border border-ink bg-ink px-6 " +
  "text-[0.9375rem] font-semibold text-bg no-underline transition-colors duration-200 cursor-pointer " +
  "hover:border-accent hover:bg-accent hover:text-on-accent";

export function Button({ href, children, className = "", ...rest }) {
  if (href) return <a href={href} className={`${STYLE} ${className}`} {...rest}>{children}</a>;
  return <button type="button" className={`${STYLE} ${className}`} {...rest}>{children}</button>;
}
