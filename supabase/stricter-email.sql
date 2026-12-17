-- Run this once in Supabase > SQL Editor (added 2026-12-18, QA fix D-06).
-- Makes the database's email check match the chat form's stricter one:
--   - no empty part between dots ("test@test..com" is refused)
--   - no dot at the very end ("x@y.z." is refused)
--   - ends in 2+ letters, like .com or .ph ("a@b.c" is refused)
-- ~* means "matches, ignoring upper/lower case".
-- Already in schema.sql; this file is just the change on its own.
-- Existing conversations are not touched; only new chats and edits are checked.

drop policy if exists "visitor starts own conversation" on public.conversations;
create policy "visitor starts own conversation" on public.conversations
  for insert to authenticated with check (
    visitor_id = auth.uid() and not public.is_owner()
      -- name and email are required (the widget checks too, but this is the real guard)
      and char_length(btrim(coalesce(visitor_name, ''))) >= 2
      and visitor_email ~* '^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[a-z]{2,}$'
  );

drop policy if exists "visitor updates own details" on public.conversations;
create policy "visitor updates own details" on public.conversations
  for update to authenticated using (visitor_id = auth.uid()) with check (
    visitor_id = auth.uid()
      -- name and email are required (the widget checks too, but this is the real guard)
      and char_length(btrim(coalesce(visitor_name, ''))) >= 2
      and visitor_email ~* '^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[a-z]{2,}$'
  );
