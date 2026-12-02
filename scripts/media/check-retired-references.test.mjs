import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { findRetiredReferences } from './check-retired-references.mjs';

const sha = 'a'.repeat(64);
const entry = {
  local_url: '/images/reviews/loja/capa antiga.webp',
  source_path: 'public/images/reviews/loja/capa antiga.webp',
  remote_key: `v1/image/${sha}/capa-antiga.webp`,
  remote_url: `https://cdn.emcasacomcecilia.com/v1/image/${sha}/capa-antiga.webp`,
};

async function put(root, relative, text) {
  await mkdir(path.dirname(path.join(root, relative)), { recursive: true });
  await writeFile(path.join(root, relative), text);
}

test('acha a mídia aposentada no conteúdo, crua, com %20 ou pela chave do CDN, e ignora gerados e listas de mídia', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'retired-refs-'));
  try {
    await put(root, 'content/reviews/a.json', JSON.stringify({ image: '/images/reviews/loja/capa%20antiga.webp' }));
    await put(root, 'src/components/B.tsx', `const src = "${entry.local_url}";`);
    await put(root, 'public/legado.html', `<img src="${entry.remote_url}">`);
    await put(root, 'next.config.mjs', `// ${entry.local_url}`);
    await put(root, 'src/lib/generated/content-index.ts', entry.local_url);
    await put(root, 'data/media-delivery-review-batch.json', JSON.stringify([entry.local_url]));
    await put(root, 'public/images/reviews/loja/nota.txt', entry.local_url);
    await put(root, 'content/reviews/outro.json', JSON.stringify({ image: '/images/reviews/loja/capa-nova.webp' }));
    await put(root, 'content/reviews/foto.png', entry.local_url);

    const found = findRetiredReferences({ repoRoot: root, ledger: { version: 1, retired: [entry] } });
    assert.deepEqual(found.map((hit) => hit.file).sort(), ['content/reviews/a.json', 'next.config.mjs', 'public/legado.html', 'src/components/B.tsx']);
    assert.ok(found.every((hit) => hit.local_url === entry.local_url));
    assert.equal(found.find((hit) => hit.file === 'content/reviews/a.json').pattern, encodeURI(entry.local_url));
    assert.deepEqual(findRetiredReferences({ repoRoot: root, ledger: { version: 1, retired: [] } }), []);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
