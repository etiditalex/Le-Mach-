-- Extra room photos (up to 20) and guest ratings/comments.
-- Run in the Supabase SQL editor, or with `supabase db push`.

alter table public.rooms
  add column if not exists images jsonb not null default '[]'::jsonb;

alter table public.rooms
  add column if not exists images_managed boolean not null default false;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'rooms_images_limit'
  ) then
    alter table public.rooms
      add constraint rooms_images_limit
      check (jsonb_typeof(images) = 'array' and jsonb_array_length(images) <= 20);
  end if;
end $$;

create table if not exists public.room_reviews (
  id uuid primary key default gen_random_uuid(),
  room_id text not null references public.rooms (id) on delete cascade,
  guest_name text not null check (char_length(guest_name) between 2 and 80),
  rating integer not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 4 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists room_reviews_room_created_idx
  on public.room_reviews (room_id, created_at desc);

alter table public.room_reviews enable row level security;
