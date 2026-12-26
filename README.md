# Knapptokig!

Ett partyspel för 2–4 spelare med PlayStation Buzz-kontroller (USB). Varje spelare har en kontroll, och datorspelare kan fylla tomma platser. Det finns 18 minispel, och texten och rösten i spelet är på engelska.

## Spela

Ladda ner [`knapptokig.html`](knapptokig.html) och öppna filen i Chrome eller Edge på en dator. Allt ligger i den filen, så inget behöver installeras.

- **Connect Buzz controllers** ansluter kontrollerna. Webbläsaren frågar vilken enhet som ska användas.
- **Play with keyboard** startar utan kontroller.

En vanlig match består av Egg Heist, Bridge Battle, Log Ride, Sky Drop och Hot Bomb. Valet "8 games, all 18 kinds" tar med alla spel.

Om Windows visar kontrollerna som "Standard USB HUB" med kod 31 har enheten fått fel drivrutin. Byt till "USB-indataenhet" i Enhetshanteraren.

## Bygga

```
python3 build.py
```

Kommandot läser `src/` och `musik/` och skriver `knapptokig.html`. Det kräver bara Python 3.

| Plats | Innehåll |
| --- | --- |
| `src/index.html` | Sidan, matchen och de flesta minispelen |
| `src/games.js` | De fem spelen i en vanlig match |
| `src/core.js` | Musikspelare, demo, provrunda och påminnelser |
| `src/world.js` | All grafik, ritad på canvas |
| `src/music.js` | Musiken, skriven som kod |
| `src/data.js` | Frågor och andra texter |
| `src/figs.js`, `src/bilder.js` | Genererade bilder, ändra inte för hand |
| `bilder/` | Originalbilderna |
| `verktyg/` | Skript som gör om originalbilderna |

### Byta bilder

```
pip install pillow numpy scipy
python3 verktyg/figs.py      # figurerna, skriver src/figs.js
python3 verktyg/bilder.py    # föremål och bakgrunder, skriver src/bilder.js
python3 build.py
```

Bakgrunderna i `bilder/ej-inbyggda/` används inte i spelet än. De behöver flyttas till `bilder/` och kopplas till sina scener i `src/world.js`.

### Egen musik

Lägg ljudfiler i `musik/` och bygg om. `meny`, `smyg` och `snabb` (till exempel `meny.mp3`) ersätter kodmusiken i menyn, äggspelet respektive de snabba spelen. En fil kan också ha en låts eget namn: `bro`, `flod`, `fall`, `bomb`, `klura` eller `seger`.

## Testa

```
npm install
npx playwright install chromium
npm run build
npm test
```

Testerna styr spelet i en webbläsare med simulerade Buzz-kontroller. Fler finns i `test/`, med användning överst i filerna. Skärmbilder hamnar i `test/shots/`.

## Kontrollernas USB-protokoll

Vendor `054c`, product `0002` eller `1000`, via WebHID.

- **In:** 5 byte. Knapparna ligger i byte 2–4 med 5 bitar per kontroll, i ordningen röd, gul, grön, orange, blå.
- **Ut:** 7 byte, `[0, L1, L2, L3, L4, 0, 0]`. `0xFF` tänder lampan.

## Typsnitt

Press Start 2P och Jersey 10, båda under SIL Open Font License. Licenserna ligger i `src/fonts/`.
