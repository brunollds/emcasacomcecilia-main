import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import test from 'node:test';
import { validateStagedMediaCandidate, validateStagedMediaDelta } from './candidate-proof.mjs';
import { validatePhase5 } from './phase5-export.mjs';

const exec = promisify(execFile);

function asset(sourcePath, bytes) {
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const localUrl = `/${sourcePath.slice(7)}`;
  return {
    source_path: sourcePath, local_url: localUrl, media_kind: 'image', mime: 'image/png',
    bytes: bytes.length, sha256, original_filename: path.basename(sourcePath),
    storage_filename: path.basename(sourcePath), remote_key: `v1/image/${sha256}/${path.basename(sourcePath)}`,
    remote_url: `https://cdn.emcasacomcecilia.com/v1/image/${sha256}/${path.basename(sourcePath)}`,
    verification_status: 'verified', verification_etag_or_digest: sha256,
    verified_at: '2026-09-07T00:00:00.000Z',
  };
}

test('validates the exact staged tree and rejects partial media staging', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cdn-candidate-proof-'));
  try {
    const first = asset('public/images/first.png', Buffer.from('first'));
    await mkdir(path.join(root, 'data'), { recursive: true });
    await mkdir(path.join(root, 'src/lib/generated'), { recursive: true });
    await mkdir(path.join(root, 'scripts/media'), { recursive: true });
    await mkdir(path.join(root, 'src/lib'), { recursive: true });
    await mkdir(path.join(root, 'public/images'), { recursive: true });
    await writeFile(path.join(root, 'data/media-manifest.json'), JSON.stringify({ manifest_version: 1, origin: 'https://cdn.emcasacomcecilia.com', assets: [first] }));
    await writeFile(path.join(root, 'src/lib/generated/media-delivery-map.json'), JSON.stringify({ [first.local_url]: first.remote_url }));
    await writeFile(path.join(root, 'scripts/media/legacy-archive-media.json'), '{}');
    await writeFile(path.join(root, 'scripts/media/local-fallback-media.json'), '{}');
    for (const relative of ['scripts/media/phase5-export.mjs', 'scripts/media/archive-proof.mjs', 'scripts/media/video-asset-proof.mjs', 'scripts/media/library.mjs', 'src/lib/media-delivery.mjs']) {
      await copyFile(path.join(process.cwd(), relative), path.join(root, relative));
    }
    await writeFile(path.join(root, 'public/images/first.png'), 'first');
    await writeFile(path.join(root, '.gitattributes'), 'public/images/first.png -text export-ignore\n');
    await exec('git', ['init', '--quiet'], { cwd: root });
    await exec('git', ['config', 'user.email', 'candidate@example.test'], { cwd: root });
    await exec('git', ['config', 'user.name', 'Candidate Test'], { cwd: root });
    await exec('git', ['add', '.'], { cwd: root });
    await exec('git', ['commit', '--quiet', '-m', 'baseline'], { cwd: root });

    const secondBytes = Buffer.from('second');
    const second = asset('public/images/second.png', secondBytes);
    await writeFile(path.join(root, second.source_path), secondBytes);
    await writeFile(path.join(root, 'data/media-manifest.json'), JSON.stringify({ manifest_version: 1, origin: 'https://cdn.emcasacomcecilia.com', assets: [first, second] }));
    await writeFile(path.join(root, 'src/lib/generated/media-delivery-map.json'), JSON.stringify({ [first.local_url]: first.remote_url, [second.local_url]: second.remote_url }));
    const phase5 = await validatePhase5({ repoRoot: root });
    await writeFile(path.join(root, '.gitattributes'), phase5.expectedAttributes);

    await exec('git', ['add', 'data/media-manifest.json', 'src/lib/generated/media-delivery-map.json', second.source_path], { cwd: root });
    await assert.rejects(validateStagedMediaCandidate({ root }), /Staged \.gitattributes/);
    await exec('git', ['add', '.gitattributes'], { cwd: root });
    await assert.doesNotReject(validateStagedMediaCandidate({ root }));
    await writeFile(path.join(root, 'scripts/media/phase5-export.mjs'), 'throw new Error("working tree skew");\n');
    await assert.doesNotReject(validateStagedMediaCandidate({ root }));
    await assert.doesNotReject(Promise.resolve(validateStagedMediaDelta({ root })));

    await writeFile(path.join(root, 'public/images/unmapped.png'), 'unmapped');
    await exec('git', ['add', 'public/images/unmapped.png'], { cwd: root });
    assert.throws(() => validateStagedMediaDelta({ root }), /manifest identity/);
    await assert.rejects(validateStagedMediaCandidate({ root }), /New\/unrecognized media/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

async function baselineRepo(prefix) {
  const root = await mkdtemp(path.join(os.tmpdir(), prefix));
  const first = asset('public/images/first.png', Buffer.from('first'));
  for (const dir of ['data', 'src/lib/generated', 'scripts/media', 'public/images']) await mkdir(path.join(root, dir), { recursive: true });
  await writeFile(path.join(root, 'data/media-manifest.json'), JSON.stringify({ manifest_version: 1, origin: 'https://cdn.emcasacomcecilia.com', assets: [first] }));
  await writeFile(path.join(root, 'src/lib/generated/media-delivery-map.json'), JSON.stringify({ [first.local_url]: first.remote_url }));
  await writeFile(path.join(root, 'scripts/media/legacy-archive-media.json'), '{}');
  await writeFile(path.join(root, 'scripts/media/local-fallback-media.json'), '{}');
  for (const relative of ['scripts/media/phase5-export.mjs', 'scripts/media/archive-proof.mjs', 'scripts/media/video-asset-proof.mjs', 'scripts/media/library.mjs', 'src/lib/media-delivery.mjs']) {
    await copyFile(path.join(process.cwd(), relative), path.join(root, relative));
  }
  await writeFile(path.join(root, 'public/images/first.png'), 'first');
  await writeFile(path.join(root, '.gitattributes'), 'public/images/first.png -text export-ignore\n');
  await exec('git', ['init', '--quiet'], { cwd: root });
  await exec('git', ['config', 'user.email', 'candidate@example.test'], { cwd: root });
  await exec('git', ['config', 'user.name', 'Candidate Test'], { cwd: root });
  await exec('git', ['add', '.'], { cwd: root });
  await exec('git', ['commit', '--quiet', '-m', 'baseline'], { cwd: root });
  const recoveryCommit = (await exec('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  return { root, first, recoveryCommit };
}

async function stageRetirement({ root, first, recoveryCommit }, { ledger = true, removeOriginal = true } = {}) {
  await writeFile(path.join(root, 'data/media-manifest.json'), JSON.stringify({ manifest_version: 1, origin: 'https://cdn.emcasacomcecilia.com', assets: [] }));
  await writeFile(path.join(root, 'src/lib/generated/media-delivery-map.json'), '{}');
  await writeFile(path.join(root, '.gitattributes'), '');
  if (ledger) {
    const { verification_status: _status, verification_etag_or_digest: _digest, verified_at: _at, original_filename: _original, storage_filename: _storage, ...identity } = first;
    await writeFile(path.join(root, 'scripts/media/retired-media.json'), JSON.stringify({
      version: 1,
      retired: [{ ...identity, was_mapped: true, retired_at: '2026-12-02', reason: 'capa trocada no artigo', recovery_commit: recoveryCommit }],
    }));
  }
  if (removeOriginal) await exec('git', ['rm', '--quiet', first.source_path], { cwd: root });
  await exec('git', ['add', '-A'], { cwd: root });
}

test('aceita apagar do índice a mídia aposentada, no delta e na árvore do candidato', async () => {
  const repo = await baselineRepo('cdn-candidate-retire-');
  try {
    await stageRetirement(repo);
    assert.doesNotThrow(() => validateStagedMediaDelta({ root: repo.root }));
    const phase5 = await validatePhase5({ repoRoot: repo.root });
    assert.doesNotMatch(phase5.block, /first\.png/);
    await writeFile(path.join(repo.root, '.gitattributes'), phase5.expectedAttributes);
    await exec('git', ['add', '.gitattributes'], { cwd: repo.root });
    await assert.doesNotReject(validateStagedMediaCandidate({ root: repo.root }));
  } finally {
    await rm(repo.root, { recursive: true, force: true });
  }
});

test('recusa apagar mídia fora do registro e registro com o original ainda no índice', async () => {
  const withoutLedger = await baselineRepo('cdn-candidate-no-ledger-');
  try {
    await stageRetirement(withoutLedger, { ledger: false });
    assert.throws(() => validateStagedMediaDelta({ root: withoutLedger.root }), /deletion is forbidden: .* is not in scripts\/media\/retired-media\.json/);
    await assert.rejects(validateStagedMediaCandidate({ root: withoutLedger.root }), /previously exported (?:manifest )?entry removed/);
  } finally {
    await rm(withoutLedger.root, { recursive: true, force: true });
  }
  const keptOriginal = await baselineRepo('cdn-candidate-kept-');
  try {
    await stageRetirement(keptOriginal, { removeOriginal: false });
    assert.throws(() => validateStagedMediaDelta({ root: keptOriginal.root }), /original is still present: public\/images\/first\.png/);
    await assert.rejects(validateStagedMediaCandidate({ root: keptOriginal.root }), /original is still present: public\/images\/first\.png/);
  } finally {
    await rm(keptOriginal.root, { recursive: true, force: true });
  }
});
