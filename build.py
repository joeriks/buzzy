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


def main():
    # Egna låtar i musik/ ersätter kodmusiken, se README.
    musik = {f.stem: f'data:{LJUD[f.suffix.lower()]};base64,{b64(f)}'
             for f in sorted((ROT / 'musik').iterdir()) if f.suffix.lower() in LJUD}
    delar = {
        'CSS': text('style.css'),
        'JERSEY': b64(SRC / 'fonts/j10.woff2'),
        'DATA': text('data.js'),
        'FIGS': text('figs.js') + text('bilder.js') + text('miniatyrer.js'),
        'CORE': text('core.js'),
        'JUICE': text('juice.js'),
        'KONSOL': text('konsol.js'),
        'G5': text('games.js'),
        'MUSIC': text('music.js') + '\nconst MUSIK=' + json.dumps(musik) + ';',
        'WORLD': text('world.js').replace('</script', '<\\/script'),
    }
    html = text('index.html')
    for namn, innehall in delar.items():
        html = html.replace(f'%%{namn}%%', innehall)
    ut = Path(sys.argv[1]) if len(sys.argv) > 1 else ROT / 'button-bonkers.html'
    ut.write_text(html, encoding='utf-8', newline='\n')
    print(f'{ut} ({len(html) / 1e6:.1f} MB)')


if __name__ == '__main__':
    main()
