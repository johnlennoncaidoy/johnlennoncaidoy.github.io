/* =====================================================================
   Contact.jsx  —  THE CLOSING SECTION, IN FULL ACCENT COLOUR
   =====================================================================
   Content: CONTACT in src/data/content.js. Each link has a type:
     "link"  opens a website      "email"  opens the mail app
     "file"  downloads a file (put it in the public folder)
     "chat"  opens the chat window (bottom right corner)
   An empty value shows a dashed "Add ..." box instead.
   ===================================================================== */
import { CONTACT } from "../../data/content";
import { publicFile } from "../../lib/browser";
import { Section } from "../layout/Section";
import { Placeholder } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";

const LINK_STYLE = "inline-flex min-h-11 items-center underline decoration-line underline-offset-[5px] hover:decoration-current";

function ContactValue({ link }) {
  if (!link.value) return <Placeholder>{link.hint}</Placeholder>;
  if (link.type === "email") return <a className={LINK_STYLE} href={`mailto:${link.value}`}>{link.value}</a>;
  // "open-chat" is a browser event that ChatWidget listens for
  if (link.type === "chat") return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-chat"))}
      className={`${LINK_STYLE} cursor-pointer border-0 bg-transparent p-0 text-left font-medium text-inherit`}>
      {link.text} →
    </button>
  );
  if (link.type === "file") return <a className={LINK_STYLE} href={publicFile(link.value)} download>{link.text || "Download"}</a>;
  return (
    <a className={LINK_STYLE} href={link.value} target="_blank" rel="noopener">
      {link.text || link.value}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Contact({ number }) {
  // Email, LinkedIn, CV and GitHub come first. The chat is a secondary
  // option underneath, so nobody NEEDS the chat to reach you.
  const main = CONTACT.links.filter((link) => link.type !== "chat");
  const chat = CONTACT.links.find((link) => link.type === "chat");
  return (
    <Section id="contact" number={number} title={CONTACT.heading} tone="accent">
      <p className="max-w-[30em] font-display text-[clamp(1.375rem,2.3vw,1.75rem)] leading-[1.4]">{CONTACT.text}</p>
      <Reveal as="ul" className="mt-8 mb-0 list-none border-t border-line p-0">
        {main.map((link) => (
          <li key={link.label} className="grid min-h-15 items-center border-b border-line py-2.5 sm:grid-cols-[8em_minmax(0,1fr)] sm:gap-4 sm:py-0">
            <span className="text-sm text-dim">{link.label}</span>
            <b className="font-medium [overflow-wrap:anywhere]"><ContactValue link={link} /></b>
          </li>
        ))}
      </Reveal>
      {chat && (
        <p className="mt-6 mb-0 text-[0.9375rem]">
          Prefer chatting? <ContactValue link={chat} />
        </p>
      )}
    </Section>
  );
}
