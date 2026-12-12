-- Run this once in Supabase > SQL Editor (added 2026-12-13).
-- New chats must include a name (2+ characters) and a valid-looking email.
-- Already in schema.sql; this file is just the change on its own.

drop policy if exists "visitor starts own conversation" on public.conversations;
create policy "visitor starts own conversation" on public.conversations
  for insert to authenticated with check (
    visitor_id = auth.uid() and not public.is_owner()
      -- name and email are required (the widget checks too, but this is the real guard)
      and char_length(btrim(coalesce(visitor_name, ''))) >= 2
      and visitor_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );

drop policy if exists "visitor updates own details" on public.conversations;
create policy "visitor updates own details" on public.conversations
  for update to authenticated using (visitor_id = auth.uid()) with check (
    visitor_id = auth.uid()
      -- name and email are required (the widget checks too, but this is the real guard)
      and char_length(btrim(coalesce(visitor_name, ''))) >= 2
      and visitor_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );
