import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  branchName,
  buildPatternIndex,
  buildReport,
  classifyCandidate,
  classifyWorktreeFile,
  compareCdnListing,
  coverKind,
  createHistoryParser,
  daysBetween,
  extractMediaTokens,
  isRegistryFile,
  parsePorcelainZ,
  toCsv,
} from './retire-media.mjs';

const KEY = `v1/image/${'a'.repeat(64)}/capa.webp`;

describe('extractMediaTokens', () => {
  it('normaliza caminho local, codificado, com public/ e com barra invertida', () => {
    const tokens = extractMediaTokens([
      '"image": "/images/reviews/marca/capa.webp",',
      'src="/images/reviews/marca/foto%20um.webp"',
      'public/images/reviews/marca/outra.webp.',
      'public\\images\\reviews\\marca\\win.webp',
      '"/videos/reviews/marca/loop.mp4?v=2"',
    ].join('\n'));
    assert.deepEqual([...tokens].sort(), [
      '/images/reviews/marca/capa.webp',
      '/images/reviews/marca/foto um.webp',
      '/images/reviews/marca/outra.webp',
      '/images/reviews/marca/win.webp',
      '/videos/reviews/marca/loop.mp4',
    ]);
  });

  it('acha a chave do CDN dentro da URL remota', () => {
    assert.ok(extractMediaTokens(`https://cdn.emcasacomcecilia.com/${KEY}`).has(KEY));
  });
});

describe('isRegistryFile', () => {
  it('ignora os registros da mídia e conta o resto', () => {
    assert.equal(isRegistryFile('data/media-manifest.json'), true);
    assert.equal(isRegistryFile('data/media-upload-2026-11-01.json'), true);
    assert.equal(isRegistryFile('scripts/media/retired-media.json'), true);
    assert.equal(isRegistryFile('content/reviews/x.json'), false);
    assert.equal(isRegistryFile('scripts/media/phase5-export.test.mjs'), false);
  });
});

describe('createHistoryParser', () => {
  it('guarda a remoção mais nova e o que já entrou no conteúdo', () => {
    const parser = createHistoryParser(new Set(['/images/a-capa.webp', '/images/b.webp']));
    [
      '@@C 222 2026-11-20',
      '+++ b/content/reviews/x.json',
      '-  "image": "/images/a-capa.webp",',
      '+  "image": "/images/a-capa-v2.webp",',
      '@@C 111 2026-10-01',
      '+++ b/content/reviews/x.json',
      '-  "image": "/images/a-capa.webp",',
      '+  "image": "/images/a-capa.webp",',
    ].forEach((line) => parser.push(line));
    assert.deepEqual(parser.removed.get('/images/a-capa.webp'), { hash: '222', date: '2026-11-20', file: 'content/reviews/x.json' });
    assert.equal(parser.added.has('/images/a-capa.webp'), true);
    assert.equal(parser.removed.has('/images/b.webp'), false);
  });

  it('artigo apagado inteiro guarda o caminho do arquivo, não /dev/null', () => {
    const parser = createHistoryParser(new Set(['/images/a-capa.webp']));
    [
      '@@C 444 2026-11-01',
      '--- a/content/reviews/apagado.json',
      '+++ /dev/null',
      '-  "image": "/images/a-capa.webp",',
    ].forEach((line) => parser.push(line));
    assert.equal(parser.removed.get('/images/a-capa.webp').file, 'content/reviews/apagado.json');
  });

  it('não conta o manifesto da mídia como remoção do conteúdo', () => {
    const parser = createHistoryParser(new Set(['/images/a-capa.webp']));
    [
      '@@C 333 2026-11-24',
      '+++ b/data/media-manifest.json',
      '-      "local_url": "/images/a-capa.webp",',
      '@@C 222 2026-10-20',
      '+++ b/content/reviews/x.json',
      '-  "image": "/images/a-capa.webp",',
    ].forEach((line) => parser.push(line));
    assert.equal(parser.removed.get('/images/a-capa.webp').hash, '222');
  });
});

describe('classifyCandidate', () => {
  const base = {
    inUseElsewhere: [],
    inProduction: false,
    checked: { branches: true, worktrees: true },
    onCdn: true,
    vaultFiles: [],
    removal: { hash: 'h', date: '2026-10-01' },
    everAdded: true,
    today: '2026-12-02',
    minDays: 30,
    localOk: true,
  };

  it('apta só com produção, branches, worktrees e CDN conferidos', () => {
    assert.deepEqual(classifyCandidate(base), { status: 'apta', reasons: [], days: 62 });
  });

  it('recente abaixo do prazo', () => {
    assert.equal(classifyCandidate({ ...base, removal: { hash: 'h', date: '2026-11-20' } }).status, 'recente');
  });

  it('bloqueia o que a produção usa, o que outra branch cita e o que não tem original', () => {
    assert.equal(classifyCandidate({ ...base, inProduction: true }).status, 'bloqueada');
    assert.equal(classifyCandidate({ ...base, inUseElsewhere: ['branch x: content/reviews/x.json'] }).status, 'bloqueada');
    assert.equal(classifyCandidate({ ...base, localOk: false }).status, 'bloqueada');
  });

  it('fica pendente quando falta conferir produção, branches, worktrees ou CDN', () => {
    assert.deepEqual(classifyCandidate({ ...base, inProduction: null }).reasons, ['producao_nao_conferida']);
    assert.deepEqual(classifyCandidate({ ...base, checked: { branches: false, worktrees: true } }).reasons, ['branches_nao_conferidas']);
    assert.deepEqual(classifyCandidate({ ...base, checked: { branches: true, worktrees: false } }).reasons, ['worktrees_nao_conferidos']);
    assert.deepEqual(classifyCandidate({ ...base, onCdn: null }).reasons, ['cdn_nao_conferido']);
    assert.deepEqual(classifyCandidate({ ...base, onCdn: false }).reasons, ['fora_da_listagem_do_cdn']);
    for (const variant of [{ inProduction: null }, { onCdn: false }]) assert.equal(classifyCandidate({ ...base, ...variant }).status, 'pendente');
  });

  it('reserva o que o vault cita e o que nunca entrou no conteúdo', () => {
    assert.equal(classifyCandidate({ ...base, vaultFiles: ['docs/x.md'] }).status, 'reservada');
    assert.equal(classifyCandidate({ ...base, removal: null, everAdded: false }).status, 'reservada');
  });

  it('o bloqueio vence a pendência e a reserva, e guarda todos os motivos', () => {
    const result = classifyCandidate({ ...base, inProduction: true, onCdn: null, vaultFiles: ['docs/x.md'], removal: { hash: 'h', date: '2026-11-30' } });
    assert.equal(result.status, 'bloqueada');
    assert.deepEqual(result.reasons, ['usada_na_producao', 'cdn_nao_conferido', 'citada_no_vault', 'removida_ha_menos_de_30_dias']);
  });
});

describe('compareCdnListing', () => {
  it('separa o que o CDN tem a mais, a menos e com tamanho diferente', () => {
    const assets = [
      { local_url: '/images/a.webp', remote_key: 'v1/image/a/a.webp', bytes: 10 },
      { local_url: '/images/b.webp', remote_key: 'v1/image/b/b.webp', bytes: 20 },
      { local_url: '/images/c.webp', remote_key: 'v1/image/c/c.webp', bytes: 30 },
    ];
    const listing = { objects: [{ key: 'v1/image/a/a.webp', size: 10 }, { key: 'v1/image/b/b.webp', size: 21 }, { key: 'v1/image/z/z.webp', size: 5 }] };
    const result = compareCdnListing(listing, assets);
    assert.deepEqual(result.unknownOnCdn, ['v1/image/z/z.webp']);
    assert.deepEqual(result.missingOnCdn, ['/images/c.webp']);
    assert.deepEqual(result.sizeMismatch, ['/images/b.webp']);
  });
});

describe('worktrees e branches', () => {
  it('classifyWorktreeFile: docs versionado reserva, docs novo só informa, pasta com ponto e tmp não contam, o resto bloqueia', () => {
    assert.equal(classifyWorktreeFile('docs/Memoria de Artigos/x.md'), 'vault');
    assert.equal(classifyWorktreeFile('docs/auditoria-capas/x.md', true), 'draft');
    assert.equal(classifyWorktreeFile('content/reviews/novo.json', true), 'block');
    assert.equal(classifyWorktreeFile('.tmp-seo-audit-20261106/live/x.html'), 'skip');
    assert.equal(classifyWorktreeFile('tmp/report.json'), 'skip');
    assert.equal(classifyWorktreeFile('content/reviews/x.json'), 'block');
  });

  it('branchName tira o prefixo local e o remoto', () => {
    assert.equal(branchName('refs/heads/feat/x'), 'feat/x');
    assert.equal(branchName('refs/remotes/origin/claude/y'), 'claude/y');
  });
});

describe('buildPatternIndex e parsePorcelainZ', () => {
  it('procura o caminho cru e o codificado, e os dois voltam para a chave', () => {
    const index = buildPatternIndex(['/images/d capa.webp', '/images/a.webp']);
    assert.equal(index.get('/images/d%20capa.webp'), '/images/d capa.webp');
    assert.equal(index.get('/images/d capa.webp'), '/images/d capa.webp');
    assert.equal(index.size, 3);
  });

  it('lê o status com rename (pula o caminho antigo) e arquivo novo', () => {
    const entries = parsePorcelainZ('MM content/a.json\0R  content/novo.json\0content/velho.json\0?? docs/x.md\0');
    assert.deepEqual(entries, [
      { staged: 'M', unstaged: 'M', file: 'content/a.json' },
      { staged: 'R', unstaged: ' ', file: 'content/novo.json' },
      { staged: '?', unstaged: '?', file: 'docs/x.md' },
    ]);
  });
});

describe('utilitários', () => {
  it('coverKind olha só o nome do arquivo', () => {
    assert.equal(coverKind('/images/reviews/capa-loja/foto.webp'), 'corpo');
    assert.equal(coverKind('/images/reviews/loja/loja-hero-v2.webp'), 'capa');
  });

  it('daysBetween conta dias de calendário', () => {
    assert.equal(daysBetween('2026-11-02', '2026-12-02'), 30);
  });

  it('toCsv abre com BOM e escapa vírgula, aspas e listas', () => {
    assert.equal(toCsv([{ a: 'x,y', b: ['p', 'q'], c: 'diz "oi"' }], ['a', 'b', 'c']), `${String.fromCharCode(0xfeff)}a,b,c\n"x,y",p | q,"diz ""oi"""\n`);
  });
});

describe('buildReport num repositório de teste', () => {
  let root;
  let oldCommit;
  let newCommit;

  const run = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const write = (file, value) => {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), typeof value === 'string' ? value : `${JSON.stringify(value, null, 2)}\n`);
  };
  const commit = (message, date) => {
    run('add', '-A');
    execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', message], {
      cwd: root,
      stdio: 'ignore',
      env: { ...process.env, ...(date ? { GIT_AUTHOR_DATE: `${date}T12:00:00`, GIT_COMMITTER_DATE: `${date}T12:00:00` } : {}) },
    });
    return run('rev-parse', 'HEAD');
  };
  // a, b e c: capa citada no artigo. d: nome com espaço, citado codificado (%20). e: citada só num
  // HTML estático do public/.
  const assets = [
    ['a', 'a-capa.webp'], ['b', 'b-capa.webp'], ['c', 'c-capa.webp'], ['d', 'd capa.webp'], ['e', 'e-capa.webp'],
  ].map(([name, filename]) => {
    const bytes = Buffer.from(`imagem ${name}`);
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    const remoteKey = `v1/image/${sha256}/${filename.replace(' ', '-')}`;
    return {
      name,
      filename,
      bytes,
      asset: { source_path: `public/images/${filename}`, local_url: `/images/${filename}`, media_kind: 'image', bytes: bytes.length, sha256, remote_key: remoteKey, remote_url: `https://cdn.example/${remoteKey}`, verification_status: 'verified' },
    };
  });
  const listing = { objects: assets.map(({ asset }) => ({ key: asset.remote_key, size: asset.bytes })) };
  const options = (extra) => ({ repoRoot: root, today: '2026-12-02', minDays: 30, branchDays: 60, cdnListing: listing, skipBranches: false, skipWorktrees: false, ...extra });
  const rowOf = (report, name) => report.rows.find((row) => row.local_url === assets.find((entry) => entry.name === name).asset.local_url);
  const oldArticles = () => {
    for (const name of ['a', 'b', 'c']) write(`content/reviews/${name}.json`, { title: name, image: `/images/${name}-capa.webp` });
    write('content/reviews/d.json', { title: 'd', image: '/images/d%20capa.webp' });
    write('public/legado.html', '<img src="/images/e-capa.webp">\n');
  };

  before(() => {
    root = mkdtempSync(path.join(os.tmpdir(), 'retire-media-test-'));
    run('init', '-q', '-b', 'main');
    write('data/media-manifest.json', { manifest_version: 1, assets: assets.map(({ asset }) => asset) });
    write('src/lib/generated/media-delivery-map.json', Object.fromEntries(assets.map(({ asset }) => [asset.local_url, asset.remote_url])));
    write('data/media-delivery-review-batch.json', { preserved: [], review_images: [] });
    write('data/media-delivery-site-batch.json', { preserved: [], site_images: [] });
    for (const { filename, bytes } of assets) {
      mkdirSync(path.join(root, 'public/images'), { recursive: true });
      writeFileSync(path.join(root, `public/images/${filename}`), bytes);
    }
    oldArticles();
    oldCommit = commit('capas antigas', '2026-10-01');

    // Branch que mexe no artigo da capa A: no merge, a capa antiga volta ou entra em conflito.
    run('checkout', '-q', '-b', 'feat/toca-a');
    write('content/reviews/a.json', { title: 'a editado', image: '/images/a-capa.webp' });
    commit('edita o artigo a');
    // Branch que só mexe em outro arquivo: herda as três capas sem tocar nos artigos.
    run('checkout', '-q', '-b', 'feat/herda', oldCommit);
    write('content/reviews/outro.json', { title: 'outro' });
    commit('artigo novo');

    run('checkout', '-q', 'main');
    for (const name of ['a', 'b', 'c', 'd']) write(`content/reviews/${name}.json`, { title: name, image: `/images/${name}-capa-v2.webp` });
    rmSync(path.join(root, 'public/legado.html'));
    newCommit = commit('troca as capas', '2026-10-02');
    run('update-ref', 'refs/remotes/origin/main', newCommit);
  });

  after(() => rmSync(root, { recursive: true, force: true }));

  it('bloqueia a capa que a produção ainda usa, pela árvore do SHA no ar', async () => {
    const report = await buildReport(options({ productionSha: oldCommit }));
    assert.equal(report.production_checked, true);
    for (const name of ['a', 'b', 'c']) assert.equal(rowOf(report, name).motivos[0], 'usada_na_producao');
  });

  it('acha na produção a referência codificada (%20) e a do HTML estático do public/', async () => {
    const report = await buildReport(options({ productionSha: oldCommit }));
    assert.deepEqual(rowOf(report, 'd').producao_arquivos, ['content/reviews/d.json']);
    assert.deepEqual(rowOf(report, 'e').producao_arquivos, ['public/legado.html']);
    for (const name of ['d', 'e']) assert.equal(rowOf(report, name).status, 'bloqueada');
  });

  it('bloqueia a capa citada num arquivo que a branch mudou e só informa a herdada', async () => {
    const report = await buildReport(options({ productionSha: newCommit }));
    const a = rowOf(report, 'a');
    assert.equal(a.status, 'bloqueada');
    assert.ok(a.citada_em_outro_lugar.some((place) => place.startsWith('branch feat/toca-a: content/reviews/a.json')));
    const b = rowOf(report, 'b');
    assert.equal(b.status, 'apta');
    assert.equal(b.herdada_em_branch, 2); // as duas branches herdam a capa B sem mexer no artigo
    assert.equal(b.removida_em, '2026-10-02');
    assert.equal(b.no_cdn, true);
  });

  it('fica pendente sem produção e sem listagem do CDN', async () => {
    const report = await buildReport(options({ productionSha: null, cdnListing: null }));
    const b = rowOf(report, 'b');
    assert.equal(b.status, 'pendente');
    assert.deepEqual(b.motivos, ['producao_nao_conferida', 'cdn_nao_conferido']);
  });

  it('fica pendente quando a listagem do CDN não traz o objeto', async () => {
    const report = await buildReport(options({ productionSha: newCommit, cdnListing: { objects: [] } }));
    assert.deepEqual(rowOf(report, 'c').motivos, ['fora_da_listagem_do_cdn']);
  });

  it('bloqueia a capa que está só na versão staged, mesmo fora da cópia de trabalho', async () => {
    write('content/reviews/b.json', { title: 'b', image: '/images/b-capa.webp' });
    run('add', 'content/reviews/b.json');
    write('content/reviews/b.json', { title: 'b', image: '/images/b-capa-v2.webp' });
    try {
      const report = await buildReport(options({ productionSha: newCommit }));
      const b = rowOf(report, 'b');
      assert.equal(b.status, 'bloqueada');
      assert.ok(b.citada_em_outro_lugar.some((place) => place.endsWith('(staged): content/reviews/b.json')));
    } finally {
      run('reset', '-q', '--hard');
    }
  });
});
