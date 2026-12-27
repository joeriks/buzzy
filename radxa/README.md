# Button Bonkers som spelkonsol på Radxa ROCK 4C+

Spelet är samma HTML-fil som på datorn. På Radxan visas den av en liten lokal tjänst i Chromium i helskärm. Inget behöver installeras utöver det som redan finns där: Chromium 120, Python 3.9, LightDM och Openbox. Inget kräver sudo. Spelmotor och operativsystem är oförändrade.

Spelet kan läggas in i en spelmeny som ZIP, eller publiceras för sig med `.\publicera`.

## Kommandon på Windows-datorn

Kör dem i katalogen med spelets källkod. Det behövs Python 3 och `ssh`, som följer med Windows.

| Kommando | Gör |
| --- | --- |
| `.\publicera --forhandsvisa` | Bygger och visar konsolläget på datorn |
| `.\publicera` | Bygger, skickar, kontrollerar och aktiverar en ny version |
| `.\publicera --zip` | Bygger ZIP-filen till spelmenyn |
| `.\publicera --starta` | Visar spelet på TV:n nu, ovanpå den vanliga kiosken |
| `.\publicera --stoppa` | Stänger spelet, så att kiosken syns igen |
| `.\publicera --aterstall` | Går tillbaka till förra versionen |
| `.\publicera --lage` | Visar vad som kör |
| `.\publicera --matning` | Provar fyra grafikvägar på TV:n, cirka tio minuter |
| `.\publicera --logg` | Visar farten under riktigt spel |

Den vanliga filen `button-bonkers.html` går som förut att öppna direkt i Chrome eller Edge, med Buzz eller tangentbord.

## Första installationen

1. Kör `.\publicera`. Ange Radxans adress och användaren `radxa`. De sparas i `radxa.local.json`, som inte följer med till GitHub. Lösenord sparas aldrig.
2. Kör `.\publicera --starta`. Spelet kommer upp på TV:n.
3. Tryck gult på startmenyn och kontrollera varje knapp och lampa.
4. Kör `.\publicera --matning` och skriv in den snabbaste vägen som `GRAFIK=` i `~/.config/button-bonkers/installningar.env` på Radxan.

Publiceringen lägger bara filer i hemkatalogen. Den befintliga kiosken (`~/kiosk/`, port 8000) lämnas orörd, och spelet startar inte av sig självt när Radxan slås på.

## ZIP till spelmenyn Soffspel

`.\publicera --zip` skriver `dist/button-bonkers-<version>.zip` efter menyns instruktion: `index.html`, `game.json` och omslaget i roten och resten i `assets/`. Kommandot stoppar om paketet bryter mot menyns gränser.

- **Höj `version` i `package.json`** före varje ny leverans. Titel, spelarantal och beskrivning står i `meny/game.json`.
- Omslaget `meny/cover.webp` görs om med `node verktyg/omslag.js`.
- Knappar och lampor går genom menyns `/__buzz/buzz.js`. `server.py` används inte.
- Menyn avslutar spelet när någon håller rött i två sekunder. Därför smyger man med **grönt** i Egg Heist i paketet. På datorn är det fortfarande rött.
- Grönt på startmenyn anropar `Buzz.home()`.
- Startar menyn Chromium utan `--autoplay-policy=no-user-gesture-required` kan ljudet vara tyst tills någon klickar.

## Styrning från soffan

- **Rött** på startmenyn startar, **gult** öppnar knapptestet. I spelmenyn avslutar **grönt**.
- **Håll blått och gult** på samma kontroll i en och en halv sekund för menyn. Där går det att fortsätta eller gå till startmenyn.

## Uppdatering och återställning

En ny version packas upp bredvid den gamla. Kontrollsummor och tjänst provas innan den aktiveras. Sedan startas spelet om, även om någon spelar. Kommer startmenyn inte upp inom två minuter går Radxan själv tillbaka till förra versionen. Tre versioner sparas.

| Plats på Radxan | Innehåll |
| --- | --- |
| `~/button-bonkers/versioner/` | Versionerna. `aktuell` pekar på den som används |
| `~/.config/button-bonkers/installningar.env` | Upplösning, grafikväg och ljudutgång |
| `~/.local/share/button-bonkers/` | Sparade val, `session.log` och `matning.jsonl` |

## Så fungerar det

- `server.py` lyssnar bara på `127.0.0.1`. Den läser kontrollerna med evdev och skickar `{"player": 2, "button": "blue", "pressed": true}` till sidan. Lamporna tänds genom hidraw. Enheterna hittas på USB-ID och är samma som `/dev/buzz-input` och `/dev/buzz-leds`. Åtkomsten kommer från den udev-regel som redan finns på Radxan. 
- Chromiums Gamepad API används inte, eftersom det på Linux i första hand bygger på joydev, som är avstängt i Radxans kärna.
- WebHID, tangentbordet och tjänsten går alla genom `input()` i `src/index.html`. Konsolläget finns i `src/konsol.js`.
- Duken är 960 × 540 och förstoras exakt två gånger till 1080p. Det är färre bildpunkter än vid 1280 × 720, där duken blir 1281 × 720.
- Figurer och föremål räknas fram under laddningen, inte mitt i spelet.
- En scen som inte håller ungefär 50 bilder/s ritas med halva takten. Knapparna läses ändå i full takt.

## Felsökning

- **Knapparna:** `python3 ~/button-bonkers/aktuell/radxa/server.py --lyssna` skriver ut varje tryck.
- **Inget ljud i TV:n:** sätt `LJUD=` till ett namn från `pactl list short sinks` eller `aplay -L`.
- **Ingen röst:** Chromium på Linux behöver `speech-dispatcher` och en röst, till exempel `espeak-ng`. Utan dem är rösten tyst, och all text syns ändå.
- **Spelet startar inte:** läs `~/.local/share/button-bonkers/session.log`.

## Testat

| Vad | Hur | Riktig Radxa |
| --- | --- | --- |
| Alla 20 knappar, fyra samtidiga, start, meny och ny omgång utan tangentbord | `test/konsol.js` i Chromium 120.0.6099.109 för x64, med simulerade evdev-händelser | Återstår |
| Publicering, automatisk återgång och återställning | Hela kedjan i Linux, med ssh och skärm ersatta av attrapper | Återstår |
| Hela matcher | `test/hel.js`, med simulerade spelare | Återstår |
| Knappkartan och lampornas format | Samma som i det fysiska provet på Radxan 2026-12-27, men provet gjordes utan spelet | Återstår med spelet |
| Bildfrekvens och ljud i TV:n | Inte testat | Återstår |
| ZIP-paketet: underkatalog, hel match med fyra spelare, omspel och avslut | `test/paket.js` i Chromium 120, med en efterliknad meny | Återstår |
| `publicera.cmd --forhandsvisa` på Windows | Bygget och startmenyn fungerar | |
