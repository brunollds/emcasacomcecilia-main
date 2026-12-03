// Grava nos artigos os H1 de lote-2.json: só "title", só no JSON em português.
// Uso, da raiz do repositório:
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-2.cjs            mostra o que mudaria
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-2.cjs --gravar   grava
// O script confere todas as linhas antes de gravar a primeira. Se uma só falhar, nada é gravado e ele sai com erro:
// o H1 ou o título de busca do artigo não é o que a tabela registrou, alguém mexeu no artigo depois dela, e a
// proposta precisa ser revista. O título de busca é conferido em toda linha de troca (o lote não o troca),
// inclusive quando o H1 novo já está no artigo.
const fs = require('fs');
const path = require('path');

const gravar = process.argv.includes('--gravar');
const { linhas } = require('./lote-2.json');

// A linha de uma chave do primeiro nível do JSON (dois espaços de recuo), com ou sem \r no fim.
const linhaDe = (chave) => new RegExp(`^  "${chave}": (".*"),(\\r?)$`, 'gm');

function trocar(texto, chave, novo) {
  const achadas = [...texto.matchAll(linhaDe(chave))];
  if (achadas.length !== 1) throw new Error(`"${chave}" aparece ${achadas.length} vezes no primeiro nível`);
  const m = achadas[0];
  return texto.slice(0, m.index) + `  "${chave}": ${JSON.stringify(novo)},${m[2]}` + texto.slice(m.index + m[0].length);
}

const semTitulo = (obj) => { const o = { ...obj }; delete o.title; return JSON.stringify(o); };

// Primeira passada: confere tudo e monta o que seria gravado, sem tocar em arquivo nenhum.
const aGravar = [];
const erros = [];
let jaAplicados = 0, mantidos = 0;

for (const l of linhas) {
  if (!l.title.proposto) { mantidos++; continue; }
  const arquivo = path.join('content', 'reviews', `${l.slug}.json`);
  try {
    const original = fs.readFileSync(arquivo, 'utf8');
    const antes = JSON.parse(original);
    if (antes.slug !== l.slug) throw new Error(`slug do arquivo é "${antes.slug}"`);
    if (antes.locale && antes.locale !== 'pt') throw new Error(`o arquivo é do idioma "${antes.locale}"`);
    const busca = antes.seoTitle === undefined ? null : antes.seoTitle;
    if (busca !== l.seoTitle.atual) throw new Error(`o título de busca mudou desde a tabela: "${busca}"`);
    if (antes.title === l.title.proposto) { jaAplicados++; continue; }
    if (antes.title !== l.title.atual) throw new Error(`o H1 no artigo não é o da tabela: "${antes.title}"`);

    const texto = trocar(original, 'title', l.title.proposto);
    const depois = JSON.parse(texto);
    if (depois.title !== l.title.proposto) throw new Error('o H1 gravado não confere');
    if (semTitulo(antes) !== semTitulo(depois)) throw new Error('mudou algo além de title');
    aGravar.push({ arquivo, texto });
  } catch (e) {
    erros.push(`${l.slug}: ${e.message}`);
  }
}

if (erros.length) {
  for (const e of erros) console.log('ERRO:', e);
  console.log(`nada foi gravado: ${erros.length} linha(s) com erro, de ${aGravar.length + erros.length + jaAplicados} trocas`);
  process.exit(1);
}

// Segunda passada: só chega aqui com o lote inteiro conferido.
if (gravar) for (const { arquivo, texto } of aGravar) fs.writeFileSync(arquivo, texto);

console.log(`${gravar ? 'gravados' : 'mudariam'}: ${aGravar.length} H1 | ficam como estão: ${mantidos}${jaAplicados ? ` | já aplicados: ${jaAplicados}` : ''}`);
if (!gravar) console.log('nada foi gravado; para gravar, repita com --gravar');
