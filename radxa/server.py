#!/usr/bin/env python3
"""Spelets lokala tjänst: visar sidan på 127.0.0.1, läser Buzz-kontrollerna och tänder lamporna.

Kräver bara Python 3.9 och standardbiblioteket.
  python3 server.py [--port 8321] [--mapp katalog med button-bonkers.html] [--data katalog för loggen]
  python3 server.py --lyssna     skriver ut varje knapptryck i terminalen, utan webbsida

Knapparna läses med evdev och skickas till sidan som {"player": 2, "button": "blue", "pressed": true}.
Lamporna styrs genom hidraw. Saknas läsrätt eller lampstöd fungerar resten ändå.
"""
import argparse
import errno
import json
import os
import queue
import struct
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BUZZ = {(0x054C, 0x0002), (0x054C, 0x1000)}
FARGER = ['red', 'yellow', 'green', 'orange', 'blue']
# Kontrollens 20 knappar i rapportens ordning. Kärnan ger de 16 första 288-303 och resten 704-707.
KODER = list(range(288, 304)) + list(range(704, 708))
KNAPPAR = {kod: (n // 5 + 1, FARGER[n % 5]) for n, kod in enumerate(KODER)}
HANDELSE = struct.Struct('llHHi')
EV_SYN, EV_KEY, SYN_DROPPED = 0, 1, 3
MAX_LOGG = 1_000_000


def hitta_evdev():
    for d in sorted(Path('/sys/class/input').glob('event*')):
        try:
            usb = tuple(int((d / 'device/id' / f).read_text(), 16) for f in ('vendor', 'product'))
        except (OSError, ValueError):
            continue
        if usb in BUZZ:
            return f'/dev/input/{d.name}'
    return None


def hitta_hidraw():
    for d in sorted(Path('/sys/class/hidraw').glob('hidraw*')):
        try:
            rader = (d / 'device/uevent').read_text().splitlines()
            _, v, p = next(r for r in rader if r.startswith('HID_ID=')).split('=')[1].split(':')
        except (OSError, ValueError, StopIteration):
            continue
        if (int(v, 16), int(p, 16)) in BUZZ:
            return f'/dev/{d.name}'
    return None


class Buzz(threading.Thread):
    """Läser kontrollerna och skickar händelserna till alla anslutna sidor."""

    def __init__(self, enhet=None):
        super().__init__(daemon=True)
        self.enhet = enhet
        self.lage = 'saknas' if sys.platform.startswith('linux') else 'saknar stod'
        self.lyssnare = set()
        self.nere = set()
        self.las = threading.Lock()

    def skicka(self, data):
        with self.las:
            self.skicka_last(data)

    def skicka_last(self, data):
        for k in self.lyssnare:
            k.put(data)

    @staticmethod
    def handelse(kod, ner):
        spelare, farg = KNAPPAR[kod]
        return {'player': spelare, 'button': farg, 'pressed': ner}

    def anslut(self):
        k = queue.Queue()
        with self.las:
            self.lyssnare.add(k)
            k.put({'enhet': self.lage})
            if self.nere:  # en sida som ansluter igen får veta vad som redan hålls nere
                k.put({'knappar': [self.handelse(kod, True) for kod in self.nere]})
        return k

    def koppla_ner(self, k):
        with self.las:
            self.lyssnare.discard(k)

    def satt(self, lage):
        if lage != self.lage:
            self.lage = lage
            print(f'Buzz: {lage}', flush=True)
            self.skicka({'enhet': lage})

    def run(self):
        if self.lage == 'saknar stod':
            return
        while True:
            vag = self.enhet or hitta_evdev()
            if not vag:
                self.satt('saknas')
            else:
                try:
                    fd = os.open(vag, os.O_RDONLY)
                except OSError as e:
                    self.satt('nekad' if e.errno in (errno.EACCES, errno.EPERM) else 'saknas')
                else:
                    self.satt('ansluten')
                    try:
                        self.las_enhet(fd)
                    except OSError:
                        pass  # sladden drogs ur
                    finally:
                        os.close(fd)
                        with self.las:
                            self.nere.clear()
                        self.satt('saknas')
            time.sleep(1)

    def las_enhet(self, fd):
        self.andra(self.nedtryckta(fd))
        samling, tappad, rest = [], False, b''
        while True:
            data = os.read(fd, HANDELSE.size * 64)
            if not data:
                return
            data = rest + data
            hel = len(data) - len(data) % HANDELSE.size
            rest = data[hel:]
            for _, _, typ, kod, varde in HANDELSE.iter_unpack(data[:hel]):
                if typ == EV_SYN:
                    if kod == SYN_DROPPED:  # kön blev full, läs om läget
                        tappad, samling = True, []
                    elif tappad:
                        tappad = False
                        self.andra(self.nedtryckta(fd))
                    elif samling:
                        self.verkstall(samling)
                        samling = []
                elif typ == EV_KEY and kod in KNAPPAR and varde in (0, 1) and not tappad:
                    samling.append((kod, bool(varde)))

    @staticmethod
    def nedtryckta(fd):
        """Frågar kärnan vilka knappar som är nere just nu (EVIOCGKEY)."""
        import fcntl
        buf = bytearray(96)
        try:
            fcntl.ioctl(fd, 2 << 30 | len(buf) << 16 | ord('E') << 8 | 0x18, buf)
        except OSError:
            return set()
        return {k for k in KNAPPAR if buf[k // 8] >> k % 8 & 1}

    def andra(self, nya):
        self.verkstall([(k, False) for k in self.nere - nya] + [(k, True) for k in nya - self.nere])

    def verkstall(self, samling):
        if not samling:
            return
        with self.las:  # läget och händelsen ändras ihop, så att en ny sida inte får samma tryck två gånger
            for kod, ner in samling:
                (self.nere.add if ner else self.nere.discard)(kod)
            self.skicka_last({'knappar': [self.handelse(kod, ner) for kod, ner in samling]})

    @staticmethod
    def lampor(l):
        vag = hitta_hidraw()
        if not vag:
            raise OSError(errno.ENODEV, 'ingen hidraw-enhet för Buzz')
        fd = os.open(vag, os.O_WRONLY)
        try:  # rapportnummer 0 och sedan sju byte
            os.write(fd, bytes([0, 0, *(255 if x else 0 for x in l), 0, 0]))
        finally:
            os.close(fd)


class Server(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, port, mapp, data, buzz):
        super().__init__(('127.0.0.1', port), Svar)
        self.sida = Path(mapp) / 'button-bonkers.html'
        self.logg = Path(data) / 'matning.jsonl' if data else None
        self.buzz = buzz
        self.klar = None
        self.loggla = threading.Lock()
        try:
            self.version = (Path(mapp) / 'VERSION').read_text(encoding='utf-8').strip()
        except OSError:
            self.version = 'utveckling'

    def skriv(self, data):
        if not self.logg:
            return print(json.dumps(data, ensure_ascii=False), flush=True)
        with self.loggla:
            self.logg.parent.mkdir(parents=True, exist_ok=True)
            if self.logg.exists() and self.logg.stat().st_size > MAX_LOGG:
                self.logg.replace(self.logg.with_suffix('.gammal.jsonl'))
            with self.logg.open('a', encoding='utf-8') as f:
                f.write(json.dumps({'tid': time.strftime('%F %T'), 'version': self.version, **data}, ensure_ascii=False) + '\n')


class Svar(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def svara(self, kod, data=b'', typ='application/json'):
        if not isinstance(data, bytes):
            data = json.dumps(data).encode()
        self.send_response(kod)
        self.send_header('Content-Type', typ)
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

    def egen(self):
        """Bara den egna sidan får använda tjänsten, inte andra webbplatser."""
        port = self.server.server_address[1]
        vardar = {f'127.0.0.1:{port}', f'localhost:{port}'}
        fran = self.headers.get('Origin')
        return self.headers.get('Host') in vardar and (fran is None or fran in {f'http://{v}' for v in vardar})

    def do_GET(self):
        if not self.egen():
            return self.svara(403)
        vag = self.path.split('?')[0]
        if vag == '/':
            return self.svara(200, self.server.sida.read_bytes(), 'text/html; charset=utf-8')
        if vag == '/lage':
            s = self.server
            return self.svara(200, {'version': s.version, 'klar': s.klar, 'buzz': s.buzz.lage})
        if vag == '/handelser':
            return self.handelser()
        self.svara(404)

    def handelser(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Connection', 'close')
        self.end_headers()
        self.close_connection = True
        k = self.server.buzz.anslut()
        try:
            while True:
                try:
                    rad = 'data: ' + json.dumps(k.get(timeout=10)) + '\n\n'
                except queue.Empty:
                    rad = ': kvar\n\n'
                self.wfile.write(rad.encode())
                self.wfile.flush()
        except OSError:
            pass
        finally:
            self.server.buzz.koppla_ner(k)

    def do_POST(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 100_000:
            self.close_connection = True
            return self.svara(413)
        kropp = self.rfile.read(n)
        if not self.egen():
            return self.svara(403)
        try:
            data = json.loads(kropp)
            if not isinstance(data, dict):
                raise ValueError
            if self.path == '/lampor':
                self.server.buzz.lampor([bool(x) for x in data['lampor']][:4])
            elif self.path == '/matning':
                self.server.skriv(data)
            elif self.path == '/klar':
                self.server.klar = data
                self.server.skriv({'start': data})
            else:
                return self.svara(404)
        except (ValueError, KeyError, TypeError):
            return self.svara(400)
        except OSError as e:
            return self.svara(503, {'fel': str(e)})
        self.svara(200, {})


def main():
    p = argparse.ArgumentParser(description='Button Bonkers lokala tjänst')
    p.add_argument('--port', type=int, default=8321)
    p.add_argument('--mapp', default=str(Path(__file__).resolve().parent.parent))
    p.add_argument('--data', help='katalog för mätloggen, annars skrivs den i terminalen')
    p.add_argument('--enhet', help='läs denna fil i stället för att leta efter Buzz')
    p.add_argument('--lyssna', action='store_true')
    a = p.parse_args()
    buzz = Buzz(a.enhet)
    if a.lyssna:
        k = buzz.anslut()
        buzz.start()
        try:
            while True:
                print(json.dumps(k.get(), ensure_ascii=False), flush=True)
        except KeyboardInterrupt:
            return
    server = Server(a.port, a.mapp, a.data, buzz)
    buzz.start()
    print(f'http://127.0.0.1:{a.port}/?konsol  version {server.version}', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
