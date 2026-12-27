#!/usr/bin/env python3
"""Gör dist/button-bonkers-<version>.zip till spelmenyn Soffspel på Radxan. Kör: publicera --zip

Paketet följer menyns instruktion: index.html, game.json och omslaget i roten och resten i assets/.
Titel, spelarantal och beskrivning står i meny/game.json. Versionen hämtas från package.json och ska höjas
inför varje ny leverans.
"""
import json
import re
import zipfile

import build

ROT = build.ROT
MAX_FIL, MAX_ALLT, MAX_ANTAL = 8 << 20, 32 << 20, 256


def filer():
    delar = build.delar(paket=True)
    mall = build.text('index.html')
    ut = {'assets/jersey.woff2': (build.SRC / 'fonts/j10.woff2').read_bytes(),
          'assets/OFL-jersey-10.txt': (build.SRC / 'fonts/OFL-jersey-10.txt').read_bytes()}
    for f in (ROT / 'musik').iterdir():
        if f.suffix.lower() in build.LJUD:
            ut['assets/' + f.name] = f.read_bytes()

    css = re.search(r'<style>(.*?)</style>', mall, re.S)
    ut['assets/style.css'] = build.fyll(re.sub(r'url\(data:font[^)]*\)', 'url(./jersey.woff2)', css[1]), delar).encode()
    mall = mall.replace(css[0], '<link rel="stylesheet" href="./assets/style.css">')

    namn = iter(['figurer.js', 'bilder.js', 'varld.js', 'musik.js', 'spel.js'])

    def flytta(m):
        n = next(namn)
        ut['assets/' + n] = build.fyll(m[1], delar).encode()
        return f'<script src="./assets/{n}"></script>'
    # Figurerna växer med varje ny animation och får en egen fil, så att ingen fil når menyns gräns
    mall = mall.replace('%%FIGS%%', '%%FIGURER%%</script><script>%%BILDER%%')
    delar['FIGURER'], delar['BILDER'] = build.text('figs.js'), build.text('bilder.js') + build.text('miniatyrer.js')
    mall = re.sub(r'<script>(.*?)</script>', flytta, mall, flags=re.S)
    # Konsolens klient ska laddas före spelet. Det är den enda absoluta sökvägen.
    forst = '<script>window.KONSOL=true</script>\n<script src="/__buzz/buzz.js"></script>\n<script src="./assets/figurer.js">'
    ut['index.html'] = mall.replace('<script src="./assets/figurer.js">', forst, 1).encode()
    return ut


def granska(info, ut):
    fel = []
    if not re.fullmatch(r'[a-z][a-z0-9-]{0,47}', info['id']) or info['id'] in ('quiz', 'rush', 'memory'):
        fel.append('ogiltigt id')
    if not re.fullmatch(r'\d+\.\d+\.\d+', info['version']):
        fel.append('ogiltig version')
    if len(info['title']) > 32 or len(info['description']) > 200:
        fel.append('för lång titel eller beskrivning')
    if not 1 <= info['minPlayers'] <= info['maxPlayers'] <= 4:
        fel.append('ogiltigt spelarantal')
    if info['cover'] not in ut:
        fel.append('omslaget saknas')
    fel += [f'{n} är större än 8 MiB' for n, d in ut.items() if len(d) > MAX_FIL]
    if sum(map(len, ut.values())) > MAX_ALLT or len(ut) > MAX_ANTAL:
        fel.append('paketet är för stort')
    fel += [f'%%-markör kvar i {n}' for n, d in ut.items() if n.endswith(('.html', '.js', '.css')) and re.search(rb'%%[A-Z0-9]+%%', d)]
    if fel:
        raise SystemExit('Paketet följer inte menyns regler: ' + ', '.join(fel))


def zippa():
    info = json.loads((ROT / 'meny/game.json').read_text(encoding='utf-8'))
    info['version'] = json.loads((ROT / 'package.json').read_text(encoding='utf-8'))['version']
    ut = filer()
    ut[info['cover']] = (ROT / 'meny' / info['cover']).read_bytes()
    ut['game.json'] = (json.dumps(info, indent=2, ensure_ascii=False) + '\n').encode()
    granska(info, ut)
    zipfil = ROT / f'dist/{info["id"]}-{info["version"]}.zip'
    zipfil.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(zipfil, 'w', zipfile.ZIP_DEFLATED) as z:
        for namn in sorted(ut):
            z.writestr(namn, ut[namn])
    print(f'{zipfil} ({zipfil.stat().st_size / 1e6:.1f} MB, {len(ut)} filer)')
    return 0


if __name__ == '__main__':
    raise SystemExit(zippa())
