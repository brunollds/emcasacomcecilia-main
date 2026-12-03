"""Apaga do CDN mídias de scripts/media/retired-media.json, e as devolve com --restore.

Só apaga a entrada que já está no registro da versão no ar (o site em produção não a usa mais), que
nenhuma mídia do manifesto ou do mapa compartilha e que não é a sonda do monitor-cdn. Antes de apagar,
baixa o objeto, confere o SHA-256 e guarda uma cópia em --backup-dir; depois confirma que sumiu e tira
a pasta do hash quando ela fica vazia. Usa o mesmo lock do uploader. Sem --execute, só mostra o plano.
O --restore sobe de volta os bytes do recovery_commit, conferidos, pelo mesmo caminho do uploader.

    python scripts/media/delete-ftps.py --asset /images/reviews/x/capa.webp [--asset ...] [--execute]
    python scripts/media/delete-ftps.py --restore --asset /images/reviews/x/capa.webp --execute

Nunca imprime a credencial.
"""
import argparse
import hashlib
import importlib.util
import json
import re
import ssl
import subprocess
import time
import urllib.request
from pathlib import Path

from dotenv import dotenv_values

ROOT = Path(__file__).resolve().parents[2]
LEDGER = 'scripts/media/retired-media.json'
RELEASE_URL = 'https://emcasacomcecilia.com/api/release'
SHA1 = re.compile(r'^[0-9a-f]{40}$')
# A sonda do monitor-cdn.mjs (CDN_PATH) fica no CDN para sempre; o teste confere que é a mesma.
PROTECTED_KEYS = frozenset({
    'v1/image/0254bbb96343f9806745d47d11df8af03364d722e342b380abbfe1b02353d74f/ftps-g0-49ec5bb3b8d74280a4f17d495065c115.png',
})


def _load_uploader():
    spec = importlib.util.spec_from_file_location('upload_ftps', Path(__file__).with_name('upload-ftps.py'))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


UP = _load_uploader()
emit = UP.emit


def _fail(message):
    raise ValueError(message)


def split_key(key):
    parts = key.split('/') if isinstance(key, str) else []
    if (len(parts) != 4 or parts[0] != 'v1' or parts[1] not in ('image', 'video')
            or not UP.HEX.fullmatch(parts[2]) or not UP.SAFE_NAME.fullmatch(parts[3])):
        _fail(f'invalid remote_key: {key}')
    return parts[1], parts[2], parts[3]


IDENTIFIERS = ('local_url', 'source_path', 'remote_key')


# O source_path (public/images/...) serve no Git Bash, que reescreve argumentos que começam com /.
def select_entries(ledger, requested):
    if not requested:
        _fail('selection required; use --asset with a local_url, source_path or remote_key from the ledger')
    chosen = [entry for entry in ledger.get('retired', [])
              if any(entry.get(field) in requested for field in IDENTIFIERS)]
    found = {entry.get(field) for entry in chosen for field in IDENTIFIERS}
    missing = sorted(set(requested) - found)
    if missing:
        _fail('not in the retired ledger: ' + ', '.join(missing))
    return chosen


def assert_deletable(entries, manifest, delivery_map, production_ledger):
    """Nada é apagado se ainda for servido, compartilhado ou se o registro no ar não o tiver."""
    in_use = {asset.get('remote_key') for asset in manifest.get('assets', [])}
    mapped = set(delivery_map.values())
    live = {json.dumps(entry, sort_keys=True) for entry in production_ledger.get('retired', [])}
    for entry in entries:
        key = entry['remote_key']
        split_key(key)
        if entry.get('remote_url') != UP.CDN + '/' + key:
            _fail(f'remote_url mismatch: {key}')
        if key in PROTECTED_KEYS:
            _fail(f'protected monitor probe: {key}')
        if key in in_use or entry['remote_url'] in mapped:
            _fail(f'still used by the manifest or the map: {key}')
        if json.dumps(entry, sort_keys=True) not in live:
            _fail(f'not retired in the production release yet: {entry["local_url"]}')


def _git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True).stdout


def git_json(revision, path):
    try:
        return json.loads(_git('show', f'{revision}:{path}'))
    except subprocess.CalledProcessError:
        return None


def production_sha():
    request = urllib.request.Request(f'{RELEASE_URL}?cb={int(time.time())}', headers={'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(request, timeout=20) as response:
        sha = json.loads(response.read()).get('target_sha', '')
    if not SHA1.fullmatch(sha):
        _fail('production release did not return a commit SHA')
    return sha


def recovery_bytes(entry):
    if not SHA1.fullmatch(entry.get('recovery_commit', '')):
        _fail(f'invalid recovery_commit: {entry["local_url"]}')
    data = _git('show', f'{entry["recovery_commit"]}:{entry["source_path"]}')
    if len(data) != entry['bytes'] or hashlib.sha256(data).hexdigest() != entry['sha256']:
        _fail(f'recovery_commit does not hold the retired bytes: {entry["local_url"]}')
    return data


def _cwd_existing(ftp, parts):
    """Desce por pastas que já existem; devolve False se alguma faltar."""
    ftp.cwd('/')
    for part in parts:
        facts = UP._stat(ftp, part)
        if not facts:
            return False
        if facts.get('type') != 'dir':
            _fail('remote path is not a directory')
        ftp.cwd(part)
    return True


def _listing(ftp):
    return [name for name, _ in ftp.mlsd('.') if name not in ('.', '..')]


def delete_one(ftp, entry, backup_dir):
    kind, digest, name = split_key(entry['remote_key'])
    result = {'key': entry['remote_key'], 'local_url': entry['local_url']}
    if not _cwd_existing(ftp, ['v1', kind, digest]):
        return {**result, 'status': 'already_absent', 'dir_removed': False}
    facts = UP._stat(ftp, name)
    if facts:
        if facts.get('type') != 'file':
            _fail('remote path is not a file')
        data = bytearray()
        ftp.retrbinary('RETR ' + name, data.extend)
        if len(data) != entry['bytes'] or hashlib.sha256(data).hexdigest() != entry['sha256']:
            _fail(f'remote bytes differ from the ledger; refusing to delete: {entry["remote_key"]}')
        backup = Path(backup_dir).joinpath(*entry['remote_key'].split('/'))
        backup.parent.mkdir(parents=True, exist_ok=True)
        backup.write_bytes(bytes(data))
        ftp.delete(name)
        if UP._stat(ftp, name):
            _fail(f'delete not confirmed: {entry["remote_key"]}')
        status = 'deleted'
    else:
        status = 'already_absent'
    dir_removed = False
    if not _listing(ftp):
        ftp.cwd(f'/v1/{kind}')
        ftp.rmd(digest)
        if UP._stat(ftp, digest):
            _fail(f'empty directory removal not confirmed: v1/{kind}/{digest}')
        dir_removed = True
    return {**result, 'status': status, 'dir_removed': dir_removed}


def restore_item(entry):
    kind, digest, name = split_key(entry['remote_key'])
    return {'asset': entry, 'key': entry['remote_key'], 'data': recovery_bytes(entry),
            'sha256': entry['sha256'], 'kind': kind, 'name': name}


def _connect(password):
    ftp = UP.VerifiedFTP(context=ssl.create_default_context(), timeout=30)
    ftp.connect(UP.IP, 21)
    ftp.host = UP.TLS_NAME
    ftp.auth()
    ftp.login(UP.USER, password)
    ftp.prot_p()
    ftp.cwd('/')
    if ftp.pwd() != '/':
        ftp.close()
        _fail('unexpected FTP virtual root')
    return ftp


def run_locked(password, work):
    """Uma sessão com o lock do uploader: upload e exclusão nunca correm juntos."""
    ftp = _connect(password)
    owned_lock = False
    try:
        if UP._stat(ftp, UP.LOCK):
            _fail('upload lock already exists')
        ftp.mkd(UP.LOCK)
        owned_lock = True
        if (UP._stat(ftp, UP.LOCK) or {}).get('type') != 'dir':
            _fail('upload lock not confirmed')
        return work(ftp)
    finally:
        if owned_lock:
            try:
                ftp.cwd('/')
                ftp.rmd(UP.LOCK)
            except Exception:
                emit('cleanup_pending', lock=UP.LOCK)
        ftp.close()


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--asset', action='append', default=[])
    parser.add_argument('--restore', action='store_true')
    parser.add_argument('--execute', action='store_true')
    parser.add_argument('--production-sha', help='default: o target_sha de /api/release')
    parser.add_argument('--backup-dir', type=Path, default=ROOT / 'tmp' / 'retired-cdn-backup')
    parser.add_argument('--env-file', type=Path, default=ROOT / '.env.local')
    parser.add_argument('--batch-size', type=int, default=10)
    args = parser.parse_args(argv)
    if not 1 <= args.batch_size <= 10:
        _fail('batch-size must be between 1 and 10')

    ledger = json.loads((ROOT / LEDGER).read_text(encoding='utf-8'))
    entries = select_entries(ledger, args.asset)
    if args.restore:
        items = [restore_item(entry) for entry in entries]
    else:
        manifest = json.loads((ROOT / 'data' / 'media-manifest.json').read_text(encoding='utf-8'))
        delivery_map = json.loads((ROOT / 'src' / 'lib' / 'generated' / 'media-delivery-map.json').read_text(encoding='utf-8'))
        sha = args.production_sha or production_sha()
        if subprocess.run(['git', 'cat-file', '-e', f'{sha}^{{commit}}'], cwd=ROOT, capture_output=True).returncode:
            _fail(f'production commit {sha} is not in this repository; run git fetch origin first')
        production_ledger = git_json(sha, LEDGER) or {'retired': []}
        assert_deletable(entries, manifest, delivery_map, production_ledger)
        emit('production', sha=sha)

    action = 'restore' if args.restore else 'delete'
    if not args.execute:
        for entry in entries:
            emit('dryrun', action=action, key=entry['remote_key'], local_url=entry['local_url'], bytes=entry['bytes'])
        return 0

    password = dotenv_values(args.env_file).get('FTP_CDNUPLOAD')
    if not password:
        _fail('credential unavailable')
    def one(ftp, index):
        if args.restore:
            return UP._upload_one(ftp, items[index])
        return delete_one(ftp, entries[index], args.backup_dir)

    def batch(indexes):
        def work(ftp):
            for index in indexes:
                emit(action, **one(ftp, index))
        return work

    # Uma conexão por lote, como no uploader: o servidor derruba sessões longas. Cada item sai no
    # relatório assim que termina, para uma falha no meio não esconder o que já foi feito.
    for start in range(0, len(entries), args.batch_size):
        if start:
            time.sleep(2)
        run_locked(password, batch(range(start, min(start + args.batch_size, len(entries)))))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
