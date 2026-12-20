/* =====================================================================
   Inbox.jsx  —  YOUR PRIVATE CHAT INBOX (owner side)
   =====================================================================
   1. Sign in with the owner email + password you created in Supabase.
   2. Left: every visitor conversation, newest activity first, with a
      count of messages you haven't read.
   3. Right: the selected conversation. Type a reply and press Enter.

   Everything updates live. While this page is open you get a browser
   notification for each new visitor message (allow notifications when
   asked), and the tab title shows how many are unread.
   On phones the list and the conversation take turns on screen.
   ===================================================================== */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { formatTime, notify, setTitleBadge, supabase } from "../lib/supabase";
import { friendlyError } from "../lib/errors";

const BASE_TITLE = "Inbox · Portfolio chat";

/* ---------- Sign-in form ---------- */
function SignIn({ onSignedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (signInError) return setError(friendlyError(signInError, "signin"));
    onSignedIn();
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-[12vh] grid w-[min(380px,calc(100%-40px))] gap-3">
      <h1 className="mb-2 text-[2.5rem]">Inbox</h1>
      <p className="m-0 mb-2 text-sm text-dim">Sign in with your owner account to read and answer visitor messages.</p>
      <input type="email" required autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        className="min-h-12 rounded-lg border border-line bg-panel px-3 text-ink placeholder:text-dim" />
      <input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
        className="min-h-12 rounded-lg border border-line bg-panel px-3 text-ink placeholder:text-dim" />
      {error && <p role="alert" className="m-0 text-sm text-warn">{error}</p>}
      <button type="submit" disabled={busy} className="min-h-12 cursor-pointer rounded-lg border-0 bg-ink font-semibold text-bg hover:bg-accent hover:text-on-accent disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <a href="./" className="text-center text-sm text-dim">← Back to the portfolio</a>
    </form>
  );
}

/* ---------- The signed-in inbox ---------- */
function Conversations({ onSignOut }) {
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]); // all messages the owner can see
  const [selectedId, setSelectedId] = useState(null);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [notifyState, setNotifyState] = useState(() => ("Notification" in window ? Notification.permission : "unsupported"));
  const threadRef = useRef(null);

  // Load everything once, then keep it live
  const load = useCallback(async () => {
    const [{ data: convs, error: e1 }, { data: msgs, error: e2 }] = await Promise.all([
      supabase.from("conversations").select("*").order("last_message_at", { ascending: false }),
      supabase.from("messages").select("*").order("created_at"),
    ]);
    if (e1 || e2) return setError(friendlyError(e1 || e2, "load"));
    setConversations(convs || []);
    setMessages(msgs || []);
  }, []);

  useEffect(() => {
    load(); // eslint-disable-line react-hooks/set-state-in-effect
    const channel = supabase
      .channel("owner-inbox")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, ({ new: msg }) => {
        setMessages((list) => (list.some((m) => m.id === msg.id) ? list : [...list, msg]));
        if (!msg.from_owner) notify("New portfolio message", msg.body);
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages" }, ({ new: msg }) =>
        setMessages((list) => list.map((m) => (m.id === msg.id ? msg : m))))
      .on("postgres_changes", { event: "*", schema: "public", table: "conversations" }, ({ new: conv }) =>
        setConversations((list) => [conv, ...list.filter((c) => c.id !== conv.id)]))
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [load]);

  // Unread counts per conversation (visitor messages you haven't read)
  const unreadBy = useMemo(() => {
    const counts = {};
    messages.forEach((m) => { if (!m.from_owner && !m.read_at) counts[m.conversation_id] = (counts[m.conversation_id] || 0) + 1; });
    return counts;
  }, [messages]);
  const totalUnread = Object.values(unreadBy).reduce((a, b) => a + b, 0);
  useEffect(() => setTitleBadge(totalUnread, BASE_TITLE), [totalUnread]);

  // Sort by latest message
  const sorted = useMemo(
    () => [...conversations].sort((a, b) => new Date(b.last_message_at) - new Date(a.last_message_at)),
    [conversations]
  );
  const selected = conversations.find((c) => c.id === selectedId);
  const thread = messages.filter((m) => m.conversation_id === selectedId);

  // Opening a conversation marks its visitor messages read
  useEffect(() => {
    if (selectedId && unreadBy[selectedId] && document.visibilityState === "visible") {
      supabase.rpc("mark_read", { conv: selectedId });
    }
  }, [selectedId, unreadBy]);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, [thread.length, selectedId]);

  async function send(e) {
    e.preventDefault();
    const text = reply.trim();
    if (!text || !selectedId) return;
    setError("");
    const { data, error: sendError } = await supabase.from("messages").insert({ conversation_id: selectedId, body: text }).select().single();
    if (sendError) return setError(friendlyError(sendError, "send"));
    setReply("");
    setMessages((list) => (list.some((m) => m.id === data.id) ? list : [...list, data]));
  }

  const label = (c) => c.visitor_name || `Visitor ${c.id.slice(0, 4).toUpperCase()}`;
  const lastOf = (id) => [...messages].reverse().find((m) => m.conversation_id === id);

  return (
    <div className="flex h-svh flex-col">
      <header className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
        <h1 className="m-0 flex-1 text-[1.625rem]">Inbox {totalUnread > 0 && <span className="ml-1 rounded-full bg-accent px-2 py-0.5 align-middle font-sans text-xs text-on-accent">{totalUnread} new</span>}</h1>
        {notifyState === "default" && (
          <button type="button" onClick={() => Notification.requestPermission().then(setNotifyState)} className="min-h-10 cursor-pointer rounded-lg border border-line bg-transparent px-3 text-sm text-ink">
            Turn on notifications
          </button>
        )}
        <a href="./" className="text-sm text-dim">Portfolio</a>
        <button type="button" onClick={onSignOut} className="min-h-10 cursor-pointer rounded-lg border border-line bg-transparent px-3 text-sm text-ink">Sign out</button>
      </header>
      {error && <p role="alert" className="m-0 bg-panel px-5 py-2 text-sm text-warn">{error}</p>}

      <div className="grid min-h-0 flex-1 md:grid-cols-[320px_minmax(0,1fr)]">
        {/* Conversation list */}
        <ul className={`m-0 list-none overflow-y-auto border-line p-0 md:border-r ${selectedId ? "max-md:hidden" : ""}`}>
          {sorted.length === 0 && <li className="p-5 text-sm text-dim">No conversations yet. They'll appear here the moment a visitor writes.</li>}
          {sorted.map((c) => {
            const last = lastOf(c.id);
            const unread = unreadBy[c.id] || 0;
            return (
              <li key={c.id}>
                <button type="button" onClick={() => setSelectedId(c.id)}
                  className={`flex w-full cursor-pointer items-start gap-3 border-0 border-b border-line px-5 py-3.5 text-left text-ink ${c.id === selectedId ? "bg-panel" : "bg-transparent hover:bg-panel/60"}`}>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate ${unread ? "font-semibold" : ""}`}>{label(c)}</span>
                    <span className="block truncate text-sm text-dim">{last ? `${last.from_owner ? "You: " : ""}${last.body}` : "No messages"}</span>
                  </span>
                  <span className="flex flex-col items-end gap-1">
                    <span className="text-[0.6875rem] whitespace-nowrap text-dim">{formatTime(c.last_message_at)}</span>
                    {unread > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[0.6875rem] font-semibold leading-5 text-on-accent">{unread}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Selected conversation */}
        <section className={`flex min-h-0 flex-col ${selectedId ? "" : "max-md:hidden"}`}>
          {!selected ? (
            <p className="m-auto p-6 text-sm text-dim">Choose a conversation.</p>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-line px-5 py-3">
                <button type="button" onClick={() => setSelectedId(null)} className="cursor-pointer border-0 bg-transparent p-0 text-xl text-dim md:hidden" aria-label="Back to conversations">←</button>
                <div className="min-w-0">
                  <p className="m-0 font-semibold">{label(selected)}</p>
                  <p className="m-0 truncate text-xs text-dim">
                    {selected.visitor_email ? <a href={`mailto:${selected.visitor_email}`}>{selected.visitor_email}</a> : "No email given"} · started {formatTime(selected.created_at)}
                  </p>
                </div>
              </div>
              <ul ref={threadRef} className="m-0 flex flex-1 list-none flex-col gap-3 overflow-y-auto px-5 py-4">
                {thread.map((m) => (
                  <li key={m.id} className={`flex flex-col ${m.from_owner ? "items-end" : "items-start"}`}>
                    <p className={`m-0 max-w-[75%] rounded-2xl px-3.5 py-2 text-[0.875rem] whitespace-pre-wrap [overflow-wrap:anywhere] ${m.from_owner ? "rounded-br-md bg-accent text-on-accent" : "rounded-bl-md bg-line/70"}`}>{m.body}</p>
                    <span className="mt-1 px-1 text-[0.6875rem] text-dim">{formatTime(m.created_at)}{m.from_owner && m.read_at && " · Seen"}</span>
                  </li>
                ))}
              </ul>
              <form onSubmit={send} className="flex items-end gap-2 border-t border-line p-3">
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e); }}
                  rows={1} maxLength={2000} placeholder="Write a reply…" aria-label="Reply"
                  className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-line bg-panel px-3 py-2.5 text-sm text-ink placeholder:text-dim [field-sizing:content]" />
                <button type="submit" disabled={!reply.trim()} className="min-h-11 cursor-pointer rounded-xl border-0 bg-accent px-4 font-semibold text-on-accent disabled:opacity-40">Send</button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

/* ---------- Page: decides between sign-in and the inbox ---------- */
export default function Inbox() {
  useTheme(); // same colours as your chosen portfolio theme
  const [state, setState] = useState(supabase ? "checking" : "offline"); // checking | signed-out | not-owner | ready | offline

  const check = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session || session.user.is_anonymous) return setState("signed-out");
    const { data: isOwner } = await supabase.rpc("is_owner");
    setState(isOwner ? "ready" : "not-owner");
  }, []);

  useEffect(() => { if (supabase) check(); }, [check]); // eslint-disable-line react-hooks/set-state-in-effect

  async function signOut() {
    await supabase.auth.signOut();
    setState("signed-out");
  }

  if (state === "offline") {
    return <p className="mx-auto mt-[15vh] max-w-md px-5 text-soft">The chat isn't connected yet. Add your Supabase URL and key (see the README, "Live chat").</p>;
  }
  if (state === "checking") return <p className="mt-[15vh] text-center text-dim">Loading…</p>;
  if (state === "signed-out") return <SignIn onSignedIn={check} />;
  if (state === "not-owner") {
    return (
      <div className="mx-auto mt-[15vh] max-w-md px-5 text-soft">
        <p>This account isn't set as the owner. Run the last step in <code>supabase/schema.sql</code> with your email, then sign in again.</p>
        <button type="button" onClick={signOut} className="min-h-11 cursor-pointer rounded-lg border border-line bg-transparent px-4 text-ink">Sign out</button>
      </div>
    );
  }
  return <Conversations onSignOut={signOut} />;
}
