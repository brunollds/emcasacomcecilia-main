// Grava nos artigos os títulos de familias.json (a onda das famílias): "title", "seoTitle" e os rótulos de link que
// copiavam o H1 antigo em outros artigos. Só as versões em outros idiomas; o português não muda.
// Uso, da raiz do repositório:
//   node docs/auditoria-copy-artigos/titulos/aplicar-familias.cjs                  mostra o que mudaria hoje
//   node docs/auditoria-copy-artigos/titulos/aplicar-familias.cjs --gravar         grava
//   node docs/auditoria-copy-artigos/titulos/aplicar-familias.cjs --tudo           inclui o título de busca ainda na trava
//   node docs/auditoria-copy-artigos/titulos/aplicar-familias.cjs --data 2026-12-19   simula outro dia (não grava)
//   node docs/auditoria-copy-artigos/titulos/aplicar-familias.cjs --tabela h1-idiomas.json   outra tabela no mesmo formato
//
// Trava de 30 dias (PROGRAMA.md, seção 2.3, item 4): o título de busca de artigo com menos de 30 dias no ar só é
// gravado a partir da data "liberaEm" da linha. O H1 e os rótulos de link não têm trava e entram sempre.
// Com --tudo, a trava é ignorada: só com decisão do Bruno, registrada no PROGRAMA.md. Ele decidiu em 03/12/2026
// ("Entram agora"): o PR das famílias roda com --tudo.
//
// O script confere tudo antes de gravar a primeira linha. Se uma só conferência falhar, nada é gravado e ele sai com
// erro: o H1, o título de busca ou um rótulo não é o que a tabela registrou, e a proposta precisa ser revista.
// Rodar de novo depois de gravar é seguro: o que já está aplicado é pulado, e o que a trava liberou desde então entra.
//
// Com --gravar, o script também tira de scripts/review-title-width-baseline.json os artigos cujo título de busca novo
// está no arquivo, gravado agora ou numa rodada anterior.
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const gravar = args.includes('--gravar');
const tudo = args.includes('--tudo');
const iData = args.indexOf('--data');
const hoje = iData >= 0 ? args[iData + 1] : new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(hoje || '')) { console.log('data inválida: use --data AAAA-MM-DD'); process.exit(1); }
if (gravar && iData >= 0) { console.log('--data é só para simular: com --gravar vale o dia de hoje'); process.exit(1); }

const iTabela = args.indexOf('--tabela');
const { linhas, rotulos } = require(`./${iTabela >= 0 ? args[iTabela + 1] : 'familias.json'}`);
const BASELINE = path.join('scripts', 'review-title-width-baseline.json');

// A linha de uma chave do primeiro nível do JSON (dois espaços de recuo), com ou sem \r no fim.
// A vírgula é opcional porque a chave pode ser a última do arquivo.
const linhaDe = (chave) => new RegExp(`^  "${chave}": (".*")(,?)(\\r?)$`, 'gm');

function trocar(texto, chave, novo) {
  const achadas = [...texto.matchAll(linhaDe(chave))];
  if (achadas.length !== 1) throw new Error(`"${chave}" aparece ${achadas.length} vezes no primeiro nível`);
  const m = achadas[0];
  return texto.slice(0, m.index) + `  "${chave}": ${JSON.stringify(novo)}${m[2]}${m[3]}` + texto.slice(m.index + m[0].length);
}

const sem = (obj, chaves) => { const o = { ...obj }; for (const c of chaves) delete o[c]; return JSON.stringify(o); };
const dm = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}${iso.startsWith('2026') ? '' : '/' + iso.slice(0, 4)}`;
const noJson = (s) => JSON.stringify(s).slice(1, -1);
const vezes = (texto, trecho) => texto.split(trecho).length - 1;

// Um rótulo de link é o texto do link junto com o destino. São duas formas nos artigos: o link no meio do texto,
// [rótulo](<url>), e o botão de seção, "label": "rótulo" seguido de "href": "<url>", com a url do idioma.
// A mesma frase em outro campo (subtítulo, parágrafo, link para outro artigo) não é rótulo e não é tocada.
const paraRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, (c) => '\\' + c);
const noTexto = (rotulo, slug) => `[${noJson(rotulo)}](${slug})`;
const noBotao = (rotulo, slug) => new RegExp(`("label": ")${paraRegex(noJson(rotulo))}(",\\r?\\n\\s*"href": "${paraRegex(slug)}")`, 'g');
const contarRotulo = (texto, rotulo, slug) => vezes(texto, noTexto(rotulo, slug)) + (texto.match(noBotao(rotulo, slug)) || []).length;
const trocarRotulo = (texto, de, para, slug) => texto
  .split(noTexto(de, slug)).join(noTexto(para, slug))
  .replace(noBotao(de, slug), (m, antes, depois) => antes + noJson(para) + depois);

// Primeira passada: confere tudo e monta o que seria gravado, sem tocar em arquivo nenhum.
const textos = new Map(); // arquivo -> { original, texto }
const abrir = (arquivo) => {
  if (!textos.has(arquivo)) { const original = fs.readFileSync(arquivo, 'utf8'); textos.set(arquivo, { original, texto: original }); }
  return textos.get(arquivo);
};
const erros = [];
const naTrava = [];
const buscaNoArtigo = [];
let nH1 = 0, nBusca = 0, nRotulos = 0, jaAplicados = 0, mantidos = 0;

for (const l of linhas) {
  if (!l.title.proposto && !l.seoTitle.proposto) { mantidos++; continue; }
  const arquivo = path.join(...l.arquivo.split('/'));
  try {
    const a = abrir(arquivo);
    const antes = JSON.parse(a.original);
    if (antes.slug !== l.slug) throw new Error(`slug do arquivo é "${antes.slug}"`);
    if (antes.locale !== l.idioma || l.idioma === 'pt') throw new Error(`o arquivo é do idioma "${antes.locale}", e a tabela diz "${l.idioma}"`);

    const h1Novo = l.title.proposto;
    if (antes.title !== l.title.atual && !(h1Novo && antes.title === h1Novo)) throw new Error(`o H1 no artigo não é o da tabela: "${antes.title}"`);
    const busca = antes.seoTitle === undefined ? null : antes.seoTitle;
    const buscaNova = l.seoTitle.proposto;
    if (busca !== l.seoTitle.atual && !(buscaNova && busca === buscaNova)) throw new Error(`o título de busca no artigo não é o da tabela: "${busca}"`);

    const mudou = [];
    if (h1Novo && antes.title !== h1Novo) { a.texto = trocar(a.texto, 'title', h1Novo); mudou.push('title'); }
    if (buscaNova && busca === buscaNova) buscaNoArtigo.push(l.slug);
    if (buscaNova && busca !== buscaNova) {
      const liberada = tudo || !l.liberaEm || l.liberaEm <= hoje;
      if (liberada) { a.texto = trocar(a.texto, 'seoTitle', buscaNova); mudou.push('seoTitle'); }
      else naTrava.push(l);
    }
    if (!mudou.length) { if (!naTrava.includes(l)) jaAplicados++; continue; }

    const depois = JSON.parse(a.texto);
    if (mudou.includes('title') && depois.title !== h1Novo) throw new Error('o H1 gravado não confere');
    if (mudou.includes('seoTitle') && depois.seoTitle !== buscaNova) throw new Error('o título de busca gravado não confere');
    if (sem(antes, mudou) !== sem(depois, mudou)) throw new Error('mudou algo além dos títulos');
    if (mudou.includes('title')) nH1++;
    if (mudou.includes('seoTitle')) { nBusca++; buscaNoArtigo.push(l.slug); }
  } catch (e) {
    erros.push(`${l.slug}: ${e.message}`);
  }
}

// Rótulos de link: o texto do link que copiava o H1 antigo, em outro artigo. Troca o texto do link que aponta para
// o artigo da linha, quantas vezes a tabela registrou. Se o rótulo novo já está no link e o antigo não, a linha já
// foi aplicada.
for (const r of rotulos) {
  try {
    const a = abrir(path.join(...r.arquivo.split('/')));
    const n = contarRotulo(a.texto, r.de, r.url);
    if (n === 0 && contarRotulo(a.texto, r.para, r.url) >= r.vezes) continue;
    if (n !== r.vezes) throw new Error(`o rótulo "${r.de}", em link para ${r.url}, aparece ${n} vez(es), e a tabela registrou ${r.vezes}`);
    const soltas = vezes(a.texto, noJson(r.de)) - n; // a mesma frase fora de link para este artigo: fica como está
    const novos = contarRotulo(a.texto, r.para, r.url);
    a.texto = trocarRotulo(a.texto, r.de, r.para, r.url);
    JSON.parse(a.texto);
    if (contarRotulo(a.texto, r.de, r.url) !== 0 || contarRotulo(a.texto, r.para, r.url) !== novos + n) throw new Error(`a troca do rótulo "${r.de}" não conferiu`);
    if (vezes(a.texto, noJson(r.de)) !== soltas) throw new Error(`a troca do rótulo "${r.de}" mexeu fora do link`);
    nRotulos += n;
  } catch (e) {
    erros.push(`${r.arquivo} (rótulo para ${r.slug}): ${e.message}`);
  }
}

// Fora dos títulos, só as seções do artigo podem mudar: um rótulo igual no subtítulo ou no resumo para o script.
for (const [arquivo, a] of textos) {
  const livres = ['title', 'seoTitle', 'contentSections'];
  if (sem(JSON.parse(a.original), livres) !== sem(JSON.parse(a.texto), livres)) erros.push(`${arquivo}: a troca de rótulo mexeu fora das seções do artigo`);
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

// Segunda passada: só chega aqui com tudo conferido.
const aGravar = [...textos].filter(([, a]) => a.texto !== a.original);
if (gravar) {
  for (const [arquivo, a] of aGravar) fs.writeFileSync(arquivo, a.texto);
  if (baselineNovo) fs.writeFileSync(BASELINE, baselineNovo);
}

console.log(`dia considerado: ${dm(hoje)}${tudo ? ' (--tudo: a trava de 30 dias foi ignorada)' : ''}`);
console.log(`${gravar ? 'gravados' : 'mudariam'}: ${nH1} H1, ${nBusca} títulos de busca e ${nRotulos} rótulos de link, em ${aGravar.length} arquivos`);
if (tirados.length) console.log(`${gravar ? 'saíram' : 'sairiam'} da lista da catraca de largura: ${tirados.join(', ')}`);
if (naTrava.length) {
  const datas = [...new Set(naTrava.map((l) => l.liberaEm))].sort();
  console.log(`títulos de busca que esperam a trava de 30 dias: ${naTrava.length} (o primeiro libera em ${dm(datas[0])})`);
}
console.log(`ficam como estão: ${mantidos}${jaAplicados ? ` | já aplicados: ${jaAplicados}` : ''}`);
if (!gravar) console.log('nada foi gravado; para gravar, repita com --gravar');
