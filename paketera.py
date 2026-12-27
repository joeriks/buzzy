#!/usr/bin/env python3
"""Gör dist/button-bonkers.zip till spelmenyn på Radxan. Kör: publicera --zip

Allt i meny/ hamnar i paketets rot: game.json med namn och spelarantal, och omslagsbilden.
Ändras menyns format räcker det att ändra filerna där.
"""
import json
import zipfile
from pathlib import Path

ROT = Path(__file__).resolve().parent


def zippa(sida):
    info = json.loads((ROT / 'meny/game.json').read_text(encoding='utf-8'))
    index = sida.replace(b'<head>', b'<head>\n<script>window.KONSOL=true</script>', 1)
    if b'window.KONSOL=true' not in index:
        raise SystemExit('Hittade inte <head> i den byggda filen.')
    ut = ROT / 'dist/button-bonkers.zip'
    ut.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(ut, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('index.html', index)
        for f in sorted((ROT / 'meny').iterdir()):
            z.write(f, f.name)
    print(f'{ut} ({ut.stat().st_size / 1e6:.1f} MB), {info["name"]}')
    return 0
