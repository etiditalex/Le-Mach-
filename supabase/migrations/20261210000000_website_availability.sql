-- One public availability flag. Visitors may read it. Only the server may write it.
create table public.website_availability (
  id boolean primary key default true check (id),
  online boolean not null default true
);
insert into public.website_availability (id, online) values (true, true);
alter table public.website_availability enable row level security;
revoke all on public.website_availability from public, anon, authenticated;
grant select on public.website_availability to anon, authenticated;
grant select, update on public.website_availability to service_role;
create policy "Read website availability" on public.website_availability
  for select to anon, authenticated using (true);
