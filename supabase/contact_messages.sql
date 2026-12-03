-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Creates the table that stores messages from the portfolio contact form.

create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 254),
  message     text not null check (char_length(message) between 1 and 5000),
  is_read     boolean not null default false
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

-- Row Level Security: the website's (anon) key may ONLY insert.
-- It cannot read, edit or delete messages — you view them in the Supabase dashboard.
alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can submit a contact message" on public.contact_messages;
create policy "Anyone can submit a contact message"
  on public.contact_messages
  for insert
  to anon
  with check (is_read = false);
