# Leren · Familie Van Dokkumburg

Spelenderwijs leren lezen (en straks Spaans) voor de kinderen. Onderdeel van familie.vandokkumburg.com, naast Gezin en Games. Zie [docs/PLAN.md](docs/PLAN.md) voor het totaalplan.

## Wat zit erin

- **Wie speelt er?**: kindprofielen met naam, leeftijd en avatar
- **Lees het woord**: lees een woord of zin en tik het juiste plaatje aan
  - instaptoets die het startniveau bepaalt
  - 4 niveaus; het spel gaat vanzelf omhoog (9 van 10 goed) of omlaag (4 van 6 fout)
  - ⚡ flitslezen: het woord verdwijnt na even
  - 🔊 voorlezen na een fout antwoord
  - sterren, en elke 10 sterren een sticker in het stickerboek
- **Klankenspel** (voor kinderen die nog niet lezen): een plaatje, het woord wordt voorgelezen, en het kind tikt de beginletter aan
  - niveau 1: twee keuzes uit makkelijke letters (m, s, v, r, a, o, k, h)
  - niveau 2: drie keuzes uit alle letters, na 8 van 10 goed
  - woorden toevoegen in `js/klanken.js`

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
