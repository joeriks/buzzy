"""Gör strutsens springsteg av de strutsar som redan finns: bilder/spring_struts.png, 3 x 2 rutor på grönt.

Kroppen kommer från den rusande strutsen i djur_struts_1, benet från den stående. Benet delas i lår,
skenben och fot som vrids ruta för ruta, vingarna slår och huvudet nickar. Lägg en egen
spring_struts.jpg i bilder/ så används den i stället. Kräver numpy, scipy, Pillow och opencv.
Kör: python3 verktyg/struts_steg.py och sedan verktyg/bilder.py
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from figs import frilagg

BILDER = Path(__file__).resolve().parent.parent / 'bilder'
RUTA = (520, 520)  # bredd, höjd
HOFT = (1128, 468)
LINJE = (52, 36, 58)
# Ett ben genom hela steget, grader framåt från rakt ned: lår, skenben, fot.
STEG = [(26, 52, 18), (-14, 16, 0), (-46, -24, -48), (-60, 4, -56), (-26, 66, 24), (30, 74, 28)]
# kroppens höjd, lutning, vingarnas slag och huvudets nick i varje halva steg
KROPP = [(0, 0, 4, 0), (9, -2, -20, 7), (-12, 3, 14, -5)]


def omrade(punkter, form):
    m = np.zeros(form, np.uint8)
    cv2.fillPoly(m, [np.array(punkter, np.int32)], 1)
    return m > 0


def lagg(duk, rgba, M):
    """Lägger en bit på duken med förmultiplicerad täckning."""
    f = cv2.warpAffine(rgba, M, RUTA, flags=cv2.INTER_LINEAR)
    duk[:] = duk * (1 - f[..., 3:]) + f


def vrid(kring, till, grader):
    """Vrider moturs kring en punkt och flyttar punkten till ett nytt ställe."""
    M = cv2.getRotationMatrix2D(kring, grader, 1)
    M[:, 2] += np.subtract(till, kring)
    return M


def forbered():
    a = np.array(Image.open(BILDER / 'djur_struts_1.jpg').convert('RGB'))
    farg, tack = frilagg(a, 'g')
    form = a.shape[:2]
    bild = np.dstack([farg, np.ones(form)]) * tack[..., None]

    def bit(mask):
        return (bild * mask[..., None]).astype(np.float32)

    # kroppen utan ben, med ny kontur där benen satt
    ben = omrade([(930, 500), (1054, 500), (1054, 491), (1075, 497), (1097, 499), (1112, 499), (1130, 497), (1155, 503),
                  (1172, 504), (1174, 490), (1184, 479), (1194, 478), (1320, 540), (1320, 640), (930, 640)], form)
    kropp = omrade([(850, 180), (1320, 180), (1320, 640), (850, 640)], form) & ~ben & (tack > .3)
    kropp = cv2.morphologyEx(kropp.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))) > 0
    kant = kropp & (cv2.erode(kropp.astype(np.uint8), np.ones((5, 5))) == 0) & (cv2.dilate(ben.astype(np.uint8), np.ones((5, 5))) > 0)
    hel = bit(kropp)
    hel[kant] = (*LINJE, 1)

    # benen: lår, skenben, fot. Bitarna är runda i lederna så att de kan böjas utan glapp.
    def rund(mask, *leder):
        m = mask.astype(np.uint8)
        for x, y, r in leder:
            cv2.circle(m, (x, y), r, 1, -1)
        return bit(m > 0)

    sken = rund(omrade([(625, 525), (675, 525), (668, 605), (630, 605)], form), (656, 525, 15), (648, 604, 11))
    fot = rund(omrade([(575, 612), (634, 604), (657, 604), (654, 636), (650, 645), (575, 645)], form), (648, 604, 11))
    bort = rund(omrade([(605, 477), (662, 481), (668, 525), (640, 525)], form), (656, 525, 15))
    nar = rund(omrade([(655, 452), (720, 452), (724, 525), (690, 525)], form), (709, 525, 15))
    # närmaste låret ligger utanpå kroppen och tonar in i den
    nar *= np.clip((np.arange(form[0], dtype=np.float32) - 454) / 14, 0, 1)[:, None, None]
    return hel, sken, fot, (bort, (640, 478), (656, 525)), (nar, (692, 466), (709, 525))


def flytta(bild, mx, my):
    return cv2.remap(bild, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR)


def bojd(kropp, vinge, nick):
    """Vingarna vrids kring axeln och huvudet sjunker, med mjuk övergång in i kroppen."""
    h, w = kropp.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    mjuk = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1))
    hals = ((x < 1003) | ((x < 1056) & (y > 357)))[..., None]
    stjart = omrade([(1213, 352), (1236, 330), (1320, 320), (1320, 460), (1213, 460)], (h, w))[..., None]
    t = np.radians(vinge) * mjuk((405 - y) / 70)
    cx, cy = 1095, 390
    vingar = flytta(kropp * ~hals * ~stjart, cx + (x - cx) * np.cos(t) - (y - cy) * np.sin(t),
                    cy + (x - cx) * np.sin(t) + (y - cy) * np.cos(t))
    huvud = flytta(kropp * hals, x, y - nick * mjuk((420 - y) / 120))
    ut = kropp * (stjart | ((x > 1003) & (x < 1110) & (y > 352))[..., None])  # bålen under vingarna rör sig inte
    for lager in (huvud, vingar):
        ut = ut * (1 - lager[..., 3:]) + lager
    return ut


def main():
    hel, sken, fot, bortre, narmsta = forbered()
    vrist = (648, 604)
    ark = np.zeros((RUTA[1] * 2, RUTA[0] * 3, 3), np.uint8)
    for j in range(6):
        ned, lut, vinge, nick = KROPP[j % 3]
        duk = np.zeros((RUTA[1], RUTA[0], 4), np.float32)
        mitt = np.array([285, 330 + ned], float)

        def ben(fas, dx, ljus, lar, hoft, led):
            a, b, c = STEG[fas % 6]
            ton = np.array([ljus, ljus * .97, ljus, 1], np.float32)
            L = vrid(hoft, mitt + (dx, 0), -a)
            q = L @ (*led, 1)
            S = vrid((656, 525), q, -b)
            lagg(duk, fot * ton, vrid(vrist, S @ (*vrist, 1), -c))
            lagg(duk, sken * ton, S)
            lagg(duk, lar * ton, L)

        ben(j + 3, -20, .82, *bortre)
        lagg(duk, bojd(hel, vinge, nick), vrid(HOFT, mitt, lut))
        ben(j, 8, 1, *narmsta)
        y, x = j // 3 * RUTA[1], j % 3 * RUTA[0]
        ark[y:y + RUTA[1], x:x + RUTA[0]] = (duk[..., :3] + (1 - duk[..., 3:]) * [0, 255, 0]).clip(0, 255)
    Image.fromarray(ark).save(BILDER / 'spring_struts.png')


if __name__ == '__main__':
    main()
