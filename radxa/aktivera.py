#!/usr/bin/env python3
"""Hanterar spelets versioner på Radxan. Anropas av publicera.py över SSH, men går att köra för hand.

  aktivera.py installera <uppackad katalog>   kontrollera, aktivera, och gå tillbaka om spelet inte startar
  aktivera.py aterstall [version]             förra versionen, eller en namngiven
  aktivera.py starta | stoppa                 visar spelet på TV:n nu, eller stänger det
  aktivera.py lage                            vad som kör och vad som finns
  aktivera.py matning [egl,angle,...]         provar grafikvägar på TV:n och skriver ut farten
  aktivera.py logg                            senaste mätningarna från riktigt spel

Katalogen ser ut så här. Sparade val och loggar ligger i ~/.local/share/button-bonkers.
  ~/button-bonkers/versioner/<version>/       de tre senaste
  ~/button-bonkers/aktuell -> versioner/...   byts i ett enda steg
"""
import hashlib
import json
import os
import re
import shutil
import signal
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

HEM = Path.home()
DATA = Path(os.environ.get('XDG_DATA_HOME') or HEM / '.local/share') / 'button-bonkers'
KONF = Path(os.environ.get('XDG_CONFIG_HOME') or HEM / '.config') / 'button-bonkers'
SPARA = 3
VANTA = int(os.environ.get('BONKERS_VANTA', 120))  # sekunder till dess att sidan har ritat startmenyn


def lagg(text):
    print(text, flush=True)


def stopp(text):
    lagg('FEL: ' + text)
    sys.exit(1)


def bas():
    try:
        return Path((KONF / 'katalog').read_text(encoding='utf-8').strip())
    except OSError:
        return HEM / 'button-bonkers'


def aktuell(b):
    return (b / 'aktuell').resolve().name if (b / 'aktuell').exists() else None


def versioner(b):
    v = [d for d in (b / 'versioner').glob('*') if d.is_dir() and not d.name.startswith('.')]
    return [d.name for d in sorted(v, key=lambda d: d.name, reverse=True)]


def peka(b, version):
    """Byter länken i ett steg, så att det alltid finns en hel version."""
    gammal, ny = aktuell(b), b / '.aktuell-ny'
    if ny.is_symlink():
        ny.unlink()
    ny.symlink_to(Path('versioner') / version)
    os.replace(ny, b / 'aktuell')
    if gammal and gammal != version:
        (b / 'forra').write_text(gammal, encoding='utf-8')


def port():
    try:
        m = re.search(r'^\s*PORT=(\d+)', (KONF / 'installningar.env').read_text(encoding='utf-8'), re.M)
        return int(m[1]) if m else 8321
    except OSError:
        return 8321


def lage(p):
    try:
        with urllib.request.urlopen(f'http://127.0.0.1:{p}/lage', timeout=2) as r:
            return json.load(r)
    except (OSError, ValueError):
        return None


def kontrollera(d):
    """Alla filer ska ha kommit fram hela, och tjänsten ska kunna visa sidan."""
    try:
        lista = json.loads((d / 'SUMMOR.json').read_text(encoding='utf-8'))
    except (OSError, ValueError):
        stopp('paketet saknar en giltig SUMMOR.json')
    for namn, summa in lista.items():
        f = d / namn
        if not f.is_file() or hashlib.sha256(f.read_bytes()).hexdigest() != summa:
            stopp(f'{namn} är skadad eller saknas')
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        p = s.getsockname()[1]
    t = subprocess.Popen([sys.executable, str(d / 'radxa/server.py'), '--port', str(p), '--mapp', str(d), '--enhet', '/finns/inte'],
                         stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    try:
        for _ in range(50):
            if lage(p):
                break
            if t.poll() is not None:
                stopp('tjänsten startar inte:\n' + t.stderr.read().decode(errors='replace'))
            time.sleep(.2)
        else:
            stopp('tjänsten svarar inte')
        with urllib.request.urlopen(f'http://127.0.0.1:{p}/', timeout=10) as r:
            if b'konsolStart' not in r.read():
                stopp('sidan är inte spelet')
    finally:
        t.kill()
        t.wait()


def pid():
    """Processnumret för spelet som kör, om det verkligen är vårt."""
    try:
        n = int((DATA / 'kor.pid').read_text())
        return n if b'kor.sh' in Path(f'/proc/{n}/cmdline').read_bytes() else None
    except (OSError, ValueError):
        return None


def session():
    """Sant om session.sh kör. Den håller ett lås så länge den lever, även mellan två starter."""
    import fcntl
    DATA.mkdir(parents=True, exist_ok=True)
    with (DATA / 'session.las').open('a') as f:
        try:
            fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
            return False
        except OSError:
            return True


def starta_om():
    n = pid()
    for _ in range(50):  # mellan två starter finns ingen process en kort stund
        if n or not session():
            break
        time.sleep(.2)
        n = pid()
    if n:
        os.kill(n, signal.SIGTERM)  # session.sh startar om med den version som länken pekar på
    return bool(n)


def vanta_klar(version):
    slut = time.time() + VANTA
    while time.time() < slut:
        s = lage(port())
        if s and s['version'] == version and s['klar']:
            return s
        time.sleep(1)
    return None


def byt(b, version):
    forra = aktuell(b)
    peka(b, version)
    if not starta_om():
        lagg(f'Version {version} är vald. Spelet kör inte på TV:n just nu, så starten är inte kontrollerad. Visa det med: publicera --starta')
        return True
    lagg('Startar om spelet på TV:n ...')
    s = vanta_klar(version)
    if s:
        lagg(f'Version {version} kör. Grafik: {s["klar"].get("grafik")}. Buzz: {s["buzz"]}.')
        return True
    lagg(f'Version {version} startade inte inom {VANTA} sekunder.')
    if forra and forra != version:
        peka(b, forra)
        (b / 'forra').write_text('', encoding='utf-8')
        starta_om()
        if not vanta_klar(forra):
            lagg('Den förra versionen svarar inte heller.')
        lagg(f'Gick tillbaka till {forra}. Felet kan stå i {DATA}/session.log')
    return False


def installera(d):
    d = Path(d).resolve()
    kontrollera(d)
    version = (d / 'VERSION').read_text(encoding='utf-8').strip()
    if not re.fullmatch(r'[\w.-]+', version) or version.startswith('.'):
        stopp('ogiltigt versionsnamn')
    b = d.parent.parent  # paketet packas upp i <bas>/versioner/.ny-xxxx
    KONF.mkdir(parents=True, exist_ok=True)
    (KONF / 'katalog').write_text(str(b), encoding='utf-8')
    inst = KONF / 'installningar.env'
    if not inst.exists():
        shutil.copy(d / 'radxa/installningar.exempel.env', inst)
    mal = b / 'versioner' / version
    if mal.exists():
        stopp(f'version {version} finns redan')
    d.chmod(0o755)
    d.rename(mal)
    lagg(f'Version {version} är hel.')
    shutil.copy(mal / 'radxa/session.sh', b / '.session-ny')
    os.replace(b / '.session-ny', b / 'session.sh')
    if not byt(b, version):
        sys.exit(1)
    forra = (b / 'forra').read_text(encoding='utf-8').strip() if (b / 'forra').exists() else ''
    kvar = [v for v in versioner(b) if v not in (version, forra)]
    for v in kvar[max(0, SPARA - 1 - bool(forra)):]:
        shutil.rmtree(b / 'versioner' / v)


def aterstall(version=None):
    b = bas()
    nu, finns = aktuell(b), versioner(b)
    if not version:
        forra = (b / 'forra').read_text(encoding='utf-8').strip() if (b / 'forra').exists() else ''
        aldre = [v for v in finns if nu and v < nu]
        version = forra if forra in finns and forra != nu else aldre[0] if aldre else None
    if version not in finns:
        stopp('det finns ingen sådan version att gå tillbaka till. Finns: ' + ', '.join(finns))
    sys.exit(0 if byt(b, version) else 1)


def starta():
    """Öppnar spelet i den skärm som redan är inloggad. En kiosk som kör ligger kvar bakom."""
    b = bas()
    if not aktuell(b):
        stopp('ingen version är publicerad')
    if session():
        return lagg('Spelet kör redan.')
    kor = f'/run/user/{os.getuid()}'
    env = {'DISPLAY': ':0', 'XAUTHORITY': str(HEM / '.Xauthority'), 'XDG_RUNTIME_DIR': kor,
           'DBUS_SESSION_BUS_ADDRESS': f'unix:path={kor}/bus', **os.environ}
    subprocess.Popen(['bash', str(b / 'session.sh')], env=env, start_new_session=True,
                     stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    s = vanta_klar(aktuell(b))
    if not s:
        stopp(f'spelet kom inte igång. Läs {DATA}/session.log')
    lagg(f'Version {aktuell(b)} kör. Grafik: {s["klar"].get("grafik")}. Buzz: {s["buzz"]}.')


def stoppa():
    if not session():
        return lagg('Spelet kör inte.')
    (DATA / 'stopp').touch()
    starta_om()
    for _ in range(50):
        if not session():
            return lagg('Spelet är stängt.')
        time.sleep(.2)
    stopp('spelet stängdes inte')


def visa_lage():
    b = bas()
    s = lage(port())
    lagg('På TV:n:  ' + (f'version {s["version"]}, Buzz {s["buzz"]}, {"startad" if s["klar"] else "startar"}' if s else 'spelet kör inte'))
    for v in versioner(b):
        lagg(('  * ' if v == aktuell(b) else '    ') + v)


def rader():
    try:
        return [json.loads(r) for r in (DATA / 'matning.jsonl').read_text(encoding='utf-8').splitlines()]
    except OSError:
        return []


def matning(vagar):
    if not pid():
        stopp('spelet måste köra på TV:n för att kunna mätas')
    env = DATA / 'matning.env'
    try:
        for g in vagar:
            if g not in ('auto', 'egl', 'angle', 'mjukvara'):
                stopp('okänd grafikväg ' + g)
            antal = sum('prov' in r for r in rader())
            env.write_text(f'GRAFIK={g}\n', encoding='utf-8')
            starta_om()
            lagg(f'\nGRAFIK={g}: mäter i ungefär två minuter ...')
            slut = time.time() + 240
            while time.time() < slut:
                time.sleep(2)
                prov = [r for r in rader() if 'prov' in r]
                if len(prov) > antal:
                    r = prov[-1]
                    lagg(f'  {r["grafik"]}, skärm {r["skarm"]}, duk {r["duk"]}')
                    for m in r['scener']:
                        lagg(f'  {m["scen"]:9} {m["fps"]:5} bilder/s   95 % under {m["p95"]:5} ms   längst {m["max"]} ms')
                    break
            else:
                lagg('  Inget svar. Grafikvägen fungerar troligen inte.')
    finally:
        env.unlink(missing_ok=True)
        starta_om()


def logg():
    for r in rader()[-40:]:
        lagg(json.dumps(r, ensure_ascii=False))


def main():
    a = sys.argv[1:]
    if a[:1] == ['installera'] and len(a) == 2:
        installera(a[1])
    elif a[:1] == ['aterstall']:
        aterstall(*a[1:2])
    elif a == ['starta']:
        starta()
    elif a == ['stoppa']:
        stoppa()
    elif a == ['lage']:
        visa_lage()
    elif a[:1] == ['matning']:
        matning(a[1].split(',') if len(a) > 1 else ['auto', 'egl', 'angle', 'mjukvara'])
    elif a == ['logg']:
        logg()
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main()
