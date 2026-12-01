# Plan: Familie Van Dokkumburg

## De opzet

| Adres | Wat | Repo |
|---|---|---|
| **familie.fransvandokkumburg.com** | Startpagina met centrale login en drie knoppen | nog aan te maken |
| gezin.fransvandokkumburg.com | Gezinsapp (boodschappen, taken, financiën…) | bestaand |
| games.fransvandokkumburg.com | Spelletjes | bestaand |
| leren.fransvandokkumburg.com | Leren lezen en Spaans voor de kinderen | deze repo |

Elk onderdeel heeft een eigen repo. Een wijziging in Leren raakt Gezin en Games dus niet.

## Eén login, eigen accounts, rechten per app

Alle apps gebruiken dezelfde Supabase (project `gezinfamilievandokkumburg`) en dus dezelfde gebruikers.

- **Volwassenen** krijgen elk een eigen account (e-mail en wachtwoord) en loggen in op familie.fransvandokkumburg.com.
- **Kinderen** krijgen geen eigen account met e-mail. Ze zijn een *kindprofiel* onder het gezin. Op het apparaat kies je "Wie speelt er?". Dat is voor een 4- en 9-jarige veel makkelijker dan inloggen.
- **Rechten** staan in één tabel:

```sql
-- gedeeld, in schema public
create table public.app_rechten (
  user_id uuid references auth.users on delete cascade,
  app     text check (app in ('gezin','games','leren')),
  rol     text check (rol in ('beheerder','lid','kijker')),
  primary key (user_id, app)
);

create function public.heeft_toegang(p_app text, p_rol text default null)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.app_rechten
    where user_id = auth.uid() and app = p_app
      and (p_rol is null or rol = p_rol)
  );
$$;
```

Elke tabel in een app-schema krijgt dan een RLS-regel zoals `using (public.heeft_toegang('leren'))`.

**Inloggen over subdomeinen heen.** Supabase bewaart de login standaard per subdomein. Als je op familie. inlogt, ben je dan op leren. nog niet ingelogd. Oplossing: in alle apps de Supabase-client een cookie laten gebruiken op `.fransvandokkumburg.com` (een eigen `storage` in `createClient`). Dan geldt één login voor alle subdomeinen.

## Scheiding in de database

Huidige stand:
- `public`: alle tabellen van Gezin (shopping_items, fin_*, tasks, …)
- `games`: players, scores
- `edu`: alphabets, word_levels (eerdere opzet voor de letters)

Doel:
- `public`: alleen gedeelde zaken (app_rechten, gezinsleden en kindprofielen)
- `gezin`: de tabellen van Gezin, *later* verhuisd, want die app draait al
- `games`: zoals nu
- `leren`: voortgang, sterren en stickers per kind (vervangt `edu`)

Schema's `games` en `leren` moeten in Supabase bij *API → Exposed schemas* staan, anders kan de app er niet bij.

## Leren: stappen

1. ✅ **Lees het woord** (deze versie): kind kiezen, instaptoets, 4 niveaus (korte woorden → medeklinkers samen → lange woorden → zinnetjes), flitslezen, sterren en stickers. Voortgang wordt nog op het apparaat bewaard.
2. **Klankenspel** voor de 4-jarige: klank horen, letter of plaatje aantikken.
3. **Spaans**: de woordenlijst heeft al Spaanse vertalingen, zodat er plaatje + woord + uitspraak kan komen.
4. **Supabase koppelen**: voortgang in schema `leren`, zodat die op elk apparaat hetzelfde is.
5. **Live zetten**: subdomein `leren` aanmaken bij Zxcs (DirectAdmin → Subdomeinen) en de bestanden uploaden. Het is een statische site zonder build-stap.
