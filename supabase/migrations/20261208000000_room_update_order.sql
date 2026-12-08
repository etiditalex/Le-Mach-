alter table public.rooms add column if not exists updated_at timestamptz;
alter table public.rooms alter column updated_at set default now();

create or replace function public.stamp_room_update()
returns trigger language plpgsql as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end;
$$;

drop trigger if exists stamp_room_update on public.rooms;
create trigger stamp_room_update before update on public.rooms
for each row execute function public.stamp_room_update();
