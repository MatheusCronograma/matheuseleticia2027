begin;
create table public.wedding_admins (
 id uuid primary key references auth.users(id) on delete cascade
);
create table public.guests (
 id uuid primary key default gen_random_uuid(),
 name text not null check (length(trim(name)) between 1 and 120),
 status text not null default 'Pendente' check(status in ('Pendente','Confirmado','Recusado'))
);
create table public.gifts (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(trim(name)) between 1 and 80),
 description text not null check(length(trim(description)) between 1 and 240),
 image text not null check(image in ('plane','home','wine')),
 total_cents integer not null check(total_cents between 1 and 999999999),
 published boolean not null default false
);
alter table public.wedding_admins enable row level security;
alter table public.guests enable row level security;
alter table public.gifts enable row level security;
revoke all on public.wedding_admins,public.guests,public.gifts from public,anon,authenticated;
grant select on public.wedding_admins to authenticated;
grant select,insert,update,delete on public.guests,public.gifts to authenticated;
grant select on public.gifts to anon;
create policy own_access on public.wedding_admins for select to authenticated using(id=(select auth.uid()));
create policy guest_management on public.guests for all to authenticated
 using(exists(select 1 from public.wedding_admins where id=(select auth.uid())))
 with check(exists(select 1 from public.wedding_admins where id=(select auth.uid())));
create policy gift_management on public.gifts for all to authenticated
 using(exists(select 1 from public.wedding_admins where id=(select auth.uid())))
 with check(exists(select 1 from public.wedding_admins where id=(select auth.uid())));
create policy visible_gifts on public.gifts for select to anon,authenticated using(published);
commit;
