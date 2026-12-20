/* =====================================================================
   Terminal.jsx  —  THE LITTLE TERMINAL THAT TYPES ITSELF
   =====================================================================
   Lines come from TERMINAL_LINES in src/data/content.js.
   It starts typing when it scrolls into view (and the welcome screen is
   closed). With "reduce motion" on, all lines show at once.
   ===================================================================== */
import { useEffect, useState } from "react";
import { TERMINAL_LINES } from "../../data/content";
import { useInView } from "../../hooks/useInView";
import { isRecruiterMode, prefersReducedMotion } from "../../lib/browser";

const TYPING_SPEED_MS = 22; // time per letter
const LINE_PAUSE_MS = 280;  // pause between lines

const TAG_COLOURS = { info: "text-accent", ok: "text-pass", warn: "text-warn" };

/* One line: optional [TAG] then the text (possibly half-typed). */
function Line({ line, text }) {
  return (
    <span className="block">
      {line.tag && <span className={TAG_COLOURS[line.type] || TAG_COLOURS.info}>[{line.tag}] </span>}
      {text}
    </span>
  );
}

export function Terminal({ paused }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  // How far we are: which line, and how many letters of it
  const [pos, setPos] = useState(() =>
    prefersReducedMotion() ? { line: TERMINAL_LINES.length, letters: 0 } : { line: 0, letters: 0 }
  );

  useEffect(() => {
    if (!inView || paused || pos.line >= TERMINAL_LINES.length) return;
    // Recruiter mode or "Animations: Reduced": show the whole text at once
    if (isRecruiterMode() || prefersReducedMotion()) {
      setPos({ line: TERMINAL_LINES.length, letters: 0 }); // eslint-disable-line react-hooks/set-state-in-effect
      return;
    }
    const current = TERMINAL_LINES[pos.line];
    const lineDone = pos.letters >= current.text.length;
    const timer = setTimeout(
      () => setPos(lineDone ? { line: pos.line + 1, letters: 0 } : { ...pos, letters: pos.letters + 1 }),
      lineDone ? LINE_PAUSE_MS : TYPING_SPEED_MS
    );
    return () => clearTimeout(timer);
  }, [inView, paused, pos]);

  return (
    <div ref={ref} aria-label="Short intro written as terminal output" className="mt-10 max-w-[640px] rounded-[4px] border border-line bg-plate">
      <div aria-hidden="true" className="border-b border-line px-4 py-2.5 font-mono text-xs text-dim">
        ~/lennon $ cat intro.log
      </div>
      <pre className="m-0 min-h-[9.8em] whitespace-pre-wrap px-4 pt-3.5 pb-4 font-mono text-[0.8125rem] leading-[1.75] text-soft [overflow-wrap:anywhere]">
        {TERMINAL_LINES.slice(0, pos.line).map((line, i) => <Line key={i} line={line} text={line.text} />)}
        {pos.line < TERMINAL_LINES.length && (
          <Line line={TERMINAL_LINES[pos.line]} text={TERMINAL_LINES[pos.line].text.slice(0, pos.letters)} />
        )}
        <span className="inline-block h-3.5 w-[7px] animate-blink bg-soft align-[-2px]" />
      </pre>
    </div>
  );
}
