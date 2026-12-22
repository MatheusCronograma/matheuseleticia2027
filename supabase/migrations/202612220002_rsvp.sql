begin;
alter table public.guests add column invite_code uuid not null default gen_random_uuid() unique;
create function public.wedding_rsvp(code uuid, answer text default null)
returns table(guest_name text, response text)
language plpgsql security definer set search_path = '' as $$
begin
  if answer is null then
    return query select g.name,g.status from public.guests g where g.invite_code=code;
  elsif answer in ('Confirmado','Recusado') then
    return query update public.guests g set status=answer where g.invite_code=code returning g.name,g.status;
  end if;
end;
$$;
revoke all on function public.wedding_rsvp(uuid,text) from public;
grant execute on function public.wedding_rsvp(uuid,text) to anon,authenticated;
commit;
