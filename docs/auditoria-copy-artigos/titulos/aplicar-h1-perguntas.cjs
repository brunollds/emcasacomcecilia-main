// Grava nos artigos os H1 aprovados em h1-perguntas.json. Só o campo "title" muda.
// Uso, da raiz do repositório: node docs/auditoria-copy-artigos/titulos/aplicar-h1-perguntas.cjs [--gravar]
// As linhas de ESPERA só entram com --espera, depois do PR da Pink Cheeks (#1729), que mexe nos mesmos artigos.
const fs = require('fs');

const gravar = process.argv.includes('--gravar');
const comEspera = process.argv.includes('--espera');
const ESPERA = new Set([
  'pinkcheeks-e-boa',
  'pinkcheeks-e-confiavel',
  'pinkcheeks-reclame-aqui-nota-reputacao',
  'pinkcheeks-glow-booster-pure-gold-ou-rose-gold',
  'presente-de-natal-para-adolescente',
]);
const { linhas } = require('./h1-perguntas.json');

const novos = [];
const erros = [];
let feitos = 0;
let esperam = 0;
for (const { slug, arquivo, title } of linhas) {
  if (!title.proposto) continue;
  if (ESPERA.has(slug) && !comEspera) { esperam++; continue; }
  const texto = fs.readFileSync(arquivo, 'utf8');
  const antes = JSON.parse(texto);
  if (antes.title === title.proposto) { feitos++; continue; }
  const linha = `  "title": ${JSON.stringify(title.atual)}`;
  if (antes.slug !== slug || antes.title !== title.atual || texto.split(linha).length !== 2) {
    erros.push(`${slug}: o H1 no artigo não é o da tabela ("${antes.title}")`);
    continue;
  }
  const depois = texto.split(linha).join(`  "title": ${JSON.stringify(title.proposto)}`);
  if (JSON.stringify({ ...antes, title: title.proposto }) !== JSON.stringify(JSON.parse(depois))) {
    erros.push(`${slug}: mudaria algo além do title`);
    continue;
  }
  novos.push([arquivo, depois]);
}

if (erros.length) {
  console.log(erros.join('\n'));
  console.log(`nada foi gravado: ${erros.length} erro(s)`);
  process.exit(1);
}
if (gravar) for (const [arquivo, texto] of novos) fs.writeFileSync(arquivo, texto);
console.log(`${gravar ? 'gravados' : 'mudariam'}: ${novos.length} | já aplicados: ${feitos} | esperam o PR da Pink Cheeks: ${esperam}`);
