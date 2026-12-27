#!/usr/bin/env python3
"""Bygger spelet och skickar det till Radxan med ett kommando. Kräver Python 3.9 och ssh, som följer med Windows.

  publicera                    bygg, skicka, kontrollera och aktivera
  publicera --zip              bygg ZIP-filen till spelmenyn, utan att skicka något
  publicera --forhandsvisa     bygg och visa konsolläget på den här datorn
  publicera --starta           visa spelet på TV:n nu
  publicera --stoppa           stäng det, så att kiosken syns igen
  publicera --aterstall [V]    gå tillbaka till förra versionen, eller till version V
  publicera --lage             vad som kör på Radxan
  publicera --matning [G,...]  prova grafikvägar på TV:n: auto, egl, angle, mjukvara
  publicera --logg             senaste mätningarna från riktigt spel

Värd, användare och katalog sparas i radxa.local.json, som inte följer med till GitHub.
"""
import hashlib
import io
import json
import re
import subprocess
import sys
import tarfile
import time
import webbrowser
from pathlib import Path

ROT = Path(__file__).resolve().parent
KONF = ROT / 'radxa.local.json'
MONSTER = {'vard': r'[A-Za-z0-9][\w.:-]*', 'anvandare': r'[A-Za-z_][\w.-]*', 'katalog': r'[\w./][\w./-]*'}


def konf():
    try:
        k = json.loads(KONF.read_text(encoding='utf-8'))
    except FileNotFoundError:
        print('Första gången: uppgifterna sparas i radxa.local.json på den här datorn.')
        k = {'vard': input('Radxans namn eller IP-adress: ').strip(), 'anvandare': input('Användare på Radxan: ').strip(),
             'katalog': input('Katalog i hemkatalogen [button-bonkers]: ').strip() or 'button-bonkers', 'port': 22, 'nyckel': ''}
        granska(k)
        KONF.write_text(json.dumps(k, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    granska(k)
    return k


def granska(k):
    for namn, m in MONSTER.items():
        if not re.fullmatch(m, str(k.get(namn, ''))):
            sys.exit(f'Ogiltigt värde för "{namn}" i radxa.local.json: {k.get(namn)!r}')


def ssh(k, kommando, data=None):
    """Allt går i en enda anslutning, så att lösenordet bara behövs en gång."""
    rad = ['ssh', '-p', str(int(k.get('port') or 22)), '-o', 'ConnectTimeout=10']
    if k.get('nyckel'):
        rad += ['-i', str(Path(k['nyckel']).expanduser())]
    try:
        return subprocess.run([*rad, f'{k["anvandare"]}@{k["vard"]}', kommando], input=data).returncode
    except FileNotFoundError:
        sys.exit('ssh hittades inte. Lägg till "OpenSSH-klient" under Valfria funktioner i Windows.')


def bygg():
    if subprocess.run([sys.executable, str(ROT / 'build.py')]).returncode:
        sys.exit('Bygget misslyckades. Inget har skickats.')
    sida = (ROT / 'button-bonkers.html').read_text(encoding='utf-8')
    if re.search(r'%%[A-Z0-9]+%%', sida) or 'konsolStart' not in sida:
        sys.exit('Den byggda filen är inte hel. Inget har skickats.')
    return sida.encode()


def paket(sida):
    version = time.strftime('%Y%m%d-%H%M%S')
    filer = {'button-bonkers.html': sida, 'VERSION': version.encode()}
    for f in sorted((ROT / 'radxa').iterdir()):
        if f.suffix in ('.py', '.sh', '.env'):
            filer['radxa/' + f.name] = f.read_bytes().replace(b'\r\n', b'\n')  # Windows radslut stoppar bash
    filer['SUMMOR.json'] = json.dumps({n: hashlib.sha256(d).hexdigest() for n, d in filer.items()}).encode()
    ut = io.BytesIO()
    with tarfile.open(fileobj=ut, mode='w:gz') as t:
        for namn, d in filer.items():
            i = tarfile.TarInfo(namn)
            i.size, i.mode, i.mtime = len(d), 0o755 if namn.endswith(('.sh', '.py')) else 0o644, int(time.time())
            t.addfile(i, io.BytesIO(d))
    return version, ut.getvalue()


def publicera(k):
    version, data = paket(bygg())
    print(f'Skickar version {version} ({len(data) / 1e6:.1f} MB) till {k["vard"]} ...', flush=True)
    kat = k['katalog']
    return ssh(k, f'set -e; mkdir -p {kat}/versioner; d=$(mktemp -d {kat}/versioner/.ny-XXXXXX); '
                  f'trap \'rm -rf "$d"\' EXIT; tar -xzf - -C "$d"; python3 "$d/radxa/aktivera.py" installera "$d"', data)


def forhandsvisa():
    bygg()
    url = 'http://127.0.0.1:8321/?konsol'
    print('Avsluta med Ctrl+C.')
    t = subprocess.Popen([sys.executable, str(ROT / 'radxa/server.py')])
    try:
        time.sleep(1)
        if t.poll() is None:
            webbrowser.open(url)
        return t.wait()
    except KeyboardInterrupt:
        t.terminate()
        return 0


def main():
    a = sys.argv[1:]
    val, arg = (a[0] if a else ''), a[1] if len(a) > 1 else ''
    if not re.fullmatch(r'[\w.,-]*', arg) or len(a) > 2 or val not in ('', '--zip', '--forhandsvisa', '--starta', '--stoppa', '--aterstall', '--lage', '--matning', '--logg'):
        sys.exit(__doc__)
    if val == '--zip':
        import paketera
        return paketera.zippa(bygg())
    if val == '--forhandsvisa':
        return forhandsvisa()
    k = konf()
    if not val:
        kod = publicera(k)
        if kod:
            print('Publiceringen misslyckades. Den förra versionen är kvar.')
        return kod
    return ssh(k, f'python3 {k["katalog"]}/aktuell/radxa/aktivera.py {val[2:]} {arg}')


if __name__ == '__main__':
    sys.exit(main())
