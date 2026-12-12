/* =====================================================================
   supabase.js  —  CONNECTION TO THE CHAT BACKEND (Supabase)
   =====================================================================
   Reads two settings from your .env.local file (or GitHub secrets when
   building on GitHub):
     VITE_SUPABASE_URL        e.g. https://abcd1234.supabase.co
     VITE_SUPABASE_ANON_KEY   the "anon" / "publishable" key
   Both are safe to put in a website: the database rules in
   supabase/schema.sql decide what anyone can read or write.
   NEVER put the service_role key here.

   If they're missing, `supabase` is null and the chat shows an
   "offline" message with your email instead.
   ===================================================================== */
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey
  ? createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;

/* "10:42 PM" today, "Mon 10:42 PM" this week, otherwise "Dec 3, 10:42 PM" */
export function formatTime(iso) {
  const d = new Date(iso);
  const now = new Date();
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (d.toDateString() === now.toDateString()) return time;
  const days = (now - d) / 86400000;
  if (days < 6) return `${d.toLocaleDateString([], { weekday: "short" })} ${time}`;
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })}, ${time}`;
}

/* Shows a system notification if the visitor allowed them and the tab is hidden */
export function notify(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  if (document.visibilityState === "visible") return;
  try { new Notification(title, { body, icon: import.meta.env.BASE_URL + "favicon.svg" }); } catch { /* ignore */ }
}

/* Puts "(2) " in front of the tab title while there are unread messages */
export function setTitleBadge(count, baseTitle) {
  document.title = count > 0 ? `(${count}) ${baseTitle}` : baseTitle;
}
