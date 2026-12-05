// H23 (agente de IA no WhatsApp numa VPS da Hostinger): capa por idioma, desenho do fluxo por idioma
// e os quatro prints do corpo (recortados, com os códigos de outras lojas borrados, sem EXIF).
// Uso: node renderizar.cjs   (com o sharp do projeto; o Chromium do Playwright desenha o fluxo)
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const sharp = require('sharp');

const root = __dirname;
const textos = JSON.parse(fs.readFileSync(path.join(root, 'textos.json'), 'utf8'));
const locales = Object.keys(textos);
const chrome = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1243/chrome-win64/chrome.exe');
const hash = (data) => createHash('sha256').update(data).digest('hex');
const escape = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const SLUG = 'agente-ia-whatsapp-vps-hostinger';

const fonts = {
  ja: ['Yu Gothic', 'YuGothB.ttc'],
  ko: ['Malgun Gothic', 'malgunbd.ttf'],
  'zh-hans': ['Microsoft YaHei', 'msyhbd.ttc'],
  'zh-hant': ['Microsoft JhengHei', 'msjhbd.ttc'],
};
const fontFor = (l) => fonts[l] || ['Segoe UI', 'segoeuib.ttf'];
const cssFont = (l) => `'${fontFor(l)[0]}', 'Segoe UI', sans-serif`;

// Recortes dos prints do Bruno (1080 × 2340). Caixas de borrão: [left, top, width, height].
const prints = {
  lista: { src: 'fontes/Screenshot_20261205_162048_WhatsApp.jpg', crop: [0, 120, 1080, 1900], blur: [] },
  card: { src: 'fontes/Screenshot_20261205_162058_WhatsApp.jpg', crop: [0, 120, 1080, 1895], blur: [[140, 1628, 400, 64]] },
  cupom: { src: 'fontes/Screenshot_20261205_163221_WhatsApp.jpg', crop: [0, 1450, 1080, 695], blur: [[70, 1842, 300, 56]] },
  carrinho: { src: 'fontes/carrinho-br-vps-kvm2-24m-sonar20-82541-renova-24m.webp', crop: [55, 155, 903, 365], blur: [] },
};

async function printBody(id) {
  const p = prints[id];
  let img = sharp(path.join(root, p.src));
  if (p.blur.length) {
    const base = await img.toBuffer();
    const patches = await Promise.all(p.blur.map(async ([left, top, width, height]) => ({
      input: await sharp(base).extract({ left, top, width, height }).blur(18).toBuffer(), left, top,
    })));
    img = sharp(await sharp(base).composite(patches).toBuffer());
  }
  const [left, top, width, height] = p.crop;
  const raw = await img.extract({ left, top, width, height }).webp({ quality: 88 }).toBuffer(); // sharp não copia EXIF
  const file = `out/${SLUG}-print-${id}.webp`;
  fs.writeFileSync(path.join(root, file), raw);
  return { id: `print-${id}`, arquivo: file, largura: width, altura: height, bytes: raw.length, sha256: hash(raw), origem: p.src, recorte: p.crop, borrao: p.blur };
}

async function glyph(text, locale, size, color) {
  const [family, file] = fontFor(locale);
  return sharp({ text: { text: `<span foreground="${color}">${escape(text)}</span>`, font: `${family} Bold ${size}`, fontfile: `C:/Windows/Fonts/${file}`, rgba: true } })
    .png().toBuffer({ resolveWithObject: true });
}

// A ilustração da capa (gerada por IA, sem produto nem marca), recortada em 7:6 para o lado direito do painel.
// [left, top, width, height] em torno do conjunto servidor, balão e robô.
const ilustracoes = {
  chatgpt: { src: 'fontes/h23-ilustracao-chatgpt.png', crop: [281, 0, 1098, 941] },
  'gemini-1': { src: 'fontes/gemini-candidata-1.png', crop: [430, 90, 1120, 960] },
  'gemini-2': { src: 'fontes/gemini-candidata-2.png', crop: [417, 70, 1120, 960] },
};
const ILUSTRACAO = process.env.H23_ILUSTRACAO || 'chatgpt';
async function coverPhoto(id = ILUSTRACAO) {
  const { src, crop: [left, top, width, height] } = ilustracoes[id];
  return sharp(path.join(root, src)).extract({ left, top, width, height })
    .resize(1050, 900, { fit: 'cover' }).removeAlpha().png().toBuffer();
}

async function renderCover(locale, t, logo, picture) {
  let size = 83; let lines;
  for (; size >= 43; size -= 2) {
    lines = await Promise.all(t.capa.linhas.map((line, i) => glyph(line, locale, size, t.capa.destaque.includes(i) ? '#e7c95f' : '#ffffff')));
    if (lines.every((g) => g.info.width <= 452)) break;
  }
  if (size < 43) throw new Error(`Chamada fora do painel: ${locale}`);
  const rtl = locale === 'ar';
  const layers = [{ input: picture, left: 550, top: 0 }];
  let y = 300;
  const textLayers = [];
  for (const g of lines) {
    textLayers.push({ input: g.data, left: rtl ? 550 - 78 - g.info.width : 78, top: y });
    y += g.info.height + 16;
  }
  const badgeY = y + 34;
  if (badgeY + 100 > 860) throw new Error(`Texto alto: ${locale}`);
  const code = await glyph('SONAR20', 'en', 58, '#143d2c');
  const badgeX = rtl ? 550 - 78 - 374 : 78;
  const cardX = rtl ? 550 - 78 - 300 : 78;
  const bg = Buffer.from(`<svg width="1600" height="900" xmlns="http://www.w3.org/2000/svg"><rect width="550" height="900" fill="#143d2c"/><rect x="${cardX}" y="125" width="300" height="95" rx="14" fill="white"/><rect x="${badgeX}" y="${badgeY}" width="374" height="100" rx="14" fill="white"/></svg>`);
  layers.push({ input: bg, left: 0, top: 0 }, { input: logo, left: cardX + 20, top: 138 }, ...textLayers,
    { input: code.data, left: badgeX + Math.round((374 - code.info.width) / 2), top: badgeY + Math.round((100 - code.info.height) / 2) });
  const raw = await sharp({ create: { width: 1600, height: 900, channels: 3, background: '#143d2c' } })
    .composite(layers).removeAlpha().webp({ quality: 89 }).toBuffer();
  const file = `out/${SLUG}-capa-${locale}.webp`;
  fs.writeFileSync(path.join(root, file), raw);
  return { id: 'capa', locale, arquivo: file, alt: t.capa.alt, linhas: t.capa.linhas, titleFontSize: size, bytes: raw.length, sha256: hash(raw) };
}

function fluxoHtml(locale, f) {
  const rtl = locale === 'ar';
  const dir = rtl ? 'rtl' : 'ltr';
  const fwd = rtl ? '←' : '→';
  const back = rtl ? '→' : '←';
  const box = (k, extra = '') => `<div class="box ${extra}"><b>${escape(f[k][0])}</b><span>${escape(f[k][1])}</span></div>`;
  const arrow = (label) => `<div class="arrow"><span>${escape(label)}</span><i>${fwd}</i></div>`;
  return `<!doctype html><html lang="${locale}" dir="${dir}"><meta charset="utf-8"><style>
  body{margin:0;width:1200px;height:640px;background:#fef9f3;font-family:${cssFont(locale)};color:#1a4d2e}
  .wrap{padding:36px 36px} h1{margin:0 0 30px;font-size:40px}
  .row{display:grid;grid-template-columns:1fr 112px 1fr 112px 1fr 56px 1fr;align-items:center}
  .box{background:#fff;border:3px solid #1a4d2e;border-radius:18px;padding:16px 16px;min-height:118px;display:flex;flex-direction:column;justify-content:center;gap:8px;box-shadow:0 2px 8px #0001}
  .box b{font-size:31px} .box span{font-size:22px;color:#41584b;line-height:1.25}
  .box.dark{background:#143d2c;color:#fff;border-color:#143d2c} .box.dark span{color:#d7e6dc}
  .stack{display:flex;flex-direction:column;gap:18px}
  .arrow{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px}
  .arrow span{font-size:19px;color:#41584b;line-height:1.2} .arrow i{font-style:normal;font-size:44px;color:#ff6b35;line-height:1}
  .back{margin-top:30px;display:grid;grid-template-columns:1fr 112px 1fr 112px 1fr 56px 1fr}
  .lane{grid-column:1 / 6;background:#fff3c4;border-radius:999px;padding:14px 28px;font-size:24px;font-weight:700;text-align:center}
  </style><body><div class="wrap"><h1>${escape(f.titulo)}</h1>
  <div class="row">${box('pessoa')}${arrow(f.seta1)}${box('waha', 'dark')}${arrow(f.seta2)}${box('agente', 'dark')}<div class="arrow"><i>${rtl ? '⇄' : '⇄'}</i></div><div class="stack">${box('ia')}${box('catalogo')}</div></div>
  <div class="back"><div class="lane">${back} ${escape(f.volta)}</div></div></div></body></html>`;
}

async function renderFluxo(locale, f) {
  const tmp = path.join(root, 'tmp'); fs.mkdirSync(tmp, { recursive: true });
  const html = path.join(tmp, `fluxo-${locale}.html`);
  fs.writeFileSync(html, fluxoHtml(locale, f));
  const png = path.join(tmp, `fluxo-${locale}.png`);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,640', `--screenshot=${png}`, 'file:///' + html.replaceAll('\\', '/')], { stdio: 'ignore' });
  const trimmed = await sharp(png).trim({ background: '#fef9f3', threshold: 4 }).toBuffer();
  const raw = await sharp(trimmed).extend({ top: 40, bottom: 40, left: 48, right: 48, background: '#fef9f3' }).webp({ quality: 90 }).toBuffer();
  const file = `out/${SLUG}-fluxo-${locale}.webp`;
  fs.writeFileSync(path.join(root, file), raw);
  const meta = await sharp(raw).metadata();
  return { id: 'fluxo', locale, arquivo: file, alt: f.alt, largura: meta.width, altura: meta.height, bytes: raw.length, sha256: hash(raw) };
}

async function main() {
  fs.mkdirSync(path.join(root, 'out'), { recursive: true });
  const logo = await sharp(path.join(root, 'fontes/logo-hostinger.webp')).trim()
    .resize(260, 70, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
  if (process.argv.includes('--candidatas')) {
    fs.mkdirSync(path.join(root, 'out-candidatas'), { recursive: true });
    for (const id of Object.keys(ilustracoes)) {
      const r = await renderCover('pt', textos.pt, logo, await coverPhoto(id));
      fs.renameSync(path.join(root, r.arquivo), path.join(root, 'out-candidatas', `capa-pt-${id}.webp`));
    }
    return console.log('candidatas em out-candidatas/');
  }
  const picture = await coverPhoto();
  const results = [];
  for (const id of Object.keys(prints)) results.push(await printBody(id));
  for (const locale of locales) {
    results.push(await renderCover(locale, textos[locale], logo, picture));
    results.push(await renderFluxo(locale, textos[locale].fluxo));
  }
  fs.rmSync(path.join(root, 'tmp'), { recursive: true, force: true });
  fs.writeFileSync(path.join(root, 'resultados.json'), JSON.stringify(results, null, 2) + '\n');
  console.log(`${results.length} imagens`);
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
