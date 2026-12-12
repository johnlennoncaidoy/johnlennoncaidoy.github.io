/* Placeholder: a dashed "Add ..." box shown where a detail is still missing.
   Fill the value in src/data/content.js and the box disappears. */
export function Placeholder({ children = "Add this detail" }) {
  return (
    <span className="inline-block rounded-[3px] border border-dashed border-dim px-[7px] text-[0.9em] font-medium text-dim">
      {children}
    </span>
  );
}

/* Shows the value if there is one, otherwise a placeholder with the hint. */
export function ValueOr({ value, hint }) {
  return value ? value : <Placeholder>{hint}</Placeholder>;
}
