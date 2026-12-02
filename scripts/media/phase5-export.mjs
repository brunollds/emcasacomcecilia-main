import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateMediaAssetAvailability } from './video-asset-proof.mjs';
import { createMediaResolver } from '../../src/lib/media-delivery.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_REPO_ROOT = path.resolve(SCRIPT_DIR, '../..');
const execFileAsync = promisify(execFile);
const START_MARKER = '# BEGIN MANAGED PHASE5 CDN EXPORT ALLOWLIST';
const END_MARKER = '# END MANAGED PHASE5 CDN EXPORT ALLOWLIST';

function parseArgs(argv) {
  const options = { check: false, write: false, json: false, recoveryCommits: false };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--check') options.check = true;
    else if (argument === '--write') options.write = true;
    else if (argument === '--json') options.json = true;
    else if (argument === '--repo-root') options.repoRoot = argv[++index];
    else if (argument === '--base') options.base = argv[++index];
    else if (argument === '--recovery-commits') options.recoveryCommits = true;
    else if (argument === '--help' || argument === '-h') options.help = true;
    else throw new Error(`Unknown argument: ${argument}`);
  }
  if (options.check && options.write) throw new Error('--check and --write are mutually exclusive');
  return options;
}

function fail(message) {
  throw new Error(message);
}

function escapeGitAttributesPath(value) {
  if (/[\s\\#*?\[\]!]/.test(value)) {
    const escapedPattern = value.replace(/[\\#*?\[\]!]/g, '\\$&');
    return JSON.stringify(escapedPattern);
  }
  return value
    .replaceAll('\\', '\\\\')
    .replace(/^!/, '\\!');
}

export function gitAttributesPattern(value) {
  return escapeGitAttributesPath(value);
}

function managedBlock(localUrls) {
  const lines = [
    START_MARKER,
    '# Exact CDN-verified paths only. Originals stay in the repository and on disk.',
    '# Buildproof files (data/media-manifest.json and scripts/media/*) remain included.',
    ...localUrls.map((localUrl) => `${escapeGitAttributesPath(`public${localUrl}`)} -text export-ignore`),
    END_MARKER,
  ];
  return lines.join('\n');
}

function replaceManagedBlock(existing, block) {
  const starts = existing.match(new RegExp(START_MARKER, 'g')) ?? [];
  const ends = existing.match(new RegExp(END_MARKER, 'g')) ?? [];
  if (starts.length > 1 || ends.length > 1) fail('Duplicate Phase 5 managed markers in .gitattributes');
  const start = existing.indexOf(START_MARKER);
  const end = existing.indexOf(END_MARKER);
  if (start < 0 && end < 0) return `${existing.trimEnd()}\n\n${block}\n`;
  if (start < 0 || end < start) fail('Malformed Phase 5 managed block in .gitattributes');
  const afterEnd = end + END_MARKER.length;
  return `${existing.slice(0, start).trimEnd()}\n\n${block}\n${existing.slice(afterEnd).replace(/^\s*/, '')}`;
}

function normalizeLineEndings(value) {
  return value.replaceAll('\r\n', '\n');
}

async function readJson(repoRoot, relativePath) {
  return JSON.parse(await readFile(path.join(repoRoot, relativePath), 'utf8'));
}

function gitPath(relativePath) {
  if (typeof relativePath !== 'string' || path.isAbsolute(relativePath) || relativePath.includes('\\')
    || relativePath.split('/').some((part) => part === '..' || part === '.')) {
    fail(`unsafe Git path: ${relativePath}`);
  }
  return relativePath;
}

async function resolveCommit(repoRoot, revision) {
  try {
    const { stdout } = await execFileAsync('git', ['rev-parse', '--verify', '--end-of-options', `${revision}^{commit}`], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    return stdout.trim();
  } catch (error) {
    fail(`cannot resolve Git baseline ${revision}: ${error.message}`);
  }
}

async function readHeadJson(repoRoot, headSha, relativePath) {
  try {
    const { stdout } = await execFileAsync('git', ['show', `${headSha}:${gitPath(relativePath)}`], {
      cwd: repoRoot,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
    return JSON.parse(stdout);
  } catch (error) {
    fail(`cannot read Git baseline ${relativePath}: ${error.message}`);
  }
}

async function hashFile(filePath) {
  const contents = await readFile(filePath);
  return { bytes: contents.length, sha256: createHash('sha256').update(contents).digest('hex') };
}

function assertAssetIdentity(asset, localUrl, remoteUrl) {
  if (!asset) fail(`map asset missing from manifest: ${localUrl}`);
  if (asset.local_url !== localUrl) fail(`manifest local_url mismatch: ${localUrl}`);
  if (asset.source_path !== `public${localUrl}`) fail(`manifest source_path mismatch: ${localUrl}`);
  if (!['image', 'video'].includes(asset.media_kind)) fail(`unsupported Phase 5 media kind: ${localUrl}`);
  if (asset.verification_status !== 'verified') fail(`asset is not independently verified: ${localUrl}`);
  if (asset.verification_etag_or_digest !== asset.sha256) fail(`verification digest mismatch: ${localUrl}`);
  if (asset.remote_url !== remoteUrl) fail(`map remote_url mismatch: ${localUrl}`);
  if (!Number.isSafeInteger(asset.bytes) || asset.bytes <= 0) fail(`invalid manifest byte count: ${localUrl}`);
  if (!/^[a-f0-9]{64}$/.test(asset.sha256)) fail(`invalid manifest SHA-256: ${localUrl}`);
}

function assertMapShape(map) {
  if (!map || Array.isArray(map) || typeof map !== 'object') fail('delivery map must be an object');
  for (const [localUrl, remoteUrl] of Object.entries(map)) {
    if (typeof localUrl !== 'string' || typeof remoteUrl !== 'string') fail('delivery map contains a non-string entry');
    if (!/^\/(?:images|videos)\//.test(localUrl) || /[\\?#]|%2f|%5c/i.test(localUrl)) {
      fail(`unsafe mapped local path: ${localUrl}`);
    }
  }
}

function assertManifestShape(manifest) {
  if (!manifest || manifest.manifest_version !== 1 || !Array.isArray(manifest.assets)) {
    fail('manifest must be version 1 with an assets array');
  }
  const seen = new Set();
  for (const asset of manifest.assets) {
    if (!asset || typeof asset.local_url !== 'string') fail('manifest contains an invalid asset');
    if (seen.has(asset.local_url)) fail(`manifest contains duplicate local_url: ${asset.local_url}`);
    seen.add(asset.local_url);
  }
}

export const RETIRED_LEDGER_PATH = 'scripts/media/retired-media.json';
const RETIRED_REMOTE_KEY = /^v1\/(image|video)\/([a-f0-9]{64})\/[A-Za-z0-9][A-Za-z0-9._-]{0,254}$/;
const RETIRED_IDENTITY = ['source_path', 'media_kind', 'mime', 'bytes', 'sha256', 'remote_key', 'remote_url'];

export function emptyRetiredLedger() {
  return { version: 1, retired: [] };
}

function assertRetiredShape(ledger, label) {
  if (!ledger || ledger.version !== 1 || !Array.isArray(ledger.retired)) fail(`${label} retired ledger must be version 1 with a retired array`);
  const seen = new Set();
  for (const entry of ledger.retired) {
    const url = entry?.local_url;
    if (typeof url !== 'string' || !/^\/(?:images|videos)\//.test(url)) fail(`${label} retired ledger has an invalid local_url`);
    if (seen.has(url)) fail(`retired ledger lists ${url} twice`);
    seen.add(url);
    if (entry.source_path !== `public${url}`) fail(`retired source_path mismatch: ${url}`);
    const key = RETIRED_REMOTE_KEY.exec(entry.remote_key ?? '');
    if (!key || key[1] !== entry.media_kind || key[2] !== entry.sha256) fail(`retired remote_key does not match kind and SHA-256: ${url}`);
    if (entry.remote_url !== `https://cdn.emcasacomcecilia.com/${entry.remote_key}`) fail(`retired remote_url mismatch: ${url}`);
    if (!Number.isSafeInteger(entry.bytes) || entry.bytes <= 0) fail(`retired byte count invalid: ${url}`);
    if (typeof entry.was_mapped !== 'boolean') fail(`retired was_mapped must be a boolean: ${url}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.retired_at ?? '')) fail(`retired_at must be YYYY-MM-DD: ${url}`);
    if (typeof entry.reason !== 'string' || !entry.reason.trim()) fail(`retired reason is required: ${url}`);
    if (!/^[a-f0-9]{40}$/.test(entry.recovery_commit ?? '')) fail(`retired recovery_commit must be a full commit SHA: ${url}`);
  }
}

// O registro de aposentadoria é a única porta para uma mídia sair do mapa e do manifesto. Só cresce;
// cada entrada nova copia a identidade que o manifesto tinha na base, aponta um commit que guarda os
// mesmos bytes (para restaurar) e exige a mídia fora do mapa, do manifesto e do original.
// isPresent(sourcePath) e recoveryDigest(commit, sourcePath) vêm de quem chama: o disco, o índice ou
// a árvore do candidato.
export function validateRetiredLedger({ retired, baselineRetired, map, manifest, baselineMap, baselineManifest, isPresent, recoveryDigest }) {
  assertRetiredShape(retired, 'current');
  assertRetiredShape(baselineRetired, 'baseline');
  if (retired.retired.length < baselineRetired.retired.length) fail('retired ledger is append-only: entries were removed');
  baselineRetired.retired.forEach((entry, index) => {
    if (JSON.stringify(entry) !== JSON.stringify(retired.retired[index])) fail(`retired ledger is append-only: ${entry.local_url} changed or moved`);
  });
  const manifestUrls = new Set(manifest.assets.map((asset) => asset.local_url));
  const baselineAssets = new Map(baselineManifest.assets.map((asset) => [asset.local_url, asset]));
  for (const entry of retired.retired) {
    if (Object.hasOwn(map, entry.local_url)) fail(`retired media is still mapped: ${entry.local_url}`);
    if (manifestUrls.has(entry.local_url)) fail(`retired media is still in the manifest: ${entry.local_url}`);
    if (isPresent(entry.source_path)) fail(`retired media original is still present: ${entry.source_path}`);
  }
  for (const entry of retired.retired.slice(baselineRetired.retired.length)) {
    const before = baselineAssets.get(entry.local_url);
    if (!before) fail(`retired media was not in the baseline manifest: ${entry.local_url}`);
    for (const field of RETIRED_IDENTITY) {
      if (entry[field] !== before[field]) fail(`retired ${field} differs from the baseline manifest: ${entry.local_url}`);
    }
    const wasMapped = Object.hasOwn(baselineMap, entry.local_url);
    if (entry.was_mapped !== wasMapped) fail(`retired was_mapped differs from the baseline map: ${entry.local_url}`);
    if (wasMapped && baselineMap[entry.local_url] !== entry.remote_url) fail(`retired remote_url differs from the baseline map: ${entry.local_url}`);
    const recovered = recoveryDigest(entry.recovery_commit, entry.source_path);
    if (!recovered || recovered.bytes !== entry.bytes || recovered.sha256 !== entry.sha256) {
      fail(`retired recovery_commit does not hold the retired bytes: ${entry.local_url}`);
    }
  }
  return new Map(retired.retired.map((entry) => [entry.local_url, entry]));
}

// Mídia verificada no CDN não some do manifesto sem passar pelo registro.
function assertVerifiedManifestMonotonic(manifest, baselineManifest, retiredByUrl) {
  const current = new Set(manifest.assets.map((asset) => asset.local_url));
  for (const asset of baselineManifest.assets) {
    if (asset.verification_status !== 'verified' || current.has(asset.local_url) || retiredByUrl.has(asset.local_url)) continue;
    fail(`verified manifest entry removed without retirement: ${asset.local_url}`);
  }
}

export function gitBlobDigest(repoRoot, revision, relativePath) {
  try {
    const contents = execFileSync('git', ['show', `${revision}:${gitPath(relativePath)}`], { cwd: repoRoot, maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    return { bytes: contents.length, sha256: createHash('sha256').update(contents).digest('hex') };
  } catch {
    return null;
  }
}

function readHeadJsonOptional(repoRoot, headSha, relativePath, fallback) {
  try {
    return JSON.parse(execFileSync('git', ['show', `${headSha}:${gitPath(relativePath)}`], { cwd: repoRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }));
  } catch (error) {
    if (error instanceof SyntaxError) fail(`Git baseline ${relativePath} is not valid JSON`);
    return fallback;
  }
}

function assertMonotonicBaseline(currentMap, currentManifest, baselineMap, baselineManifest, fallback, retiredByUrl) {
  const baselineAssets = new Map((baselineManifest.assets ?? []).map((asset) => [asset.local_url, asset]));
  const currentAssets = new Map((currentManifest.assets ?? []).map((asset) => [asset.local_url, asset]));
  for (const [localUrl, baselineRemoteUrl] of Object.entries(baselineMap)) {
    if (retiredByUrl.has(localUrl)) continue;
    const baselineAsset = baselineAssets.get(localUrl);
    const currentAsset = currentAssets.get(localUrl);
    if (!baselineAsset || !currentAsset) fail(`previously exported manifest entry removed: ${localUrl}`);
    if (!(localUrl in currentMap)) {
      if (baselineAsset.sha256 === currentAsset.sha256 && fallback[currentAsset.source_path] === currentAsset.sha256) continue;
      fail(`previously exported entry removed: ${localUrl}`);
    }
    if (currentMap[localUrl] !== baselineRemoteUrl) fail(`previously exported mapping changed: ${localUrl}`);
    if (currentAsset.sha256 !== baselineAsset.sha256) fail(`previously exported hash changed: ${localUrl}`);
    if (currentAsset.remote_url !== baselineAsset.remote_url) fail(`previously exported identity changed: ${localUrl}`);
    if (currentAsset.bytes !== baselineAsset.bytes) fail(`previously exported byte count changed: ${localUrl}`);
    if (currentAsset.mime !== baselineAsset.mime) fail(`previously exported MIME changed: ${localUrl}`);
    if (currentAsset.media_kind !== baselineAsset.media_kind) fail(`previously exported media kind changed: ${localUrl}`);
  }
}

// baseRevision: contra o que comparar (o HEAD no commit local; no CI, a base do PR, porque lá o HEAD é o próprio candidato).
// presenceRoot: onde conferir que o original aposentado saiu (o disco, ou a árvore extraída do candidato).
export async function validatePhase5({ repoRoot = DEFAULT_REPO_ROOT, baseRevision = 'HEAD', manifestPath = 'data/media-manifest.json', mapPath = 'src/lib/generated/media-delivery-map.json', attributesPath = '.gitattributes', fallbackPath = 'scripts/media/local-fallback-media.json', retiredPath = RETIRED_LEDGER_PATH, manifestValue, mapValue, attributesValue, fallbackValue, retiredValue, presenceRoot } = {}) {
  const resolvedRoot = path.resolve(repoRoot);
  const manifest = manifestValue ?? await readJson(resolvedRoot, manifestPath);
  const map = mapValue ?? await readJson(resolvedRoot, mapPath);
  const headSha = await resolveCommit(resolvedRoot, baseRevision);
  const baselineManifest = await readHeadJson(resolvedRoot, headSha, manifestPath);
  const baselineMap = await readHeadJson(resolvedRoot, headSha, mapPath);
  let fallback = fallbackValue;
  if (fallback === undefined) {
    try {
      fallback = JSON.parse(await readFile(path.join(resolvedRoot, fallbackPath), 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') fail(`cannot read local fallback policy: ${error.message}`);
      fallback = {};
    }
  }
  assertManifestShape(manifest);
  assertManifestShape(baselineManifest);
  assertMapShape(map);
  assertMapShape(baselineMap);
  try {
    createMediaResolver(map);
  } catch (error) {
    fail(`delivery map is invalid: ${error.message}`);
  }
  let retired = retiredValue;
  if (retired === undefined) {
    try {
      retired = JSON.parse(await readFile(path.join(resolvedRoot, retiredPath), 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') fail(`cannot read retired ledger: ${error.message}`);
      retired = emptyRetiredLedger();
    }
  }
  const presence = path.resolve(presenceRoot ?? resolvedRoot);
  const retiredByUrl = validateRetiredLedger({
    retired,
    baselineRetired: readHeadJsonOptional(resolvedRoot, headSha, retiredPath, emptyRetiredLedger()),
    map,
    manifest,
    baselineMap,
    baselineManifest,
    isPresent: (sourcePath) => existsSync(path.join(presence, sourcePath)),
    recoveryDigest: (commit, sourcePath) => gitBlobDigest(resolvedRoot, commit, sourcePath),
  });
  assertMonotonicBaseline(map, manifest, baselineMap, baselineManifest, fallback, retiredByUrl);
  assertVerifiedManifestMonotonic(manifest, baselineManifest, retiredByUrl);
  const mapEntries = Object.entries(map);
  if (new Set(mapEntries.map(([localUrl]) => localUrl)).size !== mapEntries.length) fail('delivery map contains duplicate local URLs');

  const manifestByLocal = new Map();
  for (const asset of manifest.assets ?? []) {
    if (manifestByLocal.has(asset.local_url)) fail(`manifest contains duplicate local_url: ${asset.local_url}`);
    manifestByLocal.set(asset.local_url, asset);
  }

  const checked = [];
  for (const [localUrl, remoteUrl] of mapEntries.sort(([a], [b]) => a.localeCompare(b, 'en'))) {
      if (!/^\/(images|videos)\//.test(localUrl)) fail(`mapped asset outside public media scope: ${localUrl}`);
      const asset = manifestByLocal.get(localUrl);
      assertAssetIdentity(asset, localUrl, remoteUrl);
      const proof = validateMediaAssetAvailability({ assetUrl: localUrl, repoRoot: resolvedRoot, manifest, map, requireRemote: true });
      if (!proof.ok || proof.mode !== 'cdn') fail(`CDN proof failed: ${localUrl}${proof.reason ? ` (${proof.reason})` : ''}`);
      const localPath = path.join(resolvedRoot, asset.source_path);
      let local = null;
      try {
        local = await hashFile(localPath);
      } catch (error) {
        if (error.code !== 'ENOENT') fail(`local asset unreadable: ${localUrl} (${error.message})`);
      }
      if (!local) fail(`Git recovery original missing: ${localUrl}; retain the verified bytes before export`);
      if (local && local.bytes !== asset.bytes) fail(`local byte count mismatch: ${localUrl}`);
      if (local && local.sha256 !== asset.sha256) fail(`local SHA-256 mismatch: ${localUrl}`);
      checked.push({ localUrl, sourcePath: asset.source_path, mediaKind: asset.media_kind, bytes: asset.bytes, sha256: asset.sha256, remoteUrl, localPresent: Boolean(local) });
  }

  const counts = {
    assets: checked.length,
    images: checked.filter((entry) => entry.mediaKind === 'image').length,
    videos: checked.filter((entry) => entry.mediaKind === 'video').length,
    rawBytes: checked.reduce((total, entry) => total + entry.bytes, 0),
  };
  const existing = attributesValue ?? await readFile(path.join(resolvedRoot, attributesPath), 'utf8');
  assertNoBroadPublicRules(existing);
  const block = managedBlock(checked.map((entry) => entry.localUrl));
  const expectedAttributes = replaceManagedBlock(existing, block);
  if (attributesPath === '.gitattributes' && expectedAttributes.includes('public/** export-ignore')) fail('wildcard public export is forbidden');
  return {
    manifest,
    map,
    checked,
    counts,
    block,
    existingAttributes: existing,
    expectedAttributes,
    attributesChanged: normalizeLineEndings(existing) !== normalizeLineEndings(expectedAttributes),
  };
}

// Os commits de recuperação das entradas que o registro ganhou desde a base: o CI os busca antes do --check,
// porque o checkout raso não traz o histórico.
export async function newRecoveryCommits({ repoRoot = DEFAULT_REPO_ROOT, baseRevision = 'HEAD', retiredPath = RETIRED_LEDGER_PATH } = {}) {
  const resolvedRoot = path.resolve(repoRoot);
  const baseSha = await resolveCommit(resolvedRoot, baseRevision);
  let current;
  try {
    current = JSON.parse(await readFile(path.join(resolvedRoot, retiredPath), 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') fail(`cannot read retired ledger: ${error.message}`);
    return [];
  }
  const baseline = readHeadJsonOptional(resolvedRoot, baseSha, retiredPath, emptyRetiredLedger());
  assertRetiredShape(current, 'current');
  assertRetiredShape(baseline, 'baseline');
  return [...new Set(current.retired.slice(baseline.retired.length).map((entry) => entry.recovery_commit))];
}

function assertNoBroadPublicRules(attributes) {
  const outsideManaged = attributes.replace(/# BEGIN MANAGED PHASE5 CDN EXPORT ALLOWLIST[\s\S]*?# END MANAGED PHASE5 CDN EXPORT ALLOWLIST\s*/g, '');
  for (const line of outsideManaged.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^public(?:\/|\s)/.test(trimmed) && /export-ignore/.test(trimmed) && /[*?\[\]]/.test(trimmed)) {
      fail(`broad public export rule is forbidden: ${trimmed}`);
    }
  }
}

export function formatReport(result) {
  return {
    ok: true,
    mode: 'incremental-cdn-export',
    allowlist: result.counts,
    attributesChanged: result.attributesChanged,
    managedBlockLines: result.checked.length,
    checked: result.checked,
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write('Usage: node scripts/media/phase5-export.mjs [--check|--write|--recovery-commits] [--json] [--repo-root PATH] [--base REV]\n');
    return;
  }
  if (options.recoveryCommits) {
    for (const sha of await newRecoveryCommits({ repoRoot: options.repoRoot, baseRevision: options.base })) process.stdout.write(`${sha}\n`);
    return;
  }
  const result = await validatePhase5({ repoRoot: options.repoRoot, baseRevision: options.base });
  if (options.write) {
    const { writeFile } = await import('node:fs/promises');
    await writeFile(path.join(path.resolve(options.repoRoot ?? DEFAULT_REPO_ROOT), '.gitattributes'), result.expectedAttributes, 'utf8');
  }
  if (options.check && result.attributesChanged) fail('.gitattributes does not match the exact Phase 5 managed block');
  const report = formatReport(result);
  if (options.json) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  else process.stdout.write(`Phase 5 ${options.write ? 'block generated' : 'check passed'}: ${report.allowlist.assets} assets (${report.allowlist.images} images, ${report.allowlist.videos} videos), ${report.allowlist.rawBytes} raw bytes.\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    process.stderr.write(`Phase 5 export failed: ${error.message}\n`);
    process.exitCode = 1;
  });
}
