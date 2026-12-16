# Leren · Familie Van Dokkumburg

Spelenderwijs leren lezen en rekenen, in het Nederlands en het Spaans. Onderdeel van familie.vandokkumburg.com, naast Gezin en Games. Zie [docs/PLAN.md](docs/PLAN.md) voor het totaalplan.

## Opbouw

Inloggen via familie.vandokkumburg.com → vak kiezen (Nederlands, Spaans, Rekenen) → spel kiezen. Iedereen speelt met zijn eigen account, dus er is geen keuzescherm meer. Het stickerboek staat bij de vakken en telt alle sterren samen.

Een vak of spel toevoegen: zet een regel bij in de lijst `VAKKEN` bovenin `js/app.js` en schrijf de functie die het spel start. Een vak met `binnenkort: true` staat grijs in het menu.

## Wat zit erin

De niveaus volgen wat kinderen op school leren: Nederlands per groep, Spaans per curso. Zie [docs/LEERLIJN.md](docs/LEERLIJN.md) voor de hele leerlijn en de bronnen.

- **Nederlands → Lees het woord**: 9 niveaus van groep 3 (korte klanken) tot groep 6 (raadsels). Instaptoets, ⚡ flitslezen, 🔊 voorlezen na een fout
- **Nederlands → Klankenspel** (groep 1-2): woord horen ("kat … kat") en de beginletter kiezen
- **Nederlands → Letters overtrekken** en **Spaans → Letras** (`js/overtrekken.js`, uit Games): kies een letter uit het alfabet (NL A–Z, ES A–Z met Ñ) en trek hem met je vinger na. De letter staat licht in beeld, een groen bolletje met nummer wijst waar je begint en een pijltje welke kant op. Na afloop: "B van bal" / "B de bebé", een ster, en ⭐ bij die letter in het overzicht
- **Spaans → Mis primeras letras** (`js/infantil.js`): leerlijn voor de jongste (Infantil 4 años), met dezelfde stappenkaart als Aprende a leer. 15 stappen: A, E, I, O, U, de klinkers samen, je eigen naam, M, MAMÁ, P, PAPÁ, L, S, OSO/SOL en een eerste verhaaltje. Alles in hoofdletters en alles voorgelezen, geen microfoon. Per stap een paar korte spelletjes: de letter leren kennen ("A de abeja"), welk plaatje begint met deze klank, waar is de A, MA ME MI MO MU, klappen, woord lezen en plaatje kiezen (en andersom), je naam vinden en leggen, en de letter overtrekken. Ster per goed antwoord, 1 tot 3 sterren per stap, volgende stap gaat open als de vorige af is (ouders kunnen alles openen). Voortgang in `voortgang.infantil`
- **Spaans → Aprende a leer** (`js/leesroute.js`, data in `js/lectura.js`): stap voor stap Spaans leren lezen voor een kind dat nog niet leest (8 jaar, niet kinderachtig). 28 stappen in de volgorde van de Spaanse métodos silábicos (klinkers, m, p, l, s, t, n, d, f, r, rr, ca/co/cu, b, v, ñ, j, ga/go/gu, ll, ch, y, z, ce/ci, h, que/qui, gue/gui/ge/gi, k/x/w, pla/bla…, tra/bra…) en 2 langere verhalen. Elke stap: de nieuwe letter met zijn sílabas → sílaba horen en kiezen → woorden lezen (plaatje kiezen) of horen en kiezen → zinnen → een kort verhaal met waar/niet-waar-vragen. Elke stap gebruikt alleen letters die al geweest zijn; controleer dat na een wijziging met `node gereedschap/controleer-lectura.mjs`. Geen microfoon: 🔊 en op een woord tikken mag altijd, een ster alleen zonder hulp. Kaart met de stappen (volgende stap gaat open als de vorige af is; ouders kunnen alles openen), 🔁 Repaso met 10 vragen uit de stappen die klaar zijn. Voortgang in `voortgang.lectura`
- **Spaans → Leer la palabra**: 7 niveles van Infantil (ma-no) tot 4º (adivinanzas), zelfde opzet als Lees het woord
- **Spaans → Sílabas** (Infantil): woord horen en de beginlettergreep kiezen (ma, pa, ca…)
- **Spaans → MA ME MI MO MU** (Infantil): kies een letter (eerst A E I O U, dan M, P, L, S, T, N, D). De vijf lettergrepen staan in hoofdletters in beeld en worden eerst één voor één voorgelezen; daarna zegt het spel er één ("mi … mi") en tik je de goede tegel. Bij goed: "mo de mono" met plaatje. 10 vragen per letter, ⭐ bij de letter als hij af is. Lettergrepen en voorbeeldwoorden staan in `SILABARIO` in `js/klanken.js`
- **Spaans → Palmadas** (Infantil): plaatje zien, woord horen en per lettergreep op 👏 tikken (CA-SA = 2), dan ✔️ Listo. Goed: de lettergrepen verschijnen één voor één met een klap. Fout: het spel klapt het woord voor en je mag het nog eens. Woorden van 1 tot 4 lettergrepen uit de woordenbank
- **Spaans → Woordjes**: Spaans woord horen en het plaatje kiezen, daarna de Nederlandse vertaling
- **🇪🇸 Grote Spaanse woordenbank** (`js/es-woorden.js`): ca. 500 woorden met plaatje in 14 thema's (dieren, eten, huis, kleding, lichaam, natuur, vervoer, school, spel, mensen, plekken, vormen en kleuren, gevoelens). Leer la palabra niveau 1–4 wordt automatisch gevuld op lettergreepvorm (`leesNiveauES()`), niveau 5–7 kreeg 30+30+25 extra zinnen en raadsels, Woordjes gebruikt de hele bank en Sílabas alle woorden per eerste lettergreep (nu ook een derde niveau met 4 keuzes). De laatste 150 Spaanse woorden die een kind zag (over alle spellen heen, `leren.recentES.<kind>` in localStorage) komen niet terug zolang er nog nieuwe zijn
- **✂️ Hakken en plakken** bij Lees het woord, Leer la palabra en Woordjes: het woord valt uiteen in klanken (m-aa-n), klankgroepen (ap-pel) of sílabas (Eu-ro-pa), wordt voorgelezen en schuift weer aan elkaar. Spaanse lettergrepen worden automatisch bepaald (`js/hakken.js`)
- **Rekenen → Tellen** (groep 1-2 / Infantil): hoeveel zie je er? Tellen in beide talen
- **Rekenen → Tafels**: kies een tafel (0 t/m 10) en doe hem op volgorde (0×6, 1×6 … 10×6), telkens 3 keuzes. Naast de som groeit een plaatje: bij elke goede som komt er een rijtje bolletjes bij, zodat je de stapjes van +6 ziet. Naast elk rijtje staan de pogingen: een rood bolletje per fout antwoord en een groen voor het goede. Bij een fout zie je het volgende rijtje als stippellijn. Eén ster per som in één keer goed
- **Rekenen → Telraam** (`js/telraam.js`): een telraam met rijen van 10 kralen (5 rood, 5 wit). Tik op een kraal om hem (en de kralen ernaast) te schuiven; links tellen ze mee. Knoppen −10, −5, −1, +1, +5, +10 (+10 en −10 is een hele rij, +5 gaat vanzelf over de 10 heen) en leegmaken. Inzoomen op het telraam kan niet, zodat het blijft staan. *Vrij rekenen*: tot 20 of tot 100, het getal kun je verbergen, handig naast sommen van school. *Sommen leggen*: een plus- of minsom op het niveau van het kind; eerst het eerste getal leggen, dan erbij of eraf, en dan zelf aflezen hoeveel het is (het getal staat er niet bij). Ster als het aflezen in één keer goed is. Bij **Sommen** staat onder plus- en minsommen ook een knop 🧮 Telraam als hulp
- **Rekenen → Onder elkaar** (`js/cijferen.js`): cijferend aftrekken met lenen en cijferend optellen met onthouden, kolom voor kolom van rechts naar links (2, 3 of 4 cijfers, of een ✏️ eigen som van school). Kan het bovenste cijfer er niet af, dan tik je op het cijfer links ervan: daar komt een streep door, het wordt 1 minder en jouw cijfer krijgt een 1 ervoor (1 wordt 11). Een 0 links leent eerst zelf (wordt 10, dan 9). Bij optellen schrijf je bij 10 of meer het laatste cijfer op en tik je boven de volgende kolom om de 1 te onthouden. Cijfers typ je met de knoppen. 💡 legt de kolom uit; ster per som zonder fouten en zonder hulp
- **Rekenen → Klokkijken** (`js/klok.js`, overgenomen uit NestMundo): vier klokken, elk met 5 niveaus en rondes van 8 vragen. 🧸 *Hele uren* (3-5 jaar: klok kiezen, kleine wijzer zetten, ochtend/middag/avond/nacht), ✏️ *Uren en kwartieren* (6-7: half, kwart over en kwart voor), 📖 *Minuten en digitaal* (8-9: per 5 minuten, per minuut, digitale klok, "hoe laat is het over een kwartier?") en 🧭 *24 uur en tijdsduur* (10-12: 24-uursklok, hoe lang duurt het, rekenverhaaltjes). Vragen: lees de klok, kies de goede klok, of sleep zelf de wijzers (of ◀ ▶). Je kiest los welke taal je **leest** en welke je **hoort**: standaard Nederlands lezen en Spaans horen. Alles wordt voorgelezen, en elk antwoord heeft een 🔊 voor kinderen die nog niet lezen. Na elk antwoord staat de tijd er in beide talen ("Het is kwart over acht." / "Son las ocho y cuarto."). Ster per goed antwoord; 7 of 8 goed = volgende keer een niveau hoger, 3 of minder = een lager (`voortgang.klok`). De tijden op 5 minuten en de vragen zijn opgenomen stemmen (Daantje en Lydia); tijden per minuut leest de browser voor
- **Rekenen → Rekenrace** (uit Games): zo veel mogelijk sommen in 60 seconden, plus/min tot 20, tafels (per tafel 0 t/m 10 of alles door elkaar) of mix tot 100. Drie goed op rij = dubbele punten, record per soort, elke 5 punten een ster
- **Rekenen → Rekenmachine** (`js/rekenmachine.js`): een gewone, simpele rekenmachine met plus, min, keer en delen (:). Alleen hele getallen; delen dat niet uitkomt geeft een rest (7 : 2 = 3 rest 1), delen door 0 geeft een melding. Op een computer werkt ook het toetsenbord (cijfers, + - * x : /, Enter, Backspace, Esc). Geen sterren, het is gereedschap
- **Rekenen → Sommen**: 9 niveaus van plus tot 10 (groep 3 / 1º) tot deeltafels (groep 6 / 4º). Na elk antwoord uitleg in 🇳🇱 en 🇪🇸, voorgelezen in beide talen

**👪 Leerstof per kind** (alleen voor ouders, op het beginscherm): kies per kind en per vak (Nederlands, Spaans, Rekenen) **🐣 Beginner** (groep 1-2, Infantil), **🦖 Gevorderd** (groep 3 en hoger) of **Alles**. Een kind ziet dan alleen de spellen die daarbij horen (welk spel bij welke fase hoort staat in `js/catalogus.js`; een nieuw spel in `VAKKEN` moet daar ook bij). Per spel kun je daarna nog iets aan- of uitzetten, en bij spellen met niveaus (Lees het woord, Leer la palabra, Sommen) een laagste en hoogste niveau kiezen: het laagste niveau is ook het begin van de instaptoets, en het kind kan niet zelf lager of hoger kiezen. Onderaan per kind ook het **🏅 Stickerboek**: na hoeveel sterren een sticker (standaard 10) en na hoeveel stickers het boek vol is (standaard 16, maximaal 16). Hetzelfde scherm (`js/leerstof-beheer.js`) staat ook in Beheer op familie.vandokkumburg.com onder 📚 Leerstof, dat het vanaf `/leren/js/leerstof-beheer.js` laadt. Bewaard in Supabase (`leren.instellingen`, zie `supabase/instellingen.sql`): alleen een ouder kan het wijzigen, een kind leest alleen zijn eigen instelling (`js/instellingen.js`). Heeft een ouder nog niets gekozen, dan geldt de leeftijd van het profiel (onder 6: Beginner).

**📚 Leertijd** (rooster in Beheer op familie.vandokkumburg.com → 🎮 Speeltijd): per kind kan een ouder voor schooldagen en vrije dagen instellen hoeveel minuten er eerst geleerd moet worden voordat de gewone speeltijd vrijkomt. Leren telt elke seconde dat het scherm aan is en het kind de laatste 30 seconden iets heeft aangetikt (`telLeertijd()` in `js/app.js`, via `speeltijd.leer(sec)`), toont op het beginscherm hoeveel leertijd er nog is en geeft een seintje als het klaar is.

**🔊 Eerst uitpraten** (versie 66): bij de Spaanse oefeningen (Infantil, leesroute, lettergrepen) gaat de volgende vraag pas verder als het woord helemaal is voorgelezen (`wachtOpStem()` in `js/spraak.js`).

**🎨 Uiterlijk** (versie 65): de vakken en spellen zijn kleurrijke tegels met een getekend icoon in een wit rondje, in dezelfde stijl als familie.vandokkumburg.com. Iconen en kleuren staan in `js/iconen.js` (nieuw spel: teken daar een icoon met de id van het spel; zonder tekening blijft de emoji staan). Knoppen zoals Volgorde aanpassen en Niveau kiezen zijn witte pillen met een klein icoon (`.link` in `css/stijl.css`).

**✏️ Volgorde aanpassen** (alleen voor ouders, onder de blokjes op het beginscherm en in elk vak): blokjes verslepen of met ◀ ▶ verschuiven. De volgorde wordt per apparaat bewaard (`leren.volgorde` in localStorage); nieuwe blokjes komen achteraan.

Elk niveau gaat pas omhoog na 15 vragen met 13 in één keer goed, en een stapje terug bij 4 fout van de laatste 6. Ouders kunnen per spel via **⚙️ Niveau kiezen** zelf een niveau aanzetten. Sterren uit alle spellen tellen samen voor het stickerboek.

Woorden en zinnen staan in `js/woorden.js`, klanken en sílabas in `js/klanken.js`, sommen in `js/rekenen.js`.

## Menselijke stemmen (ElevenLabs)

Woorden, letters, zinnen en uitleg worden voorgelezen met een opgenomen menselijke stem uit `geluid/`. Elke tekst wordt één keer omgezet naar een mp3, dus luisteren kost niets. Staat een tekst er (nog) niet bij, dan leest de browser hem zelf voor zoals vroeger.

- `gereedschap/teksten.mjs` verzamelt alle voorleesteksten uit de woordenlijsten, belangrijkste eerst (woorden, letters, lettergrepen, tafels, zinnen, uitleg bij sommen). De sommen tot 100 (niveau 5 en 7) zijn duizenden verschillende zinnen; die leest de browser voor.
- `gereedschap/maak-stemmen.mjs` maakt de ontbrekende mp3's en houdt `geluid/lijst.json` bij. Stemmen: Daantje (Nederlands) en Lydia (Spaans uit Spanje) uit de ElevenLabs-bibliotheek, met het model Eleven v4, gekozen na een luistertest in december 2026.
- De workflow **Stemmen maken** draait vanzelf als de woordenlijsten veranderen, en elke maandag om af te maken wat vorige keer niet meer in het maandtegoed paste. Alles samen is ongeveer 55.000 tekens; het Creator-abonnement geeft ruim 130.000 per maand, dus alles past in één keer.

Eenmalig instellen:
1. ElevenLabs → **Developers → API Keys** → *Create API key*. Geef hem toegang tot *Text to Speech* en *Voices* (lezen en schrijven) en *User* (lezen). Kopieer de sleutel.
2. GitHub → deze repo → **Settings → Secrets and variables → Actions → New repository secret**. Naam `ELEVENLABS_API_KEY`, waarde: de sleutel.
3. GitHub → **Actions → Stemmen maken → Run workflow**. Na een paar minuten staan de stemmen live.

Andere stem? Kies er een in de ElevenLabs Voice Library, kopieer de voice ID en zet hem bij **Settings → Secrets and variables → Actions → Variables** als `ELEVENLABS_STEM_NL` of `ELEVENLABS_STEM_ES`. Bij de volgende ronde wordt alles opnieuw gemaakt met die stem (dat kost weer tegoed).

Ander model? Zet bij **Variables** `ELEVENLABS_MODEL` (standaard `eleven_v4`). Bij een wissel van stem of model wordt alles stap voor stap opnieuw gemaakt (ongeveer 54.000 tekens, dus verdeeld over twee maandtegoeden). Tot een tekst aan de beurt is, blijft de oude opname gewoon spelen.

## Voortgang centraal

De voortgang (sterren, stickers, niveaus, Aprende a leer, Mis primeras letras, letters) staat op het apparaat én in Supabase (`leren.voortgang`, één rij per account, zie `supabase/voortgang.sql`). `js/sync.js` haalt bij inloggen en bij terugkomen in de app de serverstand op en voegt die samen met het apparaat (wat alleen kan groeien, zoals sterren en klare stappen, gaat nooit verloren), en slaat elke wijziging na 3 seconden op. Zonder internet werkt alles op het apparaat en gaat het later mee. Ouders zien op het beginscherm **📊 Voortgang van de kinderen**.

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

## Live zetten (familie)
`sw.js` is een service worker zonder cache: elk bestand wordt bij de server nagevraagd, dus een nieuwe versie staat meteen op de tablet (geen 10 minuten browsercache).

Hoog bij elke wijziging `VERSIE` bovenin `js/app.js` met 1 op; het nummer staat onderaan het beginscherm, zodat je ziet of je de nieuwste versie hebt. Ook op het inlogscherm staat het nummer met de knop "Zoek naar updates"; herladen gaat via `?v=<nummer>` zodat de iPhone geen oude pagina pakt. Het nummer staat ook op de tegel Leren op familie.vandokkumburg.com.

Een push hier stuurt via `.github/workflows/familie.yml` een seintje naar de familie-repo, die de site meteen opnieuw samenstelt (secret `FAMILIE_TOKEN`).
