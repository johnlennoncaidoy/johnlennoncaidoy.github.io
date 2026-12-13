// =====================================================================
// notify-owner  —  EMAILS YOU WHEN A VISITOR SENDS A CHAT MESSAGE
// =====================================================================
// How it runs:
//   A Supabase "Database Webhook" calls this function every time a row is
//   added to the messages table. The function then:
//     1. re-reads that message from the database (so nobody can make it
//        send emails about messages that don't exist),
//     2. skips your own replies,
//     3. skips it if the same visitor already wrote in the last 10 minutes
//        (so a chatty visitor sends you one email, not twenty),
//     4. sends you an email through Resend with their name, email and text.
//
// Secrets it needs (Supabase > Edge Functions > Secrets):
//   RESEND_API_KEY  your Resend API key (starts with re_)
//   OWNER_EMAIL     where the alerts go (must be your Resend sign-up email
//                   while you send from onboarding@resend.dev)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase
// automatically inside Edge Functions; you never paste them anywhere.
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

const QUIET_MINUTES = 10; // one email per conversation per 10 minutes at most
const SITE_URL = "https://johnlennoncaidoy.github.io/";

// Make user text safe to put inside the HTML email
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

Deno.serve(async (req) => {
  const payload = await req.json().catch(() => null);
  const id = payload?.record?.id;
  if (payload?.table !== "messages" || payload?.type !== "INSERT" || !id) {
    return new Response("ignored", { status: 200 });
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // 1. The real message, from the database
  const { data: msg } = await db.from("messages")
    .select("id, conversation_id, from_owner, body, created_at").eq("id", id).maybeSingle();
  if (!msg) return new Response("no such message", { status: 200 });

  // 2. Your own replies don't need an email
  if (msg.from_owner) return new Response("owner reply", { status: 200 });

  // Only fresh messages (stops replays of old ones)
  if (Date.now() - new Date(msg.created_at).getTime() > 5 * 60_000) {
    return new Response("too old", { status: 200 });
  }

  // 3. Same visitor wrote recently? Then you already got an email.
  const since = new Date(new Date(msg.created_at).getTime() - QUIET_MINUTES * 60_000).toISOString();
  const { count } = await db.from("messages")
    .select("id", { count: "exact", head: true })
    .eq("conversation_id", msg.conversation_id).eq("from_owner", false)
    .gte("created_at", since).lt("id", msg.id);
  if ((count ?? 0) > 0) return new Response("recently notified", { status: 200 });

  // Who sent it
  const { data: conv } = await db.from("conversations")
    .select("visitor_name, visitor_email").eq("id", msg.conversation_id).maybeSingle();
  const name = conv?.visitor_name || "A visitor";
  const email = conv?.visitor_email || "";

  // 4. Send the email
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio chat <onboarding@resend.dev>",
      to: [Deno.env.get("OWNER_EMAIL")],
      ...(email ? { reply_to: email } : {}),
      subject: `New portfolio message from ${name}`,
      html: `
        <p><b>${escape(name)}</b>${email ? ` (${escape(email)})` : ""} wrote:</p>
        <blockquote style="border-left:3px solid #4fd1c5;margin:0;padding:4px 12px;white-space:pre-wrap">${escape(msg.body)}</blockquote>
        <p>Reply in your inbox: <a href="${SITE_URL}inbox.html">${SITE_URL}inbox.html</a></p>
        <p style="color:#888;font-size:12px">More messages from this visitor in the next ${QUIET_MINUTES} minutes won't send another email.</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return new Response("email failed", { status: 500 });
  }
  return new Response("sent", { status: 200 });
});
