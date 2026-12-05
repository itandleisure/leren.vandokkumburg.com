-- Leren: leerstof per kind. Een ouder kiest per kind of het een jong kind is (groep 1-2, Infantil)
-- of een groot kind (groep 3 en hoger), welke spellen het kind ziet en tussen welke niveaus
-- het mag spelen. Alleen een ouder mag dit wijzigen; een kind kan alleen zijn eigen instelling lezen.
-- Mag vaker gedraaid worden.
--
-- data: { "fase": "jong" | "groot" | null,                 -- voor alle vakken
--         "fases": { "nl" | "es" | "reken": "jong" | "groot" },  -- per vak, gaat voor "fase"
--         "spellen": { "<spel-id>": true | false },          -- afwijkingen van de fase
--         "niveaus": { "<spel-id>": { "min": 3, "max": 6 } } } -- alleen voor spellen met niveaus

create table if not exists leren.instellingen (
  user_id    uuid primary key references auth.users on delete cascade,
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 50000),
  bijgewerkt timestamptz not null default now()
);
alter table leren.instellingen enable row level security;
revoke all on leren.instellingen from anon, authenticated;

-- Mijn eigen instelling (of null als een ouder nog niets heeft gekozen).
create or replace function public.leren_instelling()
returns jsonb language sql stable security definer set search_path='' as $$
  select i.data from leren.instellingen i
  where i.user_id = (select auth.uid()) and (select public.mag_app('leren'))
$$;

-- Voor ouders: de instellingen van iedereen met een profiel.
create or replace function public.leren_instellingen_overzicht()
returns table(user_id uuid, naam text, rol text, data jsonb)
language plpgsql stable security definer set search_path='' as $$
begin
  if not toegang.is_ouder() then raise exception 'Alleen een ouder mag dit zien' using errcode = '42501'; end if;
  return query
    select p.user_id, p.naam, p.rol, i.data
    from toegang.profielen p left join leren.instellingen i on i.user_id = p.user_id
    order by p.rol, p.naam;
end $$;

-- Voor ouders: de instelling van één kind opslaan.
create or replace function public.leren_instelling_zet(p_user uuid, p_data jsonb)
returns timestamptz language plpgsql security definer set search_path='' as $$
declare t timestamptz := now();
begin
  if not toegang.is_ouder() then raise exception 'Alleen een ouder mag dit instellen' using errcode = '42501'; end if;
  if jsonb_typeof(p_data) <> 'object' then raise exception 'Instelling moet een object zijn'; end if;
  insert into leren.instellingen (user_id, data, bijgewerkt) values (p_user, p_data, t)
  on conflict (user_id) do update set data = excluded.data, bijgewerkt = excluded.bijgewerkt;
  return t;
end $$;

revoke all on function public.leren_instelling(), public.leren_instellingen_overzicht(), public.leren_instelling_zet(uuid, jsonb) from public, anon;
grant execute on function public.leren_instelling(), public.leren_instellingen_overzicht(), public.leren_instelling_zet(uuid, jsonb) to authenticated;

-- Startstand: Sven is een groot kind, Zoë een jong kind (alleen als er nog niets is ingesteld).
insert into leren.instellingen (user_id, data)
select p.user_id, jsonb_build_object('fase', case when p.naam = 'Sven' then 'groot' else 'jong' end)
from toegang.profielen p
where p.rol = 'kind' and p.naam in ('Sven', 'Zoë')
on conflict (user_id) do nothing;
