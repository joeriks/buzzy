"""Friläggar figurerna och skriver src/figs.js med en liten WebP per bild.

figur_<namn>  posark, 3 x 2: idle, happy, sad, hold, jolt, run
spring_<namn> springsteg, 3 x 2: run0 till run5. Saknas arket används run.
kul_<namn>    roliga rörelser, 3 x 2: smyg0, smyg1, broms, snubbel, dans0, dans1. Får saknas.
smyg_<namn>   smygsteg i fyra rutor bredvid varandra: smyg0 till smyg3. Ersätter de två i kul-arket.

Kräver numpy, scipy och Pillow. Kör: python3 verktyg/figs.py
"""
import base64
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROT = Path(__file__).resolve().parent.parent
SRC, UT = ROT / 'bilder', ROT / 'src/figs.js'
# namn och bakgrundsfärg: g = grön, m = magenta
FIGURER = [('rut', 'g'), ('beep', 'm'), ('uffe', 'm'), ('nova', 'g'), ('gosta', 'm'), ('bubu', 'm'), ('klant', 'g'), ('micke', 'm')]
# poser där fötterna, och inte hela kroppen, bestämmer mitten
FOT = {'happy': ('rut', 'beep', 'uffe', 'gosta')}
POSER = ['idle', 'happy', 'sad', 'hold', 'jolt', 'run']
# springarkets storlek mot posarkets, mätt på huvudet
SKALA = {'rut': 1.04, 'beep': 1.03, 'uffe': 1.05, 'nova': 1.08, 'gosta': .97, 'bubu': 1.09, 'klant': 1.13, 'micke': 1.07}
SKALA_KUL = {}
KUL = ['smyg0', 'smyg1', 'broms', 'snubbel', 'dans0', 'dans1']
# den som sträcker på halsen i språnget flyttas så många pixlar framåt, annars backar kroppen
STRACK = {'gosta': 14}


def hitta(namn):
    return next((p for p in (SRC / f'{namn}.jpg', SRC / f'{namn}.png') if p.exists()), None)


def frilagg(a, k):
    """Bort med bakgrundsfärgen, även det som speglas i kanterna. Ger färg och täckning."""
    r, g, b = [a[..., i].astype(float) for i in range(3)]
    spill = (g - np.maximum(r, b)) if k == 'g' else np.minimum(r, b) - g
    tackning = np.clip(1 - (spill - 30) / 95, 0, 1)
    ut, extra = a.astype(float), np.clip(spill, 0, None)
    nara = nd.binary_dilation(tackning < .5, iterations=3)
    for kanal in ([1] if k == 'g' else [0, 2]):
        ut[..., kanal] -= extra * nara
    return ut, tackning


def dela(fil, k, kol=3, rader=2):
    """Delar ett ark i figurer, sex om inget annat sägs. Lösa småsaker följer med den närmaste."""
    a = np.array(Image.open(fil).convert('RGB'))
    h, w = a.shape[:2]
    farg, tackning = frilagg(a, k)
    fg = tackning > .35
    l, antal = nd.label(nd.binary_dilation(fg, iterations=2))
    nr = range(1, antal + 1)
    mitt, storlek = nd.center_of_mass(fg, l, nr), nd.sum(fg, l, nr)
    stora = [i for i, z in enumerate(storlek) if z > 20000]
    ruta = {i: int(mitt[i][0] // (h / rader)) * kol + int(mitt[i][1] // (w / kol)) for i in stora}
    assert sorted(ruta.values()) == list(range(kol * rader)), (fil.name, f'ska ha {kol * rader} figurer', sorted(storlek)[-8:])
    masker = [np.zeros_like(fg) for _ in range(kol * rader)]
    for i in range(antal):
        if storlek[i] < 25:
            continue
        j = ruta.get(i)
        if j is None:
            avstand = {b: np.hypot(*(np.argwhere((l == b + 1)[::4, ::4]) * 4 - np.array(mitt[i])).T).min() for b in stora}
            j = ruta[min(avstand, key=avstand.get)]
        masker[j] |= l == i + 1
    return farg, tackning, [m & fg for m in masker]


def ram(m):
    ys, xs = np.where(m)
    return ys.min(), ys.max() + 1, xs.min(), xs.max() + 1


def packa(rgba, ox, oy, skala=1):
    """[webp, mitt, mark, huvudets höjd över marken]"""
    im = Image.fromarray(rgba.clip(0, 255).astype('uint8'), 'RGBA')
    if skala != 1:
        im = im.resize((round(im.width * skala), round(im.height * skala)), Image.LANCZOS)
        ox, oy = ox * skala, oy * skala
    b = io.BytesIO()
    im.save(b, 'WEBP', quality=86, alpha_quality=90, method=6)
    cx = int(ox)
    rader = (np.array(im)[..., 3] > 110)[:, max(0, cx - 45):cx + 45].any(1)
    return [base64.b64encode(b.getvalue()).decode(), round(float(ox), 1), int(oy), int(oy - np.argmax(rader))]


def poser(namn, k):
    farg, tackning, masker = dela(hitta('figur_' + namn), k)
    botten = [ram(m)[1] for m in masker]
    ut = {}
    for j, pose in enumerate(POSER):
        y0, y1, x0, x1 = ram(masker[j])
        ys, xs = np.where(masker[j])
        mark = botten[0] if j < 3 else botten[3]
        pa_fotter = pose in ('idle', 'sad', 'hold') or namn in FOT.get(pose, ())
        fx = xs[ys > y1 - 40]
        ox = (fx.min() + fx.max()) / 2 if pa_fotter else xs.mean()
        rgba = np.dstack([farg, tackning * 255 * masker[j]])[y0:y1, x0:x1]
        ut[pose] = packa(rgba, ox - x0, mark - y0)
    return ut


def spring(namn, k):
    """Sex rutor av ett springsteg. Huvudet hålls stilla i sidled, marken är där fötterna sätts i."""
    farg, tackning, masker = dela(hitta('spring_' + namn), k)
    ramar = [ram(m) for m in masker]
    ut, forsta = {}, None
    for j, (y0, y1, x0, x1) in enumerate(ramar):
        rad = j // 3 * 3
        mark = max(ramar[rad][1], ramar[rad + 1][1])
        # Huvudets profil: hur mycket figur det finns i varje spalt av översta tredjedelen.
        profil = masker[j][y0:y0 + 130].sum(0).astype(float)
        if forsta is None:
            forsta, mitt = profil, np.where(masker[0])[1].mean()
        flytt = int(np.argmax(np.correlate(profil, forsta, 'full'))) - (len(forsta) - 1)
        if j % 3 == 2:
            flytt -= STRACK.get(namn, 0)
        rgba = np.dstack([farg, tackning * 255 * masker[j]])[y0:y1, x0:x1]
        ut[f'run{j}'] = packa(rgba, mitt + flytt - x0, mark - y0, SKALA.get(namn, 1))
        print(f'  {namn} ruta {j + 1}: {y1 - y0} px hög, {mark - y1} px över marken, flyttad {flytt - (j % 3) * farg.shape[1] / 3:.0f} px')
    return ut


def kul(namn, k):
    """Smyg, broms, snubbel och segerdans. Fötterna bestämmer mitten, utom i snubblet som vrids kring kroppen."""
    farg, tackning, masker = dela(hitta('kul_' + namn), k)
    ramar = [ram(m) for m in masker]
    ut = {}
    for j, pose in enumerate(KUL):
        y0, y1, x0, x1 = ramar[j]
        ys, xs = np.where(masker[j])
        mark = y1 if pose == 'snubbel' else max(r[1] for r in (ramar[:3] if j < 3 else ramar[4:]))
        fx = xs[ys > y1 - 40]
        ox = (fx.min() + fx.max()) / 2 if pose.startswith('dans') else xs.mean()
        rgba = np.dstack([farg, tackning * 255 * masker[j]])[y0:y1, x0:x1]
        ut[pose] = packa(rgba, ox - x0, mark - y0, SKALA_KUL.get(namn, SKALA.get(namn, 1)))
        print(f'  {namn} {pose}: {y1 - y0} px hög, {mark - y1} px över marken')
    return ut


def smyg(namn, k):
    """Fyra smygsteg. Den lägsta foten står alltid på marken och huvudet hålls stilla i sidled."""
    farg, tackning, masker = dela(hitta('smyg_' + namn), k, 4, 1)
    ut, forsta = {}, None
    for j, m in enumerate(masker):
        y0, y1, x0, x1 = ram(m)
        profil = m[y0:y0 + 130].sum(0).astype(float)
        if forsta is None:
            forsta, mitt = profil, np.where(m)[1].mean()
        flytt = int(np.argmax(np.correlate(profil, forsta, 'full'))) - (len(forsta) - 1)
        rgba = np.dstack([farg, tackning * 255 * m])[y0:y1, x0:x1]
        ut[f'smyg{j}'] = packa(rgba, mitt + flytt - x0, y1 - y0, SKALA_KUL.get(namn, SKALA.get(namn, 1)))
    return ut


def main():
    ut = []
    for namn, k in FIGURER:
        f = poser(namn, k)
        if hitta('spring_' + namn):
            f |= spring(namn, k)
        if hitta('kul_' + namn):
            f |= kul(namn, k)
        if hitta('smyg_' + namn):
            f |= smyg(namn, k)
        ut.append(f)
        print(namn, {p: v[1:] for p, v in f.items()})
    UT.write_text('const FIGS=' + json.dumps(ut, separators=(',', ':')) + ';\n')
    print(UT.name, UT.stat().st_size)


if __name__ == '__main__':
    main()
