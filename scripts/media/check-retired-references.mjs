// Mídia aposentada saiu do mapa, do archive e, depois, do CDN: se o caminho dela voltar ao conteúdo, a página
// vai ao ar com a imagem quebrada. Roda no build, que na Hostinger não tem git, então só lê arquivos.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEXT_REFERENCE_EXTENSIONS, toPosix } from './library.mjs';
import { RETIRED_LEDGER_PATH } from './phase5-export.mjs';
import { assetKeys, buildPatternIndex } from './retire-media.mjs';

const ROOTS = ['content', 'src', 'data', 'public', 'next.config.mjs'];
// Gerados saem do conteúdo (o erro aponta a fonte), e as listas de mídia citam o caminho de propósito.
const SKIPPED_DIRS = new Set(['src/lib/generated', 'public/images', 'public/videos']);
const SKIPPED_FILE = /^data\/media-[^/]*\.json$/;

function* textFiles(repoRoot, relative) {
  if (SKIPPED_DIRS.has(relative)) return;
  for (const entry of readdirSync(path.join(repoRoot, relative), { withFileTypes: true })) {
    const child = toPosix(path.posix.join(relative, entry.name));
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      yield* textFiles(repoRoot, child);
    } else if (entry.isFile() && TEXT_REFERENCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) && !SKIPPED_FILE.test(child)) {
      yield child;
    }
  }
}

export function findRetiredReferences({ repoRoot, ledger }) {
  const keyToUrl = new Map();
  for (const entry of ledger.retired) {
    for (const key of assetKeys(entry)) keyToUrl.set(key, entry.local_url);
  }
  if (!keyToUrl.size) return [];
  const patterns = [...buildPatternIndex(keyToUrl.keys())];
  const found = [];
  const files = [];
  for (const root of ROOTS) {
    const absolute = path.join(repoRoot, root);
    if (!existsSync(absolute)) continue;
    if (statSync(absolute).isDirectory()) files.push(...textFiles(repoRoot, root));
    else files.push(root);
  }
  for (const file of files) {
    const text = readFileSync(path.join(repoRoot, file), 'utf8');
    for (const [pattern, key] of patterns) {
      if (text.includes(pattern)) found.push({ file, local_url: keyToUrl.get(key), pattern });
    }
  }
  return found;
}

function main() {
  const repoRoot = process.cwd();
  const ledgerPath = path.join(repoRoot, RETIRED_LEDGER_PATH);
  const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, 'utf8')) : { retired: [] };
  const found = findRetiredReferences({ repoRoot, ledger });
  if (!found.length) {
    console.log(ledger.retired.length ? `Mídia aposentada: nenhuma das ${ledger.retired.length} citada no conteúdo.` : 'Mídia aposentada: registro vazio.');
    return;
  }
  for (const { file, local_url: localUrl, pattern } of found) {
    console.error(`${file} cita a mídia aposentada ${localUrl}${pattern === localUrl ? '' : ` (como ${pattern})`}`);
  }
  console.error(`\n${found.length} citação(ões) de mídia aposentada (${RETIRED_LEDGER_PATH}): ela não está mais no CDN nem no archive. Troque pela imagem nova do artigo.`);
  process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
