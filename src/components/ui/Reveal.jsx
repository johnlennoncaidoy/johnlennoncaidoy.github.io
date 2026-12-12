/* Reveal: wraps anything so it rises gently into view when scrolled to.
   as = which HTML tag to use (default div). delay = stagger in ms. */
import { useInView } from "../../hooks/useInView";

export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
      className={`transition duration-600 ease-out ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
