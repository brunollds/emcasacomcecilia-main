// Grava nos artigos os títulos de lote-3.json: "seoTitle" e, nas linhas que trazem, "title". Só o JSON em português.
// Uso, da raiz do repositório:
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-3.cjs                  mostra o que mudaria hoje
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-3.cjs --gravar         grava
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-3.cjs --tudo           inclui os títulos de busca ainda na trava
//   node docs/auditoria-copy-artigos/titulos/aplicar-lote-3.cjs --data 2027-01-02   simula outro dia (não grava)
//
// Trava de 30 dias (PROGRAMA.md, seção 2.3, item 4): o título de busca de artigo com menos de 30 dias no ar só é
// gravado a partir da data "liberaEm" da linha. O H1 não tem trava e entra sempre. Com --tudo, a trava é ignorada.
// Em 02/12/2026 o Bruno estendeu ao lote 3 a exceção do lote 1: o PR do lote 3 roda com --tudo --gravar.
//
// O script confere todas as linhas antes de gravar a primeira. Se uma só falhar, nada é gravado e ele sai com erro:
// o H1 ou o título de busca do artigo não é o que a tabela registrou, e a proposta precisa ser revista. Rodar de
// novo depois de gravar é seguro: o que já está aplicado é pulado, e o que a trava liberou desde então entra.
//
// Com --gravar, o script também tira de scripts/review-title-width-baseline.json os artigos cujo título de busca
// novo está no arquivo, gravado agora ou numa rodada anterior (a catraca de largura pede isso quando o título passa
// a caber). Assim, rodar de novo conserta uma aplicação interrompida antes de a lista ser gravada.
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const gravar = args.includes('--gravar');
const tudo = args.includes('--tudo');
const iData = args.indexOf('--data');
const hoje = iData >= 0 ? args[iData + 1] : new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(hoje || '')) { console.log('data inválida: use --data AAAA-MM-DD'); process.exit(1); }
if (gravar && iData >= 0) { console.log('--data é só para simular: com --gravar vale o dia de hoje'); process.exit(1); }

const { linhas } = require('./lote-3.json');
const BASELINE = path.join('scripts', 'review-title-width-baseline.json');

// A linha de uma chave do primeiro nível do JSON (dois espaços de recuo), com ou sem \r no fim.
const linhaDe = (chave) => new RegExp(`^  "${chave}": (".*"),(\\r?)$`, 'gm');

function trocar(texto, chave, novo) {
  const achadas = [...texto.matchAll(linhaDe(chave))];
  if (achadas.length !== 1) throw new Error(`"${chave}" aparece ${achadas.length} vezes no primeiro nível`);
  const m = achadas[0];
  return texto.slice(0, m.index) + `  "${chave}": ${JSON.stringify(novo)},${m[2]}` + texto.slice(m.index + m[0].length);
}

const sem = (obj, chaves) => { const o = { ...obj }; for (const c of chaves) delete o[c]; return JSON.stringify(o); };
const dm = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}${iso.startsWith('2026') ? '' : '/' + iso.slice(0, 4)}`;

// Primeira passada: confere tudo e monta o que seria gravado, sem tocar em arquivo nenhum.
const aGravar = [];
const erros = [];
const naTrava = [];
const buscaNoArtigo = [];
let nH1 = 0, nBusca = 0, jaAplicados = 0, mantidos = 0;

for (const l of linhas) {
  if (!l.title.proposto && !l.seoTitle.proposto) { mantidos++; continue; }
  const arquivo = path.join('content', 'reviews', `${l.slug}.json`);
  try {
    const original = fs.readFileSync(arquivo, 'utf8');
    const antes = JSON.parse(original);
    if (antes.slug !== l.slug) throw new Error(`slug do arquivo é "${antes.slug}"`);
    if (antes.locale && antes.locale !== 'pt') throw new Error(`o arquivo é do idioma "${antes.locale}"`);

    const h1Novo = l.title.proposto;
    const h1Ok = antes.title === l.title.atual || (h1Novo && antes.title === h1Novo);
    if (!h1Ok) {
      throw new Error(l.title.doLote2
        ? `o H1 ainda não é o do lote 2 (aplique o lote 2 antes): "${antes.title}"`
        : `o H1 no artigo não é o da tabela: "${antes.title}"`);
    }
    const busca = antes.seoTitle === undefined ? null : antes.seoTitle;
    const buscaNova = l.seoTitle.proposto;
    if (busca !== l.seoTitle.atual && !(buscaNova && busca === buscaNova)) {
      throw new Error(`o título de busca no artigo não é o da tabela: "${busca}"`);
    }

    let texto = original;
    const mudou = [];
    if (h1Novo && antes.title !== h1Novo) { texto = trocar(texto, 'title', h1Novo); mudou.push('title'); }
    if (buscaNova && busca === buscaNova) buscaNoArtigo.push(l.slug);
    if (buscaNova && busca !== buscaNova) {
      const liberada = tudo || !l.liberaEm || l.liberaEm <= hoje;
      if (liberada) { texto = trocar(texto, 'seoTitle', buscaNova); mudou.push('seoTitle'); }
      else naTrava.push(l);
    }
    if (!mudou.length) { if (!naTrava.includes(l)) jaAplicados++; continue; }

    const depois = JSON.parse(texto);
    if (mudou.includes('title') && depois.title !== h1Novo) throw new Error('o H1 gravado não confere');
    if (mudou.includes('seoTitle') && depois.seoTitle !== buscaNova) throw new Error('o título de busca gravado não confere');
    if (sem(antes, mudou) !== sem(depois, mudou)) throw new Error('mudou algo além dos títulos');
    if (mudou.includes('title')) nH1++;
    if (mudou.includes('seoTitle')) { nBusca++; buscaNoArtigo.push(l.slug); }
    aGravar.push({ arquivo, texto });
  } catch (e) {
    erros.push(`${l.slug}: ${e.message}`);
  }
}

// A lista da catraca de largura: sai a linha de cada artigo que já tem, ou passa a ter agora, o título de busca novo.
let baselineNovo = null;
const tirados = [];
try {
  let t = fs.readFileSync(BASELINE, 'utf8');
  const registrados = JSON.parse(t);
  for (const slug of buscaNoArtigo) {
    if (!(slug in registrados)) continue;
    const re = new RegExp(`^  "${slug}": ".*",?\\r?\\n`, 'm');
    if (!re.test(t)) throw new Error(`não achei a linha de "${slug}"`);
    t = t.replace(re, '');
    tirados.push(slug);
  }
  if (tirados.length) {
    t = t.replace(/,(\r?\n\})/, '$1');
    const depois = JSON.parse(t);
    const esperado = { ...registrados };
    for (const s of tirados) delete esperado[s];
    if (JSON.stringify(depois) !== JSON.stringify(esperado)) throw new Error('a lista ficou diferente do esperado');
    baselineNovo = t;
  }
} catch (e) {
  erros.push(`${BASELINE}: ${e.message}`);
}

if (erros.length) {
  for (const e of erros) console.log('ERRO:', e);
  console.log(`nada foi gravado: ${erros.length} erro(s)`);
  process.exit(1);
}

// Segunda passada: só chega aqui com o lote inteiro conferido.
if (gravar) {
  for (const { arquivo, texto } of aGravar) fs.writeFileSync(arquivo, texto);
  if (baselineNovo) fs.writeFileSync(BASELINE, baselineNovo);
}

console.log(`dia considerado: ${dm(hoje)}${tudo ? ' (--tudo: a trava de 30 dias foi ignorada)' : ''}`);
console.log(`${gravar ? 'gravados' : 'mudariam'}: ${nBusca} títulos de busca e ${nH1} H1, em ${aGravar.length} artigos`);
if (tirados.length) console.log(`${gravar ? 'saíram' : 'sairiam'} da lista da catraca de largura: ${tirados.join(', ')}`);
if (naTrava.length) {
  const datas = [...new Set(naTrava.map((l) => l.liberaEm))].sort();
  console.log(`títulos de busca que esperam a trava de 30 dias: ${naTrava.length} (o primeiro libera em ${dm(datas[0])}, o último em ${dm(datas[datas.length - 1])})`);
  if (args.includes('--lista')) for (const l of [...naTrava].sort((a, b) => a.liberaEm.localeCompare(b.liberaEm))) console.log(`  ${dm(l.liberaEm)}  ${l.slug}`);
}
console.log(`ficam como estão: ${mantidos}${jaAplicados ? ` | já aplicados: ${jaAplicados}` : ''}`);
if (!gravar) console.log('nada foi gravado; para gravar, repita com --gravar');
