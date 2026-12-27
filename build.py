#!/usr/bin/env python3
"""Bygger button-bonkers.html, en fristående fil med all kod, grafik, musik och typsnitt.

Kör: python3 build.py [utfil]
"""
import base64
import json
import sys
from pathlib import Path

ROT = Path(__file__).resolve().parent
SRC = ROT / 'src'
LJUD = {'.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4'}


def text(namn):
    return (SRC / namn).read_text(encoding='utf-8')


def b64(fil):
    return base64.b64encode(fil.read_bytes()).decode()


def delar(paket=False):
    """Innehållet för varje %%NAMN%% i index.html. Med paket ligger typsnitt och musik i egna filer."""
    # Låtar utan rad i slingor.json är egna filer. De går före den färdiga låten med samma namn, se README.
    rader = json.loads((ROT / 'musik/slingor.json').read_text(encoding='utf-8'))
    filer = sorted((f for f in (ROT / 'musik').iterdir() if f.suffix.lower() in LJUD), key=lambda f: f.name not in rader)
    musik = {f.stem: f'./assets/{f.name}' if paket else f'data:{LJUD[f.suffix.lower()]};base64,{b64(f)}' for f in filer}
    slingor = {f.stem: rader.get(f.name) for f in filer}
    return {
        'CSS': text('style.css'),
        'JERSEY': b64(SRC / 'fonts/j10.woff2'),
        'DATA': text('data.js'),
        'FIGS': text('figs.js') + text('bilder.js') + text('miniatyrer.js'),
        'CORE': text('core.js'),
        'JUICE': text('juice.js'),
        'KONSOL': text('konsol.js'),
        'G5': text('games.js'),
        'MUSIC': 'const MUSIK=' + json.dumps(musik) + ',SLINGOR=' + json.dumps(slingor) + ';',
        'WORLD': text('world.js').replace('</script', '<\\/script'),
    }


def fyll(mall, ut):
    for namn, innehall in ut.items():
        mall = mall.replace(f'%%{namn}%%', innehall)
    return mall


def main():
    html = fyll(text('index.html'), delar())
    ut = Path(sys.argv[1]) if len(sys.argv) > 1 else ROT / 'button-bonkers.html'
    ut.write_text(html, encoding='utf-8', newline='\n')
    print(f'{ut} ({len(html) / 1e6:.1f} MB)')


if __name__ == '__main__':
    main()
