/* =====================================================================
   errors.js  —  TURNS TECHNICAL ERRORS INTO PLAIN WORDS
   =====================================================================
   Supabase and the browser report problems in developer language, e.g.
   "Failed to fetch" or "new row violates row-level security policy".
   Visitors should never see that. friendlyError() picks a short, plain
   message instead, and logs the original to the browser console so you
   can still see what really happened (F12 > Console).

   Usage:  setError(friendlyError(error, "send"))
   The second argument says what was being done, for a better message:
     "connect"  opening the chat
     "send"     sending a message
     "signin"   signing in to the inbox
     "load"     loading conversations in the inbox
   ===================================================================== */

const FALLBACK = {
  connect: "The chat couldn't start right now. Please try again in a moment.",
  send: "Your message couldn't be sent. Please try again.",
  signin: "Couldn't sign in. Please try again.",
  load: "Couldn't load your conversations. Please refresh the page.",
};

export function friendlyError(error, action = "send") {
  const raw = String(error?.message || error || "");
  console.error(`[chat:${action}]`, raw); // the real reason, for you

  // No internet, server unreachable, or blocked by an ad blocker / firewall
  if (/failed to fetch|networkerror|load failed|network request failed|timeout/i.test(raw) ||
      (typeof navigator !== "undefined" && navigator.onLine === false)) {
    return "Can't reach the chat right now. Check your connection and try again.";
  }
  // Our own flood limit (database trigger) — already written for people
  if (/too many messages/i.test(raw)) return "You're sending messages quickly. Please wait a minute and try again.";
  // Supabase's own rate limits (e.g. too many sign-ins from one network)
  if (/rate limit|too many requests|429/i.test(raw)) return "Too many tries in a short time. Please wait a few minutes.";
  // Wrong inbox email or password
  if (/invalid login credentials/i.test(raw)) return "That email and password don't match.";
  if (/email not confirmed/i.test(raw)) return "This account's email isn't confirmed yet.";
  // Rejected by a database rule (e.g. name or email didn't pass the check)
  if (/row-level security|violates|check constraint|permission denied/i.test(raw)) {
    return action === "send"
      ? "Your message couldn't be sent. Please check your name and email, then try again."
      : FALLBACK[action] || FALLBACK.send;
  }
  return FALLBACK[action] || FALLBACK.send;
}
