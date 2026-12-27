# Button Bonkers som spelkonsol på Radxa ROCK 4C+

Spelet är samma HTML-fil som på datorn. På Radxan visas den av en liten lokal tjänst i Chromium i helskärm. Inget behöver installeras utöver det som redan finns där: Chromium 120, Python 3.9, LightDM och Openbox. Spelmotor och operativsystem är oförändrade.

## Kommandon på Windows-datorn

Kör dem i katalogen med spelets källkod. Det behövs Python 3 och `ssh`, som följer med Windows.

| Kommando | Gör |
| --- | --- |
| `.\publicera --forhandsvisa` | Bygger och visar konsolläget på datorn |
| `.\publicera --installera` | Första gången: skickar spelet och installerar autostarten |
| `.\publicera` | Bygger, skickar, kontrollerar och aktiverar en ny version |
| `.\publicera --aterstall` | Går tillbaka till förra versionen |
| `.\publicera --lage` | Visar vad som kör |
| `.\publicera --matning` | Provar fyra grafikvägar på TV:n, cirka tio minuter |
| `.\publicera --logg` | Visar farten under riktigt spel |

Den vanliga filen `button-bonkers.html` går som förut att öppna direkt i Chrome eller Edge, med Buzz eller tangentbord.

## Första installationen

1. Kör `.\publicera --installera`. Ange Radxans adress och användare. De sparas i `radxa.local.json`, som inte följer med till GitHub. Lösenord sparas aldrig.
2. Skriv sudo-lösenordet när det efterfrågas.
3. Starta om Radxan. Spelet ska komma upp av sig självt.
4. Tryck gult på startmenyn och kontrollera varje knapp och lampa.
5. Kör `.\publicera --matning` och skriv in den snabbaste vägen som `GRAFIK=` i `~/.config/button-bonkers/installningar.env` på Radxan.

Installationen lägger till fyra filer och ändrar inga befintliga: sessionen i `/usr/local/bin`, dess post i `/usr/share/xsessions`, automatisk inloggning i `/etc/lightdm/lightdm.conf.d` och en udev-regel som bara gäller Buzz. Ta bort allt med `sudo bash ~/button-bonkers/aktuell/radxa/installera.sh --ta-bort`.

Automatisk inloggning betyder att den som sitter vid Radxan kommer in som den användaren utan lösenord.

## Styrning från soffan

- **Rött** på startmenyn startar, **gult** öppnar knapptestet.
- **Håll blått och gult** på samma kontroll i en och en halv sekund för menyn. Där går det att fortsätta eller gå till startmenyn.

## Uppdatering och återställning

En ny version packas upp bredvid den gamla. Kontrollsummor och tjänst provas innan den aktiveras. Sedan startas spelet om, även om någon spelar. Kommer startmenyn inte upp inom två minuter går Radxan själv tillbaka till förra versionen. Tre versioner sparas.

| Plats på Radxan | Innehåll |
| --- | --- |
| `~/button-bonkers/versioner/` | Versionerna. `aktuell` pekar på den som används |
| `~/.config/button-bonkers/installningar.env` | Upplösning, grafikväg och ljudutgång |
| `~/.local/share/button-bonkers/` | Sparade val, `session.log` och `matning.jsonl` |

## Så fungerar det

- `server.py` lyssnar bara på `127.0.0.1`. Den läser kontrollerna med evdev och skickar `{"player": 2, "button": "blue", "pressed": true}` till sidan. Lamporna tänds genom hidraw.
- Chromiums Gamepad API används inte, eftersom det på Linux i första hand bygger på joydev, som är avstängt i Radxans kärna.
- WebHID, tangentbordet och tjänsten går alla genom `input()` i `src/index.html`. Konsolläget finns i `src/konsol.js`.
- Duken är 960 × 540 och förstoras exakt två gånger till 1080p. Det är färre bildpunkter än vid 1280 × 720, där duken blir 1281 × 720.
- Figurer och föremål räknas fram under laddningen, inte mitt i spelet.
- En scen som inte håller ungefär 50 bilder/s ritas med halva takten. Knapparna läses ändå i full takt.

## Felsökning

- **Knapparna:** `python3 ~/button-bonkers/aktuell/radxa/server.py --lyssna` skriver ut varje tryck. Från SSH kan läsrätt saknas, eftersom rätten gäller den som är inloggad vid skärmen.
- **Inget ljud i TV:n:** sätt `LJUD=` till ett namn från `pactl list short sinks` eller `aplay -L`.
- **Ingen röst:** Chromium på Linux behöver `speech-dispatcher` och en röst, till exempel `espeak-ng`. Utan dem är rösten tyst, och all text syns ändå.
- **Spelet startar inte:** läs `~/.local/share/button-bonkers/session.log`.

## Testat

| Vad | Hur | Riktig Radxa |
| --- | --- | --- |
| Alla 20 knappar, fyra samtidiga, start, meny och ny omgång utan tangentbord | `test/konsol.js` i Chromium 120.0.6099.109 för x64, med simulerade evdev-händelser | Återstår |
| Publicering, automatisk återgång och återställning | Hela kedjan i Linux, med ssh och skärm ersatta av attrapper | Återstår |
| Hela matcher | `test/hel.js`, med simulerade spelare | Återstår |
| Bildfrekvens, ljud i TV:n, lampor, autostart | Inte testat | Återstår |
| `publicera.cmd` på Windows | Inte testat | |
