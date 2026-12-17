/* =====================================================================
   useVisitorChat.js  —  THE VISITOR SIDE OF THE LIVE CHAT
   =====================================================================
   Handles everything that talks to Supabase for a visitor:
     - signs the visitor in anonymously (no account needed), so the same
       browser keeps the same conversation on later visits
     - loads their conversation and its messages
     - listens live (Supabase Realtime) for replies and read receipts
     - sends messages, creating the conversation on the first one
     - counts unread replies and marks them read when the chat is open

   Returns everything ChatWidget.jsx needs to draw the chat.
   ===================================================================== */
import { useCallback, useEffect, useRef, useState } from "react";
import { notify, supabase } from "../../lib/supabase";
import { PROFILE } from "../../data/content";
import { friendlyError } from "../../lib/errors";

export function useVisitorChat(open) {
  const [status, setStatus] = useState(supabase ? "idle" : "offline"); // idle | loading | ready | owner | error | offline
  const [error, setError] = useState("");
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const userRef = useRef(null);

  // 1. Sign in (anonymously) and load any earlier conversation.
  //    Runs the first time the chat is opened, or straight away if this
  //    browser has chatted before (so unread replies show on the button).
  const start = useCallback(async () => {
    if (!supabase) return;
    setStatus("loading");
    try {
      let { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        const { data, error: signInError } = await supabase.auth.signInAnonymously();
        if (signInError) throw signInError;
        session = data.session;
      }
      userRef.current = session.user;

      // Signed in as the site owner (e.g. after using the inbox)? Don't chat with yourself.
      if (!session.user.is_anonymous) {
        const { data: isOwner } = await supabase.rpc("is_owner");
        if (isOwner) return setStatus("owner");
      }

      const { data: conv } = await supabase.from("conversations").select("*").eq("visitor_id", session.user.id).maybeSingle();
      setConversation(conv || null);
      if (conv) {
        const { data: rows, error: loadError } = await supabase
          .from("messages").select("*").eq("conversation_id", conv.id).order("created_at");
        if (loadError) throw loadError;
        setMessages(rows || []);
      }
      setStatus("ready");
    } catch (e) {
      setError(friendlyError(e, "connect")); // plain words, real reason in the console
      setStatus("error");
    }
  }, []);

  // Returning visitors: connect quietly on page load if a session already exists
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { if (data.session) start(); });
  }, [start]);

  // First open: connect
  useEffect(() => {
    if (open && status === "idle") start(); // eslint-disable-line react-hooks/set-state-in-effect
  }, [open, status, start]);

  // 2. Live updates for this conversation: new messages and read receipts
  useEffect(() => {
    if (!supabase || !conversation) return;
    const channel = supabase
      .channel(`chat-${conversation.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${conversation.id}` },
        ({ new: msg }) => {
          setMessages((list) => (list.some((m) => m.id === msg.id) ? list : [...list, msg]));
          if (msg.from_owner) notify(`${PROFILE.name} replied`, msg.body);
        })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages", filter: `conversation_id=eq.${conversation.id}` },
        ({ new: msg }) => setMessages((list) => list.map((m) => (m.id === msg.id ? msg : m))))
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [conversation]);

  // 3. Unread = replies from the owner that the visitor hasn't seen
  const unread = messages.filter((m) => m.from_owner && !m.read_at).length;

  // Mark them read while the chat is open and the tab is visible
  useEffect(() => {
    if (!supabase || !open || !conversation || unread === 0 || document.visibilityState !== "visible") return;
    supabase.rpc("mark_read", { conv: conversation.id });
  }, [open, conversation, unread]);

  // 4. Send a message (the first one also creates the conversation)
  const send = useCallback(async (body, details = {}) => {
    const text = body.trim();
    if (!supabase || !text) return false;
    setError("");
    try {
      let conv = conversation;
      if (!conv) {
        const { data, error: convError } = await supabase.from("conversations")
          .insert({ visitor_name: details.name || null, visitor_email: details.email || null })
          .select().single();
        if (convError) throw convError;
        conv = data;
        setConversation(conv);
      }
      const { data: msg, error: sendError } = await supabase.from("messages")
        .insert({ conversation_id: conv.id, body: text }).select().single();
      if (sendError) throw sendError;
      setMessages((list) => (list.some((m) => m.id === msg.id) ? list : [...list, msg]));
      return true;
    } catch (e) {
      setError(friendlyError(e, "send"));
      return false;
    }
  }, [conversation]);

  return { status, error, conversation, messages, unread, send, retry: start };
}
