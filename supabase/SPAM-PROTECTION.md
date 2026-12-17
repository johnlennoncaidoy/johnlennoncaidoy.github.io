# Spam protection for the live chat (QA fix D-03)

**Why:** every visitor is an "anonymous" Supabase user. Someone who clears
their browser data gets a brand-new anonymous user each time, so the
"20 messages per minute" limit in schema.sql starts again from zero.
The real guard is Supabase's own limit on how many anonymous sign-ins one
network (IP address) can make.

## Step 1: lower the anonymous sign-in limit (2 minutes, no code)

1. Open your project at https://supabase.com/dashboard
2. Go to **Authentication > Rate Limits**.
3. Find **Rate limit for anonymous users** (sign-ins per hour, per IP).
4. Set it to **10** and press **Save**.
   - A real visitor signs in once, then stays signed in on that browser,
     so 10 per hour never affects normal people.

Supabase docs: https://supabase.com/docs/guides/auth/rate-limits

## Step 2 (only if spam actually shows up): add a CAPTCHA

Supabase can require a CAPTCHA (Cloudflare Turnstile or hCaptcha, both
free) before an anonymous sign-in:
https://supabase.com/docs/guides/troubleshooting/security-of-anonymous-sign-ins-iOrGCL

This needs a small code change in the chat (the widget has to show the
CAPTCHA and pass its token to `signInAnonymously`) plus a site key from
Cloudflare. Ask Claude to add it and have the site key ready. Don't turn
CAPTCHA on in Supabase before the code change, or the chat stops working.

## Already in place

- Name and email are required by the database, not just the form.
- Messages are limited to 2,000 characters and 20 per minute per visitor.
- Visitors can't send messages as you (the database sets that itself).
- Email alerts are sent at most once per 10 minutes per conversation.
