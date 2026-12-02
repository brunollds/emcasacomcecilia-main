#!/usr/bin/env node
// Relatório das mídias do CDN que nenhuma página usa (Fase 1 da aposentadoria).
// Só lê: não altera mapa, manifesto, public/ nem o CDN. O --write vem na Fase 2a.

import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { buildReferenceIndex, toPosix } from './library.mjs';

// Registros da própria mídia: citam toda imagem e não contam como uso.
export const MEDIA_REGISTRY_FILES = new Set([
  'data/media-manifest.json',
  'src/lib/generated/media-delivery-map.json',
  'data/media-delivery-review-batch.json',
  'data/media-delivery-site-batch.json',
  'scripts/media/legacy-archive-media.json',
  'scripts/media/local-fallback-media.json',
  'scripts/media/retired-media.json',
]);
const REGISTRY_PATTERN = /^data\/media-(upload|verify)-[^/]*\.json$/;
const HISTORY_PATHS = ['content', 'src', 'data', ':(exclude)src/lib/generated'];
// O que uma árvore leva ao site. Os índices gerados saem do conteúdo; do public/ entram os arquivos
// de texto servidos como estão (HTML, JSON), e as imagens e vídeos ficam de fora: são binários e
// multiplicam por 15 o tempo de cada branch.
const TREE_PATHS = ['content', 'src', 'data', 'scripts', 'public', 'next.config.mjs', ':(exclude)src/lib/generated', ':(exclude)data/media-*.json', ':(exclude)scripts/media/*.json', ':(exclude)public/images', ':(exclude)public/videos'];
const EMBED_PATTERN = /!\[[^\]]*\]\(|<img\b/i;
const TEXT_EXTENSIONS = /\.(css|html?|jsx?|json|md|mdx|mjs|scss|tsx?|txt|xml|ya?ml)$/i;
const COVER_PATTERN = /(capa|hero|cover|-og|social|thumb|banner)/i;
const LOCAL_TOKEN = /(?:public[\\/])?(?:images|videos)[\\/][^\s"'`()<>\]?#|,]+/g;
const REMOTE_TOKEN = /v1\/(?:image|video)\/[0-9a-f]{64}\/[^\s"'`()<>\]?#|,]+/g;

export function isRegistryFile(file) {
  return MEDIA_REGISTRY_FILES.has(file) || REGISTRY_PATTERN.test(file);
}

// Normaliza o que aparece no texto para a forma do manifesto: /images/... ou v1/image/<sha>/<nome>.
export function extractMediaTokens(text) {
  const tokens = new Set();
  for (const match of text.matchAll(LOCAL_TOKEN)) {
    let token = match[0].replaceAll('\\', '/').replace(/^public\//, '').replace(/[.:;]+$/, '');
    try { token = decodeURI(token); } catch { /* fica como está */ }
    tokens.add(`/${token}`);
  }
  for (const match of text.matchAll(REMOTE_TOKEN)) tokens.add(match[0].replace(/[.:;]+$/, ''));
  return tokens;
}

export function assetKeys(asset) {
  return [asset.local_url, asset.remote_key].filter(Boolean);
}

// O texto pode trazer o caminho cru ou codificado (%20, %C3%A7). O git grep -F procura as duas
// formas, e cada uma volta para a chave do manifesto.
export function buildPatternIndex(keys) {
  const index = new Map();
  for (const key of keys) {
    index.set(key, key);
    const encoded = encodeURI(key);
    if (encoded !== key) index.set(encoded, key);
  }
  return index;
}

// Mudança local num worktree: pasta com ponto ou tmp/ é saída de ferramenta e não conta; em docs/,
// arquivo versionado é vault (reserva) e arquivo novo é rascunho local (só informa: as auditorias
// guardam cópias de páginas antigas); fora de docs/, pode voltar ao site e bloqueia.
export function classifyWorktreeFile(file, untracked = false) {
  const first = file.split('/')[0];
  if (first.startsWith('.') || first === 'tmp' || first === 'node_modules') return 'skip';
  if (first !== 'docs') return 'block';
  return untracked ? 'draft' : 'vault';
}

export function branchName(ref) {
  return ref.replace(/^refs\/(heads|remotes\/origin)\//, '');
}

export function coverKind(localUrl) {
  return COVER_PATTERN.test(localUrl.split('/').pop()) ? 'capa' : 'corpo';
}

// Lê o `git log -p` (mais novo primeiro): a primeira linha "-" é a última vez que a mídia saiu do conteúdo.
export function createHistoryParser(keys) {
  const removed = new Map();
  const added = new Set();
  let commit = null;
  let file = null;
  let oldFile = null;
  return {
    removed,
    added,
    push(line) {
      if (line.startsWith('@@C ')) {
        const [hash, date] = line.slice(4).split(' ');
        commit = { hash, date };
        return;
      }
      if (line.startsWith('--- ')) { oldFile = line === '--- /dev/null' ? null : line.slice(6); return; }
      // Arquivo apagado inteiro: o "+++" é /dev/null e o caminho fica no "---".
      if (line.startsWith('+++ ')) { file = line === '+++ /dev/null' ? oldFile : line.slice(6); return; }
      const sign = line[0];
      if ((sign !== '+' && sign !== '-') || !file || isRegistryFile(file)) return;
      for (const token of extractMediaTokens(line)) {
        if (!keys.has(token)) continue;
        if (sign === '-' && !removed.has(token)) removed.set(token, { ...commit, file });
        if (sign === '+') added.add(token);
      }
    },
  };
}

export function daysBetween(fromIsoDate, toIsoDate) {
  return Math.round((Date.parse(`${toIsoDate}T00:00:00Z`) - Date.parse(`${fromIsoDate}T00:00:00Z`)) / 86_400_000);
}

const STATUS_OF_REASON = {
  sem_original_local: 'bloqueada',
  usada_na_producao: 'bloqueada',
  citada_em_branch_ou_worktree: 'bloqueada',
  producao_nao_conferida: 'pendente',
  branches_nao_conferidas: 'pendente',
  worktrees_nao_conferidos: 'pendente',
  cdn_nao_conferido: 'pendente',
  fora_da_listagem_do_cdn: 'pendente',
  citada_no_vault: 'reservada',
  nunca_usada_no_conteudo: 'reservada',
};

// A ordem dos motivos é a precedência do status. Cada conferência que não rodou vira "pendente":
// "apta" só sai com produção, branches, worktrees e CDN conferidos.
// inProduction e onCdn: true, false ou null (não conferido).
export function classifyCandidate({ inUseElsewhere, inProduction, checked, onCdn, vaultFiles, removal, everAdded, today, minDays, localOk }) {
  const reasons = [];
  if (!localOk) reasons.push('sem_original_local');
  if (inProduction === true) reasons.push('usada_na_producao');
  if (inUseElsewhere.length) reasons.push('citada_em_branch_ou_worktree');
  if (inProduction === null) reasons.push('producao_nao_conferida');
  if (!checked.branches) reasons.push('branches_nao_conferidas');
  if (!checked.worktrees) reasons.push('worktrees_nao_conferidos');
  if (onCdn === null) reasons.push('cdn_nao_conferido');
  if (onCdn === false) reasons.push('fora_da_listagem_do_cdn');
  if (vaultFiles.length) reasons.push('citada_no_vault');
  if (!removal && !everAdded) reasons.push('nunca_usada_no_conteudo');
  const days = removal ? daysBetween(removal.date, today) : null;
  if (days !== null && days < minDays) reasons.push(`removida_ha_menos_de_${minDays}_dias`);
  const status = reasons.length ? (STATUS_OF_REASON[reasons[0]] ?? 'recente') : 'apta';
  return { status, reasons, days };
}

export function compareCdnListing(listing, assets) {
  const onCdn = new Map(listing.objects.map((entry) => [entry.key, entry.size]));
  const known = new Set(assets.map((asset) => asset.remote_key));
  return {
    unknownOnCdn: listing.objects.filter((entry) => !known.has(entry.key)).map((entry) => entry.key).sort(),
    missingOnCdn: assets.filter((asset) => !onCdn.has(asset.remote_key)).map((asset) => asset.local_url).sort(),
    sizeMismatch: assets.filter((asset) => onCdn.has(asset.remote_key) && onCdn.get(asset.remote_key) !== asset.bytes).map((asset) => asset.local_url).sort(),
    onCdn,
  };
}

export function toCsv(rows, columns) {
  const cell = (value) => {
    const text = Array.isArray(value) ? value.join(' | ') : value == null ? '' : String(value);
    return /[",\n;]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  const bom = String.fromCharCode(0xfeff);
  return `${bom}${[columns.join(','), ...rows.map((row) => columns.map((column) => cell(row[column])).join(','))].join('\n')}\n`;
}

function git(args, cwd, input) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, input, stdio: [input == null ? 'ignore' : 'pipe', 'pipe', 'pipe'] }).trim();
}

async function streamGit(args, cwd, onLine) {
  const child = spawn('git', args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] });
  const closed = new Promise((resolve, reject) => {
    child.on('error', reject);
    child.on('close', resolve);
  });
  const lines = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
  for await (const line of lines) onLine(line);
  const code = await closed;
  if (code !== 0) throw new Error(`git ${args[0]} terminou com ${code}`);
}

async function readProductionSha() {
  const response = await fetch(`https://emcasacomcecilia.com/api/release?cb=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
  if (!response.ok) throw new Error(`/api/release respondeu ${response.status}`);
  const sha = (await response.json()).target_sha;
  if (!/^[0-9a-f]{40}$/.test(sha ?? '')) throw new Error('/api/release sem target_sha válido');
  return sha;
}

// Lê a saída de `git status --porcelain=v1 -z`: no rename e na cópia, o caminho antigo vem no
// item seguinte e é pulado.
export function parsePorcelainZ(output) {
  const parts = output.split('\0');
  const entries = [];
  for (let index = 0; index < parts.length; index += 1) {
    const part = parts[index];
    if (!part) continue;
    const staged = part[0];
    const unstaged = part[1];
    entries.push({ staged, unstaged, file: part.slice(3) });
    if (staged === 'R' || staged === 'C') index += 1;
  }
  return entries;
}

// Mudanças locais (sem commit) dos worktrees: a cópia de trabalho dos outros (a do atual já foi lida
// do disco) e a versão staged de todos, que vai no próximo commit mesmo que o disco já tenha tirado a
// referência.
function scanWorktrees(repoRoot, keys) {
  const found = { block: new Map(), vault: new Map(), draft: new Map() };
  const current = path.resolve(repoRoot);
  const porcelain = git(['worktree', 'list', '--porcelain'], repoRoot);
  const worktrees = porcelain.split(/\r?\n/).filter((line) => line.startsWith('worktree ')).map((line) => path.resolve(line.slice(9)));
  const add = (kind, text, place) => {
    for (const token of extractMediaTokens(text)) {
      if (!keys.has(token)) continue;
      if (!found[kind].has(token)) found[kind].set(token, []);
      found[kind].get(token).push(place);
    }
  };
  let scanned = 0;
  for (const worktree of worktrees) {
    if (!existsSync(worktree)) continue;
    let status;
    try { status = git(['status', '--porcelain=v1', '-z', '--untracked-files=all'], worktree); } catch { continue; }
    scanned += 1;
    const name = path.basename(worktree);
    for (const { staged, unstaged, file } of parsePorcelainZ(status)) {
      if (!TEXT_EXTENSIONS.test(file) || isRegistryFile(file)) continue;
      const untracked = staged === '?';
      const kind = classifyWorktreeFile(file, untracked);
      if (kind === 'skip') continue;
      if ('AMRC'.includes(staged)) {
        try { add(kind, git(['show', `:${file}`], worktree), `worktree ${name} (staged): ${file}`); } catch { /* sem versão no índice */ }
      }
      if (worktree === current || unstaged === 'D' || staged === 'D') continue;
      const absolute = path.join(worktree, file);
      if (existsSync(absolute)) add(kind, readFileSync(absolute, 'utf8'), `worktree ${name}: ${file}`);
    }
  }
  return { ...found, scanned };
}

// Ponta de PR já mergeado: o que a branch tinha entrou na main, e a main manda. Só pelo commit da
// ponta, nunca pelo nome: uma branch reaproveitada depois do merge tem commit novo e é lida.
function mergedHeads(repoRoot, log) {
  try {
    const raw = execFileSync('gh', ['pr', 'list', '--state', 'merged', '--limit', '3000', '--json', 'headRefOid'], { cwd: repoRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    return new Set(JSON.parse(raw).map((pr) => pr.headRefOid));
  } catch {
    log('gh indisponível: nenhuma branch é descartada por PR mergeado');
    return new Set();
  }
}

// Onde uma árvore do git (produção ou ponta de branch) cita as mídias: o git grep -F procura os
// caminhos exatos (o -o devolve o trecho casado, sem abrir cada arquivo). Erra para o lado de
// bloquear: o caminho que é começo de outro nome (foto.jpg em foto.jpg.webp) também conta.
function scanTree(repoRoot, treeish, patternIndex) {
  const patterns = `${[...patternIndex.keys()].join('\n')}\n`;
  let lines = [];
  try {
    lines = git(['grep', '-o', '-F', '-f', '-', treeish, '--', ...TREE_PATHS], repoRoot, patterns).split(/\r?\n/).filter(Boolean);
  } catch (error) {
    if (error.status !== 1) throw error; // 1 = nada encontrado
  }
  const hits = new Map();
  for (const line of lines) {
    const rest = line.slice(treeish.length + 1);
    const separator = rest.lastIndexOf(':');
    const file = rest.slice(0, separator);
    const token = patternIndex.get(rest.slice(separator + 1));
    if (isRegistryFile(file) || !token) continue;
    if (!hits.has(token)) hits.set(token, new Set());
    hits.get(token).add(file);
  }
  return hits;
}

export function hasCommit(repoRoot, sha) {
  try {
    git(['cat-file', '-e', `${sha}^{commit}`], repoRoot);
    return true;
  } catch {
    return false;
  }
}

// Branches com commit nos últimos dias e sem PR mergeado: lê a ponta inteira de cada uma.
// A citação num arquivo que a branch mudou em relação à main bloqueia: no merge, ela volta ou entra
// em conflito. A citação herdada num arquivo que a branch não tocou não volta pelo squash (ele só
// aplica o que a branch mudou) e fica só informada.
function scanBranches(repoRoot, patternIndex, sinceDays, merged, log) {
  const since = new Date(Date.now() - sinceDays * 86_400_000).toISOString().slice(0, 10);
  const refs = git(['for-each-ref', '--format=%(refname) %(objectname) %(committerdate:short)', 'refs/heads', 'refs/remotes/origin'], repoRoot)
    .split(/\r?\n/).filter(Boolean).map((line) => { const [ref, sha, date] = line.split(' '); return { ref, sha, date }; })
    .filter(({ ref, sha, date }) => date >= since && !['main', 'HEAD'].includes(branchName(ref)) && !merged.has(sha));
  const seen = new Set();
  const block = new Map();
  const inherited = new Map();
  let scanned = 0;
  for (const { ref, sha } of refs) {
    if (seen.has(sha)) continue;
    seen.add(sha);
    scanned += 1;
    if (scanned % 25 === 0) log(`  ${scanned} branches lidas`);
    const base = git(['merge-base', 'origin/main', sha], repoRoot);
    const changed = new Set(git(['diff', '--name-only', base, sha], repoRoot).split(/\r?\n/).filter(Boolean));
    for (const [token, files] of scanTree(repoRoot, sha, patternIndex)) {
      for (const file of files) {
        const target = changed.has(file) ? block : inherited;
        if (!target.has(token)) target.set(token, []);
        target.get(token).push(`branch ${branchName(ref)}: ${file}`);
      }
    }
  }
  return { block, inherited, scanned, eligible: refs.length };
}

function sha256Of(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

function frozenSet(repoRoot) {
  const read = (file) => JSON.parse(readFileSync(path.join(repoRoot, file), 'utf8'));
  const review = read('data/media-delivery-review-batch.json');
  const site = read('data/media-delivery-site-batch.json');
  return new Set([...review.preserved, ...review.review_images, ...site.preserved, ...site.site_images]);
}

export async function buildReport({ repoRoot, today, minDays, branchDays, productionSha, cdnListing, skipBranches, skipWorktrees, log = () => {} }) {
  const manifest = JSON.parse(readFileSync(path.join(repoRoot, 'data/media-manifest.json'), 'utf8'));
  const map = JSON.parse(readFileSync(path.join(repoRoot, 'src/lib/generated/media-delivery-map.json'), 'utf8'));
  const onCdnAssets = manifest.assets.filter((asset) => asset.verification_status === 'verified' && asset.remote_key);
  const byKey = new Map();
  for (const asset of onCdnAssets) for (const key of assetKeys(asset)) byKey.set(key, asset);
  const keys = new Set(byKey.keys());

  log('lendo as referências do repositório');
  const index = await buildReferenceIndex({ repoRoot, extraSkipDirectories: ['.claude'] });
  const siteRefs = new Map();
  const vaultRefs = new Map();
  const vaultEmbeds = new Set();
  for (const entry of index) {
    if (isRegistryFile(entry.file)) continue;
    const inVault = entry.file.startsWith('docs/');
    const target = inVault ? vaultRefs : siteRefs;
    for (const line of entry.lines) {
      for (const token of extractMediaTokens(line)) {
        const asset = byKey.get(token);
        if (!asset) continue;
        if (!target.has(asset.local_url)) target.set(asset.local_url, new Set());
        target.get(asset.local_url).add(entry.file);
        if (inVault && EMBED_PATTERN.test(line)) vaultEmbeds.add(asset.local_url);
      }
    }
  }
  const unused = onCdnAssets.filter((asset) => !siteRefs.has(asset.local_url));
  const unusedKeys = new Set(unused.flatMap(assetKeys));
  const patternIndex = buildPatternIndex(unusedKeys);

  log('lendo o histórico do conteúdo na main');
  const history = createHistoryParser(new Set(unused.map((asset) => asset.local_url)));
  await streamGit(['log', 'HEAD', '--format=@@C %H %cs', '-p', '--no-color', '-U0', '--', ...HISTORY_PATHS], repoRoot, (line) => history.push(line));

  // Produção: a árvore do SHA no ar. A remoção estar no histórico do deploy não basta, porque uma
  // revisão posterior pode ter trazido a mídia de volta.
  let productionRefs = null;
  if (productionSha && hasCommit(repoRoot, productionSha)) {
    log('lendo a árvore da produção');
    productionRefs = new Map();
    for (const [token, files] of scanTree(repoRoot, productionSha, patternIndex)) {
      const asset = byKey.get(token);
      if (asset) productionRefs.set(asset.local_url, [...files]);
    }
  } else if (productionSha) {
    log(`o SHA da produção ${productionSha.slice(0, 9)} não está no repositório local: rode git fetch`);
  }

  const elsewhere = new Map();
  const addElsewhere = (hits) => {
    for (const [token, places] of hits) {
      const asset = byKey.get(token);
      if (!asset) continue;
      if (!elsewhere.has(asset.local_url)) elsewhere.set(asset.local_url, []);
      elsewhere.get(asset.local_url).push(...places);
    }
  };
  const toLocalUrls = (hits) => {
    const result = new Map();
    for (const [token, places] of hits) {
      const asset = byKey.get(token);
      if (asset) result.set(asset.local_url, [...(result.get(asset.local_url) ?? []), ...places]);
    }
    return result;
  };
  const draftRefs = new Map();
  let inheritedInBranches = new Map();
  const scope = { branchesEligible: null, branchesScanned: null, worktrees: null };
  if (!skipBranches) {
    log(`lendo a ponta das branches com commit nos últimos ${branchDays} dias`);
    const branches = scanBranches(repoRoot, patternIndex, branchDays, mergedHeads(repoRoot, log), log);
    addElsewhere(branches.block);
    inheritedInBranches = toLocalUrls(branches.inherited);
    scope.branchesEligible = branches.eligible;
    scope.branchesScanned = branches.scanned;
  }
  if (!skipWorktrees) {
    log('procurando nas mudanças locais dos worktrees');
    const worktrees = scanWorktrees(repoRoot, unusedKeys);
    addElsewhere(worktrees.block);
    for (const [target, hits] of [[vaultRefs, worktrees.vault], [draftRefs, worktrees.draft]]) {
      for (const [token, places] of hits) {
        const asset = byKey.get(token);
        if (!asset) continue;
        if (!target.has(asset.local_url)) target.set(asset.local_url, new Set());
        for (const place of places) target.get(asset.local_url).add(place);
      }
    }
    scope.worktrees = worktrees.scanned;
  }

  const head = git(['rev-parse', 'HEAD'], repoRoot);
  const blobs = new Map(git(['ls-tree', '-r', 'HEAD', '--', 'public/images', 'public/videos'], repoRoot).split(/\r?\n/).filter(Boolean)
    .map((line) => { const [meta, file] = line.split('\t'); return [file, meta.split(' ')[2]]; }));
  const frozen = frozenSet(repoRoot);
  const cdn = cdnListing ? compareCdnListing(cdnListing, onCdnAssets) : null;

  const rows = unused.map((asset) => {
    const removal = history.removed.get(asset.local_url) ?? null;
    const localPath = path.join(repoRoot, asset.source_path);
    const localOk = existsSync(localPath) && sha256Of(localPath) === asset.sha256;
    const vaultFiles = [...(vaultRefs.get(asset.local_url) ?? [])].sort();
    const inUseElsewhere = elsewhere.get(asset.local_url) ?? [];
    const onCdn = cdn ? cdn.onCdn.get(asset.remote_key) === asset.bytes : null;
    const inProduction = productionRefs ? productionRefs.has(asset.local_url) : null;
    const { status, reasons, days } = classifyCandidate({
      inUseElsewhere,
      inProduction,
      checked: { branches: !skipBranches, worktrees: !skipWorktrees },
      onCdn,
      vaultFiles,
      removal,
      everAdded: history.added.has(asset.local_url),
      today,
      minDays,
      localOk,
    });
    return {
      status,
      motivos: reasons,
      tipo: asset.media_kind === 'video' ? 'video' : coverKind(asset.local_url),
      no_mapa: Object.hasOwn(map, asset.local_url),
      leva_congelada: frozen.has(asset.local_url),
      removida_em: removal?.date ?? null,
      dias: days,
      commit_remocao: removal?.hash ?? null,
      arquivo_de_onde_saiu: removal?.file ?? null,
      usada_na_producao: inProduction,
      producao_arquivos: productionRefs?.get(asset.local_url) ?? [],
      citada_no_vault: vaultFiles,
      vault_exibe_imagem: vaultEmbeds.has(asset.local_url),
      citada_em_outro_lugar: inUseElsewhere,
      herdada_em_branch: (inheritedInBranches.get(asset.local_url) ?? []).length,
      citada_em_rascunho_local: [...(draftRefs.get(asset.local_url) ?? [])].length,
      bytes: asset.bytes,
      sha256: asset.sha256,
      original_local_ok: localOk,
      recovery_commit: blobs.has(asset.source_path) ? head : null,
      git_blob: blobs.get(asset.source_path) ?? null,
      no_cdn: onCdn,
      local_url: asset.local_url,
      remote_key: asset.remote_key,
      remote_url: asset.remote_url,
    };
  }).sort((a, b) => a.local_url.localeCompare(b.local_url, 'en'));

  const summary = {};
  for (const row of rows) {
    const key = `${row.status} | ${row.tipo}`;
    summary[key] ??= { arquivos: 0, mb: 0 };
    summary[key].arquivos += 1;
    summary[key].mb = Math.round((summary[key].mb + row.bytes / 1e6) * 100) / 100;
  }
  return {
    generated_at: new Date().toISOString(),
    today,
    min_days: minDays,
    head,
    production_sha: productionSha ?? null,
    production_checked: productionRefs !== null,
    scope: { branch_days: skipBranches ? null : branchDays, branches_eligible: scope.branchesEligible, branches_scanned: scope.branchesScanned, worktrees_scanned: scope.worktrees, cdn_listing: Boolean(cdnListing) },
    totals: {
      verified_on_cdn: onCdnAssets.length,
      in_map: Object.keys(map).length,
      verified_outside_map: onCdnAssets.filter((asset) => !Object.hasOwn(map, asset.local_url)).length,
      unused: rows.length,
      unused_mb: Math.round(rows.reduce((total, row) => total + row.bytes, 0) / 1e4) / 100,
    },
    cdn: cdn ? { listed_objects: cdnListing.objects.length, unknown_on_cdn: cdn.unknownOnCdn, missing_on_cdn: cdn.missingOnCdn, size_mismatch: cdn.sizeMismatch } : null,
    summary,
    rows,
  };
}

const CSV_COLUMNS = ['status', 'motivos', 'tipo', 'no_mapa', 'leva_congelada', 'removida_em', 'dias', 'commit_remocao', 'arquivo_de_onde_saiu', 'usada_na_producao', 'citada_no_vault', 'vault_exibe_imagem', 'citada_em_outro_lugar', 'herdada_em_branch', 'citada_em_rascunho_local', 'bytes', 'original_local_ok', 'recovery_commit', 'no_cdn', 'local_url', 'remote_url'];

async function main() {
  const { values: options } = parseArgs({
    options: {
      'min-days': { type: 'string' },
      'branch-days': { type: 'string' },
      today: { type: 'string' },
      'out-dir': { type: 'string' },
      'cdn-listing': { type: 'string' },
      'production-sha': { type: 'string' },
      offline: { type: 'boolean' },
      'skip-branches': { type: 'boolean' },
      'skip-worktrees': { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (options.help) {
    process.stdout.write('Uso: node scripts/media/retire-media.mjs [--min-days 30] [--branch-days 60] [--today AAAA-MM-DD] [--out-dir tmp/retire-media] [--cdn-listing ARQUIVO] [--production-sha SHA | --offline] [--skip-branches] [--skip-worktrees]\n\nSó gera o relatório (JSON e CSV). Não altera mapa, manifesto, public/ nem o CDN.\n');
    return;
  }
  const repoRoot = process.cwd();
  const minDays = Number(options['min-days'] ?? 30);
  const branchDays = Number(options['branch-days'] ?? 60);
  const today = options.today ?? new Date().toISOString().slice(0, 10);
  if (!Number.isInteger(minDays) || minDays < 0 || !Number.isInteger(branchDays) || branchDays < 1 || !/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    throw new Error('--min-days, --branch-days ou --today inválido');
  }
  const outDir = path.resolve(options['out-dir'] ?? 'tmp/retire-media');
  const productionSha = options['production-sha'] ?? (options.offline ? null : await readProductionSha());
  const cdnListing = options['cdn-listing'] ? JSON.parse(readFileSync(options['cdn-listing'], 'utf8')) : null;
  const report = await buildReport({
    repoRoot,
    today,
    minDays,
    branchDays,
    productionSha,
    cdnListing,
    skipBranches: Boolean(options['skip-branches']),
    skipWorktrees: Boolean(options['skip-worktrees']),
    log: (message) => process.stderr.write(`· ${message}\n`),
  });
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  await writeFile(path.join(outDir, 'report.csv'), toCsv(report.rows, CSV_COLUMNS));
  console.log(JSON.stringify(report.totals));
  if (report.cdn) console.log(JSON.stringify({ listed_objects: report.cdn.listed_objects, unknown_on_cdn: report.cdn.unknown_on_cdn.length, missing_on_cdn: report.cdn.missing_on_cdn.length, size_mismatch: report.cdn.size_mismatch.length }));
  console.table(report.summary);
  console.log(`relatório em ${toPosix(path.relative(repoRoot, outDir))}/report.{json,csv}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
