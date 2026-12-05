-- Leren: voortgang centraal bewaren (sterren, stickers, niveaus, Aprende a leer …),
-- zodat elk apparaat dezelfde stand heeft. Eén rij per account, de hele voortgang als jsonb.
-- Toegang alleen via de functies hieronder (in public, zodat schema leren niet in de API hoeft).
-- Mag vaker gedraaid worden.

create table if not exists leren.voortgang (
  user_id    uuid primary key references auth.users on delete cascade,
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 500000),
  bijgewerkt timestamptz not null default now()
);
alter table leren.voortgang enable row level security;
revoke all on leren.voortgang from anon, authenticated;

-- Mijn eigen voortgang: { data, bijgewerkt } of null als er nog niets is.
create or replace function public.leren_voortgang()
returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('data', v.data, 'bijgewerkt', v.bijgewerkt)
  from leren.voortgang v
  where v.user_id = (select auth.uid()) and (select public.mag_app('leren'))
$$;

-- Mijn voortgang opslaan (hele stand). Geeft het tijdstip terug.
create or replace function public.leren_voortgang_bewaar(p_data jsonb)
returns timestamptz language plpgsql security definer set search_path='' as $$
declare t timestamptz := now();
begin
  if (select auth.uid()) is null or not public.mag_app('leren') then
    raise exception 'Geen toegang tot Leren' using errcode = '42501';
  end if;
  if jsonb_typeof(p_data) <> 'object' then raise exception 'Voortgang moet een object zijn'; end if;
  insert into leren.voortgang (user_id, data, bijgewerkt) values ((select auth.uid()), p_data, t)
  on conflict (user_id) do update set data = excluded.data, bijgewerkt = excluded.bijgewerkt;
  return t;
end $$;

-- Voor ouders: de voortgang van iedereen met een profiel.
create or replace function public.leren_voortgang_overzicht()
returns table(user_id uuid, naam text, rol text, data jsonb, bijgewerkt timestamptz)
language plpgsql stable security definer set search_path='' as $$
begin
  if not toegang.is_ouder() then raise exception 'Alleen een ouder mag dit zien' using errcode = '42501'; end if;
  return query
    select p.user_id, p.naam, p.rol, v.data, v.bijgewerkt
    from toegang.profielen p left join leren.voortgang v on v.user_id = p.user_id
    order by p.rol, p.naam;
end $$;

revoke all on function public.leren_voortgang(), public.leren_voortgang_bewaar(jsonb), public.leren_voortgang_overzicht() from public, anon;
grant execute on function public.leren_voortgang(), public.leren_voortgang_bewaar(jsonb), public.leren_voortgang_overzicht() to authenticated;
