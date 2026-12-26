"""Lägger ihop bildrutorna från match.js (MODE=...) till en bild. Kräver Pillow."""
import sys
from pathlib import Path
from PIL import Image

shots = Path(__file__).resolve().parent / 'shots'
namn, antal = sys.argv[1], int(sys.argv[2])
rutor = [Image.open(shots / f'{namn}_f{i:02d}.png').convert('RGB') for i in range(antal)]
b, h = rutor[0].size
b2, h2 = 800, h * 800 // b
ut = Image.new('RGB', (b2 * 2, h2 * ((antal + 1) // 2)))
for i, m in enumerate(rutor):
    ut.paste(m.resize((b2, h2), 1), (i % 2 * b2, i // 2 * h2))
ut.save(shots / f'film_{namn}.png')
