-- =====================================================================
-- schema.sql  —  DATABASE FOR THE LIVE CHAT
-- =====================================================================
-- Run this once in Supabase: Dashboard > SQL Editor > New query >
-- paste this whole file > Run. It is safe to run again.
--
-- What it creates:
--   owners         who counts as the site owner (you)
--   conversations  one per visitor (a visitor = an anonymous sign-in)
--   messages       every chat message, with timestamps and "read" time
--
-- Security (Row Level Security):
--   - A visitor can only see and write in their own conversation.
--   - The owner can see every conversation and reply to any of them.
--   - Nobody can pretend to be the owner: who sent a message is decided
--     by the database, not by the browser.
--   - A simple flood limit: at most 20 messages per minute per person.
--
-- LAST STEP (at the bottom): make yourself the owner.
-- =====================================================================

-- ---------- Tables ----------
create table if not exists public.owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.conversations (
  id              uuid primary key default gen_random_uuid(),
  visitor_id      uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  visitor_name    text check (char_length(visitor_name) <= 80),
  visitor_email   text check (char_length(visitor_email) <= 200),
  created_at      timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create table if not exists public.messages (
  id              bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  from_owner      boolean not null default false,
  body            text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at      timestamptz not null default now(),
  read_at         timestamptz
);

create index if not exists messages_conversation_created_idx on public.messages (conversation_id, created_at);
create index if not exists messages_unread_idx on public.messages (conversation_id) where read_at is null;


-- ---------- Helper: is the signed-in user the owner? ----------
create or replace function public.is_owner()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.owners where user_id = auth.uid());
$$;


-- ---------- Every new message: fill in the trusted fields ----------
create or replace function public.before_message_insert()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  new.sender_id  := auth.uid();
  new.from_owner := public.is_owner();
  new.created_at := now();
  new.read_at    := null;
  new.body       := btrim(new.body);

  -- Flood limit: 20 messages per minute per sender
  if (select count(*) from public.messages
      where sender_id = auth.uid() and created_at > now() - interval '1 minute') >= 20 then
    raise exception 'Too many messages. Please wait a minute.';
  end if;
  return new;
end;
$$;

drop trigger if exists messages_before_insert on public.messages;
create trigger messages_before_insert
  before insert on public.messages
  for each row execute function public.before_message_insert();

-- Keep the conversation list sorted by latest activity
create or replace function public.after_message_insert()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  update public.conversations set last_message_at = new.created_at where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists messages_after_insert on public.messages;
create trigger messages_after_insert
  after insert on public.messages
  for each row execute function public.after_message_insert();


-- ---------- Mark messages as read ----------
-- Marks the OTHER side's unread messages in a conversation as read.
-- (Visitor opening the chat marks the owner's replies read, and the
-- owner opening a conversation marks the visitor's messages read.)
create or replace function public.mark_read(conv uuid)
returns void
language plpgsql security definer set search_path = public
as $$
declare
  owner boolean := public.is_owner();
begin
  if not owner and not exists (
    select 1 from public.conversations where id = conv and visitor_id = auth.uid()
  ) then
    raise exception 'Not allowed';
  end if;

  update public.messages
     set read_at = now()
   where conversation_id = conv
     and read_at is null
     and from_owner = not owner;
end;
$$;

revoke all on function public.mark_read(uuid) from public;
grant execute on function public.mark_read(uuid) to authenticated;


-- ---------- Row Level Security ----------
alter table public.owners        enable row level security;
alter table public.conversations enable row level security;
alter table public.messages      enable row level security;

-- ---------- Table permissions ----------
-- Newer Supabase projects no longer hand out table access automatically,
-- which shows up as "permission denied for table ...". These lines give
-- signed-in users (visitors use anonymous sign-in, so they count too) the
-- basic access; the policies below then decide WHICH rows they may touch.
-- The "anon" role (not signed in at all) gets nothing.
grant usage on schema public to authenticated;
grant select                 on public.owners        to authenticated;
grant select, insert, update on public.conversations to authenticated;
grant select, insert         on public.messages      to authenticated;
grant execute on function public.is_owner() to authenticated;

drop policy if exists "owner reads owners" on public.owners;
create policy "owner reads owners" on public.owners
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "read own or all as owner" on public.conversations;
create policy "read own or all as owner" on public.conversations
  for select to authenticated using (visitor_id = auth.uid() or public.is_owner());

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

drop policy if exists "read messages in own conversation" on public.messages;
create policy "read messages in own conversation" on public.messages
  for select to authenticated using (
    public.is_owner()
    or exists (select 1 from public.conversations c where c.id = conversation_id and c.visitor_id = auth.uid())
  );

drop policy if exists "send messages in own conversation" on public.messages;
create policy "send messages in own conversation" on public.messages
  for insert to authenticated with check (
    public.is_owner()
    or exists (select 1 from public.conversations c where c.id = conversation_id and c.visitor_id = auth.uid())
  );

-- No update/delete policies on messages: read status only changes through mark_read().


-- ---------- Realtime: push new messages and read receipts live ----------
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'messages') then
    alter publication supabase_realtime add table public.messages;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'conversations') then
    alter publication supabase_realtime add table public.conversations;
  end if;
end $$;


-- =====================================================================
-- LAST STEP: make yourself the owner.
-- First create your user in Authentication > Users (email + password),
-- then replace the email below with yours and run just this line:
--
--   insert into public.owners (user_id)
--   select id from auth.users where email = 'you@example.com'
--   on conflict do nothing;
-- =====================================================================
