"""Lista os objetos do CDN (v1/<tipo>/<sha256>/<nome>) só para leitura.

Usa a mesma conexão FTPS verificada do uploader, mas não pega o lock nem grava, apaga
ou cria nada no servidor. Nunca imprime a credencial.

    python scripts/media/list-cdn.py --out tmp/cdn-listing.json [--env-file CAMINHO/.env.local]
"""
import argparse
import ftplib
import importlib.util
import json
import re
import ssl
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

from dotenv import dotenv_values

ROOT = Path(__file__).resolve().parents[2]
HEX = re.compile(r'^[0-9a-f]{64}$')
SAFE_NAME = re.compile(r'^[A-Za-z0-9][A-Za-z0-9._-]{0,254}$')
KINDS = ('image', 'video')


def _load_ftps():
    spec = importlib.util.spec_from_file_location('test_ftps', Path(__file__).with_name('test-ftps.py'))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


FTPS = _load_ftps()


def emit(event, **values):
    print(json.dumps({'event': event, **values}), file=sys.stderr, flush=True)


class Session:
    """Conexão que reabre sozinha: o servidor derruba a sessão depois de algumas centenas de listagens."""

    def __init__(self, password, retries=6):
        self._password = password
        self._retries = retries
        self._ftp = None
        self.reconnects = 0

    def _open(self):
        ftp = FTPS.VerifiedFTP(context=ssl.create_default_context(), timeout=30)
        ftp.connect(FTPS.IP, 21)
        ftp.host = FTPS.TLS_NAME
        ftp.auth()
        ftp.login(FTPS.USER, self._password)
        ftp.prot_p()
        ftp.cwd('/')
        if ftp.pwd() != '/':
            ftp.close()
            raise RuntimeError('unexpected FTP virtual root')
        self._ftp = ftp

    def entries(self, directory):
        for attempt in range(self._retries):
            try:
                if self._ftp is None:
                    self._open()
                return [(name, {key.lower(): value for key, value in facts.items()})
                        for name, facts in self._ftp.mlsd(directory, facts=['type', 'size'])
                        if name not in ('.', '..')]
            except (OSError, EOFError, ftplib.error_temp) as error:
                self.close()
                self.reconnects += 1
                emit('reconnect', directory=directory, attempt=attempt + 1, error=type(error).__name__)
                time.sleep(2 ** attempt)
        raise RuntimeError(f'listagem falhou depois de {self._retries} tentativas: {directory}')

    def close(self):
        if self._ftp is not None:
            try:
                self._ftp.close()
            finally:
                self._ftp = None


def list_objects(session):
    root_entries = sorted(name for name, _ in session.entries('/'))
    objects, unexpected = [], []
    for kind in KINDS:
        base = f'/v1/{kind}'
        try:
            hashes = session.entries(base)
        except ftplib.error_perm:
            unexpected.append(f'{base} (sem acesso)')
            continue
        for index, (digest, facts) in enumerate(hashes, start=1):
            if facts.get('type') != 'dir' or not HEX.fullmatch(digest):
                unexpected.append(f'{base}/{digest}')
                continue
            files = session.entries(f'{base}/{digest}')
            if not files:
                unexpected.append(f'{base}/{digest}/ (pasta vazia)')
            for name, file_facts in files:
                key = f'v1/{kind}/{digest}/{name}'
                if file_facts.get('type') != 'file' or not SAFE_NAME.fullmatch(name):
                    unexpected.append(key)
                    continue
                objects.append({'key': key, 'size': int(file_facts.get('size', -1))})
            if index % 500 == 0:
                emit('progress', kind=kind, dirs=index, of=len(hashes))
    return root_entries, sorted(objects, key=lambda entry: entry['key']), sorted(unexpected)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--out', required=True)
    parser.add_argument('--env-file', default=str(ROOT / '.env.local'))
    args = parser.parse_args(argv)

    password = dotenv_values(args.env_file).get('FTP_CDNUPLOAD')
    if not password:
        emit('failed', stage='credential', error='credential unavailable')
        return 1
    session = Session(password)
    password = None
    started = time.monotonic()
    try:
        root_entries, objects, unexpected = list_objects(session)
    finally:
        session.close()

    report = {
        'listed_at': datetime.now(timezone.utc).isoformat(timespec='seconds'),
        'root_entries': root_entries,
        'objects': objects,
        'unexpected': unexpected,
        'total_bytes': sum(entry['size'] for entry in objects),
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, indent=1) + '\n', encoding='utf-8')
    emit('done', objects=len(objects), unexpected=len(unexpected), reconnects=session.reconnects,
         seconds=round(time.monotonic() - started))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
