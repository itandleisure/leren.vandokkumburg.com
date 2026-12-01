# Leren · Familie Van Dokkumburg

Spelenderwijs leren lezen (en straks Spaans) voor de kinderen. Onderdeel van familie.vandokkumburg.com, naast Gezin en Games. Zie [docs/PLAN.md](docs/PLAN.md) voor het totaalplan.

## Opbouw

Wie speelt er? → vak kiezen (Nederlands, Spaans, Rekenen) → spel kiezen. Het stickerboek staat bij de vakken en telt alle sterren samen.

Een vak of spel toevoegen: zet een regel bij in de lijst `VAKKEN` bovenin `js/app.js` en schrijf de functie die het spel start. Een vak met `binnenkort: true` staat grijs in het menu.

## Wat zit erin

- **Wie speelt er?**: kindprofielen met naam, leeftijd en avatar
- **Nederlands → Lees het woord**: lees een woord of zin en tik het juiste plaatje aan
  - instaptoets die het startniveau bepaalt
  - 4 niveaus; het spel gaat vanzelf omhoog (9 van 10 goed) of omlaag (4 van 6 fout)
  - ⚡ flitslezen: het woord verdwijnt na even
  - 🔊 voorlezen na een fout antwoord
  - sterren, en elke 10 sterren een sticker in het stickerboek
- **Nederlands → Klankenspel** (voor kinderen die nog niet lezen): een plaatje, het woord wordt voorgelezen, en het kind tikt de beginletter aan
  - niveau 1: twee keuzes uit makkelijke letters (m, s, v, r, a, o, k, h)
  - niveau 2: drie keuzes uit alle letters, na 8 van 10 goed
  - woorden toevoegen in `js/klanken.js`
- **Spaans → Woordjes**: het Spaanse woord staat in beeld en wordt voorgelezen, het kind kiest het plaatje en ziet daarna de Nederlandse vertaling
- **Rekenen → Tellen** (voor de kleintjes): hoeveel appels, sterren… zie je? Daarna tellen in het Nederlands en Spaans
- **Rekenen → Sommen**: 5 niveaus (plus tot 10, min tot 10, plus en min tot 20, keersommen, deelsommen) die vanzelf meegroeien. Na elk antwoord een korte uitleg in 🇳🇱 en 🇪🇸 met bolletjes als plaatje; ❓ Hulp toont de bolletjes vooraf. Logica in `js/rekenen.js`

## Lokaal draaien

Gewone HTML, CSS en JavaScript, zonder build-stap. Omdat de scripts modules zijn, moet je het via een webserver openen (niet door dubbelklikken):

```
python -m http.server 8000
```

Open daarna http://localhost:8000.

## Live zetten

De site draait op GitHub Pages: elke push naar `main` staat binnen een paar minuten live op https://leren.vandokkumburg.com.

Eenmalig ingesteld:
- GitHub → Settings → Pages: *Deploy from a branch*, `main`, map `/ (root)`, custom domain `leren.vandokkumburg.com`, *Enforce HTTPS* aan.
- DNS bij Zxcs: CNAME-record `leren` → `itandleisure.github.io.`

## Woorden toevoegen

In `js/woorden.js`: elk woord heeft een Nederlandse tekst, een plaatje (emoji) en alvast een Spaanse vertaling.

## Live zetten
Een push hier stuurt via `.github/workflows/familie.yml` een seintje naar de familie-repo, die de site meteen opnieuw samenstelt (secret `FAMILIE_TOKEN`).
