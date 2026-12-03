import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { assertArchiveMedia, assertGitMediaTransition } from './archive-proof.mjs';

test('extracted archive accepts CDN-delivered Git-backed media, rejects included bytes and bad proof', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cdn-archive-proof-'));
  try {
    const original = JSON.parse(await readFile(new URL('../../data/media-manifest.json', import.meta.url)));
    const asset = original.assets.find((entry) => entry.verification_status === 'verified');
    const manifest = { ...original, assets: [asset] };
    await mkdir(path.join(root, 'data'), { recursive: true });
    await mkdir(path.join(root, 'src/lib/generated'), { recursive: true });
    const manifestPath = path.join(root, 'data/media-manifest.json');
    await writeFile(manifestPath, JSON.stringify(manifest));
    await writeFile(path.join(root, 'src/lib/generated/media-delivery-map.json'), JSON.stringify({ [asset.local_url]: asset.remote_url }));
    assert.doesNotThrow(() => assertArchiveMedia(root));
    const local = path.join(root, asset.source_path);
    await mkdir(path.dirname(local), { recursive: true });
    await writeFile(local, 'must not be packaged');
    assert.throws(() => assertArchiveMedia(root), /bytes entered the archive/);
    await rm(local);
    const unmapped = path.join(root, 'public/images/new-unmapped.webp');
    await mkdir(path.dirname(unmapped), { recursive: true });
    await writeFile(unmapped, 'unmapped bytes');
    assert.throws(() => assertArchiveMedia(root), /New\/unrecognized media/);
    const fallbackBytes = Buffer.from('unmapped bytes');
    const fallbackAsset = {
      ...asset,
      source_path: 'public/images/new-unmapped.webp',
      local_url: '/images/new-unmapped.webp',
      sha256: createHash('sha256').update(fallbackBytes).digest('hex'),
      bytes: fallbackBytes.length,
    };
    manifest.assets.push(fallbackAsset);
    await mkdir(path.join(root, 'scripts/media'), { recursive: true });
    await writeFile(path.join(root, 'scripts/media/local-fallback-media.json'), JSON.stringify({
      [fallbackAsset.source_path]: fallbackAsset.sha256,
    }));
    await writeFile(manifestPath, JSON.stringify(manifest));
    assert.doesNotThrow(() => assertArchiveMedia(root));
    await rm(unmapped);
    assert.throws(() => assertArchiveMedia(root), /fallback bytes missing/);
    manifest.assets.pop();
    await writeFile(path.join(root, 'scripts/media/local-fallback-media.json'), '{}');
    asset.verification_status = 'unverified';
    await writeFile(manifestPath, JSON.stringify(manifest));
    assert.throws(() => assertArchiveMedia(root), /proof failed/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('a passagem do deploy aceita a mídia que sai do mapa pelo registro de aposentadoria, e só ela', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cdn-archive-transition-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const writeJson = async (relative, value) => {
    await mkdir(path.dirname(path.join(root, relative)), { recursive: true });
    await writeFile(path.join(root, relative), JSON.stringify(value));
  };
  try {
    const bytes = Buffer.from('capa antiga');
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    const remoteKey = `v1/image/${sha256}/capa.webp`;
    const asset = {
      source_path: 'public/images/capa.webp', local_url: '/images/capa.webp', media_kind: 'image', mime: 'image/webp',
      bytes: bytes.length, sha256, remote_key: remoteKey, remote_url: `https://cdn.emcasacomcecilia.com/${remoteKey}`,
      verification_status: 'verified', verification_etag_or_digest: sha256, verified_at: '2026-09-07T00:00:00.000Z',
    };
    git('init', '-q');
    await writeJson('data/media-manifest.json', { manifest_version: 1, assets: [asset] });
    await writeJson('src/lib/generated/media-delivery-map.json', { [asset.local_url]: asset.remote_url });
    await mkdir(path.join(root, 'public/images'), { recursive: true });
    await writeFile(path.join(root, asset.source_path), bytes);
    git('add', '-A');
    git('commit', '-q', '-m', 'no ar');
    const deployed = git('rev-parse', 'HEAD');

    const entry = {
      local_url: asset.local_url, source_path: asset.source_path, media_kind: 'image', mime: 'image/webp', bytes: bytes.length, sha256,
      remote_key: remoteKey, remote_url: asset.remote_url, was_mapped: true, retired_at: '2026-12-02', reason: 'capa trocada', recovery_commit: deployed,
    };
    const target = async ({ ledger, keepOriginal = false }) => {
      git('checkout', '-q', '--detach', deployed);
      await writeJson('data/media-manifest.json', { manifest_version: 1, assets: [] });
      await writeJson('src/lib/generated/media-delivery-map.json', {});
      if (ledger) await writeJson('scripts/media/retired-media.json', ledger);
      if (!keepOriginal) git('rm', '-q', asset.source_path);
      git('add', '-A');
      git('commit', '-q', '-m', 'aposenta');
      return git('rev-parse', 'HEAD');
    };

    const retiredOk = await target({ ledger: { version: 1, retired: [entry] } });
    const withoutLedger = await target({ ledger: null });
    const keptOriginal = await target({ ledger: { version: 1, retired: [entry] }, keepOriginal: true });
    const wrongRecovery = await target({ ledger: { version: 1, retired: [{ ...entry, recovery_commit: '0'.repeat(40) }] } });
    assert.doesNotThrow(() => assertGitMediaTransition(root, deployed, retiredOk));
    assert.throws(() => assertGitMediaTransition(root, deployed, withoutLedger), /removed or changed a deployed identity/);
    assert.throws(() => assertGitMediaTransition(root, deployed, keptOriginal), /original is still present/);
    assert.throws(() => assertGitMediaTransition(root, deployed, wrongRecovery), /recovery_commit does not hold/);

    // Depois do deploy da aposentadoria, o registro do que está no ar não pode encolher.
    const retiredDeployed = await target({ ledger: { version: 1, retired: [entry] } });
    git('checkout', '-q', '--detach', retiredDeployed);
    await writeJson('scripts/media/retired-media.json', { version: 1, retired: [] });
    git('add', '-A');
    git('commit', '-q', '-m', 'apaga o registro');
    assert.throws(() => assertGitMediaTransition(root, retiredDeployed, git('rev-parse', 'HEAD')), /append-only/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
