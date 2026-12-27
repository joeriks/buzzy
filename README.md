# Button Bonkers!

Ett partyspel för 2–4 spelare med PlayStation Buzz-kontroller (USB). Varje spelare har en kontroll, och datorspelare kan fylla tomma platser. Det finns 18 minispel, och texten och rösten i spelet är på engelska.

## Spela

Ladda ner [`button-bonkers.html`](button-bonkers.html) och öppna filen i Chrome eller Edge på en dator. Allt ligger i den filen, så inget behöver installeras.

- **Connect Buzz controllers** ansluter kontrollerna. Webbläsaren frågar vilken enhet som ska användas.
- **Play with keyboard** startar utan kontroller. Raden längst ner visar varje spelares tangenter i knapparnas färger.

| Spelare | Röd | Blå | Orange | Grön | Gul |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 3 | 4 | 5 |
| 2 | Q | W | E | R | T |
| 3 | A | S | D | F | G |
| 4 | Z | X | C | V | B |

**Esc** öppnar menyn under en match, där det går att fortsätta eller gå till startmenyn. I lobbyn går Esc direkt till startmenyn.

I en vanlig match väljer den som ligger sist mellan fyra spel, hämtade från favoriterna (Egg Heist, Bridge Battle, Log Ride, Sky Drop och Hot Bomb) och sex andra. Valet "8 games, all kinds" tar med alla 18.

Datorspelarna har fyra nivåer: Easy, Normal, Hard och Expert. Nivån ändras med gul knapp i lobbyn eller med blå i pausmenyn. I pausmenyn går det också att sänka eller stänga av musiken.

Om Windows visar kontrollerna som "Standard USB HUB" med kod 31 har enheten fått fel drivrutin. Byt till "USB-indataenhet" i Enhetshanteraren.

## Spelkonsol på Radxa

Spelet kan köras i helskärm på en Radxa ROCK 4C+ vid TV:n och uppdateras från Windows med `.\publicera`. `.\publicera --zip` gör ett paket till en spelmeny. Se [`radxa/README.md`](radxa/README.md).

## Bygga

```
python3 build.py
```

Kommandot läser `src/` och `musik/` och skriver `button-bonkers.html`. Det kräver bara Python 3.

| Plats | Innehåll |
| --- | --- |
| `src/index.html` | Sidan, matchen och de flesta minispelen |
| `src/games.js` | De fem favoritspelen |
| `src/core.js` | Musikspelare, demo, provrunda och påminnelser |
| `src/juice.js` | Ljudeffekter, figurernas läten, slowmotion och reaktioner |
| `src/konsol.js` | Konsolläget: tjänstens knappar, takt, mätning och knapptest |
| `src/world.js` | All grafik, ritad på canvas, även rubrikerna |
| `musik/` | Låtarna, var de går runt och deras licens |
| `src/data.js` | Frågor och andra texter |
| `src/figs.js`, `src/bilder.js`, `src/miniatyrer.js` | Genererade bilder, ändra inte för hand |
| `bilder/` | Originalbilderna |
| `bildinstruktion/` | Beställning på springbilder till en bildgenerator, med posguide |
| `verktyg/` | Skript som gör om originalbilderna |

### Byta bilder

```
pip install pillow numpy scipy
python3 verktyg/figs.py      # figurerna, skriver src/figs.js
python3 verktyg/bilder.py    # föremål och bakgrunder, skriver src/bilder.js
python3 build.py
```

`spring_<figur>` är springsteget i sex rutor (3 x 2). Rutorna är isättning, tyngd och språng för det ena benet och sedan samma sak för det andra. Saknas arket används den enda springbilden på figurens posark. Strutsens steg är byggda av hennes andra bilder med `verktyg/struts_steg.py` (kräver också opencv-python); lägg en egen `spring_struts.jpg` i `bilder/` så används den i stället.

Bilderna i spelvalet är fotograferade ur själva spelet. Gör om dem när en scen har ändrats, och bygg sedan en gång till:

```
node verktyg/miniatyrer.js             # alla, eller till exempel egg,bridge
python3 build.py
```

### Musik

Musiken är åtta färdiga låtar från FreePD av Kevin MacLeod och Bryan Teoh, fria enligt CC0. Titlar, kompositörer och källor står i `musik/LICENS.md`.

Byt en låt genom att lägga en egen fil i `musik/` med samma namn (`mp3`, `ogg`, `wav` eller `m4a`), ta bort raden för den gamla i `musik/slingor.json` och bygga om. Namnen är `meny`, `smyg`, `bro`, `flod`, `fall`, `bomb`, `klura` och `seger`. En egen `meny` används också till `klura` och `seger`, och en fil som heter `snabb` används till alla fyra snabba spel. Tystnad i början och slutet klipps bort av sig själv.

## Testa

```
npm install
npx playwright install chromium
npm run build
npm test
```

Testerna styr spelet i en webbläsare med simulerade Buzz-kontroller. Fler finns i `test/`, med användning överst i filerna: `hel.js` spelar hela matcher, `niva.js` mäter hur svåra datorspelarna är, `konsol.js` provar konsolläget (Linux), `paket.js` provar ZIP-filen till spelmenyn, `mangd.js` mäter speltider och `ljud.js` mäter ljudnivåer. Skärmbilder hamnar i `test/shots/`.

## Kontrollernas USB-protokoll

Vendor `054c`, product `0002` eller `1000`, via WebHID.

- **In:** 5 byte. Knapparna ligger i byte 2–4 med 5 bitar per kontroll, i ordningen röd, gul, grön, orange, blå.
- **Ut:** 7 byte, `[0, L1, L2, L3, L4, 0, 0]`. `0xFF` tänder lampan.

## Typsnitt

Jersey 10, under SIL Open Font License. Licensen ligger i `src/fonts/`.
