// Grava nos artigos os títulos de lote-1.json: só "title" e "seoTitle", só no JSON em português.
// Uso, da raiz do repositório:
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-1.cjs            mostra o que mudaria
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-1.cjs --gravar   grava
// Se o título que está no artigo não for o que a tabela registrou como atual, a linha não é aplicada e o script
// sai com erro: alguém mexeu no artigo depois da tabela, e a proposta precisa ser revista.
const fs = require('fs');
const path = require('path');
const { medir } = require('./largura-titulo.cjs');

const gravar = process.argv.includes('--gravar');
const { linhas } = require('./lote-1.json');
const ALVO = 590;

// A linha de uma chave do primeiro nível do JSON (dois espaços de recuo), com ou sem \r no fim.
const linhaDe = (chave) => new RegExp(`^  "${chave}": (".*"),(\\r?)$`, 'gm');

function trocar(texto, chave, novo) {
  const achadas = [...texto.matchAll(linhaDe(chave))];
  if (achadas.length !== 1) throw new Error(`"${chave}" aparece ${achadas.length} vezes no primeiro nível`);
  const m = achadas[0];
  return texto.slice(0, m.index) + `  "${chave}": ${JSON.stringify(novo)},${m[2]}` + texto.slice(m.index + m[0].length);
}

function inserirDepois(texto, chaveAnterior, chave, novo) {
  const achadas = [...texto.matchAll(linhaDe(chaveAnterior))];
  if (achadas.length !== 1) throw new Error(`"${chaveAnterior}" aparece ${achadas.length} vezes no primeiro nível`);
  const m = achadas[0];
  // Entra antes do \r da linha anterior, para a linha nova terminar igual às outras do arquivo.
  const fim = m.index + m[0].length - m[2].length;
  return texto.slice(0, fim) + `${m[2]}\n  "${chave}": ${JSON.stringify(novo)},` + texto.slice(fim);
}

const semTitulos = (obj) => { const o = { ...obj }; delete o.title; delete o.seoTitle; return JSON.stringify(o); };

let arquivos = 0, h1 = 0, busca = 0, jaAplicados = 0;
const erros = [], avisos = [];

for (const l of linhas) {
  if (!l.title.proposto && !l.seoTitle.proposto) continue;
  const arquivo = path.join('content', 'reviews', `${l.slug}.json`);
  try {
    const original = fs.readFileSync(arquivo, 'utf8');
    const antes = JSON.parse(original);
    if (antes.slug !== l.slug) throw new Error(`slug do arquivo é "${antes.slug}"`);
    if (antes.locale && antes.locale !== 'pt') throw new Error(`o arquivo é do idioma "${antes.locale}"`);
    let texto = original, mudou = 0;

    if (l.title.proposto && antes.title !== l.title.proposto) {
      if (antes.title !== l.title.atual) throw new Error(`o H1 no artigo não é o da tabela: "${antes.title}"`);
      texto = trocar(texto, 'title', l.title.proposto);
      h1++; mudou++;
    }
    if (l.seoTitle.proposto && antes.seoTitle !== l.seoTitle.proposto) {
      const atual = antes.seoTitle === undefined ? null : antes.seoTitle;
      if (atual !== l.seoTitle.atual) throw new Error(`o título de busca no artigo não é o da tabela: "${atual}"`);
      texto = atual === null ? inserirDepois(texto, 'title', 'seoTitle', l.seoTitle.proposto) : trocar(texto, 'seoTitle', l.seoTitle.proposto);
      busca++; mudou++;
    }
    if (!mudou) { jaAplicados++; continue; }

    const depois = JSON.parse(texto);
    if (depois.title !== (l.title.proposto || antes.title)) throw new Error('o H1 gravado não confere');
    if (l.seoTitle.proposto && depois.seoTitle !== l.seoTitle.proposto) throw new Error('o título de busca gravado não confere');
    if (semTitulos(antes) !== semTitulos(depois)) throw new Error('mudou algo além de title e seoTitle');

    const m = medir(depois.seoTitle || depois.title);
    if (l.seoTitle.proposto && (m.px > ALVO || m.comNomeDoSite)) avisos.push(`${l.slug}: o título de busca mede ${m.px} px${m.comNomeDoSite ? ' com o nome do site' : ''}`);

    if (gravar) fs.writeFileSync(arquivo, texto);
    arquivos++;
  } catch (e) {
    erros.push(`${l.slug}: ${e.message}`);
  }
}

console.log(`${gravar ? 'gravados' : 'mudariam'}: ${arquivos} artigos | ${h1} H1 | ${busca} títulos de busca${jaAplicados ? ` | já aplicados: ${jaAplicados}` : ''}`);
for (const a of avisos) console.log('aviso:', a);
for (const e of erros) console.log('ERRO:', e);
if (!gravar && !erros.length) console.log('nada foi gravado; para gravar, repita com --gravar');
if (erros.length) process.exit(1);
