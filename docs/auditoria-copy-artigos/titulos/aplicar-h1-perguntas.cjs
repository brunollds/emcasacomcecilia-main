// Grava nos artigos os H1 aprovados em h1-perguntas.json e h1-restantes.json. Só o campo "title" muda.
// Uso, da raiz do repositório: node docs/auditoria-copy-artigos/titulos/aplicar-h1-perguntas.cjs [--gravar]
const fs = require('fs');

const gravar = process.argv.includes('--gravar');
const linhas = [...require('./h1-perguntas.json').linhas, ...require('./h1-restantes.json').linhas];

const novos = [];
const erros = [];
let feitos = 0;
for (const { slug, arquivo, title } of linhas) {
  if (!title.proposto) continue;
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
console.log(`${gravar ? 'gravados' : 'mudariam'}: ${novos.length} | já aplicados: ${feitos}`);
