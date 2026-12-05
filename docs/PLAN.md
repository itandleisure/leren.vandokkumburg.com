# Plan: Familie Van Dokkumburg

## De opzet

| Adres | Wat | Repo |
|---|---|---|
| **familie.vandokkumburg.com** | Startpagina met centrale login en drie knoppen | nog aan te maken |
| gezin.vandokkumburg.com | Gezinsapp (boodschappen, taken, financiën…). Nu nog op gezin.fransvandokkumburg.com | bestaand |
| games.vandokkumburg.com | Spelletjes. Nu nog op games.fransvandokkumburg.com | bestaand |
| **leren.vandokkumburg.com** | Leren lezen en Spaans voor de kinderen | deze repo |

Elk onderdeel heeft een eigen repo. Een wijziging in Leren raakt Gezin en Games dus niet.

## Eén login, eigen accounts, rechten per app

Alle apps gebruiken dezelfde Supabase (project `gezinfamilievandokkumburg`) en dus dezelfde gebruikers.

- **Volwassenen** krijgen elk een eigen account (e-mail en wachtwoord) en loggen in op familie.vandokkumburg.com.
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

**Inloggen over de subdomeinen heen.** Alles komt onder `vandokkumburg.com`. Dan kan de login gedeeld worden via één cookie op `.vandokkumburg.com`: in elke app krijgt de Supabase-client een eigen `storage` die die cookie leest en schrijft. Je logt één keer in op familie.vandokkumburg.com en bent dan ook ingelogd op leren., games. en gezin. Kom je rechtstreeks op een app zonder login, dan stuurt die je naar familie.vandokkumburg.com om in te loggen en daarna terug.

Zolang Games en Gezin nog op `fransvandokkumburg.com` staan, delen die de login niet automatisch. Het advies is ze ook te verhuizen naar games. en gezin.vandokkumburg.com; de oude adressen kunnen dan doorsturen naar de nieuwe.

In Supabase moet bij *Authentication → URL Configuration* `https://*.vandokkumburg.com/**` als toegestane redirect staan.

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
2. ✅ **Klankenspel** voor de 4-jarige: plaatje zien, woord horen, beginletter aantikken.
3. ✅ **Vakken**: Nederlands, Spaans en Rekenen als losse blokjes. Spaans heeft een eerste spel (Woordjes).
3b. ✅ **Rekenen**: Tellen en Sommen, met uitleg in het Nederlands en Spaans.
4. ✅ **Supabase koppelen**: voortgang in schema `leren`, zodat die op elk apparaat hetzelfde is.
5. **Live zetten**: subdomein `leren` aanmaken voor vandokkumburg.com bij de hosting en de bestanden uploaden. Het is een statische site zonder build-stap.
