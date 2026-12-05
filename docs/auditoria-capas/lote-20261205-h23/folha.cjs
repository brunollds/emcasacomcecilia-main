// Folha de aprovação da H23: capa PT grande, as 10 capas dos outros idiomas, o fluxo e os prints do corpo.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = __dirname;
const chrome = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1243/chrome-win64/chrome.exe');
const S = 'agente-ia-whatsapp-vps-hostinger';
const img = (f) => 'file:///' + path.join(root, 'out', f).replaceAll('\\', '/');
const outros = ['en', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'zh-hans', 'zh-hant', 'ar'];
const corpo = [
  ['1', 'Uma conversa com o agente', `${S}-print-lista.webp`, 'Conversa no WhatsApp em que o assistente responde a um pedido de air fryer com uma lista de opções e preços', 'Conversa de teste com o assistente do Sonar de Ofertas. Os preços são os da hora do teste.', 'Print do Bruno (05/12); sem a barra de status, o campo de mensagem e a foto cortada no fim'],
  ['2', 'Uma conversa com o agente', `${S}-print-card.webp`, 'Card de oferta no WhatsApp com a foto, o preço e o link do produto, com o nome do cupom borrado', 'O card que chega depois de escolher a opção 1.', 'Print do Bruno (05/12); IMPERDIVEL30 borrado; corte antes de "Quero cupom na Amazon"'],
  ['3', 'O que o agente faz', `${S}-print-cupom.webp`, 'Pedido de cupom da Amazon no WhatsApp e a resposta com o link da página de cupons, com o nome do cupom borrado', 'A função de cupons responde com o link da página de cupons da loja.', 'Print do Bruno (05/12); a partir de "Tem cupom da Amazon?"; NATALPRIME20 borrado'],
  ['4', 'A VPS que eu uso (acima do primeiro botão), só no PT', `${S}-print-carrinho.webp`, 'Carrinho da Hostinger com o VPS KVM 2 de 24 meses e o cupom SONAR20 aplicado', 'Carrinho do KVM 2 com o SONAR20, no teste da Black Friday.', 'Print do carrinho de 29/11 (dossiê da Hostinger); só o plano, o resumo e o cupom, sem a tarja preta da base'],
  ['5', 'Como uma mensagem chega e volta', `${S}-fluxo-pt.webp`, 'Desenho do caminho de uma mensagem: a pessoa escreve no WhatsApp, o WAHA avisa o agente por um webhook assinado, o agente consulta a IA e o catálogo do site, e a resposta volta pelo mesmo caminho', 'Caminho de uma mensagem no agente.', 'Desenho nosso, um por idioma; sem nome de contêiner, porta ou endereço'],
];
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;width:1600px;background:#f4efe4;font-family:'Segoe UI',sans-serif;color:#143d2c}
.w{padding:40px} h1{margin:0 0 6px;font-size:40px} h2{margin:36px 0 14px;font-size:30px} p{margin:4px 0;font-size:20px}
.big img{width:1520px;border-radius:10px;display:block}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px} .grid figure{margin:0} .grid img{width:100%;border-radius:6px;display:block} .grid figcaption{font-size:18px;font-weight:700;margin-top:4px}
.item{display:grid;grid-template-columns:520px 1fr;gap:28px;background:#fff;border-radius:14px;padding:20px;margin-bottom:18px}
.item img{width:100%;border:1px solid #ddd;border-radius:8px;display:block;max-height:900px;object-fit:contain;background:#111}
.item.wide{grid-template-columns:1fr} .item.wide img{background:#fef9f3}
.n{font-size:26px;font-weight:800} dt{font-weight:700;font-size:18px;margin-top:10px} dd{margin:2px 0 0;font-size:19px}
</style><div class="w">
<h1>H23 · Agente de IA no WhatsApp numa VPS da Hostinger · Job 6 (05/12/2026)</h1>
<p>Capa nova (artigo novo, sem capa antiga). Painel lateral, 1600 × 900, chamada por idioma, logo da Hostinger e SONAR20. Ilustração gerada pelo ChatGPT (05/12), sem produto, texto nem marca; escolhida pelo Bruno entre 3 candidatas. <b>imageFit: "contain"</b> para o Job 4.</p>
<h2>Capa PT</h2><div class="big"><img src="${img(`${S}-capa-pt.webp`)}"></div>
<p><b>Alt:</b> Capa com o logo da Hostinger, o texto «Agente de IA no WhatsApp numa VPS», o código SONAR20 e uma ilustração de um servidor na nuvem ligado a um balão de conversa verde, com um robozinho lendo um tablet ao lado.</p>
<h2>Capas dos outros 10 idiomas (mesma foto, chamada traduzida)</h2>
<div class="grid">${outros.map((l) => `<figure><img src="${img(`${S}-capa-${l}.webp`)}"><figcaption>${l}</figcaption></figure>`).join('')}</div>
<h2>Imagens do corpo (PT)</h2>
${corpo.map(([n, sec, f, alt, leg, orig]) => `<div class="item${n === '4' || n === '5' ? ' wide' : ''}"><img src="${img(f)}"><div><div class="n">${n}. ${sec}</div><dl><dt>Alt</dt><dd>${alt}</dd><dt>Legenda</dt><dd>${leg}</dd><dt>Origem</dt><dd>${orig}</dd></dl></div></div>`).join('')}
<h2>Fluxo nos outros idiomas (amostra: de e ar)</h2>
<div class="item wide"><img src="${img(`${S}-fluxo-de.webp`)}"></div><div class="item wide"><img src="${img(`${S}-fluxo-ar.webp`)}"></div>
</div>`;
const file = path.join(root, 'folha.html');
fs.writeFileSync(file, html);
const png = path.join(root, 'folha.png');
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1600,9800', `--screenshot=${png}`, 'file:///' + file.replaceAll('\\', '/')], { stdio: 'ignore' });
const sharp = require('sharp');
sharp(png).trim({ background: '#f4efe4', threshold: 2 }).jpeg({ quality: 82 }).toFile(path.join(root, 'FOLHA-H23.jpg'))
  .then((i) => { fs.rmSync(png); console.log(i.width, i.height); });
