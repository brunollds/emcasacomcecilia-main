import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { detectDuplicateReviewPathnames, formatDate, getReviewDefaultTranslationPathname, groupReviewsByTranslationKey, detectDuplicateTranslationLocalePairs, getReviewTranslationsByLocale, isValidTranslationKey, resolveReviewLocale, type ComparisonTableFilter, type ContentSectionChecklist, type ContentSectionMetrics, type ContentSectionSimulator, type ContentSectionStyling, type ReviewDecision } from '@/lib/content';
import { COUPON_STORE_COPY } from '@/components/coupons/couponStoreCopy';
import { getArticleCopy, getReviewVideoLabels } from '@/components/review/articleCopy';
import { getGalleryCopy } from '@/components/review/galleryCopy';
import { getNotebookCopy } from '@/components/review/notebookCopy';
import { ArticleStoreCodes } from '@/components/review/article/ArticleStoreCodes';
import { ReviewHeroImage } from '@/components/review/ReviewHeroImage';
import { ReviewSectionVideo } from '@/components/review/ReviewSectionVideo';
import { getCodeHints, getCodeTitle, getSidebarCopy } from '@/components/review/sidebarCopy';
import { getShareCopy } from '@/components/shared/shareCopy';
import { getStylingCopy } from '@/components/review/stylingCopy';
import { getCouponBySlug } from '@/lib/couponsData';
import { getCouponStorePath, getLocalizedCoupon, isTranslatedLocale } from '@/lib/couponTranslations';
import { LOCALES, LOCALE_KEYS, type Locale } from '@/lib/i18n/locales';
import { getReviewDocumentTitle } from '@/lib/reviewDocumentTitle';
import { getCouponBrandFromHref, getInternalHref, isCouponPageLink } from '@/lib/internalLinks';
import { getFaqItems, isFaqHeading, parseFaqBullet } from '@/lib/faq';
import { resolveRelatedArticleLinks } from '@/lib/review-template-props';
import { getSingleStoreSlug, type ReviewAffiliate } from '@/lib/reviewStores';

// O nome do site no <title> do artigo: só quando o título com ele cabe em 590 px no resultado do Google, e só
// nos idiomas de alfabeto latino, pela `script` de LOCALES. O número de caracteres não decide: 45 letras "i"
// levam o nome e 20 letras "M" não. O português e o coreano ficam escritos aqui para a regra não depender só
// do dado.
const WITH_BRAND = [
  'Salgadinho proteico: qual escolher', // 342 px; 569 com o nome
  'i'.repeat(45), // 224 px; 451 com o nome
];
const WITHOUT_BRAND = [
  'Calcinha Insider: qual modelo escolher?', // 39 caracteres; 392 px; 619 com o nome
  'M'.repeat(20), // 381 px; 608 com o nome
];
for (const locale of LOCALE_KEYS) {
  const latin = LOCALES[locale].script === 'latin';
  for (const title of WITH_BRAND) {
    assert.equal(
      getReviewDocumentTitle(title, locale),
      latin ? `${title} - Em Casa com Cecília` : title,
      `${locale}: nome do site em "${title}"`
    );
  }
  for (const title of WITHOUT_BRAND) {
    assert.equal(getReviewDocumentTitle(title, locale), title, `${locale}: "${title}" sem o nome do site`);
  }
}
assert.equal(LOCALES.pt.script, 'latin');
assert.notEqual(LOCALES.ko.script, 'latin');

interface ReviewSource {
  slug: string;
  translationKey?: string;
  locale?: string;
  type?: string;
  affiliate?: ReviewAffiliate;
  coupon?: string;
  cta?: { url?: string };
  decision?: ReviewDecision;
  contentSections?: Array<{
    heading?: string;
    bullets?: string[];
    links?: Array<{ href?: string; store?: string }>;
    styling?: ContentSectionStyling;
    metrics?: ContentSectionMetrics;
    checklist?: ContentSectionChecklist;
    simulator?: ContentSectionSimulator;
    comparisonTable?: { filters?: ComparisonTableFilter[] };
    imageAlt?: string;
    imageCaption?: string;
    image?: string | { href?: string; store?: string; alt?: string; caption?: string };
    images?: Array<{ href?: string; store?: string; alt?: string; caption?: string }>;
  }>;
}

// O `store` de um link de loja do artigo de várias lojas decide a marca da medição do clique e o "Ver na <loja>": numa
// família, é o mesmo do português, item a item. No artigo de uma loja o campo não existe, e nada é cobrado.
const storeMismatch = (slug: string, where: string, store: string | undefined, portuguese: string | undefined): string[] =>
  store === portuguese ? [] : [`${slug}: ${where} com store "${store ?? '(vazio)'}", o português tem "${portuguese ?? '(vazio)'}"`];

// Os botões de seção (`section.links`) numa família: o mesmo `store`, seção a seção e na ordem dos links.
function sectionLinkStoreFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  return family.flatMap((review) =>
    (portuguese.contentSections ?? []).flatMap((section, sectionIndex) =>
      (section.links ?? []).flatMap((link, linkIndex) =>
        storeMismatch(review.slug, `seção ${sectionIndex + 1}, link ${linkIndex + 1}`, review.contentSections?.[sectionIndex]?.links?.[linkIndex]?.store, link.store)
      )
    )
  );
}

// O link de produto das fotos (o `href` da imagem da seção): numa família, a mesma lista de links, seção a seção e na
// ordem das fotos, em toda versão. Foto sem link conta como vazio, para a posição bater. Com os mesmos links, o `store`
// de cada foto (artigo de várias lojas) também é o do português.
function imageLinkFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  const photosOf = (review: ReviewSource) =>
    (review.contentSections ?? []).map((section) => [...(typeof section.image === 'object' && section.image ? [section.image] : []), ...(section.images ?? [])]);
  const linksOf = (review: ReviewSource) => JSON.stringify(photosOf(review).map((photos) => photos.map((image) => image.href ?? '')));
  const reference = linksOf(portuguese);
  if (!reference.includes('http')) {
    return family.filter((review) => linksOf(review).includes('http')).map((review) => `${review.slug}: foto com link que o português não tem`);
  }
  return family.flatMap((review) => {
    if (linksOf(review) !== reference) return [`${review.slug}: links das fotos diferentes do português`];
    const photos = photosOf(review);
    return photosOf(portuguese).flatMap((section, sectionIndex) =>
      section.flatMap((image, photoIndex) =>
        storeMismatch(review.slug, `seção ${sectionIndex + 1}, foto ${photoIndex + 1}`, photos[sectionIndex][photoIndex].store, image.store)
      )
    );
  });
}

// O texto das fotos (alt e legenda, da seção, da imagem da seção ou da galeria) numa família: nenhum igual ao do
// português. O extrator do lote 01 das traduções pulava a imagem em objeto, e 108 textos ficaram em português.
function imageTextFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  const textsOf = (review: ReviewSource) =>
    (review.contentSections ?? []).flatMap((section) => [
      section.imageAlt,
      section.imageCaption,
      ...[...(typeof section.image === 'object' && section.image ? [section.image] : []), ...(section.images ?? [])].flatMap(
        (image) => [image.alt, image.caption]
      ),
    ]).filter((text): text is string => Boolean(text?.trim()));
  const reference = new Set(textsOf(portuguese));
  const problems: string[] = [];
  for (const review of family) {
    if (review === portuguese) continue;
    for (const text of textsOf(review)) {
      if (reference.has(text)) problems.push(`${review.slug}: texto de foto igual ao português: "${text}"`);
    }
  }
  return problems;
}

// O card de estilo (ArticleStyling) numa família: as mesmas seções com card, no mesmo modelo, com as mesmas peças
// na mesma ordem, os mesmos links (da peça e do "combina com"), os mesmos campos preenchidos, as mesmas cores e o
// texto traduzido (como usar, ocasião e a nota do link). Os nomes de peça e os básicos do armário podem repetir o
// português ("Polo", "jeans"). Com o mesmo desenho, o `store` de cada peça e de cada "combina com" (artigo de várias
// lojas) também é o do português.
function stylingFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  const cardsOf = (review: ReviewSource) => (review.contentSections ?? []).flatMap((section) => (section.styling ? [section.styling] : []));
  const shapeOf = (styling: ContentSectionStyling) => ({
    layout: styling.layout ?? 'tabs',
    items: styling.items.map((item) => ({
      url: item.url ?? null,
      fields: [item.howTo ? 'howTo' : '', item.occasion ? 'occasion' : ''].filter(Boolean),
      pairs: (item.pairsWith ?? []).map((pair) => pair.url ?? 'armário'),
      notes: (item.pairsWith ?? []).map((pair) => Boolean(pair.note)),
      variants: (item.variants ?? []).map((variant) => [variant.swatch ?? null, variant.pairsWith.length, Boolean(variant.avoid)]),
    })),
  });
  const textsOf = (styling: ContentSectionStyling) =>
    styling.items.flatMap((item) => [item.howTo, item.occasion, ...(item.pairsWith ?? []).map((pair) => pair.note)]).filter(Boolean);
  const reference = cardsOf(portuguese);
  const problems: string[] = [];
  for (const review of family) {
    if (review === portuguese) continue;
    const cards = cardsOf(review);
    if (cards.length !== reference.length) {
      problems.push(`${review.slug}: ${cards.length} cards de estilo, o português tem ${reference.length}`);
      continue;
    }
    cards.forEach((card, index) => {
      if (JSON.stringify(shapeOf(card)) !== JSON.stringify(shapeOf(reference[index]))) {
        problems.push(`${review.slug}: card de estilo ${index + 1} com modelo, peças, links, campos ou cores diferentes do português`);
      } else {
        reference[index].items.forEach((item, itemIndex) => {
          const piece = `card de estilo ${index + 1}, peça ${itemIndex + 1}`;
          problems.push(...storeMismatch(review.slug, piece, card.items[itemIndex].store, item.store));
          (item.pairsWith ?? []).forEach((pair, pairIndex) => {
            problems.push(...storeMismatch(review.slug, `${piece}, combina com ${pairIndex + 1}`, card.items[itemIndex].pairsWith?.[pairIndex]?.store, pair.store));
          });
        });
      }
      const portugueseTexts = new Set(textsOf(reference[index]));
      for (const text of textsOf(card)) {
        if (portugueseTexts.has(text)) problems.push(`${review.slug}: card de estilo ${index + 1} com texto igual ao português: "${text}"`);
      }
    });
  }
  return problems;
}

// O quadro "Leve se / Passe se" numa família: quando o português tem, toda versão tem, com o mesmo número de frases
// em cada lista e nenhuma igual à do português; quando não tem, nenhuma versão tem.
function decisionFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  const reference = portuguese.decision;
  const problems: string[] = [];
  for (const review of family) {
    if (review === portuguese) continue;
    const decision = review.decision;
    if (!reference || !decision) {
      if (reference) problems.push(`${review.slug}: sem o quadro de decisão que o português tem`);
      if (decision) problems.push(`${review.slug}: quadro de decisão que o português não tem`);
      continue;
    }
    for (const key of ['takeIf', 'skipIf'] as const) {
      if (decision[key].length !== reference[key].length) {
        problems.push(`${review.slug}: ${key} com ${decision[key].length} frases, o português tem ${reference[key].length}`);
      }
      for (const item of decision[key]) {
        if (reference[key].includes(item)) problems.push(`${review.slug}: ${key} com frase igual ao português: "${item}"`);
      }
    }
  }
  return problems;
}

// Os 4 blocos do caderno (metrics, comparisonTable.filters, checklist, simulator) numa família: mesma forma do português.
function notebookBlocksFamilyProblems(family: ReviewSource[]): string[] {
  const portuguese = family.find((review) => resolveReviewLocale(review.locale) === 'pt');
  if (!portuguese) return [];
  const shapeOf = (review: ReviewSource) =>
    (review.contentSections ?? []).flatMap((section) => {
      const entry = {
        metrics: section.metrics ? { count: section.metrics.items.length, summary: Boolean(section.metrics.summary) } : null,
        filters: section.comparisonTable?.filters?.map((f) => f.rows) ?? null,
        checklist: section.checklist ? section.checklist.items.length : null,
        simulator: section.simulator ? section.simulator.scenarios.map((s) => s.lines.length) : null,
      };
      return entry.metrics || entry.filters || entry.checklist || entry.simulator ? [entry] : [];
    });
  const refShape = JSON.stringify(shapeOf(portuguese));
  return family
    .filter((review) => review !== portuguese && JSON.stringify(shapeOf(review)) !== refShape)
    .map((review) => `${review.slug}: blocos do caderno (metrics, filtros, checklist ou simulator) fora da estrutura do português`);
}

// A loja e o código numa família: os mesmos em toda versão. No artigo de várias lojas, o `affiliate` é a lista, e ela
// tem de ser a mesma em todas: as mesmas lojas, na mesma ordem (a ordem das linhas do artigo).
function storeFamilyProblems(family: ReviewSource[]): string[] {
  return (['affiliate', 'coupon'] as const).flatMap((field) => {
    const values = [...new Set(family.map((review) => JSON.stringify(review[field] ?? null)))];
    return values.length === 1 ? [] : [`${field} diferente entre as versões: ${values.join(', ')}`];
  });
}

// O link da página da loja segue o idioma do artigo: /cupons/<marca> em português e /<locale>/coupons/<marca> nos
// outros idiomas, que não têm hub de cupons. Vale para qualquer loja citada, e no artigo de várias lojas para o link
// de cada uma delas.
function storePageLinkProblems(review: ReviewSource): string[] {
  const locale = resolveReviewLocale(review.locale);
  return collectLinks(review).filter(isCouponPageLink).flatMap((href) => {
    const pathname = getInternalHref(href).split(/[?#]/, 1)[0];
    if (locale === 'pt' && pathname === '/cupons') return [];
    const brand = getCouponBrandFromHref(href);
    return brand && pathname === getCouponStorePath(brand, locale) ? [] : [`link de loja fora do idioma do artigo: ${href}`];
  });
}

const contentReviewsDir = path.join(process.cwd(), 'content', 'reviews');

async function loadReviewCorpus(): Promise<ReviewSource[]> {
  const entries = await fs.readdir(contentReviewsDir, { withFileTypes: true });
  const reviewFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .filter((entry) => entry.name !== '_manifest.json')
    .map((entry) => path.join(contentReviewsDir, entry.name));

  const rows = await Promise.all(
    reviewFiles.map(async (filePath) => {
      const raw = await fs.readFile(filePath, 'utf8');
      return JSON.parse(raw) as ReviewSource;
    })
  );

  return rows;
}

// href e url em qualquer nível do JSON: links das seções, blocos, CTA e autor.
function collectLinks(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(collectLinks);
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([field, child]) =>
    (field === 'href' || field === 'url') && typeof child === 'string' ? [child] : collectLinks(child)
  );
}

const sheinStore = getCouponBySlug('shein');
assert.ok(sheinStore, 'a SHEIN precisa estar ativa em couponsData');

// Hostinger: desde 29/10/2026 o desconto é o cupom SONAR20 (ou o link). O código antigo de indicação
// não volta a nenhum artigo, e os artigos da loja não dizem que não há cupom ou que o desconto vem só do link.
const OLD_HOSTINGER_CODE = 'SONARDEOFERTAS';
const HOSTINGER_NO_COUPON: Record<Locale, RegExp> = {
  pt: /não (há|tem) código|sem código para digitar|não precisa de cupom|não é preciso cupom|nada para digitar|já (vai|está) no link/i,
  en: /no code to (type|enter)|don't need (a|one|any) coupon|no coupon (is )?needed|nothing to type|already in the link/i,
  es: /no (hay|tiene) código que escribir|no necesitas (un )?cupón|nada que escribir|ya (va|está) en el enlace/i,
  fr: /pas de code à saisir|pas besoin de code promo|rien à saisir|déjà dans le lien/i,
  de: /keinen code zum eintippen|brauchen keinen gutschein|nichts einzutippen|(bereits|schon) im link/i,
  it: /(non ha un|nessun) codice da digitare|non serve (nessun )?coupon|niente da digitare|già nel link/i,
  ja: /入力するコードがなく|クーポンは(必要ありません|不要)|(すでに)?リンクに含まれて/,
  ko: /입력할 코드가 없|쿠폰은 필요 없|(이미 )?링크에 들어 있/,
  'zh-hans': /不需要优惠券|没有需要输入的代码|(已经)?(包含)?在链接(中|里)/,
  'zh-hant': /不需要優惠券|沒有需要輸入的代碼|(已經)?(包含)?在連結(中|裡)/,
  ar: /لا (تحتاج|حاجة) (إلى |ل)?(أي )?(كوبون|قسيمة|كود)|لا (يوجد|توجد) (رمز|كود) (لكتابته|لإدخاله)|لا شيء لكتابته|(موجود|مدمج|مضمن) (بالفعل )?في الرابط|بالفعل في الرابط/,
};

// Desde 04/11/2026: o SONAR20 dá 20% em toda compra nova, também para quem já é cliente, e nunca na renovação,
// que sai pelo preço de tabela. Nenhum artigo da loja diz que os 20% (ou o código) valem na renovação.
const HOSTINGER_RENEWAL_DISCOUNT: Record<Locale, RegExp> = {
  pt: /20 ?% (também )?valem (no primeiro período e )?(também )?na renovação|(código|cupom) vale (no VPS e )?na renovação|renovação (com o cupom|também sai)/i,
  en: /20 ?% (also )?appl(y|ies) (also )?(on|to) (the )?renewal|appl(y|ies)[^.]{0,40}(on|at) renewal too|code (also )?(works|applies) (on|to|for) renewals?/i,
  es: /20 ?% (también )?valen? (también )?en la renovación|código (también )?vale en la renovación/i,
  fr: /20 ?% valen?t aussi sur le renouvellement|code (vaut|s'applique) aussi (sur|au) renouvellement/i,
  de: /20 ?% gelten auch (bei|für) (der|die) Verlängerung|Code gilt auch (bei|für) (der|die) Verlängerung/i,
  it: /20 ?% valgono anche sul rinnovo|codice vale anche sul rinnovo/i,
  ja: /更新(時|料)(も|にも)(20%|SONAR20)|20%(割引)?は更新料にも/,
  ko: /갱신(에도|가에도|에서도) (20% )?할인이 적용|20%도 갱신가에 적용/,
  'zh-hans': /(20%|折扣)[^。；]{0,8}续费(时|时也)?也有效|续费也(享|有效)/,
  'zh-hant': /(20%|折扣)[^。；]{0,8}(也)?適用於續(約|訂)|續(約|訂)(時)?也(享|適用|有效)/,
  // "também" (أيضًا) obrigatório: "o desconto não vale na renovação" passa.
  ar: /(20 ?%|الرمز|الكود|الكوبون|SONAR20)[^.،؛]{0,30}أيض(ًا|اً|ا) (على|عند|في) التجديد|(20 ?%|الرمز|الكود|الكوبون|SONAR20)[^.،؛]{0,30}(على|عند|في) التجديد أيض(ًا|اً|ا)/i,
};

function hostingerCopyProblems(review: ReviewSource): string[] {
  const text = JSON.stringify(review);
  const problems = text.includes(OLD_HOSTINGER_CODE) ? [`código antigo ${OLD_HOSTINGER_CODE}`] : [];
  if (getSingleStoreSlug(review) !== 'hostinger') return problems;
  const locale = resolveReviewLocale(review.locale);
  const match = text.match(HOSTINGER_NO_COUPON[locale]);
  if (match) problems.push(`frase de "sem cupom" ou "só no link": ${match[0]}`);
  const renewal = text.match(HOSTINGER_RENEWAL_DISCOUNT[locale]);
  if (renewal) problems.push(`os 20% do SONAR20 não valem na renovação: ${renewal[0]}`);
  return problems;
}

// O rótulo do código nos artigos usa o termo que a página da loja já usa em cada idioma. A SHEIN é uma loja só,
// mundial: nenhum rótulo diz que o 4CW5Y é de um país.
const REFERRAL_TERM: Record<Locale, string> = {
  pt: 'código de indicação',
  en: 'referral code',
  es: 'código de referido',
  fr: 'code de parrainage',
  de: 'Empfehlungscode',
  it: 'codice invito',
  ko: '추천 코드',
  ja: '紹介コード',
  'zh-hant': '推薦碼',
  'zh-hans': '推荐码',
  ar: 'رمز الإحالة',
};
const SHEIN_BRAZIL: Record<Locale, string> = {
  pt: 'SHEIN',
  en: 'SHEIN Brazil',
  es: 'SHEIN Brasil',
  fr: 'SHEIN Brésil',
  de: 'SHEIN Brasilien',
  it: 'SHEIN Brasile',
  ko: 'SHEIN 브라질',
  ja: 'SHEIN ブラジル',
  'zh-hant': 'SHEIN 巴西站',
  'zh-hans': 'SHEIN 巴西站',
  // "البرازيل" sozinho: pega "شي إن البرازيل" e "SHEIN البرازيل", e o rótulo não tem por que citar o Brasil.
  ar: 'البرازيل',
};
// Os textos da interface do artigo (selo, veredito, ficha, vídeo, galeria, compartilhar) não ficam em
// português: cada campo difere do PT, salvo as palavras que são as mesmas nas duas línguas. A lista
// precisa bater, para uma exceção que deixou de valer não ficar esquecida.
const uiLeaves = (value: unknown, prefix: string): [string, string][] =>
  typeof value === 'string'
    ? [[prefix, value]]
    : typeof value === 'function'
      ? [[prefix, String(value('ARG1', 'ARG2'))]]
      : value && typeof value === 'object'
        ? Object.entries(value).flatMap(([key, child]) => uiLeaves(child, `${prefix}.${key}`))
        : [];
// O link da caixa do Bruno só existe em português (null nos outros idiomas), então não entra na comparação de campos.
const articleUiLeaves = (locale: Locale) => [
  ...uiLeaves(getArticleCopy(locale), 'article').filter(([field]) => field !== 'article.brunoBoxLink'),
  ...uiLeaves(getGalleryCopy(locale), 'gallery'),
  ...uiLeaves(getShareCopy(locale), 'share'),
  ...uiLeaves(getStylingCopy(locale), 'styling'),
  ...uiLeaves(getNotebookCopy(locale), 'notebook'),
];
const SAME_AS_PORTUGUESE: Partial<Record<Locale, string[]>> = {
  en: ['article.kindLabel.editorial'],
  es: [
    'article.kindLabel.editorial',
    'article.editorialNoteTitle',
    'article.productSheetOpen',
    'article.relatedVideo',
    'gallery.tabPhotos',
    'gallery.tabVideos',
    'gallery.enlarge',
    'gallery.previousPhotos',
    'gallery.video',
    'gallery.previousVideos',
  ],
  de: ['gallery.tabPhotos'],
};

// O `type` é o rótulo público do tipo de artigo (selo do cabeçalho, cards da vitrine e dos
// relacionados) e sai no idioma da versão. Igual ao do PT só nas palavras que são as mesmas nas
// duas línguas; em japonês, coreano e chinês, nunca só em letras latinas, que foi como quatro
// "Guide & Coupons" passaram por traduzidos.
const TYPE_SAME_AS_PORTUGUESE: Partial<Record<Locale, string[]>> = {
  en: ['Editorial'],
  es: ['Editorial'],
};
const TYPE_SCRIPT: Partial<Record<Locale, RegExp>> = {
  ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
  ko: /\p{Script=Hangul}/u,
  'zh-hans': /\p{Script=Han}/u,
  'zh-hant': /\p{Script=Han}/u,
  ar: /\p{Script=Arabic}/u,
};

function typeProblems(review: ReviewSource, portugueseType: string | undefined): string[] {
  const locale = resolveReviewLocale(review.locale);
  if (locale === 'pt') return [];
  if (!review.type) return ['type ausente'];
  const problems: string[] = [];
  if (review.type === portugueseType && !TYPE_SAME_AS_PORTUGUESE[locale]?.includes(review.type)) {
    problems.push(`type igual ao português: "${review.type}"`);
  }
  if (TYPE_SCRIPT[locale] && !TYPE_SCRIPT[locale].test(review.type)) {
    problems.push(`type sem a escrita do idioma: "${review.type}"`);
  }
  return problems;
}

// A lista de exceções precisa bater, para uma exceção que deixou de valer não ficar esquecida.
const unusedTypeExceptions = (used: Set<string>) =>
  Object.entries(TYPE_SAME_AS_PORTUGUESE)
    .flatMap(([locale, types]) => types.map((type) => `${locale}: ${type}`))
    .filter((entry) => !used.has(entry));

const storeReferralLabel = (locale: Locale) =>
  (isTranslatedLocale(locale) ? getLocalizedCoupon('shein', locale)?.referral : sheinStore.referral)?.label ?? '';

(async () => {
  const reviews = await loadReviewCorpus();

  assert.equal(resolveReviewLocale(), 'pt');
  assert.equal(isValidTranslationKey('yesstyle-reward-code'), true);
  assert.equal(isValidTranslationKey('reward-code-YesStyle'), false);
  assert.equal(isValidTranslationKey(''), false);
  assert.equal(isValidTranslationKey('yesstyle invalid'), false);
  assert.equal(isValidTranslationKey(123 as unknown), false);

  assert.equal(
    resolveReviewLocale('es'),
    'es',
    'locale explícito resolve corretamente'
  );
  assert.throws(
    () => resolveReviewLocale('pt-BR'),
    /locale inválido para review/,
    'locale inválido falha com erro explícito'
  );

  const duplicateReviewGroups = groupReviewsByTranslationKey([
    { slug: 'a', translationKey: 'yesstyle-reward-code', locale: 'en' },
    { slug: 'b', translationKey: 'yesstyle-reward-code', locale: 'en' },
  ]);
  const duplicateErrorsSeed = detectDuplicateTranslationLocalePairs(duplicateReviewGroups);
  assert.equal(
    duplicateErrorsSeed.length,
    1,
    'duplicidade por locale em translationKey falha'
  );
  assert.equal(
    duplicateErrorsSeed[0].slugs.join(','),
    'a,b',
    'duplicidade reporta os slugs duplicados'
  );

  const partialGroup = groupReviewsByTranslationKey([
    { slug: 'a', translationKey: 'yesstyle-preview', locale: 'pt' },
    { slug: 'b', translationKey: 'yesstyle-preview', locale: 'en' },
  ]);
  assert.equal(Object.keys(partialGroup['yesstyle-preview']).length, 2);
  const translatedReviews = reviews.filter((review) => review.translationKey !== undefined);

  const translatedGroups = groupReviewsByTranslationKey(translatedReviews);
  const duplicateErrorsCorpus = detectDuplicateTranslationLocalePairs(translatedGroups);
  assert.equal(
    duplicateErrorsCorpus.length,
    0,
    'sem chaves/locale duplicadas no corpus inteiro de reviews traduzidos'
  );

  const rewardMap = getReviewTranslationsByLocale(translatedGroups, 'yesstyle-reward-code');
  assert.ok(
    Object.prototype.hasOwnProperty.call(rewardMap, 'pt'),
    'helper retorna entradas por locale para pt'
  );

  const legacyPtReview = reviews.find((review) => !review.locale && !review.translationKey);
  assert.ok(legacyPtReview, 'pelo menos um review legado deve continuar sem locale');
  assert.equal(resolveReviewLocale(legacyPtReview.locale), 'pt');

  assert.equal(
    getReviewDefaultTranslationPathname({ pt: '/reviews/a', es: '/es/reviews/a' }),
    '/reviews/a',
    'x-default usa pt quando en está ausente'
  );
  assert.equal(
    getReviewDefaultTranslationPathname({ fr: '/fr/reviews/a', ja: '/ja/reviews/a' }),
    '/fr/reviews/a',
    'x-default usa o primeiro locale configurado quando en e pt estão ausentes'
  );

  assert.deepEqual(
    detectDuplicateReviewPathnames([
      { slug: 'shared', locale: 'en' },
      { slug: 'shared', locale: 'es' },
    ]),
    [],
    'mesmo slug em en/es é aceito por ter pathnames distintos'
  );
  assert.deepEqual(
    detectDuplicateReviewPathnames([
      { slug: 'shared', locale: 'en' },
      { slug: 'shared', locale: 'en' },
    ]),
    [{ pathname: '/en/reviews/shared', slugs: ['shared', 'shared'] }],
    'mesmo slug no mesmo locale é rejeitado com pathname canônico nomeado'
  );

  assert.deepEqual(
    resolveRelatedArticleLinks(
      { slug: 'source-pt', relatedArticles: [{ slug: 'guia' }] },
      [{ slug: 'guia', title: 'Black Friday: até 70% OFF' }]
    ),
    [{ slug: 'guia', title: 'Black Friday: até 70% OFF', href: '/reviews/guia' }],
    'o texto do link é o título atual do destino'
  );
  assert.deepEqual(
    resolveRelatedArticleLinks(
      { slug: 'source-pt', relatedArticles: [{ slug: 'future-review' }] },
      []
    ),
    [{ slug: 'future-review', title: 'future-review', href: '/reviews/future-review' }],
    'sem destino (só no /preview) o link vai ao pathname previsto e mostra o slug'
  );
  assert.deepEqual(
    resolveRelatedArticleLinks(
      { slug: 'source-en', locale: 'en', relatedArticles: [{ slug: 'existing' }] },
      [{ slug: 'existing', locale: 'es', title: 'Existente hoy' }]
    ),
    [{ slug: 'existing', title: 'Existente hoy', href: '/es/reviews/existing' }],
    'candidato único usa o pathname canônico real'
  );
  assert.deepEqual(
    resolveRelatedArticleLinks(
      { slug: 'source-en', locale: 'en', relatedArticles: [{ slug: 'shared' }] },
      [{ slug: 'shared', locale: 'es', title: 'Compartido' }, { slug: 'shared', locale: 'en', title: 'Shared' }]
    ),
    [{ slug: 'shared', title: 'Shared', href: '/en/reviews/shared' }],
    'múltiplos candidatos preferem o locale de origem'
  );
  assert.throws(
    () => resolveRelatedArticleLinks(
      { slug: 'source-en', locale: 'en', relatedArticles: [{ slug: 'ambiguous' }] },
      [{ slug: 'ambiguous', locale: 'es', title: 'Ambiguo' }, { slug: 'ambiguous', locale: 'fr', title: 'Ambigu' }]
    ),
    /relatedArticles ambíguo/,
    'múltiplos candidatos sem locale de origem falham'
  );

  for (const review of reviews) {
    assert.doesNotThrow(
      () => resolveReviewLocale(review.locale),
      `locale inválido no corpus: ${review.slug}`
    );
    if (review.translationKey !== undefined) {
      assert.equal(
        isValidTranslationKey(review.translationKey),
        true,
        `translationKey inválida no corpus: ${review.slug}`
      );
    }
  }

  // Toda família sai em todos os idiomas do site, com a mesma loja e o mesmo código em todas as
  // versões. Antes só as 4 primeiras famílias da YesStyle eram conferidas, numa lista fixa.
  const usedTypeExceptions = new Set<string>();
  for (const [key, translationGroup] of Object.entries(translatedGroups)) {
    for (const locale of LOCALE_KEYS) {
      assert.equal(
        translationGroup[locale]?.length ?? 0,
        1,
        `${key}: exatamente uma versão para locale ${locale}`
      );
    }
    const family = translatedReviews.filter((review) => review.translationKey === key);
    assert.deepEqual(storeFamilyProblems(family), [], `${key}: loja ou código diferente entre as versões`);
    const withoutFaq = family.filter((review) => !review.contentSections?.some((section) => isFaqHeading(section.heading)));
    assert.ok(
      withoutFaq.length === 0 || withoutFaq.length === family.length,
      `${key}: seção de FAQ não reconhecida em ${withoutFaq.map((review) => review.locale).join(', ')}`
    );
    assert.deepEqual(sectionLinkStoreFamilyProblems(family), [], `${key}: store dos botões de seção diferente entre as versões`);
    assert.deepEqual(stylingFamilyProblems(family), [], `${key}: card de estilo diferente entre as versões`);
    assert.deepEqual(decisionFamilyProblems(family), [], `${key}: quadro de decisão diferente entre as versões`);
    assert.deepEqual(notebookBlocksFamilyProblems(family), [], `${key}: blocos do caderno diferentes entre as versões`);
    assert.deepEqual(imageLinkFamilyProblems(family), [], `${key}: link de produto das fotos diferente entre as versões`);
    assert.deepEqual(imageTextFamilyProblems(family), [], `${key}: alt ou legenda de foto igual ao português`);
    const portugueseType = family.find((review) => resolveReviewLocale(review.locale) === 'pt')?.type;
    for (const review of family) {
      assert.deepEqual(typeProblems(review, portugueseType), [], `${review.slug}: type fora do idioma do artigo`);
      if (resolveReviewLocale(review.locale) !== 'pt' && review.type === portugueseType) usedTypeExceptions.add(`${review.locale}: ${review.type}`);
    }
  }
  assert.deepEqual(unusedTypeExceptions(usedTypeExceptions), [], 'exceção de type igual ao português que não vale mais');

  // O guarda da loja e do código, provado em famílias que falham e que passam: a de uma loja e a de várias.
  const storeFamily = (portuguese: ReviewSource['affiliate'], english: ReviewSource['affiliate'], coupon?: string): ReviewSource[] => [
    { slug: 'pt', affiliate: portuguese, coupon: 'CECILIA010' },
    { slug: 'en', locale: 'en', affiliate: english, coupon: coupon ?? 'CECILIA010' },
  ];
  assert.deepEqual(storeFamilyProblems(storeFamily('yesstyle', 'yesstyle')), [], 'a mesma loja passa');
  assert.equal(storeFamilyProblems(storeFamily('yesstyle', 'shein')).length, 1, 'outra loja falha');
  assert.equal(storeFamilyProblems(storeFamily('yesstyle', undefined)).length, 1, 'versão sem a loja falha');
  assert.equal(storeFamilyProblems(storeFamily('yesstyle', 'yesstyle', 'OUTRO10')).length, 1, 'outro código falha');
  const listFamily = (english: ReviewSource['affiliate']): ReviewSource[] => [
    { slug: 'pt', affiliate: ['shein', 'temu'] },
    { slug: 'en', locale: 'en', affiliate: english },
    { slug: 'ja', locale: 'ja', affiliate: ['shein', 'temu'] },
  ];
  assert.deepEqual(storeFamilyProblems(listFamily(['shein', 'temu'])), [], 'a mesma lista passa');
  assert.equal(storeFamilyProblems(listFamily(['temu', 'shein'])).length, 1, 'a lista em outra ordem falha');
  assert.equal(storeFamilyProblems(listFamily(['shein', 'temu', 'aliexpress'])).length, 1, 'loja a mais falha');
  assert.equal(storeFamilyProblems(listFamily(['shein'])).length, 1, 'loja a menos falha');
  assert.equal(storeFamilyProblems(listFamily('shein')).length, 1, 'uma loja no lugar da lista falha');
  assert.equal(storeFamilyProblems(listFamily(undefined)).length, 1, 'versão sem a lista falha');

  // O guarda do `store` dos links de loja, provado numa família com lista: igual passa; a versão que troca a SHEIN pela
  // Temu num botão, numa foto, numa peça ou num "combina com" falha, e a mensagem diz onde.
  const storeTagged = (button: string, photo: string, piece: string, pair: string): ReviewSource['contentSections'] => [
    { heading: 'A' },
    {
      heading: 'B',
      links: [{ href: '/cupons/shein' }, { href: 'https://loja.com/a', store: button }],
      images: [{ href: 'https://loja.com/f', store: photo }],
      styling: { layout: 'tabs', items: [{ piece: 'Polo', url: 'https://loja.com/p', store: piece, pairsWith: [{ label: 'Bermuda', url: 'https://loja.com/b', store: pair }] }] },
    },
  ];
  const storeTagFamily = (...english: [string, string, string, string]): ReviewSource[] => [
    { slug: 'pt', affiliate: ['shein', 'temu'], contentSections: storeTagged('shein', 'shein', 'shein', 'temu') },
    { slug: 'en', locale: 'en', affiliate: ['shein', 'temu'], contentSections: storeTagged(...english) },
  ];
  const storeTagProblems = (family: ReviewSource[]) => [
    ...sectionLinkStoreFamilyProblems(family),
    ...imageLinkFamilyProblems(family),
    ...stylingFamilyProblems(family),
  ];
  assert.deepEqual(storeTagProblems(storeTagFamily('shein', 'shein', 'shein', 'temu')), [], 'o mesmo store em toda versão passa');
  assert.deepEqual(storeTagProblems(storeTagFamily('temu', 'shein', 'shein', 'temu')), ['en: seção 2, link 2 com store "temu", o português tem "shein"']);
  assert.deepEqual(storeTagProblems(storeTagFamily('shein', 'temu', 'shein', 'temu')), ['en: seção 2, foto 1 com store "temu", o português tem "shein"']);
  assert.deepEqual(storeTagProblems(storeTagFamily('shein', 'shein', 'temu', 'temu')), ['en: card de estilo 1, peça 1 com store "temu", o português tem "shein"']);
  assert.deepEqual(storeTagProblems(storeTagFamily('shein', 'shein', 'shein', 'shein')), ['en: card de estilo 1, peça 1, combina com 1 com store "shein", o português tem "temu"']);
  assert.equal(storeTagProblems(storeTagFamily('temu', 'temu', 'temu', 'shein')).length, 4, 'as quatro trocas juntas aparecem');

  // O guarda do type, provado em versões que falham e que passam.
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'es', type: 'Guia & Cupons' }, 'Guia & Cupons'), ['type igual ao português: "Guia & Cupons"']);
  assert.equal(typeProblems({ slug: 'f', locale: 'fr', type: 'Editorial' }, 'Editorial').length, 1, '"Editorial" em francês falha (é "Éditorial")');
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'ja', type: 'Guide & Coupons' }, 'Guia & Cupons'), ['type sem a escrita do idioma: "Guide & Coupons"']);
  assert.equal(typeProblems({ slug: 'f', locale: 'zh-hant', type: 'Editorial' }, 'Editorial').length, 2, 'em chinês, "Editorial" falha nas duas regras');
  assert.equal(typeProblems({ slug: 'f', locale: 'ko', type: 'Guide' }, 'Guia').length, 1, 'em coreano, rótulo em inglês falha');
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'de' }, 'Guia'), ['type ausente']);
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'en', type: 'Editorial' }, 'Editorial'), [], '"Editorial" em inglês passa');
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'ja', type: 'ガイド＆クーポン' }, 'Guia & Cupons'), [], 'japonês passa');
  assert.deepEqual(typeProblems({ slug: 'f', locale: 'ko', type: '가이드 & 쿠폰' }, 'Guia & Cupons'), [], 'coreano passa');
  assert.deepEqual(typeProblems({ slug: 'f', type: 'Guia & Cupons' }, 'Guia & Cupons'), [], 'a versão em português não é conferida');
  assert.deepEqual(unusedTypeExceptions(new Set(['en: Editorial'])), ['es: Editorial'], 'exceção sem uso aparece');

  // O guarda do card de estilo, provado em famílias que falham e que passam.
  const stylingCard = (howTo: string, note: string, extra: Partial<ContentSectionStyling['items'][number]> = {}): ContentSectionStyling => ({
    layout: 'tabs',
    items: [{ piece: 'Polo', howTo, pairsWith: [{ label: 'Bermuda', url: 'https://loja.com/b', note }, { label: 'jeans' }], ...extra }],
  });
  const stylingFamily = (english: ContentSectionStyling | undefined): ReviewSource[] => [
    { slug: 'pt', contentSections: [{ heading: 'A' }, { heading: 'B', styling: stylingCard('Com calça social.', 'vendida no kit') }] },
    { slug: 'en', locale: 'en', contentSections: [{ heading: 'A' }, { heading: 'B', styling: english }] },
  ];
  assert.deepEqual(stylingFamilyProblems(stylingFamily(stylingCard('With dress pants.', 'sold in the kit'))), [], 'card traduzido passa');
  assert.equal(stylingFamilyProblems(stylingFamily(undefined)).length, 1, 'versão sem o card falha');
  assert.equal(stylingFamilyProblems(stylingFamily({ ...stylingCard('With dress pants.', 'sold in the kit'), layout: 'tags' })).length, 1, 'outro modelo falha');
  assert.equal(
    stylingFamilyProblems(stylingFamily(stylingCard('With dress pants.', 'sold in the kit', { pairsWith: [{ label: 'Shorts', url: 'https://loja.com/x', note: 'kit' }, { label: 'jeans' }] }))).length,
    1,
    'outro link falha'
  );
  assert.equal(stylingFamilyProblems(stylingFamily(stylingCard('Com calça social.', 'sold in the kit'))).length, 1, 'texto em português falha');
  assert.equal(stylingFamilyProblems(stylingFamily(stylingCard('With dress pants.', 'sold in the kit', { occasion: 'Work.' }))).length, 1, 'campo a mais falha');

  // O guarda do quadro de decisão, provado em famílias que falham e que passam.
  const portugueseDecision: ReviewDecision = { takeIf: ['Viaja só com mala de mão.'], skipIf: ['Despacha mala grande.', 'Quer para o dia a dia.'] };
  const decisionFamily = (portuguese: ReviewDecision | undefined, english: ReviewDecision | undefined): ReviewSource[] => [
    { slug: 'pt', decision: portuguese },
    { slug: 'en', locale: 'en', decision: english },
  ];
  const englishDecision: ReviewDecision = { takeIf: ['You fly carry-on only.'], skipIf: ['You check a big bag.', 'You want an everyday bag.'] };
  assert.deepEqual(decisionFamilyProblems(decisionFamily(portugueseDecision, englishDecision)), [], 'quadro traduzido passa');
  assert.deepEqual(decisionFamilyProblems(decisionFamily(undefined, undefined)), [], 'família sem quadro passa');
  assert.equal(decisionFamilyProblems(decisionFamily(portugueseDecision, undefined)).length, 1, 'versão sem o quadro falha');
  assert.equal(decisionFamilyProblems(decisionFamily(undefined, englishDecision)).length, 1, 'quadro que o português não tem falha');
  assert.equal(decisionFamilyProblems(decisionFamily(portugueseDecision, { ...englishDecision, skipIf: ['You check a big bag.'] })).length, 1, 'frase a menos falha');
  assert.equal(decisionFamilyProblems(decisionFamily(portugueseDecision, { ...englishDecision, takeIf: ['Viaja só com mala de mão.'] })).length, 1, 'frase em português falha');

  // O guarda dos links das fotos, provado em famílias que falham e que passam.
  const photoFamily = (english: ReviewSource['contentSections']): ReviewSource[] => [
    { slug: 'pt', contentSections: [{ heading: 'A', images: [{ href: 'https://onelink.shein.com/1' }, {}] }] },
    { slug: 'en', locale: 'en', contentSections: english },
  ];
  assert.deepEqual(imageLinkFamilyProblems(photoFamily([{ heading: 'A', images: [{ href: 'https://onelink.shein.com/1' }, {}] }])), [], 'mesmos links passam');
  assert.equal(imageLinkFamilyProblems(photoFamily([{ heading: 'A', images: [{}, { href: 'https://onelink.shein.com/1' }] }])).length, 1, 'link em outra foto falha');
  assert.equal(imageLinkFamilyProblems(photoFamily([{ heading: 'A', images: [{ href: 'https://onelink.shein.com/2' }, {}] }])).length, 1, 'outro link falha');
  assert.equal(imageLinkFamilyProblems(photoFamily([{ heading: 'A', images: [{}, {}] }])).length, 1, 'versão sem o link falha');
  assert.equal(
    imageLinkFamilyProblems([{ slug: 'pt', contentSections: [] }, { slug: 'en', locale: 'en', contentSections: [{ image: { href: 'https://x.com/' } }] }]).length,
    1,
    'link que o português não tem falha'
  );

  // O guarda do texto das fotos, provado em famílias que falham e que passam.
  const altFamily = (english: ReviewSource['contentSections']): ReviewSource[] => [
    { slug: 'pt', contentSections: [{ heading: 'A', imageAlt: 'Foto da mala', image: { alt: 'Gráfico do desconto', caption: 'A linha verde é o cupom' } }] },
    { slug: 'en', locale: 'en', contentSections: english },
  ];
  assert.deepEqual(imageTextFamilyProblems(altFamily([{ heading: 'A', imageAlt: 'Photo of the bag', image: { alt: 'Discount chart', caption: 'The green line is the coupon' } }])), [], 'texto traduzido passa');
  assert.equal(imageTextFamilyProblems(altFamily([{ heading: 'A', image: { alt: 'Gráfico do desconto' } }])).length, 1, 'alt da imagem em objeto igual ao português falha');
  assert.equal(imageTextFamilyProblems(altFamily([{ heading: 'A', images: [{ caption: 'A linha verde é o cupom' }] }])).length, 1, 'legenda da galeria igual ao português falha');
  assert.equal(imageTextFamilyProblems(altFamily([{ heading: 'A', imageAlt: 'Foto da mala' }])).length, 1, 'imageAlt igual ao português falha');

  for (const review of reviews) {
    assert.deepEqual(storePageLinkProblems(review), [], `${review.slug}: link da página da loja fora do idioma do artigo`);
  }
  // O guarda, provado no artigo de várias lojas: o link de cada loja vai à página dela no idioma do artigo.
  const storeLinks = (locale: Locale | undefined, ...hrefs: string[]): ReviewSource => ({
    slug: 'lista',
    locale,
    affiliate: ['shein', 'temu'],
    contentSections: [{ heading: 'A', links: hrefs.map((href) => ({ href })) }],
  });
  assert.deepEqual(storePageLinkProblems(storeLinks(undefined, '/cupons/shein', '/cupons/temu', '/cupons')), [], 'em português, /cupons/<loja> e o hub passam');
  assert.deepEqual(storePageLinkProblems(storeLinks('en', '/en/coupons/shein', '/en/coupons/temu')), [], 'em inglês, a página de cada loja no idioma passa');
  assert.equal(storePageLinkProblems(storeLinks('en', '/en/coupons/shein', '/cupons/temu')).length, 1, 'em inglês, a página em português de uma das lojas falha');
  assert.equal(storePageLinkProblems(storeLinks('en', '/ja/coupons/temu')).length, 1, 'a página de outro idioma falha');
  assert.equal(storePageLinkProblems(storeLinks('en', '/cupons')).length, 1, 'fora do português não há hub de cupons');
  assert.equal(storePageLinkProblems(storeLinks(undefined, '/en/coupons/temu')).length, 1, 'em português, a página em inglês falha');

  // A seção de FAQ vira o acordeão e o FAQPage do schema: o título precisa estar na lista do template
  // e cada item precisa trazer a pergunta e a resposta, senão os dois o deixam de fora. Estes são os
  // títulos que o Job 4 do vault indica.
  for (const heading of ['Perguntas frequentes', 'Frequently asked questions', 'Preguntas frecuentes', 'Questions fréquentes', 'Häufige Fragen', 'Domande frequenti', '자주 묻는 질문', 'よくある質問', '常見問題', '常见问题', 'الأسئلة الشائعة']) {
    assert.equal(isFaqHeading(heading), true, `título de FAQ do Job 4 não reconhecido: ${heading}`);
  }
  assert.equal(isFaqHeading('FAQ: frete e prazo'), true, 'FAQ como palavra é título de FAQ');
  assert.equal(isFaqHeading('Faqueiros: 30, 101 ou 130 peças'), false, '"faq" dentro de outra palavra não é FAQ');
  assert.deepEqual(
    getFaqItems(['Vale a pena? Sim, pelo preço.', 'Prazo: 7 dias', 'セールはいつ？11月です。']),
    [
      { question: 'Vale a pena?', answer: 'Sim, pelo preço.' },
      { question: 'セールはいつ？', answer: '11月です。' },
    ],
    'item sem pergunta e resposta fica fora; o "？" de largura total separa a pergunta'
  );
  for (const review of reviews) {
    for (const faq of review.contentSections?.filter((section) => isFaqHeading(section.heading)) ?? []) {
      assert.ok(faq.bullets?.length, `${review.slug}: seção de FAQ "${faq.heading}" sem bullets`);
      for (const bullet of faq.bullets ?? []) {
        assert.ok(parseFaqBullet(bullet), `${review.slug}: item do FAQ sem pergunta e resposta: ${bullet.slice(0, 80)}`);
      }
    }
  }

  for (const review of reviews) {
    assert.deepEqual(hostingerCopyProblems(review), [], `${review.slug}: texto do tempo da indicação sem cupom da Hostinger`);
  }
  const hostingerFixture = (locale: Locale, text: string): ReviewSource => ({
    slug: 'hostinger-fixture',
    locale,
    affiliate: 'hostinger',
    contentSections: [{ heading: 'x', bullets: [text] }],
  });
  const oldHostingerCopy: Record<Locale, string> = {
    pt: 'Não precisa de cupom: o desconto já está no link.',
    en: "You don't need a Hostinger coupon: there is no code to type.",
    es: 'No necesitas cupón: el descuento ya está en el enlace.',
    fr: "Pas besoin de code promo : l'offre n'a pas de code à saisir.",
    de: 'Sie brauchen keinen Gutschein: der Rabatt steckt bereits im Link.',
    it: 'Non serve nessun coupon: non ha un codice da digitare.',
    ja: 'Hostingerのクーポンは必要ありません。',
    ko: 'Hostinger 쿠폰은 필요 없습니다.',
    'zh-hans': '不需要优惠券，折扣已经包含在链接中。',
    'zh-hant': '不需要優惠券，折扣已經包含在連結中。',
    ar: 'لا تحتاج إلى كوبون من Hostinger: الخصم موجود بالفعل في الرابط.',
  };
  for (const [locale, text] of Object.entries(oldHostingerCopy) as [Locale, string][]) {
    assert.equal(hostingerCopyProblems(hostingerFixture(locale, text)).length, 1, `${locale}: frase antiga da Hostinger falha`);
    assert.deepEqual(hostingerCopyProblems({ ...hostingerFixture(locale, text), affiliate: 'yesstyle' }), [], `${locale}: a frase só é cobrada nos artigos da Hostinger`);
  }
  assert.equal(
    hostingerCopyProblems({ slug: 'x', affiliate: 'yesstyle', cta: { url: 'https://www.hostinger.com/?REFERRALCODE=SONARDEOFERTAS' } }).length,
    1,
    'o código antigo falha em qualquer artigo'
  );
  assert.deepEqual(hostingerCopyProblems(hostingerFixture('pt', 'Use o código SONAR20 no campo de cupom do carrinho.')), [], 'o texto novo passa');
  const renewalDiscountCopy: Record<Locale, string> = {
    pt: 'Os 20% também valem na renovação; confira o preço no carrinho.',
    en: 'The 20% also apply on renewal; check the price in the cart.',
    es: 'Los 20 % también valen en la renovación; revisa el precio en el carrito.',
    fr: 'Les 20 % valent aussi sur le renouvellement ; vérifiez le prix dans le panier.',
    de: 'Die 20 % gelten auch bei der Verlängerung; prüfen Sie den Preis im Warenkorb.',
    it: 'I 20% valgono anche sul rinnovo: controlla il prezzo nel carrello.',
    ja: '更新時も20%割引が適用されます。',
    ko: '갱신에도 20% 할인이 적용됩니다.',
    'zh-hans': 'SONAR20 的 20% 折扣在续费时也有效，请在购物车确认价格。',
    'zh-hant': 'SONAR20 的 20% 折扣也適用於續約，請在購物車確認價格。',
    ar: 'تسري نسبة 20% أيضًا على التجديد؛ تحقق من السعر في سلة التسوق.',
  };
  for (const [locale, text] of Object.entries(renewalDiscountCopy) as [Locale, string][]) {
    assert.equal(hostingerCopyProblems(hostingerFixture(locale, text)).length, 1, `${locale}: desconto na renovação falha`);
  }
  assert.deepEqual(
    hostingerCopyProblems(hostingerFixture('pt', 'Os 20% valem em toda compra nova; a renovação sai pelo preço de tabela, sem desconto.')),
    [],
    'a regra nova passa'
  );

  // Rótulo e dica do código no dock e na sidebar: cupom comum, de recompensa e de indicação, nos 10 idiomas.
  for (const locale of LOCALE_KEYS) {
    const copy = getSidebarCopy(locale);
    const coupon = getCodeTitle(copy, undefined, 'DAMIE');
    const reward = getCodeTitle(copy, 'reward', 'YesStyle');
    const referral = getCodeTitle(copy, 'referral', 'SHEIN');
    const term = REFERRAL_TERM[locale].toLowerCase();
    assert.equal(new Set([coupon, reward, referral]).size, 3, `${locale}: cupom, recompensa e indicação com o mesmo rótulo`);
    assert.ok(referral.toLowerCase().includes(term), `${locale}: rótulo de indicação sem "${term}": ${referral}`);
    if (locale !== 'pt') assert.ok(!referral.includes(SHEIN_BRAZIL[locale]), `${locale}: rótulo de indicação com "${SHEIN_BRAZIL[locale]}": ${referral}`);
    assert.ok(!reward.toLowerCase().includes(term) && !coupon.toLowerCase().includes(term), `${locale}: cupom ou recompensa chamado de indicação`);
    assert.ok(storeReferralLabel(locale).toLowerCase().includes(term), `${locale}: a página da SHEIN não usa o termo "${term}"`);

    const referralHints = getCodeHints(copy, 'referral', { slug: 'shein', brand: 'SHEIN' });
    const plainHints = getCodeHints(copy, undefined, { slug: 'damie', brand: 'DAMIE' });
    assert.deepEqual(getCodeHints(copy, 'reward', { slug: 'yesstyle', brand: 'YesStyle' }), plainHints, `${locale}: a recompensa muda a dica do cupom`);
    assert.notEqual(referralHints.copy, plainHints.copy, `${locale}: dica do código de indicação igual à do cupom`);
    assert.notEqual(referralHints.copied, plainHints.copied, `${locale}: dica do código de indicação copiado igual à do cupom, que manda colar no checkout`);
    assert.ok(referralHints.copy.includes('SHEIN') && referralHints.copied.includes('SHEIN'), `${locale}: dica do código de indicação sem dizer onde pesquisar`);

    const article = getArticleCopy(locale);
    const referralCopied = article.copiedHint({ slug: 'shein', brand: 'SHEIN' }, 'referral');
    if (locale !== 'pt') {
      for (const text of [referralCopied, referralHints.copy, referralHints.copied]) {
        assert.ok(!text.includes(SHEIN_BRAZIL[locale]), `${locale}: dica do código de indicação com "${SHEIN_BRAZIL[locale]}": ${text}`);
      }
    }
    assert.notEqual(referralCopied, article.copiedHint({ slug: 'damie', brand: 'DAMIE' }), `${locale}: código de indicação copiado igual ao cupom`);

    // A linha da SHEIN no artigo de várias lojas (ao lado de uma loja sem código) avisa do código de indicação com o
    // mesmo termo, sem país, e não manda colar no checkout.
    const rows = renderToStaticMarkup(
      createElement(ArticleStoreCodes, {
        variant: 'top',
        locale,
        reviewSlug: 'x',
        blocks: [
          { brand: 'SHEIN', slug: 'shein', code: '4CW5Y', codeKind: 'referral', rules: [], storeHref: 'https://loja.example/shein', storeSponsored: true },
          { brand: 'Temu', slug: 'temu', rules: [], storeHref: 'https://loja.example/temu', storeSponsored: true },
        ],
      })
    );
    assert.ok(rows.toLowerCase().includes(term), `${locale}: linha da SHEIN no artigo de várias lojas sem "${term}"`);
    if (locale !== 'pt') assert.ok(!rows.includes(SHEIN_BRAZIL[locale]), `${locale}: linha da SHEIN com "${SHEIN_BRAZIL[locale]}"`);
    assert.ok(!rows.includes(article.copiedHint({ slug: 'shein', brand: 'SHEIN' })), `${locale}: linha da SHEIN manda colar no checkout`);
  }

  const portugueseUi = new Map(articleUiLeaves('pt'));
  for (const locale of LOCALE_KEYS.filter((key) => key !== 'pt')) {
    const leaves = articleUiLeaves(locale);
    assert.equal(leaves.length, portugueseUi.size, `${locale}: campos da interface do artigo diferentes do PT`);
    assert.deepEqual(
      leaves.filter(([field, text]) => portugueseUi.get(field) === text).map(([field]) => field),
      SAME_AS_PORTUGUESE[locale] ?? [],
      `${locale}: texto da interface do artigo igual ao português (ou exceção que não vale mais)`
    );
  }

  // O leitor de tela dá à trilha do artigo o mesmo nome da trilha das páginas de loja.
  for (const locale of LOCALE_KEYS) {
    assert.equal(
      getArticleCopy(locale).breadcrumbLabel,
      COUPON_STORE_COPY[locale].breadcrumbLabel,
      `${locale}: nome da trilha do artigo diferente do das páginas de loja`
    );
  }

  // O vídeo em loop do artigo, o do topo e o de uma seção, fala o idioma da página: o rótulo do botão, o nome do
  // vídeo da seção (o reserva "Vídeo demonstrativo: …") e o texto para o navegador sem suporte. Nenhum artigo
  // traduzido tem vídeo hoje, então o HTML gerado não prova isso. O servidor renderiza o vídeo parado, com o
  // botão de reproduzir.
  const loopVideo = { mp4: '/videos/teste.mp4', poster: '/images/teste.jpg' };
  const PT_VIDEO_TEXTS = ['Reproduzir vídeo', 'Pausar vídeo', 'Vídeo demonstrativo', 'Seu navegador não suporta vídeos.'];
  const renderVideos = (locale: Locale, alt?: string) => ({
    hero: renderToStaticMarkup(createElement(ReviewHeroImage, { src: '/images/teste.jpg', alt: 'Alt', locale, video: loopVideo })),
    section: renderToStaticMarkup(createElement(ReviewSectionVideo, { video: { ...loopVideo, alt }, title: 'Setup', locale })),
  });
  const english = renderVideos('en');
  assert.ok(english.hero.includes('aria-label="Play video"'), 'en: vídeo do topo sem o botão em inglês');
  assert.ok(english.hero.includes('Your browser does not support videos.'), 'en: vídeo do topo sem o aviso em inglês');
  assert.ok(english.section.includes('aria-label="Play video"'), 'en: vídeo da seção sem o botão em inglês');
  assert.ok(english.section.includes('aria-label="Demo video: Setup"'), 'en: vídeo da seção sem o nome em inglês');
  assert.ok(english.section.includes('Your browser does not support videos.'), 'en: vídeo da seção sem o aviso em inglês');
  assert.ok(renderVideos('en', 'Alt do vídeo').section.includes('aria-label="Alt do vídeo"'), 'en: o alt do vídeo tem de valer mais que o nome reserva');
  for (const locale of LOCALE_KEYS) {
    const copy = getArticleCopy(locale);
    const { hero, section } = renderVideos(locale);
    for (const [where, html] of [['topo', hero], ['seção', section]] as const) {
      assert.ok(html.includes(`aria-label="${copy.videoPlay}"`), `${locale}: vídeo do ${where} sem o botão no idioma`);
      assert.ok(html.includes(copy.videoUnsupported), `${locale}: vídeo do ${where} sem o aviso no idioma`);
      if (locale !== 'pt') {
        assert.deepEqual(PT_VIDEO_TEXTS.filter((text) => html.includes(text)), [], `${locale}: vídeo do ${where} com texto em português`);
      }
    }
    assert.ok(section.includes(`aria-label="${copy.demoVideo('Setup')}"`), `${locale}: vídeo da seção sem o nome no idioma`);
    assert.deepEqual(
      getReviewVideoLabels(locale),
      { pause: copy.videoPause, play: copy.videoPlay, unsupported: copy.videoUnsupported },
      `${locale}: rótulos do vídeo ligados a outros campos do articleCopy`
    );
  }

  // O que o render acima não alcança, lido do fonte: o servidor renderiza o vídeo parado, então o rótulo de pausar
  // nunca sai no HTML, e o ReviewSectionContent não renderiza fora do Next (importa o ReviewInlineImage.js), então
  // o locale que ele passa ao vídeo da seção também fica de fora.
  const passesLocale = (source: string) => {
    const videos = source.match(/<ReviewSectionVideo\b[\s\S]*?\/>/g) ?? [];
    return videos.length > 0 && videos.every((video) => /\blocale=\{locale\}/.test(video));
  };
  const buttonLabelFollowsPlayback = (source: string) => /aria-label=\{\s*isPlaying\s*\?\s*labels\.pause\s*:\s*labels\.play\s*\}/.test(source);
  assert.equal(passesLocale('<ReviewSectionVideo video={video} title="Setup" locale={locale} />'), true, 'passesLocale: o texto certo falha');
  assert.equal(passesLocale('<ReviewSectionVideo video={video} title="Setup" locale="pt" />'), false, 'passesLocale: locale fixo em "pt" passa');
  assert.equal(passesLocale('<ReviewSectionVideo video={video} title="Setup" />'), false, 'passesLocale: vídeo sem locale passa');
  assert.equal(
    passesLocale('<ReviewSectionVideo video={a} locale={locale} /> <ReviewSectionVideo video={b} title="Setup" />'),
    false,
    'passesLocale: um dos vídeos sem locale passa'
  );
  assert.equal(passesLocale('<p>sem vídeo</p>'), false, 'passesLocale: fonte sem nenhum vídeo passa');
  assert.equal(buttonLabelFollowsPlayback('aria-label={isPlaying ? labels.pause : labels.play}'), true, 'buttonLabelFollowsPlayback: o texto certo falha');
  assert.equal(buttonLabelFollowsPlayback('aria-label={ isPlaying  ?  labels.pause  :  labels.play }'), true, 'buttonLabelFollowsPlayback: espaços variáveis falham');
  assert.equal(buttonLabelFollowsPlayback('aria-label={isPlaying ? labels.play : labels.pause}'), false, 'buttonLabelFollowsPlayback: rótulos trocados passam');
  assert.equal(buttonLabelFollowsPlayback('aria-label={!isPlaying ? labels.pause : labels.play}'), false, 'buttonLabelFollowsPlayback: condição invertida passa');
  assert.equal(buttonLabelFollowsPlayback('aria-label={labels.play}'), false, 'buttonLabelFollowsPlayback: botão sem o rótulo de pausar passa');
  const reviewSource = (file: string) => fs.readFile(path.join(process.cwd(), 'src', 'components', 'review', file), 'utf8');
  assert.ok(passesLocale(await reviewSource('ReviewSectionContent.tsx')), 'ReviewSectionContent.tsx: o ReviewSectionVideo sem o locale={locale} do artigo');
  assert.ok(
    buttonLabelFollowsPlayback(await reviewSource('ReviewLoopVideo.tsx')),
    'ReviewLoopVideo.tsx: o aria-label do botão não é isPlaying ? labels.pause : labels.play'
  );

  // A data do cabeçalho segue o idioma do artigo; antes os artigos EN saíam "2 de agosto de 2026".
  assert.equal(formatDate('2026-08-02'), '2 de agosto de 2026');
  assert.equal(formatDate('2026-08-02', 'en'), 'August 2, 2026');
  assert.equal(formatDate('2026-08-02', 'de'), '2. August 2026');
  assert.equal(formatDate('2026-02-30', 'en'), '2026-02-30', 'data impossível volta crua');

  console.log(
    `✅ test-review-i18n: ${translatedReviews.length} versões traduzidas em ${Object.keys(translatedGroups).length} famílias, todas com os ${LOCALE_KEYS.length} idiomas e o type de cada uma no idioma dela; códigos de recompensa e de indicação rotulados; interface do artigo sem português`
  );

})();
