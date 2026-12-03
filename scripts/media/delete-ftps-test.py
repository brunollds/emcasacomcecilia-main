"""Testes sem rede do delete-ftps.py: nenhum socket nem credencial."""
import hashlib
import importlib.util
import re
import subprocess
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent


def _load(name, filename):
    spec = importlib.util.spec_from_file_location(name, HERE / filename)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


delete = _load('delete_ftps', 'delete-ftps.py')
FakeFTP = _load('upload_ftps_test', 'upload-ftps-test.py').FakeFTP

DATA = b'\x89PNG\r\n\x1a\ncapa antiga'
DIGEST = hashlib.sha256(DATA).hexdigest()
KEY = f'v1/image/{DIGEST}/capa-antiga.png'


def entry(**changes):
    return {
        'local_url': '/images/reviews/loja/capa-antiga.png',
        'source_path': 'public/images/reviews/loja/capa-antiga.png',
        'media_kind': 'image', 'mime': 'image/png', 'bytes': len(DATA), 'sha256': DIGEST,
        'remote_key': KEY, 'remote_url': delete.UP.CDN + '/' + KEY,
        'was_mapped': True, 'retired_at': '2026-12-02', 'reason': 'capa trocada',
        'recovery_commit': '0' * 40, **changes,
    }


def cdn_with(files):
    ftp = FakeFTP()
    for key, data in files.items():
        parts = key.split('/')
        for depth in range(1, len(parts)):
            ftp.dirs.add('/'.join(parts[:depth]))
        ftp.files[key] = data
    return ftp


class SelectionTests(unittest.TestCase):
    def test_protected_probe_is_the_monitor_cdn_path(self):
        source = (HERE / 'monitor-cdn.mjs').read_text(encoding='utf-8')
        probe = re.search(r"CDN_PATH = '/(v1/[^']+)'", source).group(1)
        self.assertEqual(delete.PROTECTED_KEYS, frozenset({probe}))

    def test_selects_only_ledger_entries_by_url_or_key(self):
        ledger = {'version': 1, 'retired': [entry()]}
        self.assertEqual(delete.select_entries(ledger, [KEY]), [entry()])
        self.assertEqual(delete.select_entries(ledger, ['/images/reviews/loja/capa-antiga.png']), [entry()])
        self.assertEqual(delete.select_entries(ledger, ['public/images/reviews/loja/capa-antiga.png']), [entry()])
        with self.assertRaisesRegex(ValueError, 'selection required'):
            delete.select_entries(ledger, [])
        with self.assertRaisesRegex(ValueError, 'not in the retired ledger: /images/outra.png'):
            delete.select_entries(ledger, [KEY, '/images/outra.png'])

    def test_refuses_what_is_still_served_shared_protected_or_not_live(self):
        live = {'retired': [entry()]}
        delete.assert_deletable([entry()], {'assets': []}, {}, live)
        with self.assertRaisesRegex(ValueError, 'still used'):
            delete.assert_deletable([entry()], {'assets': [{'remote_key': KEY}]}, {}, live)
        with self.assertRaisesRegex(ValueError, 'still used'):
            delete.assert_deletable([entry()], {'assets': []}, {'/images/outra.png': entry()['remote_url']}, live)
        with self.assertRaisesRegex(ValueError, 'not retired in the production release'):
            delete.assert_deletable([entry()], {'assets': []}, {}, {'retired': []})
        with self.assertRaisesRegex(ValueError, 'not retired in the production release'):
            delete.assert_deletable([entry()], {'assets': []}, {}, {'retired': [entry(reason='outro')]})
        probe = next(iter(delete.PROTECTED_KEYS))
        protected = entry(remote_key=probe, remote_url=delete.UP.CDN + '/' + probe)
        with self.assertRaisesRegex(ValueError, 'protected monitor probe'):
            delete.assert_deletable([protected], {'assets': []}, {}, {'retired': [protected]})
        with self.assertRaisesRegex(ValueError, 'invalid remote_key'):
            delete.assert_deletable([entry(remote_key='v1/image/../x.png')], {'assets': []}, {}, live)


class DeleteTests(unittest.TestCase):
    def test_deletes_after_hash_check_keeps_backup_and_removes_the_empty_hash_dir(self):
        ftp = cdn_with({KEY: DATA})
        with tempfile.TemporaryDirectory() as backup:
            result = delete.delete_one(ftp, entry(), backup)
            self.assertEqual(result['status'], 'deleted')
            self.assertTrue(result['dir_removed'])
            self.assertNotIn(KEY, ftp.files)
            self.assertNotIn(f'v1/image/{DIGEST}', ftp.dirs)
            self.assertIn('v1/image', ftp.dirs)
            self.assertEqual(Path(backup, *KEY.split('/')).read_bytes(), DATA)
        again = delete.delete_one(ftp, entry(), tempfile.gettempdir())
        self.assertEqual(again['status'], 'already_absent')

    def test_refuses_divergent_bytes_and_keeps_the_file(self):
        ftp = cdn_with({KEY: b'outros bytes'})
        with tempfile.TemporaryDirectory() as backup:
            with self.assertRaisesRegex(ValueError, 'differ from the ledger'):
                delete.delete_one(ftp, entry(), backup)
        self.assertEqual(ftp.files[KEY], b'outros bytes')

    def test_keeps_the_hash_dir_when_another_file_remains(self):
        other = f'v1/image/{DIGEST}/outro-nome.png'
        ftp = cdn_with({KEY: DATA, other: DATA})
        with tempfile.TemporaryDirectory() as backup:
            result = delete.delete_one(ftp, entry(), backup)
        self.assertEqual(result['status'], 'deleted')
        self.assertFalse(result['dir_removed'])
        self.assertIn(other, ftp.files)

    def test_empty_leftover_dir_is_removed_even_when_the_file_is_gone(self):
        ftp = cdn_with({})
        ftp.dirs.update({'v1', 'v1/image', f'v1/image/{DIGEST}'})
        result = delete.delete_one(ftp, entry(), tempfile.gettempdir())
        self.assertEqual((result['status'], result['dir_removed']), ('already_absent', True))


class RestoreTests(unittest.TestCase):
    def test_restores_the_recovery_commit_bytes_and_refuses_other_bytes(self):
        with tempfile.TemporaryDirectory() as directory:
            repo = Path(directory)
            source = repo / 'public' / 'images' / 'reviews' / 'loja' / 'capa-antiga.png'
            source.parent.mkdir(parents=True)
            source.write_bytes(DATA)
            run = lambda *args: subprocess.run(['git', *args], cwd=repo, check=True, capture_output=True, text=True).stdout.strip()
            run('init', '--quiet')
            run('config', 'user.email', 'delete@example.test')
            run('config', 'user.name', 'Delete Test')
            run('add', '-A')
            run('commit', '--quiet', '-m', 'capa antiga')
            commit = run('rev-parse', 'HEAD')
            previous = delete.ROOT
            delete.ROOT = repo
            try:
                item = delete.restore_item(entry(recovery_commit=commit))
                ftp = FakeFTP()
                self.assertEqual(delete.UP._upload_one(ftp, item)['status'], 'uploaded')
                self.assertEqual(ftp.files[KEY], DATA)
                with self.assertRaisesRegex(ValueError, 'does not hold the retired bytes'):
                    delete.restore_item(entry(recovery_commit=commit, bytes=len(DATA) + 1))
            finally:
                delete.ROOT = previous


if __name__ == '__main__':
    unittest.main()
