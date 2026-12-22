begin;
create table public.wedding_payments (
 id uuid primary key,
 gift_id uuid not null references public.gifts(id) on delete restrict,
 amount integer not null check(amount between 100 and 999999999),
 mp_id text unique,
 state text not null default 'pending',
 updated_mp timestamptz,
 created_at timestamptz not null default now()
);
alter table public.wedding_payments enable row level security;
revoke all on public.wedding_payments from public,anon,authenticated;
grant select,insert,update on public.wedding_payments to service_role;
create index wedding_totals on public.wedding_payments(gift_id) where state='approved';
create function public.wedding_totals() returns table(gift_id uuid, cents bigint)
language sql stable security definer set search_path='' as $$
 select p.gift_id,sum(p.amount) from public.wedding_payments p join public.gifts g on g.id=p.gift_id
 where g.published and p.state='approved' group by p.gift_id;
$$;
revoke all on function public.wedding_totals() from public;
grant execute on function public.wedding_totals() to anon,authenticated;
commit;
