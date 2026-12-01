# Leren · Familie Van Dokkumburg

Spelenderwijs leren lezen (en straks Spaans) voor de kinderen. Onderdeel van familie.fransvandokkumburg.com, naast Gezin en Games. Zie [docs/PLAN.md](docs/PLAN.md) voor het totaalplan.

## Wat zit erin

- **Wie speelt er?**: kindprofielen met naam, leeftijd en avatar
- **Lees het woord**: lees een woord of zin en tik het juiste plaatje aan
  - instaptoets die het startniveau bepaalt
  - 4 niveaus; het spel gaat vanzelf omhoog (9 van 10 goed) of omlaag (4 van 6 fout)
  - ⚡ flitslezen: het woord verdwijnt na even
  - 🔊 voorlezen na een fout antwoord
  - sterren, en elke 10 sterren een sticker in het stickerboek

## Lokaal draaien

Gewone HTML, CSS en JavaScript, zonder build-stap. Omdat de scripts modules zijn, moet je het via een webserver openen (niet door dubbelklikken):

```
python -m http.server 8000
```

Open daarna http://localhost:8000.

## Live zetten

Upload `index.html`, `css/` en `js/` naar de map van het subdomein `leren` bij de hosting.

## Woorden toevoegen

In `js/woorden.js`: elk woord heeft een Nederlandse tekst, een plaatje (emoji) en alvast een Spaanse vertaling.
