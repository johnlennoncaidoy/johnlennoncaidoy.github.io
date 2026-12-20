/* =====================================================================
   ChatWidget.jsx  —  THE FLOATING LIVE CHAT (visitor side)
   =====================================================================
   A round button in the bottom-right corner (above the nav bar on
   phones). It shows a red count when you've replied and the visitor
   hasn't read it yet. Opening it shows the conversation, with times
   under each message and "Seen" once you've read theirs.

   The logic (Supabase, live updates, unread counts) is in
   useVisitorChat.js. You answer from the inbox page (inbox.html).
   If Supabase isn't set up yet, it shows your email instead.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { CONTACT, PROFILE } from "../../data/content";
import { formatTime, setTitleBadge } from "../../lib/supabase";
import { useVisitorChat } from "./useVisitorChat";

// "Looks like a real email" check: name@domain.com
//   - one @, no spaces
//   - the domain is made of dot-separated parts with nothing empty between
//     dots (so "test@test..com" and "x@y.z." fail)
//   - it ends in 2+ letters, like .com or .ph (so "a@b.c" fails)
// The database checks the same rule (supabase/stricter-email.sql).
const EMAIL_PATTERN = /^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[A-Za-z]{2,}$/;
const MAX_LENGTH = 2000;           // longest message the database accepts
const COUNTER_FROM = MAX_LENGTH - 200; // show "1,850 / 2,000" from here on
const EMAIL = CONTACT.links.find((l) => l.type === "email")?.value;

function ChatIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 9.5h8M8 12.5h5" />
    </svg>
  );
}

/* One chat bubble. Mine = the visitor's own messages (right side). */
function Bubble({ msg, showSeen }) {
  const mine = !msg.from_owner;
  return (
    <li className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
      <p className={`m-0 max-w-[85%] rounded-2xl px-3.5 py-2 text-[0.875rem] leading-snug whitespace-pre-wrap [overflow-wrap:anywhere] ${
        mine ? "rounded-br-md bg-accent text-on-accent" : "rounded-bl-md bg-line/70 text-ink"
      }`}>
        {msg.body}
      </p>
      <span className="mt-1 px-1 text-[0.6875rem] text-dim">
        {formatTime(msg.created_at)}
        {mine && showSeen && msg.read_at && " · Seen"}
      </span>
    </li>
  );
}

export function ChatWidget({ hidden }) {
  const [open, setOpen] = useState(false);
  const chat = useVisitorChat(open);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const firstMessage = chat.status === "ready" && !chat.conversation;
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const baseTitle = useRef(document.title);

  // Unread count in the tab title while the chat is closed
  useEffect(() => {
    if (!open) baseTitle.current = document.title.replace(/^\(\d+\) /, "");
    setTitleBadge(open ? 0 : chat.unread, baseTitle.current);
  }, [chat.unread, open]);

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [chat.messages.length, open]);

  // Other parts of the page (like the Contact section) can open the chat
  // by sending an "open-chat" event: window.dispatchEvent(new Event("open-chat"))
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("open-chat", openChat);
    return () => window.removeEventListener("open-chat", openChat);
  }, []);

  // Escape closes; focus the text box on open
  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Name and email are required on the first message, so people can't send
  // anonymous messages and you can always reply by email. (The database
  // checks the same rules, so this can't be skipped.)
  const nameOk = name.trim().length >= 2;
  const emailOk = EMAIL_PATTERN.test(email.trim());
  const [triedSend, setTriedSend] = useState(false); // show hints only after a send attempt

  async function onSubmit(event) {
    event.preventDefault();
    if (!text.trim() || sending) return;
    if (firstMessage && (!nameOk || !emailOk)) {
      setTriedSend(true);
      return;
    }
    setSending(true);
    const ok = await chat.send(text, { name: name.trim(), email: email.trim() });
    setSending(false);
    if (ok) {
      setText("");
      // Ask once whether they'd like a notification when you reply
      if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
    }
  }

  if (hidden) return null;
  const lastMine = [...chat.messages].reverse().find((m) => !m.from_owner);

  return (
    <div className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-[7] max-md:bottom-[calc(max(12px,env(safe-area-inset-bottom))+64px)]">
      {/* ---------- The chat window ---------- */}
      <section
        role="dialog"
        aria-label={`Chat with ${PROFILE.name}`}
        aria-hidden={!open}
        className={`absolute right-0 bottom-full mb-3 flex ${chat.status === "ready" ? "h-[min(520px,calc(100svh-140px))]" : "h-auto"} w-[min(360px,calc(100vw-32px))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_20px_60px_rgb(0_0_0/0.35)] transition duration-300 ease-out ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-line bg-panel px-4 py-3">
          <img src={import.meta.env.BASE_URL + PROFILE.photo} alt="" className="size-9 rounded-full object-cover object-top" />
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[0.9375rem] font-semibold leading-tight">Chat with {PROFILE.name}</p>
            <p className="m-0 text-xs text-dim">Usually replies within a day</p>
          </div>
          <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="grid size-9 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-xl text-dim hover:bg-line/60 hover:text-ink">
            ×
          </button>
        </header>

        {/* Body: depends on connection status */}
        <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          {chat.status === "offline" && (
            <p className="m-0 text-sm text-soft">
              Live chat isn't switched on yet.{" "}
              {EMAIL ? <>You can reach me at <a className="text-ink underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</> : "Please use the contact details on this page."}
            </p>
          )}
          {(chat.status === "loading" || chat.status === "idle") && <p className="m-0 text-sm text-dim">Connecting…</p>}
          {chat.status === "owner" && (
            <p className="m-0 text-sm text-soft">
              You're signed in as the owner. Reply to visitors from the <a className="text-ink underline" href={import.meta.env.BASE_URL + "inbox.html"}>inbox</a>.
            </p>
          )}
          {chat.status === "error" && (
            <p className="m-0 text-sm text-soft">
              {chat.error} <button type="button" onClick={chat.retry} className="cursor-pointer border-0 bg-transparent p-0 text-ink underline">Try again</button>
              {EMAIL && <> or email me at <a className="text-ink underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
            </p>
          )}
          {chat.status === "ready" && (
            <>
              <p className="mt-0 mb-4 rounded-xl bg-panel px-3.5 py-2.5 text-[0.8125rem] text-soft">
                Hi! 👋 Leave a message and I'll reply here. Your conversation is saved in this browser, so you can come back to it.
              </p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {chat.messages.map((m) => <Bubble key={m.id} msg={m} showSeen={m.id === lastMine?.id} />)}
              </ul>
            </>
          )}
        </div>

        {/* Composer */}
        {chat.status === "ready" && (
          <form onSubmit={onSubmit} noValidate className="border-t border-line bg-panel p-3">
            {firstMessage && (
              <div className="mb-2">
                <div className="grid grid-cols-2 gap-2">
                  <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required autoComplete="name"
                    placeholder="Your name *" aria-label="Your name (required)" aria-invalid={triedSend && !nameOk}
                    className={`min-w-0 rounded-lg border bg-bg px-3 py-2 text-sm text-ink placeholder:text-dim ${triedSend && !nameOk ? "border-warn" : "border-line"}`} />
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" maxLength={200} required autoComplete="email"
                    placeholder="Your email *" aria-label="Your email (required)" aria-invalid={triedSend && !emailOk}
                    className={`min-w-0 rounded-lg border bg-bg px-3 py-2 text-sm text-ink placeholder:text-dim ${triedSend && !emailOk ? "border-warn" : "border-line"}`} />
                </div>
                <p role={triedSend && (!nameOk || !emailOk) ? "alert" : undefined}
                  className={`mt-1.5 mb-0 text-[0.6875rem] ${triedSend && (!nameOk || !emailOk) ? "text-warn" : "text-dim"}`}>
                  {triedSend && !nameOk ? "Please add your name."
                    : triedSend && !emailOk ? "Please add a valid email."
                    : "Name and email are required, so I can reply by email too."}
                </p>
              </div>
            )}
            {chat.error && (
              <p role="alert" className="mt-0 mb-2 text-xs text-warn">
                {chat.error}
                {EMAIL && <> You can also email <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
              </p>
            )}
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) onSubmit(e); }}
                rows={1}
                maxLength={MAX_LENGTH}
                aria-describedby={text.length >= COUNTER_FROM ? "chat-counter" : undefined}
                placeholder="Write a message…"
                aria-label="Message"
                className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-dim [field-sizing:content]"
              />
              <button type="submit" disabled={!text.trim() || sending} aria-label="Send"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-accent text-on-accent transition-opacity disabled:cursor-default disabled:opacity-40">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7z" /></svg>
              </button>
            </div>
            {/* Character counter: only appears near the limit, so it never
                clutters short messages. Turns orange at the limit. */}
            {text.length >= COUNTER_FROM && (
              <p id="chat-counter" aria-live="polite" className={`mt-1.5 mb-0 text-right font-mono text-[0.6875rem] ${text.length >= MAX_LENGTH ? "text-warn" : "text-dim"}`}>
                {text.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}
                {text.length >= MAX_LENGTH && " · limit reached"}
              </p>
            )}
          </form>
        )}
      </section>

      {/* ---------- The floating button ---------- */}
      <div className="relative">
      <button
        type="button"
        aria-label={open ? "Close chat" : chat.unread ? `Open chat, ${chat.unread} unread` : "Open chat"}
        aria-describedby="chat-tip"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="peer relative grid size-13 cursor-pointer place-items-center rounded-full border border-line bg-panel/90 text-ink shadow-[0_8px_30px_rgb(0_0_0/0.22)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 md:size-14"
      >
        <span key={open ? "x" : "c"} className="animate-spin-in">
          {open ? <span className="text-2xl leading-none">×</span> : <ChatIcon className="size-6" />}
        </span>
        {chat.unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-[#ef4444] px-1.5 text-[0.6875rem] font-semibold leading-5 text-white">
            {chat.unread}
          </span>
        )}
      </button>
      {/* Tooltip: slides in to the left of the button on hover or keyboard
          focus (same look as the light/dark tooltip in the sidebar).
          "peer" on the button lets this span react to the button's hover. */}
      <span
        id="chat-tip"
        role="tooltip"
        className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-1 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-bg opacity-0 shadow-lg transition duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100"
      >
        {open ? "Close chat" : `Chat with ${PROFILE.name}`}
      </span>
      </div>
    </div>
  );
}
