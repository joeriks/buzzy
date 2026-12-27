#!/usr/bin/env python3
"""Klipper färdiga inspelningar till slingor som går runt utan hörbar skarv.

Kör: python3 verktyg/musik.py <mapp med låtarna>

Låtarna kommer från FreePD (CC0), se musik/LICENS.md. Skriptet letar upp två ställen i
varje låt som låter likadant, tonar ihop dem och skriver musik/<namn>.ogg. Var slingan
börjar och slutar hamnar i musik/slingor.json, som build.py bygger in i spelet.
Kräver numpy och ffmpeg.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

UT = Path(__file__).resolve().parent.parent / 'musik'
SR = 48000
HOPP, FONSTER = 1024, 4096
LIKA = 6            # sekunder som ska låta lika på båda ställena
TONING = 0.08       # sekunder som tonas ihop i skarven
NIVA = -18          # LUFS
# namn: (fil, kortaste slinga, längsta slinga, sista start) i sekunder
LATAR = {
    'meny': ('Upbeat/Pickled Pink.mp3', 60, 90, 22),
    'smyg': ('Comedy/Managing Mischief.mp3', 60, 90, 22),
    'bro': ('World/Del Rio Bravo.mp3', 50, 80, 22),
    'flod': ('World/Hillbilly Swing.mp3', 50, 88, 22),
    'fall': ('Upbeat/Funshine.mp3', 60, 90, 22),
    'bomb': ('Comedy/Going Bananas.mp3', 50, 90, 22),
    'klura': ('Comedy/Busybody.mp3', 45, 80, 22),
    'seger': ('Comedy/Wakka Wakka.mp3', 50, 80, 22),
}


def las(fil):
    rå = subprocess.run(['ffmpeg', '-v', 'error', '-i', fil, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                        capture_output=True, check=True).stdout
    return np.frombuffer(rå, np.float32).reshape(-1, 2)


def klang(mono):
    """Styrkan i varje halvton över tid, normerad så att bara klangen jämförs."""
    rutor = np.lib.stride_tricks.sliding_window_view(mono, FONSTER)[::HOPP]
    fonster = np.hanning(FONSTER).astype(np.float32)
    frekvens = np.fft.rfftfreq(FONSTER, 1 / SR)
    band = np.clip((12 * np.log2(np.maximum(frekvens, 30) / 55)).astype(int), 0, 83)
    delar = []
    for i in range(0, len(rutor), 512):
        spektrum = np.abs(np.fft.rfft(rutor[i:i + 512] * fonster, axis=1))
        delar.append(np.stack([np.bincount(band, rad, 84) for rad in spektrum]))
    v = np.log1p(np.concatenate(delar) * .5)
    v -= v.mean(1, keepdims=True)
    return v / (np.linalg.norm(v, axis=1, keepdims=True) + 1e-6)


def hitta(mono, kortast, langst, sista_start):
    """Ger (start, längd) i samplingar för den slinga vars skarv låter mest lika."""
    v = klang(mono)
    per_sek = SR / HOPP
    w = int(LIKA * per_sek)
    styrka = (mono[:len(mono) // HOPP * HOPP].reshape(-1, HOPP) ** 2).mean(1)
    forst = int(np.where(styrka > 1e-4)[0][0]) + 1
    basta = (-1, 0, 0)
    for d in range(int(kortast * per_sek), int(langst * per_sek)):
        slut = min(len(v) - d, int(sista_start * per_sek) + w + 1)
        if slut <= w + forst + 1:
            continue
        lika = np.convolve((v[forst:slut] * v[forst + d:slut + d]).sum(1), np.ones(w) / w, 'valid')
        i = int(np.argmax(lika))
        basta = max(basta, (float(lika[i]) + .0004 * d / per_sek, i + forst, d))
    _, start, langd = basta
    start, langd = (start + w // 2) * HOPP, langd * HOPP
    # Finjustera på vågformen, högst 50 ms åt vardera hållet.
    n, spel = SR, 2400
    a = mono[start - n:start + n]
    b = mono[start + langd - n - spel:start + langd + n + spel]
    korr = np.fft.irfft(np.fft.rfft(b) * np.conj(np.fft.rfft(a, len(b))))[:2 * spel]
    return start, langd + int(np.argmax(korr)) - spel, basta[0]


def lufs(x):
    logg = subprocess.run(['ffmpeg', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
                          input=x.tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', logg)[-1])


def main(kalla):
    slingor = {}
    for namn, (fil, *granser) in LATAR.items():
        x = las(kalla / fil)
        start, langd, lika = hitta(x.mean(1), *granser)
        slut, n = start + langd, int(TONING * SR)
        y = x[:slut + SR // 2].copy()
        u = np.linspace(0, np.pi / 2, n, dtype=np.float32)[:, None]
        # Sista biten före slutet tonas över i det som ligger före starten, så att hoppet blir ljudlöst.
        y[slut - n:slut] = x[slut - n:slut] * np.cos(u) + x[start - n:start] * np.sin(u)
        y[slut:] = x[start:start + len(y) - slut]
        y *= min(10 ** ((NIVA - lufs(y)) / 20), .89 / np.abs(y).max())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-',
                        '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '80k', UT / f'{namn}.ogg'], input=y.tobytes(), check=True)
        slingor[f'{namn}.ogg'] = [round(start / SR, 5), round(slut / SR, 5)]
        print(f'{namn:6s} {fil:34s} {start / SR:6.2f} till {slut / SR:6.2f} s, likhet {lika:.2f}, {lufs(y):.1f} LUFS, {(UT / f"{namn}.ogg").stat().st_size / 1e3:.0f} kB')
    (UT / 'slingor.json').write_text(json.dumps(slingor, indent=1) + '\n')


if __name__ == '__main__':
    main(Path(sys.argv[1]))
