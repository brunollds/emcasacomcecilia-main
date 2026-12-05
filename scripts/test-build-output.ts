import assert from 'node:assert/strict';
import { serializeJsonLd } from '../src/lib/jsonLd';
import { resolveMediaUrl } from '../src/lib/resolve-media.mjs';
import fs from 'node:fs';
import path from 'node:path';
import homeEventsConfig from '../content/home-events.json';
import { resolveYesStylePage } from '../src/components/coupons/yesstylePage';
import { COUPON_STORE_COPY } from '../src/components/coupons/couponStoreCopy';
import { getArticleCopy, getStoreListTitle, getTemplateUi } from '../src/components/review/articleCopy';
import { getNotebookCopy } from '../src/components/review/notebookCopy';
import { getStylingCopy } from '../src/components/review/stylingCopy';
import { getBodySections } from '../src/components/review/bodySections';
import { getCouponCopyLabels } from '../src/components/review/couponCopyLocale';
import { getSearchCopy } from '../src/components/search/searchCopy';
import { getGalleryCopy } from '../src/components/review/galleryCopy';
import { getCodeHints, getCodeTitle, getSidebarCopy, getViewStoresLabel } from '../src/components/review/sidebarCopy';
import { CECILIA_PHOTO_COPY_PT } from '../src/components/sections/CeciliaProfile';
import { getLocaleHomeCopy } from '../src/components/sections/localeHomeCopy';
import { PT_HOME_CHROME, getHomeCopy, type HomeChromeCopy } from '../src/components/sections/homeCopy';
import { getShareCopy } from '../src/components/shared/shareCopy';
import { cardDecorAt, couponCardDecorAt } from '../src/components/ui/cardDecor';
import { brandLinks, socialMedias } from '../src/lib/brandLinks';
import { CECILIA_FULL_NAME } from '../src/lib/ceciliaCredentials';
import { generateSectionIds, inferReviewKind, type EditorialNoteData, type Recommendation } from '../src/lib/content';
import { getReviewCanonicalPathname, resolveReviewLocale } from '../src/lib/content/review-i18n';
import { getReviewDocumentTitle, getReviewSeoTitle } from '../src/lib/reviewDocumentTitle';
import { getArticleStoreBlock, getArticleStoreBlocks, type ArticleLimitedCode, type ArticleStoreBlock } from '../src/lib/articleStore';
import { getPendingCodeSeasonNotice, storeTakesCodeSeasonNotice, type CodeSeasonNotice } from '../src/lib/codeSeasonNotice';
import { getReviewStoreSlugs, getSingleStoreSlug, isMultiStoreReview } from '../src/lib/reviewStores';
import { getCouponMetaTitle } from '../src/lib/offerMonth';
import { resolveStoreRelatedContent } from '../src/lib/couponRelatedContent';
import { getActiveCoupons, getAllActiveCouponSlugs, getCouponBySlug, getCouponHubSections, getOtherActiveCoupons, getPendingLimitedCodes, getStoreCodeKind, type Coupon } from '../src/lib/couponsData';
import {
  getCouponLanguageLinks,
  getCouponStorePath,
  getLocalizedCoupon,
  getTranslatedCouponRoutes,
  TRANSLATED_LOCALES,
} from '../src/lib/couponTranslations';
import { publishedReviews, recipes, type Review } from '../src/lib/data';
import { isFaqHeading } from '../src/lib/faq';
import { getArticleStoreBanners, getStorePageBanners, isArticleBannerHref, isStoreBannerLive, placeStoreBanners, type StoreBanner, type StoreBannerSlot } from '../src/lib/storeBanners';
import { isInternalLink } from '../src/lib/internalLinks';
import { MOBILE_VISIBLE_GUIDES, getEventHubPage, getEventHubPaths, resolveActiveHomeEvent } from '../src/lib/homeEvents';
import { getHomeLatest, getHomeStoreTabs, getStoreArticlePageSlugs, getStoreArticlesPage } from '../src/lib/homeStores';
import { MOBILE_VISIBLE_ARTICLES } from '../src/lib/homeStoreTabs';
import { YESSTYLE_LOCALES } from '../src/lib/i18n/clusters/yesstyle';
import { LOCALES, LOCALE_KEYS, type Locale } from '../src/lib/i18n/locales';
import { getShellCopy, getShellHomeHref } from '../src/lib/i18n/shellDictionary';
import { getActiveNav, getShellMenu } from '../src/lib/i18n/shellMenu';
import {
  LOCALE_HOME_LOCALES,
  getHomeLanguageLinks,
  getLocaleHomeContent,
  getLocaleHomeEvent,
  getLocaleHomePath,
  getLocaleHomeStores,
} from '../src/lib/localeHome';
import { SITE_NAME, SITE_SOCIAL_IMAGE, getBreadcrumbListJsonLd, getStoreSocialImage, type SocialImage } from '../src/lib/pageSeo';
import { FAQ_SOURCE_PT, HOME_FAQ_OVERRIDES } from '../src/components/faqs/localeFaqCopy';
import { getFaqPath } from '../src/lib/faqPage';
import { getLocaleFaqPage } from '../src/lib/localeFaq';
import { COUPON_HUB_COPY, PT_COUPON_HUB_TEXT } from '../src/components/coupons/couponHubCopy';
import { getCouponHubEntries, getCouponHubPath } from '../src/lib/couponHub';
import { splitInlineMarkdown } from '../src/lib/inlineMarkdown';
import { REVIEW_HUB_LOCALES, getInternationalReviewHub, getPublishedReviewsForLocale } from '../src/lib/review-hubs';
import { pickRelatedReviews } from '../src/lib/relatedReviews';
import { relatedOrderProblem } from './related-order';
import { NEW_ROW_LIMIT, getOthersShelfContent, getReviewsHubContent, getStoreShelfContent } from '../src/lib/reviewsHub';
import { GRID_PAGE_SIZE } from '../src/lib/reviewsShelf';
import { getYoutubeEmbedUrl, getYoutubeVideoId } from '../src/lib/video-metadata';
import { videoPages } from '../src/lib/video-pages';
import { VIDEOS_TRAIL, getVideoPageContent, getVideosHubContent, type VideoPageContent } from '../src/lib/videosHub';
import { YOUTUBE_SUBSCRIBE_URL, videoMorphName } from '../src/lib/videosShelf';
import { getLatestYesStyleVerifiedAtISO, getPrimaryRewardCode } from '../src/lib/yesstyleCoupons';
import { getConsentCopy } from '../src/components/consent/consentCopy';
import {
  FESTIVAL_BANNER_STRIPS,
  FESTIVAL_EXTRA_LINK_PARTNERS,
  getFestivalBlackFridayData,
  getFestivalPartnerPageData,
  inferCouponPercentValue,
} from '../src/lib/festivalBlackFriday';
import { EVERY_STORE_TRANSLATED_CLAIM, LABEL_SAME_AS_PORTUGUESE, OTHER_COUPONS, codeAsCouponRegExp, escapeRegExp, getCategoriesSameAsPortuguese, getPtStoreTexts, isStoreLink } from './locale-home-guards';

// Confere o que só existe depois do `next build`: o CSS final, o sitemap.xml, o llms.txt, o <head>
// das lojas traduzidas e dos artigos de cada família, as páginas da YesStyle, o dock, a sidebar, a
// trilha e a interface dos artigos no idioma de cada um, os textos que citam o CECILIA010, a home,
// a estante de /reviews e das subpáginas de loja e as páginas de data (as subpáginas e as datas,
// ambas com a imagem de compartilhamento), /videos e as páginas de vídeo (uma por entrada de
// video-pages.js), as homes de cada idioma, o JSON-LD e o lastmod do sitemap. O <html lang> fica
// com test-c2-html-lang.
const SITE_URL = 'https://emcasacomcecilia.com';
const APP_DIR = path.resolve('.next/server/app');
const CSS_DIR = path.resolve('.next/static/css');

assert.ok(fs.existsSync(APP_DIR), 'Sem .next/server/app: rode o next build antes deste teste');

const read = (file: string) => fs.readFileSync(file, 'utf8');

// O cabeçalho do bloco que envolve a posição `index` do CSS minificado (por exemplo
// `@media screen and (prefers-reduced-motion:no-preference)`), ou '' no nível de cima.
function enclosingBlockHeader(source: string, index: number) {
  let depth = 0;
  for (let i = index - 1; i >= 0; i--) {
    if (source[i] === '}') depth++;
    else if (source[i] === '{') {
      if (depth === 0) {
        const start = Math.max(source.lastIndexOf('}', i - 1), source.lastIndexOf('{', i - 1), source.lastIndexOf(';', i - 1)) + 1;
        return source.slice(start, i).trim();
      }
      depth--;
    }
  }
  return '';
}

// As declarações da regra do CSS minificado em que está a posição `index` de um seletor: do `{` que fecha
// o seletor ao `}` seguinte. Serve para as regras simples, sem bloco dentro.
function declarationsAt(source: string, index: number) {
  const open = source.indexOf('{', index);
  return source.slice(open + 1, source.indexOf('}', open));
}

// Página (.html) ou rota de texto (.body) gerada para a URL. Sem arquivo, a URL é de fora do site,
// dá 404 ou virou página dinâmica.
function builtFile(url: string) {
  const { origin, pathname } = new URL(url);
  if (origin !== SITE_URL) return undefined;
  const base = pathname === '/' ? '/index' : decodeURIComponent(pathname);
  return ['.html', '.body'].map((ext) => path.join(APP_DIR, `${base}${ext}`)).find((file) => fs.existsSync(file));
}
const withoutPage = (urls: string[]) => urls.filter((url) => !builtFile(url));

const headOf = (html: string) => html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
// O <body> sem scripts e sem os comentários que o React põe entre expressões de texto.
const bodyOf = (html: string) =>
  (html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '');
// O robots padrão do layout libera a imagem grande (Google Discover); as páginas noindex declaram o próprio robots.
function assertDiscoverHead(pagePath: string, head: string) {
  const robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  assert.ok(robots.includes('max-image-preview:large'), `${pagePath}: robots sem max-image-preview:large (${robots})`);
}
// Cada nó do JSON-LD da página: o bloco com @graph (as páginas de loja) conta pelos nós dele.
const jsonLdOf = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json))
    .flatMap((schema) => (Array.isArray(schema['@graph']) ? schema['@graph'] : [schema]));
// O nó do artigo: o Article ou o Review solto na página e, no artigo com nota, o Review de dentro do Product.
const articleNodesOf = (html: string) =>
  jsonLdOf(html)
    .map((schema) => (schema['@type'] === 'Product' && schema.review ? schema.review : schema))
    .filter((schema) => ['Article', 'Review', 'Recipe'].includes(schema['@type']));

// O schema do artigo. Com nota, a página leva um Product com o Review dentro, em `review`: o Google confere o
// Product sozinho e, sem offers, review nem aggregateRating, acusa nos "Snippets do produto". O Review solto, com
// o Product em itemReviewed, era o formato que dava o erro. Sem nota, um Article e nenhum Product nem Review.
function assertArticleSchema(pagePath: string, html: string, rated: boolean) {
  const schemas = jsonLdOf(html);
  const products = schemas.filter((schema) => schema['@type'] === 'Product');
  assert.ok(!schemas.some((schema) => schema['@type'] === 'Review'), `${pagePath}: Review solto, fora do Product`);
  const article = articleNodesOf(html);
  assert.equal(article.length, 1, `${pagePath}: esperado um Article ou um Review, e são ${article.length}`);
  assert.match(String(article[0].dateModified ?? ''), /^\d{4}-\d{2}-\d{2}/, `${pagePath}: Article/Review sem dateModified em ISO`);
  if (!rated) {
    assert.equal(article[0]['@type'], 'Article', `${pagePath}: artigo sem nota com Review`);
    assert.equal(products.length, 0, `${pagePath}: artigo sem nota com Product`);
    return;
  }
  assert.equal(products.length, 1, `${pagePath}: artigo com nota sem um Product (são ${products.length})`);
  const [product] = products;
  assert.ok(product.name, `${pagePath}: Product sem name`);
  assert.equal(product.review?.['@type'], 'Review', `${pagePath}: Product sem review`);
  assert.ok(product.review.reviewRating?.ratingValue, `${pagePath}: Review sem reviewRating`);
  assert.equal(product.review.itemReviewed, undefined, `${pagePath}: Review dentro do Product com itemReviewed`);
  // Preço e nota agregada o site não tem.
  assert.equal(product.offers, undefined, `${pagePath}: Product com offers`);
  assert.equal(product.aggregateRating, undefined, `${pagePath}: Product com aggregateRating`);
}
{
  const page = (...schemas: object[]) => schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join('');
  const reviewNode = { '@type': 'Review', dateModified: '2026-11-16', reviewRating: { '@type': 'Rating', ratingValue: 4.5 } };
  const productNode = { '@type': 'Product', name: 'Poltrona' };
  const articleNode = { '@type': 'Article', dateModified: '2026-11-16' };
  assertArticleSchema('/fixture', page({ ...productNode, review: reviewNode }), true);
  assertArticleSchema('/fixture', page(articleNode), false);
  const broken: Array<[string, boolean, RegExp]> = [
    [page({ ...reviewNode, itemReviewed: productNode }), true, /Review solto/],
    [page(productNode, articleNode), true, /Product sem review/],
    [page({ ...productNode, review: { ...reviewNode, reviewRating: undefined } }), true, /Review sem reviewRating/],
    [page({ ...productNode, review: { ...reviewNode, itemReviewed: productNode } }), true, /com itemReviewed/],
    [page({ ...productNode, review: reviewNode, offers: { '@type': 'Offer', price: 1 } }), true, /Product com offers/],
    [page(articleNode), true, /sem um Product/],
    [page({ ...productNode, review: reviewNode }), false, /artigo sem nota com Review/],
    [page(productNode, articleNode), false, /artigo sem nota com Product/],
    [page({ ...articleNode, dateModified: undefined }), false, /sem dateModified/],
  ];
  for (const [html, rated, message] of broken) {
    assert.throws(() => assertArticleSchema('/fixture', html, rated), message, `schema quebrado passa (${message})`);
  }
}

// A Cecília é uma pessoa só no JSON-LD: o Person da /sobre e o das 9 homes de idioma, e a autoria dos
// artigos e das receitas dela, levam este mesmo @id. O valor está escrito aqui de propósito: um id que
// mudasse sem querer na constante do código passaria, se o teste lesse dela.
const CECILIA_PERSON_ID = `${SITE_URL}/sobre#cecilia`;
const personNodesChecked: Record<'sobre' | 'home' | 'artigo' | 'receita', string[]> = { sobre: [], home: [], artigo: [], receita: [] };

// A autoria de cada Article, Review ou Recipe da página: cada autor que é a Cecília (a url é a /sobre ou o nome
// é o dela) leva o @id; outro autor, como o Bruno, fica sem @id. Os autores da Cecília conferidos entram em `checked`.
function assertCeciliaAuthorId(checked: string[], pagePath: string, html: string) {
  const nodes = articleNodesOf(html);
  assert.ok(nodes.length > 0, `${pagePath}: sem Article, Review ou Recipe no JSON-LD`);
  for (const node of nodes) {
    assert.ok(node.author, `${pagePath}: JSON-LD sem autor`);
    const authors: Array<Record<string, string>> = [node.author].flat().filter((author) => author !== undefined && author !== null);
    assert.ok(authors.length > 0, `${pagePath}: JSON-LD sem autor`);
    for (const author of authors) {
      const isCecilia = author.url === `${SITE_URL}/sobre` || author.name === 'Cecília Mauad';
      if (isCecilia) {
        assert.equal(
          author['@id'],
          CECILIA_PERSON_ID,
          `${pagePath}: o autor "${author.name}" sem o @id da Cecília (falta "url": "/sobre" no autor do JSON do artigo ou da receita?)`
        );
        checked.push(pagePath);
      } else {
        assert.equal(author['@id'], undefined, `${pagePath}: o autor "${author.name}" não é a Cecília e leva o @id dela`);
      }
    }
  }
}

// O guarda acima confere cada nó de autoria da página, avisa do que falta e passa no JSON-LD certo.
{
  const ceciliaWithId = { '@type': 'Person', name: 'Cecília Mauad', url: `${SITE_URL}/sobre`, '@id': CECILIA_PERSON_ID };
  const ceciliaWithoutId = { '@type': 'Person', name: 'Cecília Mauad', url: `${SITE_URL}/sobre` };
  const bruno = { '@type': 'Person', name: 'Bruno Linhares' };
  const jsonLdPage = (...schemas: object[]) => schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join('');
  const checkAuthors = (html: string) => {
    const checked: string[] = [];
    assertCeciliaAuthorId(checked, '/fixture', html);
    return checked;
  };
  assert.deepEqual(checkAuthors(jsonLdPage({ '@type': 'Article', author: ceciliaWithId })), ['/fixture'], 'autor certo falha');
  assert.deepEqual(checkAuthors(jsonLdPage({ '@type': 'Review', author: [ceciliaWithId, bruno] })), ['/fixture'], 'autores certos (Cecília e Bruno) falham');
  assert.throws(() => checkAuthors(jsonLdPage({ '@type': 'WebPage' })), /sem Article, Review ou Recipe/, 'página sem nó de autoria passa');
  // O Review do artigo com nota fica dentro do Product, e é conferido ali.
  assert.deepEqual(checkAuthors(jsonLdPage({ '@type': 'Product', review: { '@type': 'Review', author: ceciliaWithId } })), ['/fixture'], 'Review dentro do Product falha');
  assert.throws(
    () => checkAuthors(jsonLdPage({ '@type': 'Product', review: { '@type': 'Review', author: ceciliaWithoutId } })),
    /sem o @id da Cecília/,
    'Review dentro do Product sem conferência'
  );
  for (const author of [undefined, null, [], [null]]) {
    assert.throws(() => checkAuthors(jsonLdPage({ '@type': 'Article', author })), /JSON-LD sem autor/, `nó sem autor (${JSON.stringify(author)}) passa ou quebra sem a mensagem`);
  }
  assert.throws(() => checkAuthors(jsonLdPage({ '@type': 'Article', author: ceciliaWithoutId })), /sem o @id da Cecília/, 'Cecília sem @id passa');
  assert.throws(() => checkAuthors(jsonLdPage({ '@type': 'Article', author: { ...bruno, '@id': CECILIA_PERSON_ID } })), /não é a Cecília e leva o @id/, 'outro autor com o @id da Cecília passa');
  // Um nó a mais não passa sem conferência: o segundo nó da página é conferido como o primeiro.
  assert.throws(
    () => checkAuthors(jsonLdPage({ '@type': 'Article', author: ceciliaWithId }, { '@type': 'Review', author: ceciliaWithoutId })),
    /sem o @id da Cecília/,
    'segundo nó de autoria sem conferência'
  );
  assert.throws(
    () => checkAuthors(jsonLdPage({ '@type': 'Article', author: ceciliaWithId }, { '@type': 'Recipe' })),
    /JSON-LD sem autor/,
    'segundo nó sem autor passa'
  );
  // A Cecília pelo nome, sem a url da /sobre, não ganha o @id no serializador: a mensagem aponta o que falta.
  assert.throws(
    () => checkAuthors(jsonLdPage({ '@type': 'Article', author: { '@type': 'Person', name: 'Cecília Mauad' } })),
    /falta "url": "\/sobre" no autor do JSON do artigo ou da receita\?/,
    'autor pelo nome sem url passa ou sem a pista'
  );
}

// Canonical, hreflang e og:locale de uma página que existe em vários idiomas.
function assertLocalizedHead(pagePath: string, head: string, alternates: string[], openGraphLocale: string) {
  assert.equal(head.match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${SITE_URL}${pagePath}`, `${pagePath}: canonical`);
  assert.deepEqual(
    [...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)]
      .map(([, hreflang, href]) => `${hreflang} ${href}`)
      .sort(),
    alternates,
    `${pagePath}: hreflang`
  );
  assert.equal(head.match(/<meta property="og:locale" content="([^"]+)"/)?.[1], openGraphLocale, `${pagePath}: og:locale`);
}

// O guarda acima falha no canonical de outra página, no hreflang que falta (inclusive o x-default) e
// no og:locale de outro idioma, e passa no <head> certo.
{
  const page = '/en/reviews/fixture';
  const alternates = ['en https://emcasacomcecilia.com/en/reviews/fixture', 'pt-BR https://emcasacomcecilia.com/reviews/fixture', 'x-default https://emcasacomcecilia.com/en/reviews/fixture'].sort();
  const linksOf = (list: string[]) => list.map((item) => item.split(' ')).map(([hreflang, href]) => `<link rel="alternate" hrefLang="${hreflang}" href="${href}"/>`).join('');
  const headOfFixture = (canonical: string, list: string[], ogLocale: string) =>
    `<link rel="canonical" href="${canonical}"/>${linksOf(list)}<meta property="og:locale" content="${ogLocale}"/>`;
  assertLocalizedHead(page, headOfFixture(`${SITE_URL}${page}`, alternates, 'en_US'), alternates, 'en_US');
  assert.throws(() => assertLocalizedHead(page, headOfFixture(`${SITE_URL}/reviews/fixture`, alternates, 'en_US'), alternates, 'en_US'), /canonical/, 'canonical de outra página passa');
  assert.throws(() => assertLocalizedHead(page, headOfFixture(`${SITE_URL}${page}`, alternates.slice(0, 2), 'en_US'), alternates, 'en_US'), /hreflang/, 'x-default ausente passa');
  assert.throws(() => assertLocalizedHead(page, headOfFixture(`${SITE_URL}${page}`, alternates, 'pt_BR'), alternates, 'en_US'), /og:locale/, 'og:locale de outro idioma passa');
}

const translatedSlugs = [...new Set(getTranslatedCouponRoutes().map((route) => route.slug))];
const translatedUrls = translatedSlugs.flatMap((slug) =>
  Object.values(getCouponLanguageLinks(slug)).map((pagePath) => `${SITE_URL}${pagePath}`)
);

// Coreano e japonês quebram a linha pelas regras de globals.css, e o número do hero diminui no
// celular em japonês e chinês (CouponBlocks).
const css = fs
  .readdirSync(CSS_DIR)
  .filter((file) => file.endsWith('.css'))
  .map((file) => read(path.join(CSS_DIR, file)))
  .join('\n');
assert.match(css, /html:lang\(ko\)\{[^}]*word-break:keep-all/, 'CSS sem a quebra por palavra do coreano');
assert.match(css, /html:lang\(ja\)\{[^}]*line-break:strict/, 'CSS sem o line-break estrito do japonês');
assert.match(css, /html:lang\(ja\)\{[^}]*word-break:auto-phrase/, 'CSS sem a quebra por frase do japonês');
assert.match(css, /:lang\(ja\)[^{}]*\{font-size:/, 'CSS sem o hero menor em japonês');
assert.match(css, /:lang\(zh\)[^{}]*\{font-size:/, 'CSS sem o hero menor em chinês');

// A gaveta do sumário dos artigos (<dialog>) abre e anima com estas regras do Tailwind 4.
assert.match(css, /\.open\\:flex:[^{]*\{display:flex/, 'CSS sem o open:flex da gaveta do sumário');
assert.match(css, /@starting-style\{\.starting\\:open\\:translate-y-full/, 'CSS sem a entrada da gaveta (@starting-style)');
assert.match(css, /\.backdrop\\:bg-marinho\\\/55::backdrop\{/, 'CSS sem o fundo da gaveta (::backdrop)');
assert.match(css, /\.transition-discrete\{transition-behavior:allow-discrete/, 'CSS sem o transition-discrete da gaveta');

// O movimento da home (D2.1). `@media not (…) and (…)` é inválido: o navegador descarta a regra
// inteira. É o que o Lightning CSS gera de `(width < …) and (…)`, e foi assim que a entrada das
// bolinhas sumiu sem erro nenhum. `@media not all and (…)` e `@media not (…)` sozinho continuam valendo.
assert.doesNotMatch(css, /@media\s*not\s*\([^)]*\)\s*and\s*\(/, 'CSS com @media not (…) and (…), que o navegador descarta');

// A revelação da rolagem só esconde com o movimento liberado: toda regra com [data-reveal] fica
// dentro de um @media com prefers-reduced-motion: no-preference.
const revealRules = [...css.matchAll(/\[data-reveal/g)];
assert.ok(revealRules.length >= 2, 'CSS sem as regras da revelação da rolagem ([data-reveal])');
for (const rule of revealRules) {
  assert.match(
    enclosingBlockHeader(css, rule.index),
    /prefers-reduced-motion:\s*no-preference/,
    'CSS com [data-reveal] fora do @media de prefers-reduced-motion: no-preference'
  );
}

// A entrada das bolinhas no celular e a troca de loja pelo lado (D2.1) também só com o movimento
// liberado: a entrada no @media do celular, o @starting-style da troca dentro do de no-preference.
const bubbleEntranceAt = css.search(/\.bolinha\{[^}]*bolinha-entra/);
assert.ok(bubbleEntranceAt >= 0, 'CSS sem a entrada das bolinhas (bolinha-entra)');
assert.match(
  enclosingBlockHeader(css, bubbleEntranceAt),
  /max-width:\s*47\.99rem\)\s*and\s*\(prefers-reduced-motion:\s*no-preference/,
  'CSS com a entrada das bolinhas fora do @media do celular com movimento liberado'
);
const panelStartAt = css.search(/@starting-style\s*\{\s*\.painel-entra\{/);
assert.ok(panelStartAt >= 0, 'CSS sem o @starting-style da troca de loja (.painel-entra)');
assert.match(
  enclosingBlockHeader(css, panelStartAt),
  /prefers-reduced-motion:\s*no-preference/,
  'CSS com a troca de loja fora do @media de prefers-reduced-motion: no-preference'
);

// Os chips de categoria da estante perdem o degradê da borda a partir de md (md:[mask-image:none]). Uma
// classe do Tailwind colada a um ${…} num template deixa de ser lida e some do CSS sem erro nenhum.
assert.ok(
  css.includes('.md\\:\\[mask-image\\:none\\]{'),
  'CSS sem o md:[mask-image:none] dos chips de categoria: o degradê da borda valeria no computador'
);

// O player da página do vídeo não passa da altura da tela: o vertical vai até min(45svh, 405px) de largura
// (9/16 de min(80svh, 720px) de altura) e o quadrado até 80svh. Valor arbitrário que o Tailwind deixa de ler
// some do CSS sem erro nenhum. Cada classe do VideoPlayer é conferida pela regra inteira (o seletor e a
// propriedade): o mesmo tamanho aparece em duas classes, e só o valor deixaria uma delas sumir sem aviso.
{
  const compactCss = css.replace(/\s+/g, '');
  const escapeSelector = (value: string) => value.replace(/[:[\](),]/g, '\\$&');
  for (const [prefix, property, size] of [
    ['max-w', 'max-width', 'min(45svh,405px)'],
    ['lg:w', 'width', 'min(45svh,405px)'],
    ['max-w', 'max-width', 'min(48rem,80svh)'],
    ['lg:w', 'width', 'min(32rem,80svh)'],
  ]) {
    const rule = `.${escapeSelector(`${prefix}-[${size}]`)}{${property}:${size}}`;
    assert.ok(compactCss.includes(rule), `CSS sem o tamanho do player ${size} (${prefix}, ${property})`);
  }
}

// O movimento da estante de /reviews e das subpáginas (D2.2) também só com o movimento liberado. Cada
// seletor aparece ao menos uma vez no CSS gerado, e toda ocorrência fica dentro de um @media com
// prefers-reduced-motion: no-preference. O Lightning CSS mantém o espaço do seletor descendente e o
// :root:has(…) como no globals.css; a ocorrência não pode ser o começo de outro nome (.estante-entra-x).
const SHELF_MOTION_SELECTORS = [
  '.marca-texto-entra',
  '.estante-entra',
  '.carimbo-assenta',
  '[data-trocando] .estante-item',
  ':root:has([data-trocando])',
];
function occurrencesOf(source: string, selector: string) {
  const found: number[] = [];
  for (let at = source.indexOf(selector); at !== -1; at = source.indexOf(selector, at + 1)) {
    if (!/[\w-]/.test(source[at + selector.length] ?? '')) found.push(at);
  }
  return found;
}
function assertShelfMotionOnlyWhenAllowed(source: string) {
  for (const selector of SHELF_MOTION_SELECTORS) {
    const found = occurrencesOf(source, selector);
    assert.ok(found.length > 0, `CSS sem ${selector} (movimento da estante)`);
    for (const at of found) {
      assert.match(
        enclosingBlockHeader(source, at),
        /prefers-reduced-motion:\s*no-preference/,
        `CSS com ${selector} fora do @media de prefers-reduced-motion: no-preference`
      );
    }
  }
}
assertShelfMotionOnlyWhenAllowed(css);
// Controles, numa cópia do CSS: a regra solta fora do @media, o @media que perde o no-preference e o
// seletor que some derrubam a trava.
{
  const shelfAt = css.indexOf('.estante-entra');
  const header = enclosingBlockHeader(css, shelfAt);
  const headerAt = css.lastIndexOf(header, shelfAt);
  assert.ok(header && headerAt >= 0, 'controle: o .estante-entra está dentro de um @media');
  assert.throws(() => assertShelfMotionOnlyWhenAllowed(`${css}\n.estante-entra{animation:none}`), /\.estante-entra fora do @media/);
  assert.throws(
    () => assertShelfMotionOnlyWhenAllowed(css.slice(0, headerAt) + '@media screen' + css.slice(headerAt + header.length)),
    /fora do @media/
  );
  assert.throws(
    () => assertShelfMotionOnlyWhenAllowed(`${css}\n:root:has([data-trocando])::view-transition{pointer-events:none}`),
    /:root:has\(\[data-trocando\]\) fora do @media/
  );
  assert.throws(() => assertShelfMotionOnlyWhenAllowed(css.replaceAll('.carimbo-assenta', '.carimbo-outro')), /sem \.carimbo-assenta/);
}

// O recorte com código de /cupons e das páginas de loja (D2.2). O verde do copiado vale com ou sem
// movimento: fica no nível de cima do CSS, fora de @media e de @layer, para vencer as classes de borda e
// de fundo do Tailwind. O Lightning CSS tira as aspas do [data-copied='true']. Vale a última regra de cima,
// que é a que vence na cascata.
const COPIED_CUTOUT_RULE = /\.recorte:has\(\[data-copied=true\]\)\{([^}]*)\}/g;
const COPIED_PAPER_RULE = /\.recorte:has\(\[data-copied=true\]\) \.recorte-tesoura-papel\{([^}]*)\}/g;
const lastTopLevelRule = (source: string, rule: RegExp) =>
  [...source.matchAll(rule)].findLast((match) => enclosingBlockHeader(source, match.index) === '');
function assertCopiedCutoutColor(source: string) {
  const color = lastTopLevelRule(source, COPIED_CUTOUT_RULE);
  assert.ok(color, 'CSS sem o verde do recorte copiado (.recorte:has([data-copied=true])) fora de @media e de @layer');
  for (const declaration of ['border-style:solid', 'border-color:var(--color-verde-escuro)', 'background-color:var(--color-verde-claro)']) {
    assert.ok(color[1].split(';').includes(declaration), `CSS: o verde do recorte copiado sem ${declaration}`);
  }
  // No verde, a tesoura do hub ganha o fundo de papel: branco até a linha tracejada (11px) e verde-claro dali para baixo.
  const paper = lastTopLevelRule(source, COPIED_PAPER_RULE);
  assert.ok(paper, 'CSS sem o fundo de papel da tesoura no verde (.recorte:has([data-copied=true]) .recorte-tesoura-papel) fora de @media e de @layer');
  assert.match(
    paper[1],
    /^background:linear-gradient\(var\(--color-white\) ?11px, ?var\(--color-verde-claro\) ?11px\)$/,
    'CSS: o fundo de papel da tesoura sem o corte seco em 11px (branco e verde-claro)'
  );
}
assertCopiedCutoutColor(css);
// As cores vêm do @theme inline, que só põe no CSS a variável que alguma regra usa.
for (const variable of ['--color-verde-escuro', '--color-verde-claro', '--color-marinho', '--color-white']) {
  assert.match(css, new RegExp(`${variable}:#`), `CSS sem ${variable}: o recorte (o verde, o papel ou a sombra) ficaria sem cor`);
}

// O movimento das classes novas de /cupons só com o movimento liberado. A trava olha a declaração, não o
// seletor: o .recorte também está na regra do verde, que vale sempre. Toda regra que cita o seletor e mexe
// em movimento fica no @media. Para provar que o movimento existe, só conta a regra em que o seletor é o
// sujeito: fora de um :has(…) e sem combinador depois dele. A regra do container,
// .recorte:has(.recorte-tesoura), não é movimento da tesoura, e a da tesoura que corre não é do .recorte.
const COUPON_MOTION_SELECTORS = ['.recorte', '.recorte-tesoura', '.etiqueta-entra', '.recorte-entra'];
const MOTION_PROPERTY = /^(?:animation|transition)(?:-[a-z-]+)?$|^(?:translate|scale|rotate|box-shadow|container|container-type)$/;
function isSubjectAt(source: string, at: number, selector: string) {
  const end = at + source.slice(at).search(/[,{]/);
  return /^(?:::?[\w-]+(?:\([^()]*\))?|\[[^\]]*\])*$/.test(source.slice(at + selector.length, end));
}
function assertCouponMotionOnlyWhenAllowed(source: string) {
  for (const selector of COUPON_MOTION_SELECTORS) {
    let motionRules = 0;
    for (const at of occurrencesOf(source, selector)) {
      const properties = declarationsAt(source, at)
        .split(';')
        .map((declaration) => declaration.split(':')[0].trim())
        .filter((property) => MOTION_PROPERTY.test(property));
      if (properties.length === 0) continue;
      if (isSubjectAt(source, at, selector)) motionRules++;
      assert.match(
        enclosingBlockHeader(source, at),
        /prefers-reduced-motion:\s*no-preference/,
        `CSS com ${properties.join(', ')} de ${selector} fora do @media de prefers-reduced-motion: no-preference`
      );
    }
    assert.ok(motionRules > 0, `CSS sem o movimento de ${selector}`);
  }
}
assertCouponMotionOnlyWhenAllowed(css);
// Controles, numa cópia do CSS. Derrubam as travas: o verde que entra num @media, perde uma declaração ou
// é vencido por outra regra de cima depois dele; o papel que some ou perde o corte em 11px; a regra de
// movimento solta fora do @media; o @media que perde o no-preference; o movimento que só sobra em regra em
// que o seletor não é o sujeito; e o seletor que some. A regra só de cor, fora do @media, passa.
{
  const color = lastTopLevelRule(css, COPIED_CUTOUT_RULE);
  assert.ok(color, 'controle: o verde do recorte não foi achado');
  const withColorRule = (rule: string) => css.slice(0, color.index) + rule + css.slice(color.index + color[0].length);
  assert.throws(() => assertCopiedCutoutColor(withColorRule(`@media print{${color[0]}}`)), /sem o verde do recorte copiado/);
  assert.throws(
    () => assertCopiedCutoutColor(withColorRule(color[0].replace('border-style:solid', 'border-style:dashed'))),
    /sem border-style:solid/
  );
  assert.throws(() => assertCopiedCutoutColor(`${css}\n.recorte:has([data-copied=true]){border-style:dashed}`), /sem border-style:solid/);
  const paperMutations: [string, RegExp][] = [
    [css.replace('.recorte-tesoura-papel{', '.recorte-tesoura-x{'), /sem o fundo de papel/],
    [css.replace('var(--color-white)11px', 'var(--color-white)12px'), /corte seco em 11px/],
  ];
  for (const [mutated, message] of paperMutations) {
    assert.notEqual(mutated, css, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertCopiedCutoutColor(mutated), message);
  }

  assert.throws(() => assertCouponMotionOnlyWhenAllowed(`${css}\n.recorte-tesoura{transition:none}`), /transition de \.recorte-tesoura fora do @media/);
  assert.throws(() => assertCouponMotionOnlyWhenAllowed(`${css}\n.recorte{container-type:inline-size}`), /container-type de \.recorte fora do @media/);
  assert.doesNotThrow(() => assertCouponMotionOnlyWhenAllowed(`${css}\n.recorte{border-style:solid}`));
  const scissorsAt = occurrencesOf(css, '.recorte-tesoura')[0];
  const header = enclosingBlockHeader(css, scissorsAt);
  const headerAt = css.lastIndexOf(header, scissorsAt);
  assert.ok(header && headerAt >= 0, 'controle: a .recorte-tesoura está dentro de um @media');
  assert.throws(
    () => assertCouponMotionOnlyWhenAllowed(css.slice(0, headerAt) + '@media screen' + css.slice(headerAt + header.length)),
    /fora do @media/
  );
  const subjectMutations: [string, string, RegExp][] = [
    // Sobra só a regra do container, .recorte:has(.recorte-tesoura), que cita a tesoura sem ser dela.
    ['.recorte-tesoura', css.replaceAll('.recorte-tesoura{', '.recorte-x{'), /sem o movimento de \.recorte-tesoura/],
    // Sobra só a regra da tesoura que corre, .recorte:has([data-copied=true]) .recorte-tesoura.
    [
      '.recorte',
      css
        .replaceAll('.recorte{', '.recorte-x{')
        .replaceAll('.recorte:has(.recorte-tesoura){', '.recorte-x:has(.recorte-tesoura){')
        .replaceAll('.recorte:has([data-copied=true]){', '.recorte-x:has([data-copied=true]){'),
      /sem o movimento de \.recorte$/,
    ],
  ];
  for (const [selector, mutated, message] of subjectMutations) {
    assert.ok(occurrencesOf(mutated, selector).length > 0, `controle: ${selector} sumiu do CSS; a mutação devia deixar só regras em que ele não é o sujeito`);
    assert.throws(() => assertCouponMotionOnlyWhenAllowed(mutated), message);
  }
  assert.throws(() => assertCouponMotionOnlyWhenAllowed(css.replaceAll('.recorte-tesoura', '.recorte-x')), /sem o movimento de \.recorte-tesoura/);
}

// A chegada não parte de opacity: 0. O número do topo pode ser o LCP, e o recorte tem botões, que não podem
// ficar invisíveis e clicáveis. O carimbo-assenta de /reviews, com opacity, segue só lá.
function keyframesOf(source: string, name: string) {
  const at = source.indexOf(`@keyframes ${name}{`);
  assert.ok(at >= 0, `CSS sem o @keyframes ${name}`);
  let depth = 0;
  for (let i = source.indexOf('{', at); i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}' && --depth === 0) return source.slice(at, i + 1);
  }
  assert.fail(`CSS: o @keyframes ${name} sem o fim`);
}
function assertArrivalKeyframes(source: string) {
  for (const name of ['etiqueta-carimba', 'recorte-assenta']) {
    const keyframes = keyframesOf(source, name);
    assert.ok(!keyframes.includes('opacity'), `CSS: o @keyframes ${name} mexe na opacidade`);
    assert.match(keyframes, /scale:/, `CSS: o @keyframes ${name} sem scale`);
    assert.match(keyframes, /rotate:/, `CSS: o @keyframes ${name} sem rotate`);
  }
  assert.match(
    keyframesOf(source, 'etiqueta-carimba'),
    /rotate:var\(--etiqueta-rotacao,/,
    'CSS: o @keyframes etiqueta-carimba sem o giro pela --etiqueta-rotacao (o hub gira menos)'
  );
}
assertArrivalKeyframes(css);
// Controles: a opacidade em qualquer dos dois @keyframes, o @keyframes renomeado e o que perde o scale ou o
// rotate derrubam a trava.
const keyframesMutations: [string, RegExp][] = [
  [css.replace('@keyframes recorte-assenta{', '@keyframes recorte-assenta{0%{opacity:0}'), /recorte-assenta mexe na opacidade/],
  [css.replace('@keyframes etiqueta-carimba{', '@keyframes etiqueta-carimba{0%{opacity:0}'), /etiqueta-carimba mexe na opacidade/],
  [css.replace('@keyframes etiqueta-carimba{', '@keyframes etiqueta-x{'), /sem o @keyframes etiqueta-carimba/],
  [css.replace(/(@keyframes etiqueta-carimba\{[^}]*?)scale:/, '$1zoom:'), /etiqueta-carimba sem scale/],
  [css.replace(/(@keyframes recorte-assenta\{[^}]*?)rotate:/, '$1skew:'), /recorte-assenta sem rotate/],
  [
    css.replace(/(@keyframes etiqueta-carimba\{[^}]*?)rotate:var\(--etiqueta-rotacao,-6deg\)/, '$1rotate:-6deg'),
    /giro pela --etiqueta-rotacao/,
  ],
];
for (const [mutated, message] of keyframesMutations) {
  assert.notEqual(mutated, css, `controle: a mutação não achou o trecho (${message})`);
  assert.throws(() => assertArrivalKeyframes(mutated), message);
}

const sitemapBody = read(path.join(APP_DIR, 'sitemap.xml.body'));
const sitemapUrls = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
assert.ok(sitemapUrls.length > 0, 'sitemap.xml sem URLs');
assert.deepEqual(
  sitemapUrls.filter((url, index) => sitemapUrls.indexOf(url) !== index),
  [],
  'sitemap.xml com URL repetida'
);
assert.deepEqual(withoutPage(sitemapUrls), [], 'sitemap.xml com URL sem página no build');
assert.deepEqual(
  translatedUrls.filter((url) => !sitemapUrls.includes(url)),
  [],
  'sitemap.xml sem uma das lojas traduzidas'
);

const llmsUrls = [...read(path.join(APP_DIR, 'llms.txt.body')).matchAll(/https:\/\/emcasacomcecilia\.com[^\s)]*/g)].map(
  ([url]) => url
);
assert.deepEqual(withoutPage(llmsUrls), [], 'llms.txt com URL sem página no build');
// "Reviews e guias recentes": os 20 artigos PT listados mais novos, com o id desempatando o mesmo dia
// (num dia com 10+ artigos, sem o desempate o corte caía pela ordem do manifesto).
const llmsBody = read(path.join(APP_DIR, 'llms.txt.body'));
// Todo item com URL é link em markdown, `- [nome](url)`, com a descrição depois de ": ".
const llmsBadLinks = llmsBody
  .split('\n')
  .filter((line) => line.startsWith('- ') && line.includes('https://'))
  .filter((line) => !/^- \[[^[\]]+\]\(https:\/\/[^\s)]+\)(: .+)?$/.test(line));
assert.deepEqual(llmsBadLinks.slice(0, 3), [], 'llms.txt: link fora do formato markdown');

// Contato da Organization: e-mail e Telegram, sem telefone nem endereço (o único endereço é residencial).
const homeOrganization = jsonLdOf(read(path.join(APP_DIR, 'index.html'))).find((schema) => schema['@type'] === 'Organization');
assert.deepEqual(
  homeOrganization?.contactPoint?.map(({ email, url }) => email ?? url),
  [brandLinks.contactEmail, brandLinks.telegram],
  'Organization: contatos da home'
);
assert.ok(homeOrganization && !('telephone' in homeOrganization) && !('address' in homeOrganization), 'Organization com telefone ou endereço');
const llmsRecentReviews = [
  ...(llmsBody.split('## Reviews e guias recentes')[1]?.split('\n## ')[0] ?? '').matchAll(/https:\/\/emcasacomcecilia\.com[^\s)]*/g),
].map(([url]) => url);
const expectedRecentReviews = publishedReviews
  .filter((review) => (review.locale ?? 'pt') === 'pt' && !review.draft && !review.hideFromListings && !review.hideFromPortugueseListings)
  .sort((a, b) => (b.publishedAtISO ?? '').localeCompare(a.publishedAtISO ?? '') || b.id - a.id)
  .slice(0, 20)
  .map((review) => `${SITE_URL}${getReviewCanonicalPathname(review)}`);
assert.deepEqual(llmsRecentReviews, expectedRecentReviews, 'llms.txt: reviews recentes fora da ordem da vitrine');
// Uma seção por idioma com os 10 artigos mais novos dele, na ordem de /<locale>/reviews.
for (const locale of LOCALE_KEYS.filter((key) => key !== 'pt')) {
  const heading = `## Artigos recentes em ${LOCALES[locale].label} (${locale})`;
  const section = llmsBody.split(heading)[1]?.split('\n## ')[0] ?? '';
  const sectionReviews = [...section.matchAll(/https:\/\/emcasacomcecilia\.com[^\s)]*/g)]
    .map(([url]) => url)
    .filter((url) => url.includes('/reviews/'));
  const expected = publishedReviews
    .filter((review) => review.locale === locale && !review.draft && !review.hideFromListings)
    .sort((a, b) => (b.publishedAtISO ?? '').localeCompare(a.publishedAtISO ?? '') || b.id - a.id)
    .slice(0, 10)
    .map((review) => `${SITE_URL}${getReviewCanonicalPathname(review)}`);
  assert.deepEqual(sectionReviews, expected, `llms.txt: artigos recentes em ${locale} fora da ordem da lista do idioma`);
}
assert.deepEqual(
  translatedUrls.filter((url) => !llmsUrls.includes(url)),
  [],
  'llms.txt sem uma das lojas traduzidas'
);

for (const slug of translatedSlugs) {
  const links = getCouponLanguageLinks(slug);
  const expectedAlternates = [
    ...LOCALE_KEYS.map((locale) => `${LOCALES[locale].hreflang} ${SITE_URL}${links[locale]}`),
    `x-default ${SITE_URL}${links.en}`,
  ].sort();
  const offerUrls = Object.fromEntries(
    LOCALE_KEYS.map((locale) => [
      locale,
      locale === 'pt' ? getCouponBySlug(slug)?.offerUrl : getLocalizedCoupon(slug, locale)?.offerUrl,
    ])
  );

  for (const locale of LOCALE_KEYS) {
    const pagePath = links[locale];
    const file = builtFile(`${SITE_URL}${pagePath}`);
    assert.ok(file, `${pagePath}: página não gerada no build`);
    const html = read(file);
    assertLocalizedHead(pagePath, headOf(html), expectedAlternates, LOCALES[locale].openGraphLocale);
    const webPage = jsonLdOf(html).find((schema) => schema['@type'] === 'WebPage');
    assert.equal(webPage?.inLanguage, LOCALES[locale].htmlLang, `${pagePath}: inLanguage do JSON-LD`);

    // Cada idioma leva o seu link principal, e o de outro idioma não aparece na página. O banner de campanha leva o
    // link da campanha, que pode ser o de outro idioma (a Black Friday da Hostinger, no site global), e fica de fora:
    // as campanhas da página na hora do build.
    const campaignHrefs = new Set(getStorePageBanners(slug, locale, fs.statSync(file).mtime).map(({ href }) => href));
    const hrefs = new Set([...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => href.replace(/&amp;/g, '&')));
    assert.ok(hrefs.has(offerUrls[locale]), `${pagePath}: sem o link principal do idioma`);
    for (const offerUrl of new Set(Object.values(offerUrls))) {
      if (offerUrl !== offerUrls[locale] && !campaignHrefs.has(offerUrl)) assert.ok(!hrefs.has(offerUrl), `${pagePath}: link principal de outro idioma`);
    }
  }
}

// Texto como aparece na tela: sem as tags e com as entidades que o React escreve desfeitas.
const decodeHtml = (html: string) =>
  html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html: string) => decodeHtml(html.replace(/<[^>]+>/g, '')).trim();
// O texto como o React o escreve no HTML, para as mutações acharem o trecho mesmo com & ou apóstrofo.
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/'/g, '&#x27;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const metaOf = (head: string, key: string) =>
  decodeHtml(head.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1] ?? '');

// A primeira trilha (<nav><ol>) do trecho, nível a nível; o último, sem link, é a própria página.
// Sai no mesmo formato que a BreadcrumbList do JSON-LD em schemaTrailOf.
const visibleTrailOf = (html: string, pagePath: string) => {
  const trail = html.match(/<nav\b[^>]*><ol\b[\s\S]*?<\/ol><\/nav>/)?.[0] ?? '';
  return [...trail.matchAll(/<li\b([^>]*)>([\s\S]*?)<\/li>/g)]
    .filter(([, attributes]) => !attributes.includes('aria-hidden'))
    .map(([, , item]) => ({
      name: textOf(item),
      url: new URL(item.match(/href="([^"]+)"/)?.[1] ?? pagePath, SITE_URL).href,
    }));
};
const schemaTrailOf = (breadcrumbList: { itemListElement: Array<{ name: string; item: string }> } | undefined) =>
  breadcrumbList?.itemListElement.map(({ name, item }) => ({ name, url: new URL(item).href }));
// O nome que o leitor de tela dá a essa mesma trilha.
const trailLabelOf = (html: string) =>
  decodeHtml(html.match(/<nav\b([^>]*)><ol\b/)?.[1].match(/aria-label="([^"]*)"/)?.[1] ?? '');
// A <section> com este id, até o primeiro </section>; undefined se ela não estiver na página.
const sectionIn = (html: string, id: string) => {
  const tag = [...html.matchAll(/<section\b([^>]*)>/g)].find(([, attributes]) => attributes.includes(` id="${id}"`));
  return tag && html.slice(tag.index, html.indexOf('</section>', tag.index));
};

// A resposta do FAQ em trechos de texto, link e negrito: o que o acordeão mostra e o acceptedAnswer leva
// em HTML. Lê o HTML da página e o do schema; os comentários e as outras tags (o <p>, os <span> do destaque
// do cupom) somem. Com `pageUrl`, o href da página sai resolvido como o navegador o resolve; o do schema
// fica como está, e um caminho relativo no schema não bate com o da página.
type FaqAnswerPart = { type: 'text' | 'strong'; text: string } | { type: 'link'; text: string; href: string };
const faqAnswerPartsOf = (html: string, pageUrl?: string) => {
  const parts: FaqAnswerPart[] = [];
  let open: FaqAnswerPart | undefined;
  for (const [, closing, tag, attributes, text] of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-z]+)\b([^>]*)>|([^<]+)/g)) {
    if (text !== undefined) {
      const last = parts.at(-1);
      if (open) open.text += decodeHtml(text);
      else if (last?.type === 'text') last.text += decodeHtml(text);
      else parts.push({ type: 'text', text: decodeHtml(text) });
    } else if (tag === 'a' || tag === 'strong') {
      open = undefined;
      if (closing) continue;
      if (tag === 'a') {
        const href = decodeHtml(attributes.match(/\shref="([^"]*)"/)?.[1] ?? '');
        open = { type: 'link', text: '', href: pageUrl ? new URL(href, pageUrl).href : href };
      } else {
        open = { type: 'strong', text: '' };
      }
      parts.push(open);
    }
  }
  return parts;
};

// A conferência acima vê o texto, o href e o negrito: a resposta do schema com <a> bate com a da página,
// e o markdown cru (mesmo com o endereço absoluto), o href relativo e o link reduzido a texto não batem.
{
  const visible = faqAnswerPartsOf(
    '<div class="faq-answer"><p class="x">Use o<!-- --> <a href="/reviews/neo" class="y"><span>Adaptador </span><span class="coupon-highlight">NEO</span></a> e o <strong class="z">CECI</strong> &amp; pronto.</p></div>',
    `${SITE_URL}/reviews/fixture`
  );
  const schemaAnswer = (link: string, bold = '<strong>CECI</strong>') => `Use o ${link} e o ${bold} &amp; pronto.`;
  assert.deepEqual(faqAnswerPartsOf(schemaAnswer(`<a href="${SITE_URL}/reviews/neo">Adaptador NEO</a>`)), visible, 'resposta certa falha');
  for (const [answer, message] of [
    [schemaAnswer(`[Adaptador NEO](${SITE_URL}/reviews/neo)`), 'link em markdown cru passa'],
    [schemaAnswer('<a href="/reviews/neo">Adaptador NEO</a>'), 'href relativo no schema passa'],
    [schemaAnswer('Adaptador NEO'), 'link reduzido a texto passa'],
    [schemaAnswer(`<a href="${SITE_URL}/reviews/neo">Adaptador NEO</a>`, '**CECI**'), 'negrito em markdown cru passa'],
  ]) {
    assert.notDeepEqual(faqAnswerPartsOf(answer), visible, message);
  }
}

// Os rótulos da nota editorial ("Nota editorial: …", "Editorial note: …") num trecho de HTML. A nota é
// sempre um botão; a nota da margem, no desktop, é um <aside> com o rótulo nu.
const EDITORIAL_NOTE_TITLES = new Set(LOCALE_KEYS.map((key) => getArticleCopy(key).editorialNoteTitle));
const editorialNoteLabelsIn = (html: string) =>
  [...html.matchAll(/<button\b[^>]*\baria-label="([^"]*)"/g)]
    .map(([, label]) => decodeHtml(label))
    .filter((label) => label.includes(': ') && EDITORIAL_NOTE_TITLES.has(label.split(': ')[0]));
assert.deepEqual(
  editorialNoteLabelsIn(
    '<button type="button" class="x" aria-label="Editorial note: Cecília&#x27;s tip"></button>' +
      '<aside aria-label="Nota editorial: Dica"></aside><button aria-label="Nota editorial"></button><nav aria-label="Sei qui">'
  ),
  ["Editorial note: Cecília's tip"],
  'editorialNoteLabelsIn não acha o rótulo da nota'
);
assert.equal(trailLabelOf('<nav class="x" aria-label="Sei qui"><ol></ol></nav>'), 'Sei qui', 'trailLabelOf não acha o nome da trilha');

// O cartão do X não mostra AVIF: a imagem de compartilhamento de loja, de subpágina e de data é JPG,
// PNG, WebP ou GIF. As capas dos artigos ficam de fora desta regra.
const SHARE_IMAGE_FORMAT = /\.(?:jpe?g|png|webp|gif)$/i;

// A imagem de compartilhamento: og:image e alt exatamente os esperados, num formato que o X mostra, o
// cartão do X com a mesma imagem e o nome do site.
function assertShareImage(pagePath: string, head: string, expected: SocialImage) {
  const image = metaOf(head, 'og:image');
  assert.equal(image, expected.url, `${pagePath}: og:image diferente da esperada`);
  assert.match(new URL(image, SITE_URL).pathname, SHARE_IMAGE_FORMAT, `${pagePath}: og:image num formato que o X não mostra`);
  assert.equal(metaOf(head, 'og:image:alt'), expected.alt, `${pagePath}: og:image:alt`);
  assert.equal(metaOf(head, 'twitter:image'), image, `${pagePath}: twitter:image diferente do og:image`);
  assert.equal(metaOf(head, 'og:site_name'), SITE_NAME, `${pagePath}: og:site_name`);
  return image;
}

// O guarda falha na imagem AVIF mesmo quando ela é a esperada, e passa em JPG, PNG e WebP, também com
// query string. Os outros defeitos estão no teste do assertListPageSeo, que passa por ele.
{
  const headWith = (url: string) =>
    `<meta property="og:site_name" content="${SITE_NAME}"/><meta property="og:image" content="${url}"/>` +
    `<meta property="og:image:alt" content="Logo"/><meta name="twitter:image" content="${url}"/>`;
  for (const url of [
    'https://cdn.emcasacomcecilia.com/v1/image/logo.jpg',
    `${SITE_URL}/images/logos/loja.png`,
    'https://cdn.emcasacomcecilia.com/v1/image/capa.webp?v=2',
  ]) {
    assertShareImage('/fixture', headWith(url), { url, alt: 'Logo' });
  }
  const avif = 'https://cdn.emcasacomcecilia.com/v1/image/logo.avif';
  assert.throws(
    () => assertShareImage('/fixture', headWith(avif), { url: avif, alt: 'Logo' }),
    /: og:image num formato que o X não mostra/,
    'og:image em AVIF passa'
  );
}

// Página de cada loja ativa, em português e nos outros idiomas: a imagem de compartilhamento é a da loja
// (getStoreSocialImage), e o WebPage do JSON-LD aponta para a mesma. A YesStyle tem página própria,
// conferida mais abaixo.
function assertCouponPageDate(pagePath: string, main: string, date: string) {
  assert.ok(main.toLowerCase().includes(`<time datetime="${date}">`), `${pagePath}: data da página no HTML`);
  const sitemapEntry = sitemapBody.split('<url>').find((chunk) => chunk.includes(`<loc>${SITE_URL}${pagePath}</loc>`));
  assert.equal(sitemapEntry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1], date, `${pagePath}: lastmod do sitemap`);
}

const couponStorePages = [
  ...getAllActiveCouponSlugs()
    .filter((slug) => slug !== 'yesstyle')
    .map((slug) => ({ pagePath: getCouponStorePath(slug, 'pt'), store: getCouponBySlug(slug) })),
  ...getTranslatedCouponRoutes().map(({ locale, slug }) => ({
    pagePath: getCouponStorePath(slug, locale),
    store: getLocalizedCoupon(slug, locale),
  })),
];
for (const { pagePath, store } of couponStorePages) {
  assert.ok(store, `${pagePath}: sem a loja em couponsData`);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  const image = assertShareImage(pagePath, headOf(html), getStoreSocialImage(store));
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const nodes = jsonLdOf(main);
  const nodeOf = (type: string) => nodes.find((schema) => schema['@type'] === type);
  const webPage = nodeOf('WebPage');
  assert.equal(webPage?.primaryImageOfPage, image, `${pagePath}: primaryImageOfPage diferente do og:image`);
  // Um @graph só, com os nós ligados por @id; o Organization e o WebSite do layout têm os ids que a página cita.
  const url = `${SITE_URL}${pagePath}`;
  assert.equal((main.match(/<script type="application\/ld\+json">/g) ?? []).length, 1, `${pagePath}: mais de um bloco de JSON-LD na página de loja`);
  assert.deepEqual(nodes.map((schema) => schema['@type']).sort(), ['BreadcrumbList', 'FAQPage', 'Offer', 'Organization', 'WebPage'], `${pagePath}: nós do @graph`);
  const ids = new Set(jsonLdOf(html).map((schema) => schema['@id']).filter(Boolean));
  const refs = [webPage.isPartOf, webPage.publisher, webPage.about, webPage.mainEntity, webPage.breadcrumb, nodeOf('Offer').offeredBy, nodeOf('Offer').seller, nodeOf('FAQPage').isPartOf];
  if (webPage.reviewedBy) refs.push(webPage.reviewedBy);
  for (const ref of refs) assert.ok(ref?.['@id'] && ids.has(ref['@id']), `${pagePath}: referência do JSON-LD sem nó (${JSON.stringify(ref)})`);
  assert.equal(webPage['@id'], `${url}#webpage`, `${pagePath}: @id do WebPage`);
  assert.equal(webPage.isPartOf['@id'], `${SITE_URL}/#website`, `${pagePath}: isPartOf`);
  assert.equal(webPage.publisher['@id'], `${SITE_URL}/#organization`, `${pagePath}: publisher`);
  assert.equal(webPage.dateModified, store.lastVerified, `${pagePath}: dateModified do WebPage`);
  assertCouponPageDate(pagePath, main, store.lastVerified);
  const testedAt = store.offerMode === 'discount-code' && store.testNote ? store.testedAt : undefined;
  assert.equal(webPage.lastReviewed, testedAt, `${pagePath}: data do teste no carrinho`);
  // O Offer só com o que o schema.org define para ele: o código e o desconto vão em additionalProperty e também no
  // texto da página; nada de couponCode, discount, dateModified nem priceCurrency sem price.
  const offer = nodeOf('Offer');
  for (const key of ['couponCode', 'discount', 'dateModified', 'priceCurrency']) assert.ok(!(key in offer), `${pagePath}: o Offer voltou a ter "${key}"`);
  const properties = Object.fromEntries((offer.additionalProperty ?? []).map((property: { propertyID: string; value: string }) => [property.propertyID, property.value]));
  assert.equal(properties.discount, store!.discount, `${pagePath}: o desconto do Offer`);
  assert.equal(properties.couponCode, store!.offerMode === 'discount-code' ? store!.code : undefined, `${pagePath}: o código do Offer`);
  if (store!.offerMode === 'discount-code') assert.ok(textOf(bodyOf(html)).includes(store!.code), `${pagePath}: o código do JSON-LD fora do texto da página`);
  // As perguntas do FAQPage são as da loja, na ordem.
  assert.deepEqual(nodeOf('FAQPage').mainEntity.map((item: { name: string }) => item.name), store!.faqs.map((faq) => faq.question), `${pagePath}: perguntas do FAQPage`);
}
// O JSON-LD dentro de <script> não pode ser fechado por um texto com "</script>" (serializeJsonLd), e volta inteiro.
{
  const hostile = { text: 'pergunta </script><script>alert(1)</script> & <b>' };
  const serialized = serializeJsonLd(hostile);
  assert.ok(!/<\/script/i.test(serialized) && !serialized.includes('<'), 'serializeJsonLd deixou passar "<"');
  assert.deepEqual(JSON.parse(serialized), hostile, 'serializeJsonLd não devolve o texto original');
  assert.deepEqual(jsonLdOf(`<script type="application/ld+json">${serialized}</script>`), [hostile], 'o bloco com "</script>" no texto não é lido inteiro');
}

// O CECILIA010 é código de recompensa, não cupom: vai no campo Reward Code e soma com os cupons da
// loja. Nenhum texto do site pode chamá-lo de cupom ("cupom CECILIA010", "CECILIA010 coupon") nem
// falar em usá-lo com outros cupons, o que faria dele um cupom também. A terceira regra para no fim
// da frase: "Com outro cupom, não" logo depois do código fala do cupom da loja.
const rewardCode = getPrimaryRewardCode().code;
// Em árabe: كوبون(ات), قسيمة/قسائم e كود/رمز (ال)خصم; o fim da frase também no ؟ e no ؛.
const COUPON_WORDS =
  'cupom|cupons|cupón|cupones|coupons?|gutscheine?|쿠폰|クーポン|優惠碼|优惠码' +
  '|\\u0643\\u0648\\u0628\\u0648\\u0646(?:\\u0627\\u062a)?|\\u0642\\u0633\\u064a\\u0645\\u0629|\\u0642\\u0633\\u0627\\u0626\\u0645|(?:\\u0643\\u0648\\u062f|\\u0631\\u0645\\u0632) (?:\\u0627\\u0644)?\\u062e\\u0635\\u0645';
const REWARD_CODE_AS_COUPON = new RegExp(
  [
    `(?:${COUPON_WORDS})(?: de \\S+)?[:：]? ?${rewardCode}`,
    `${rewardCode}[ -]?(?:${COUPON_WORDS})`,
    `${rewardCode}[^.。?？!！;；\\u061f\\u061b]{0,60}(?:${OTHER_COUPONS})`,
  ].join('|'),
  'iu'
);

const yesStyleHubs = LOCALE_KEYS.map((locale) => YESSTYLE_LOCALES[locale]);
const yesStyleAlternates = [
  ...yesStyleHubs.map(({ hreflang, hubPath }) => `${hreflang} ${SITE_URL}${hubPath}`),
  `x-default ${SITE_URL}${YESSTYLE_LOCALES.en.hubPath}`,
].sort();
// O logo da YesStyle, com o nome da marca de alt nos 10 idiomas; com a loja pausada, o logo do site.
const yesStyleStore = getCouponBySlug('yesstyle');
const yesStyleImage = yesStyleStore ? { url: getStoreSocialImage(yesStyleStore).url, alt: 'YesStyle' } : SITE_SOCIAL_IMAGE;

for (const { locale, hubPath, htmlLang, openGraphLocale } of yesStyleHubs) {
  const file = builtFile(`${SITE_URL}${hubPath}`);
  assert.ok(file, `${hubPath}: página não gerada no build`);
  const html = read(file);
  const head = headOf(html);
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const rawTitle = head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';

  assertLocalizedHead(hubPath, head, yesStyleAlternates, openGraphLocale);
  assertShareImage(hubPath, head, yesStyleImage);
  assert.equal(main.match(/^<main lang="([^"]+)"/)?.[1], htmlLang, `${hubPath}: lang do <main>`);

  // O H1 é montado em partes (texto, número e sufixo); juntas, elas repetem o <title>.
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1));
  assert.equal(h1s.length, 1, `${hubPath}: ${h1s.length} H1`);
  assert.equal(h1s[0].replace(/\s/g, ''), decodeHtml(rawTitle).replace(/\s/g, ''), `${hubPath}: H1 diferente do <title>`);

  // O JSON-LD da página fica no <main>; o layout acrescenta Organization e WebSite fora dele. Sem
  // Offer: o das outras lojas leva couponCode, e o CECILIA010 não é cupom.
  const schemas = jsonLdOf(main);
  assert.deepEqual(
    schemas.map((schema) => schema['@type']).sort(),
    ['BreadcrumbList', 'FAQPage', 'WebPage'],
    `${hubPath}: tipos do JSON-LD`
  );
  const schemaOf = (type: string) => schemas.find((schema) => schema['@type'] === type);
  assert.equal(schemaOf('WebPage').inLanguage, htmlLang, `${hubPath}: inLanguage do JSON-LD`);
  const yesStylePageDate = getLatestYesStyleVerifiedAtISO();
  assert.equal(schemaOf('WebPage').dateModified, yesStylePageDate, `${hubPath}: data do WebPage`);
  assertCouponPageDate(hubPath, main, yesStylePageDate);

  // A trilha e as perguntas do JSON-LD são as que aparecem na página, na mesma ordem. Em todo idioma a
  // trilha passa pelo hub de cupons (/cupons ou /<locale>/coupons) antes da YesStyle.
  const visibleCrumbs = visibleTrailOf(main, hubPath);
  assert.equal(visibleCrumbs.length, 3, `${hubPath}: ${visibleCrumbs.length} níveis na trilha`);
  assert.deepEqual(
    schemaTrailOf(schemaOf('BreadcrumbList')),
    visibleCrumbs,
    `${hubPath}: trilha do JSON-LD diferente da trilha na página`
  );
  const visibleFaq = [...main.matchAll(/<details\b[^>]*><summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(
    ([, question, answer]) => ({ question: textOf(question), answer: textOf(answer) })
  );
  assert.ok(visibleFaq.length > 0, `${hubPath}: sem perguntas frequentes`);
  assert.deepEqual(
    schemaOf('FAQPage').mainEntity.map(({ name, acceptedAnswer }) => ({ question: name, answer: acceptedAnswer.text })),
    visibleFaq,
    `${hubPath}: FAQPage diferente das perguntas na página`
  );
}

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const PT_DOCK_TEXT = ['Sumário', 'Abrir o sumário', 'Fechar o sumário', 'Seções do artigo', 'Progresso de leitura', 'Leia também'];

// Elementos ainda abertos neste ponto do <body>; 0 quer dizer filho direto do <body>.
function openElementsAt(body: string, index: number) {
  let open = 0;
  for (const [, closing, name, selfClosing] of body.slice(0, index).matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
    if (closing) open--;
    else if (!selfClosing && !VOID_TAGS.has(name.toLowerCase())) open++;
  }
  return open;
}

// O elemento que abre em `start` (o `<` da tag), com o conteúdo, até a tag de mesmo nome que o fecha. O
// React fecha todo elemento que não é vazio (não há <span/>), então contar as tags de mesmo nome basta.
function elementAt(html: string, start: number) {
  const name = html.slice(start).match(/^<([a-zA-Z][\w-]*)/)?.[1];
  assert.ok(name, `elementAt: nenhuma tag na posição ${start}`);
  if (VOID_TAGS.has(name.toLowerCase())) return html.slice(start, html.indexOf('>', start) + 1);
  let depth = 0;
  for (const match of html.slice(start).matchAll(new RegExp(`<(/?)${name}\\b[^>]*>`, 'g'))) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, start + match.index + match[0].length);
  }
  assert.fail(`elementAt: <${name}> sem a tag que o fecha`);
}
// As classes da tag de abertura do elemento.
const classesOf = (element: string) => element.match(/^<[^>]*?\sclass="([^"]*)"/)?.[1].split(/\s+/) ?? [];
// Os botões dos links de seção (SECTION_LINK, do ReviewSectionContent): patrocinado em laranja, o resto em branco.
// `sponsoredHrefs` são os links patrocinados que o JSON manda mostrar. Devolve também quantos destinos em laranja conferiu (link repetido na página conta uma vez).
function sectionLinkProblems(body: string, sponsoredHrefs: string[]): { problems: string[]; sponsored: number } {
  const buttons = [...body.matchAll(/<a\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => ['inline-flex', 'min-h-11', 'px-5', 'wrap-anywhere'].every((token) => classesOf(tag).includes(token)));
  const problems: string[] = [];
  const orange = new Set<string>();
  for (const tag of buttons) {
    const href = decodeHtml(tag.match(/\shref="([^"]*)"/)?.[1] ?? '');
    const classes = classesOf(tag);
    const isSponsored = /\srel="[^"]*\bsponsored\b/.test(tag);
    if (classes.includes('bg-laranja') !== isSponsored || classes.includes('bg-white') === isSponsored) {
      problems.push(`botão de seção ${href} ${isSponsored ? 'patrocinado sem o laranja' : 'sem patrocínio fora do branco'}`);
    } else if (isSponsored) orange.add(href);
  }
  for (const href of sponsoredHrefs) {
    if (!orange.has(href)) problems.push(`link patrocinado ${href} sem o botão laranja`);
  }
  return { problems, sponsored: orange.size };
}
{
  const button = (href: string, color: string, rel = '') => `<a href="${href}"${rel} class="inline-flex min-h-11 px-5 wrap-anywhere ${color}">x</a>`;
  const sponsoredRel = ' rel="sponsored noopener noreferrer"';
  const page = button('https://loja.example/a', 'bg-laranja', sponsoredRel) + button('https://manual.example/', 'bg-white') + button('/cupons/loja', 'bg-white');
  assert.deepEqual(sectionLinkProblems(page, ['https://loja.example/a']), { problems: [], sponsored: 1 }, 'botões de seção certos foram barrados');
  assert.equal(sectionLinkProblems(button('https://loja.example/a', 'bg-white', sponsoredRel), []).problems.length, 1, 'patrocinado em branco passou');
  assert.equal(sectionLinkProblems(button('https://manual.example/', 'bg-laranja'), []).problems.length, 1, 'link comum em laranja passou');
  assert.equal(sectionLinkProblems(button('https://loja.example/a', 'bg-laranja bg-white', sponsoredRel), []).problems.length, 1, 'as duas cores juntas passaram');
  assert.equal(sectionLinkProblems('', ['https://loja.example/a']).problems.length, 1, 'link patrocinado sem botão passou');
  assert.equal(sectionLinkProblems('<a href="https://loja.example/a" rel="sponsored" class="min-h-11 bg-white">x</a>', []).problems.length, 0, 'outro botão do artigo entrou na conferência');
}
// Os elementos com a classe `token` inteira (recorte não pega recorte-tesoura), na ordem do HTML.
function elementsWithClass(html: string, token: string) {
  return [...html.matchAll(/<[a-zA-Z][\w-]*\s[^>]*>/g)]
    .filter(([tag]) => classesOf(tag).includes(token))
    .map((match) => elementAt(html, match.index));
}
// Os elementos com o atributo (o nome inteiro: data-limited-code não pega data-limited-code-pointer), na ordem do HTML.
function elementsWithAttribute(html: string, attribute: string) {
  return [...html.matchAll(new RegExp(`<[a-zA-Z][\\w-]*\\s[^>]*\\b${attribute}="[^"]*"[^>]*>`, 'g'))].map((match) =>
    elementAt(html, match.index)
  );
}

// O aviso de temporada (codeSeasonNotice.ts): um invólucro com data-nosnippet no fim de cada recorte que o leva (o do
// topo e o do fim do artigo, o do topo da página de loja) e em mais lugar nenhum da página. O texto só sai no HTML
// quando a janela já tinha começado na hora do build; antes disso, o invólucro vai vazio e o navegador mostra o aviso.
function codeSeasonNoticeProblems(body: string, cutouts: readonly string[], notice: CodeSeasonNotice | undefined): string[] {
  const problems: string[] = [];
  const wrappersIn = (part: string) => elementsWithAttribute(part, 'data-code-season-notice');
  const wrappers = wrappersIn(body);
  const expected = notice ? cutouts.length : 0;
  if (wrappers.length !== expected) problems.push(`${wrappers.length} avisos de temporada na página em vez de ${expected}`);
  if (!notice) return problems;
  cutouts.forEach((cutout, index) => {
    const found = wrappersIn(cutout).length;
    if (found !== 1) problems.push(`recorte ${index + 1}: ${found} avisos de temporada em vez de 1`);
  });
  for (const wrapper of wrappers) {
    if (!/^<div\b[^>]*\sdata-nosnippet=""/.test(wrapper)) problems.push('aviso de temporada sem data-nosnippet');
    const text = textOf(wrapper);
    if (text !== (notice.inHtml ? notice.text : '')) problems.push(`aviso de temporada com "${text}" (no HTML do build: ${notice.inHtml})`);
  }
  return problems;
}
{
  const notice: CodeSeasonNotice = { startsAt: '2026-01-01T00:00:00-03:00', endsAt: '2026-01-08T00:00:00-03:00', text: 'Confira no carrinho.', inHtml: true };
  const wrapper = (text: string, attrs = ' data-nosnippet=""') => `<div${attrs} data-code-season-notice="">${text && `<p><span>${text}</span></p>`}</div>`;
  const cutout = (inner: string) => `<section data-recorte="top"><button>Copiar</button>${inner}</section>`;
  const shown = cutout(wrapper(notice.text));
  assert.deepEqual(codeSeasonNoticeProblems(shown, [shown], notice), [], 'aviso de temporada: a página certa barrada');
  assert.deepEqual(codeSeasonNoticeProblems(cutout(''), [], undefined), [], 'aviso de temporada: a página sem aviso barrada');
  const empty = cutout(wrapper(''));
  assert.deepEqual(codeSeasonNoticeProblems(empty, [empty], { ...notice, inHtml: false }), [], 'aviso de temporada: o invólucro vazio antes do início barrado');
  assert.notDeepEqual(codeSeasonNoticeProblems(shown, [], undefined), [], 'aviso de temporada: aviso em página que não o leva passou');
  assert.notDeepEqual(codeSeasonNoticeProblems(cutout(''), [cutout('')], notice), [], 'aviso de temporada: recorte sem o aviso passou');
  assert.notDeepEqual(codeSeasonNoticeProblems(shown + wrapper(notice.text), [shown], notice), [], 'aviso de temporada: aviso fora do recorte passou');
  assert.notDeepEqual(codeSeasonNoticeProblems(empty, [empty], notice), [], 'aviso de temporada: invólucro vazio dentro da janela passou');
  assert.notDeepEqual(codeSeasonNoticeProblems(shown, [shown], { ...notice, inHtml: false }), [], 'aviso de temporada: texto no HTML antes do início passou');
  const bare = cutout(wrapper(notice.text, ''));
  assert.notDeepEqual(codeSeasonNoticeProblems(bare, [bare], notice), [], 'aviso de temporada: aviso sem data-nosnippet passou');
}

// Textos da sidebar do desktop em todos os idiomas, menos os do idioma da página. O código de
// indicação da SHEIN tem rótulo e dicas próprios.
const SIDEBAR_TEXT_KEYS = ['sectionsNav', 'tocTitle', 'copyHint', 'copiedHint', 'relatedTitle'] as const;
function sidebarTexts(locale: Locale) {
  const copy = getSidebarCopy(locale);
  const referralHints = getCodeHints(copy, 'referral', { slug: 'shein', brand: 'SHEIN' });
  return [
    ...SIDEBAR_TEXT_KEYS.map((key) => copy[key]),
    getCodeTitle(copy, 'referral', 'SHEIN'),
    referralHints.copy,
    referralHints.copied,
  ];
}
function foreignSidebarText(locale: Locale) {
  const own = new Set(sidebarTexts(locale));
  return new Set(LOCALE_KEYS.flatMap(sidebarTexts).filter((text) => !own.has(text)));
}

const reviewByPathname = new Map(publishedReviews.map((review) => [getReviewCanonicalPathname(review), review]));

// Cada família de tradução: o caminho de cada idioma, para o <head> dos artigos.
const familyPaths = new Map<string, Partial<Record<Locale, string>>>();
for (const review of publishedReviews) {
  if (!review.translationKey) continue;
  const paths = familyPaths.get(review.translationKey) ?? {};
  paths[review.locale ?? 'pt'] = getReviewCanonicalPathname(review);
  familyPaths.set(review.translationKey, paths);
}

// Textos fixos da interface do artigo num idioma: selo do tipo, veredito, ficha do produto, bloco de
// vídeo, galeria e barra de compartilhar. Os que dependem de número ou código ficam de fora, menos o
// "Compartilhar no …" de cada rede.
const fixedTexts = (copy: object): string[] =>
  Object.values(copy).flatMap((value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? fixedTexts(value) : []));
const articleUiTexts = (locale: Locale) => [
  ...fixedTexts(getArticleCopy(locale)),
  ...fixedTexts(getGalleryCopy(locale)),
  ...fixedTexts(getShareCopy(locale)),
  ...['WhatsApp', 'Facebook', 'Telegram', 'X'].map((network) => getShareCopy(locale).shareOn(network)),
];

// Veredito da sidebar: título, recomendação e a nota que o leitor de tela anuncia.
const verdictTexts = (locale: Locale, stars: number) => {
  const copy = getArticleCopy(locale);
  return [copy.verdictTitle, copy.ratingLabel(stars.toFixed(1)), ...Object.values(copy.recommendation)];
};
// O que falta do veredito no idioma do artigo e o que sobrou de outro idioma.
function verdictProblems(locale: Locale, shown: string[], hasVerdict: boolean, stars: number, recommendation?: Recommendation) {
  const copy = getArticleCopy(locale);
  const own = verdictTexts(locale, stars);
  const expected = hasVerdict ? [copy.verdictTitle, copy.ratingLabel(stars.toFixed(1)), ...(recommendation ? [copy.recommendation[recommendation]] : [])] : [];
  const foreign = new Set(LOCALE_KEYS.flatMap((other) => verdictTexts(other, stars)).filter((text) => !own.includes(text)));
  return [
    ...expected.filter((text) => !shown.includes(text)).map((text) => `falta "${text}"`),
    ...shown.filter((text) => foreign.has(text)).map((text) => `"${text}" é de outro idioma`),
  ];
}
// O guarda acima falha no veredito em português numa página em inglês, em outro idioma e sem o veredito, e
// passa no certo.
{
  const shownIn = (locale: Locale) => verdictTexts(locale, 4.5).slice(0, 2).concat(getArticleCopy(locale).recommendation.recomendo);
  assert.deepEqual(verdictProblems('en', shownIn('en'), true, 4.5, 'recomendo'), []);
  assert.deepEqual(verdictProblems('zh-hant', [], false, 4.5), []);
  assert.notDeepEqual(verdictProblems('en', shownIn('pt'), true, 4.5, 'recomendo'), []);
  assert.notDeepEqual(verdictProblems('de', shownIn('en'), true, 4.5, 'recomendo'), []);
  assert.notDeepEqual(verdictProblems('ja', [], true, 4.5, 'recomendo'), []);
  assert.notDeepEqual(verdictProblems('es', [...shownIn('es'), getArticleCopy('pt').verdictTitle], true, 4.5, 'recomendo'), []);
}

// Os cards de artigos relacionados mostram o título, a data e o `type` de outra review: é conteúdo dela (o
// `type` é rótulo livre e vários JSONs de fora do PT trazem "Editorial"), não texto da interface. A lista
// dos cartões (data-relacionados-cartoes) sai da conferência; o título e o "Ver todos" ficam.
const withoutRelatedCards = (body: string) => {
  const at = body.search(/<ul\b[^>]*\sdata-relacionados-cartoes/);
  return at < 0 ? body : body.replace(elementAt(body, at), '');
};
{
  const list = (type: string) => `<ul data-relacionados-cartoes=""><li><a href="/fr/reviews/x"><h3>Titre</h3><span>${type}</span></a></li></ul>`;
  assert.equal(withoutRelatedCards(`<h2>Guide</h2>${list('Editorial')}<a href="/fr/reviews">Voir</a>`), '<h2>Guide</h2><a href="/fr/reviews">Voir</a>', 'card relacionado fica na conferência');
  assert.equal(withoutRelatedCards('<ul><li>Editorial</li></ul>'), '<ul><li>Editorial</li></ul>', 'lista comum some da conferência');
}

// Com código e link da loja, o botão principal do recorte copia e abre a loja em nova aba (cupom, recompensa ou indicação):
// "Copiar e ir para a loja", "Só copiar o código" e a linha de que o código fica copiado.
const isCopyAndGo = (block: ArticleStoreBlock) => Boolean(block.code && block.storeHref);
// O recorte do topo do artigo (#cupom-artigo): o tipo do código (cupom, recompensa ou indicação) no idioma do
// artigo, o código com o botão de copiar e a frase de depois de copiar; sem código, o nome da loja, o aviso de link e o botão.
// Fora do PT, nenhum texto dele em português.
function cutoutProblems(cutout: string, locale: Locale, block: ArticleStoreBlock): string[] {
  const texts = cutout.split(/<[^>]+>/).map((text) => decodeHtml(text).trim()).filter(Boolean);
  const cutoutNoteOf = (lang: Locale): string | undefined => {
    if (block.code || !block.cutoutNote) return undefined;
    if (lang === locale) return block.cutoutNote;
    const storeSource = lang === 'pt' ? getCouponBySlug(block.slug) : getLocalizedCoupon(block.slug, lang);
    return storeSource?.offerMode === 'affiliate-link'
      ? storeSource.cutoutNote || COUPON_STORE_COPY[lang].noCodeToCopy
      : COUPON_STORE_COPY[lang].noCodeToCopy;
  };
  const uiOf = (lang: Locale) => {
    const labels = getCouponCopyLabels(lang);
    const actions = isCopyAndGo(block)
      ? [labels.copyAndGo, labels.copyOnly, labels.goHint(block.codeKind)]
      : [labels.copy];
    const note = cutoutNoteOf(lang);
    return [
      block.code ? getCodeTitle(getSidebarCopy(lang), block.codeKind, block.brand) : block.brand,
      ...(block.code ? [...actions, getArticleCopy(lang).copiedHint(block, block.codeKind)] : []),
      ...(note ? [note] : []),
    ];
  };
  const own = uiOf(locale);
  const problems = own.filter((text) => !texts.includes(text)).map((text) => `falta "${text}"`);
  if (block.code && !texts.includes(block.code)) problems.push(`falta o código ${block.code}`);
  if (block.code && !cutout.includes('data-copied=')) problems.push('sem o botão de copiar');
  const copyAndGoLink = /<a\b[^>]*\sdata-copied="[^"]*"[^>]*>/.exec(cutout)?.[0];
  if (isCopyAndGo(block) !== Boolean(copyAndGoLink)) {
    problems.push(isCopyAndGo(block) ? 'sem o "Copiar e ir para a loja"' : '"Copiar e ir para a loja" sem código ou sem link da loja');
  }
  if (copyAndGoLink && !/\starget="_blank"/.test(copyAndGoLink)) problems.push('"Copiar e ir para a loja" fora de nova aba');
  if (locale !== 'pt') {
    const storeLinks = (lang: Locale) => [COUPON_STORE_COPY[lang].goToStore, COUPON_STORE_COPY[lang].viewOffer];
    const ownTexts = [...own, ...storeLinks(locale)];
    const portuguese = [...uiOf('pt'), ...storeLinks('pt')].filter((text) => !ownTexts.includes(text));
    problems.push(...texts.filter((text) => portuguese.includes(text)).map((text) => `"${text}" em português`));
  }
  return problems;
}
// O guarda acima passa no recorte certo e falha no recorte em português numa página em inglês e sem o código.
{
  const block: ArticleStoreBlock = { brand: 'YesStyle', slug: 'yesstyle', code: 'CECILIA010', codeKind: 'reward', rules: [], storeSponsored: true };
  const html = (lang: Locale) =>
    `<section id="cupom-artigo"><p>${getCodeTitle(getSidebarCopy(lang), 'reward', 'YesStyle')}</p><code>CECILIA010</code>` +
    `<button data-copied="false">${getCouponCopyLabels(lang).copy}</button><p>${getArticleCopy(lang).copiedHint(block, 'reward')}</p></section>`;
  assert.deepEqual(cutoutProblems(html('en'), 'en', block), []);
  assert.deepEqual(cutoutProblems(html('pt'), 'pt', block), []);
  assert.notDeepEqual(cutoutProblems(html('pt'), 'en', block), [], 'recorte em português passou numa página em inglês');
  assert.notDeepEqual(cutoutProblems(html('en').replace('<code>CECILIA010</code>', ''), 'en', block), [], 'recorte sem código passou');
  // Com o link da loja: o "Copiar e ir para a loja" em nova aba, com o "Só copiar o código" e a linha embaixo.
  const withStore: ArticleStoreBlock = { ...block, storeHref: 'https://www.yesstyle.com/x' };
  const labels = getCouponCopyLabels('en');
  const goHtml = (target: string) =>
    `<section id="cupom-artigo"><p>${getCodeTitle(getSidebarCopy('en'), 'reward', 'YesStyle')}</p><code>CECILIA010</code>` +
    `<a href="https://www.yesstyle.com/x"${target} data-copied="false">${labels.copyAndGo}</a><button data-copied="false">${labels.copyOnly}</button>` +
    `<p>${labels.goHint('reward')}</p><p>${getArticleCopy('en').copiedHint(block, 'reward')}</p></section>`;
  assert.deepEqual(cutoutProblems(goHtml(' target="_blank"'), 'en', withStore), []);
  assert.notDeepEqual(cutoutProblems(goHtml(''), 'en', withStore), [], '"Copiar e ir para a loja" sem nova aba passou');
  assert.notDeepEqual(cutoutProblems(html('en'), 'en', withStore), [], 'recorte com link da loja sem o "Copiar e ir para a loja" passou');
}

// O link da loja dos recortes (topo, fim e lateral) vai à loja, nunca à página de cupons do site, e todo link externo
// dele leva a marcação de patrocínio. Devolve também quantos links conferiu.
function cutoutStoreLinkProblems(body: string): { problems: string[]; links: number } {
  const problems: string[] = [];
  let links = 0;
  for (const match of body.matchAll(/<section\b[^>]*\sdata-recorte="(top|end|sidebar)"/g)) {
    for (const [tag] of elementAt(body, match.index).matchAll(/<a\s[^>]*>/g)) {
      const href = decodeHtml(tag.match(/\shref="([^"]*)"/)?.[1] ?? '');
      links++;
      if (isInternalLink(href)) problems.push(`${match[1]}: link da loja interno (${href})`);
      else if (!/\srel="[^"]*\bsponsored\b/.test(tag)) problems.push(`${match[1]}: link da loja sem sponsored (${href})`);
    }
  }
  return { problems, links };
}
{
  const cutout = (variant: string, link: string) => `<section data-recorte="${variant}"><p>x</p>${link}</section>`;
  assert.deepEqual(cutoutStoreLinkProblems(cutout('top', '<a href="https://www.yesstyle.com/x" rel="sponsored noopener noreferrer">Go</a>')), { problems: [], links: 1 });
  assert.equal(cutoutStoreLinkProblems(cutout('end', '<a href="/en/coupons/yesstyle">Go</a>')).problems.length, 1, 'link interno passou');
  assert.equal(cutoutStoreLinkProblems(cutout('end', '<a href="https://emcasacomcecilia.com/cupons/damie">Go</a>')).problems.length, 1, 'link do próprio domínio passou');
  assert.equal(cutoutStoreLinkProblems(cutout('sidebar', '<a href="https://www.damie.com.br/" rel="noopener noreferrer">Go</a>')).problems.length, 1, 'link sem sponsored passou');
}

// O botão laranja da gaveta do celular (review_mobile_drawer) com bloco da loja: um só, para a loja, patrocinado.
function drawerStoreLinkProblems(dialog: string): string[] {
  const links = [...dialog.matchAll(/<a\s[^>]*>/g)].map(([tag]) => tag).filter((tag) => classesOf(tag).includes('bg-laranja'));
  if (links.length !== 1) return [`${links.length} links da loja na gaveta em vez de um`];
  const [tag] = links;
  const href = decodeHtml(tag.match(/\shref="([^"]*)"/)?.[1] ?? '');
  if (isInternalLink(href)) return [`link da loja da gaveta interno (${href})`];
  return /\srel="[^"]*\bsponsored\b/.test(tag) ? [] : [`link da loja da gaveta sem sponsored (${href})`];
}
{
  const drawer = (link: string) => `<dialog><nav><a href="#a">A</a></nav>${link}<ul><li><a href="/reviews/b" class="x">B</a></li></ul></dialog>`;
  assert.deepEqual(drawerStoreLinkProblems(drawer('<a href="https://damie.com.br" rel="sponsored noopener noreferrer" class="mx-4 bg-laranja">Ir</a>')), []);
  assert.equal(drawerStoreLinkProblems(drawer('<a href="/cupons/damie" class="mx-4 bg-laranja">Ver cupom</a>')).length, 1, 'link interno da gaveta passou');
  assert.equal(drawerStoreLinkProblems(drawer('<a href="https://damie.com.br" rel="noopener noreferrer" class="mx-4 bg-laranja">Ir</a>')).length, 1, 'link da gaveta sem sponsored passou');
  assert.equal(drawerStoreLinkProblems(drawer('')).length, 1, 'gaveta sem o link da loja passou');
}

// A faixa do código com prazo (o CECIEMCASA15 da I Wanna Sleep) só monta no navegador. O HTML leva só o invólucro, com
// o data-nosnippet e vazio: um em cada um dos três recortes (topo, lateral e fim), depois do "Ir para a loja" (fora do
// link) e antes da dica de copiado, e um no card da gaveta, só nos artigos com prazo pendente quando a página foi gerada.
// O payload do React (os <script> do self.__next_f) leva o campo limitedCodes, o código e as datas de cada prazo. Fora
// dele o código não aparece: nem no HTML da página, nem no <head>, nem no JSON-LD, de onde sai o snippet. Nem pela faixa,
// nem pelo texto do artigo, que é estático e seguiria com o código depois do prazo. E o artigo sem a faixa não leva código
// com prazo nenhum, nem no payload.
const flightPayloadOf = (html: string) =>
  [...html.matchAll(/<script>self\.__next_f\.push\(([\s\S]*?)\)<\/script>/g)].map(([, chunk]) => chunk).join('');
// O código como palavra inteira: um CECI não casa dentro de CECILIA10, nem um código dentro de outro maior.
const hasCode = (text: string, code: string) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(code)}(?![\\p{L}\\p{N}])`, 'u').test(text);
function limitedCodeLineProblems(body: string, html: string, own: readonly ArticleLimitedCode[], allCodes: readonly string[]): string[] {
  const problems: string[] = [];
  const wrappersIn = (part: string) => elementsWithAttribute(part, 'data-limited-code-lines');
  const expected = own.length > 0 ? 1 : 0;
  const wrappers = wrappersIn(body);
  for (const wrapper of wrappers) {
    if (!/^<div\b[^>]*\sdata-nosnippet=""[^>]*><\/div>$/.test(wrapper)) problems.push(`invólucro da faixa com conteúdo ou sem data-nosnippet: ${wrapper.slice(0, 160)}`);
  }
  const variants: string[] = [];
  let placed = 0;
  for (const match of body.matchAll(/<section\b[^>]*\sdata-recorte="(top|end|sidebar)"/g)) {
    variants.push(match[1]);
    const cutout = elementAt(body, match.index);
    const found = wrappersIn(cutout).length;
    placed += found;
    if (found !== expected) problems.push(`recorte ${match[1]}: ${found} invólucros da faixa em vez de ${expected}`);
    if (found === 0) continue;
    const at = cutout.indexOf(' data-limited-code-lines=');
    if (at < Math.max(cutout.lastIndexOf('<a '), cutout.lastIndexOf(' data-copied='))) problems.push(`recorte ${match[1]}: a faixa antes do "Copiar" ou do link da loja`);
    else if (cutout.lastIndexOf('</a>', at) < cutout.lastIndexOf('<a ', at)) problems.push(`recorte ${match[1]}: a faixa dentro do link da loja`);
    if (cutout.lastIndexOf('<p aria-hidden="true"') < at) problems.push(`recorte ${match[1]}: a faixa depois da dica de copiado`);
  }
  if (own.length > 0 && [...variants].sort().join() !== 'end,sidebar,top') {
    problems.push(`recortes ${variants.join(', ') || 'nenhum'} em vez de top, sidebar e end`);
  }
  // Conta toda <dialog>: a gaveta não precisa ser a primeira.
  let inDrawer = 0;
  for (const dialog of body.match(/<dialog\b[\s\S]*?<\/dialog>/g) ?? []) inDrawer += wrappersIn(dialog).length;
  placed += inDrawer;
  if (inDrawer !== expected) problems.push(`gaveta: ${inDrawer} invólucros da faixa em vez de ${expected}`);
  if (placed !== wrappers.length) problems.push(`${wrappers.length - placed} invólucros da faixa fora dos recortes e da gaveta`);
  return [...problems, ...limitedCodeLeakProblems(body, html, own, allCodes)];
}
// O que vale para a faixa do artigo de uma loja e para a das linhas do de várias lojas: o payload leva os prazos, e o
// código fica fora do HTML, do <head> e do JSON-LD; o código com prazo que não é do artigo não aparece em lugar nenhum.
function limitedCodeLeakProblems(body: string, html: string, own: readonly ArticleLimitedCode[], allCodes: readonly string[]): string[] {
  const problems: string[] = [];
  const payload = flightPayloadOf(html);
  if (payload.includes('limitedCodes') !== own.length > 0) {
    problems.push(own.length > 0 ? 'payload sem o campo limitedCodes' : 'campo limitedCodes no payload de artigo sem código com prazo');
  }
  // Os dois prazos da I Wanna Sleep têm o mesmo código: só as datas mostram que o segundo também chegou ao navegador.
  for (const { code, startsAt, endsAt } of own) {
    if (!payload.includes(startsAt) || !payload.includes(endsAt)) problems.push(`prazo do ${code} de ${startsAt} a ${endsAt} ausente do payload`);
  }
  const head = headOf(html);
  const jsonLd = JSON.stringify(jsonLdOf(html));
  const ownCodes = new Set(own.map((item) => item.code));
  for (const code of ownCodes) {
    if (!hasCode(payload, code)) problems.push(`${code} ausente do payload`);
    if (hasCode(body, code)) problems.push(`${code} no HTML da página`);
    if (hasCode(head, code)) problems.push(`${code} no <head>`);
    if (hasCode(jsonLd, code)) problems.push(`${code} no JSON-LD`);
  }
  for (const code of allCodes) {
    if (!ownCodes.has(code) && hasCode(html, code)) problems.push(`${code} em artigo sem a faixa dele`);
  }
  return problems;
}
// O artigo de várias lojas: a faixa vai na linha de cada loja com prazo pendente, uma por lugar (topo, lateral, fim e
// gaveta), no mesmo ponto do recorte (depois do "Copiar" e do link, fora dele, antes da dica de copiado); a linha da loja
// sem prazo e o resto da página ficam sem invólucro.
function multiLimitedCodeProblems(body: string, html: string, blocks: readonly ArticleStoreBlock[], allCodes: readonly string[]): string[] {
  const problems: string[] = [];
  const wrappersIn = (part: string) => elementsWithAttribute(part, 'data-limited-code-lines');
  const wrappers = wrappersIn(body);
  for (const wrapper of wrappers) {
    if (!/^<div\b[^>]*\sdata-nosnippet=""[^>]*><\/div>$/.test(wrapper)) problems.push(`invólucro da faixa com conteúdo ou sem data-nosnippet: ${wrapper.slice(0, 160)}`);
  }
  const own = blocks.flatMap((block) => block.limitedCodes ?? []);
  const places: string[] = [];
  let placed = 0;
  for (const match of body.matchAll(/<section\b[^>]*\sdata-store-codes="(\w+)"/g)) {
    const place = match[1];
    places.push(place);
    const section = elementAt(body, match.index);
    for (const row of section.matchAll(/<li\b[^>]*\sdata-store-code="([^"]+)"/g)) {
      const slug = row[1];
      const line = elementAt(section, row.index);
      const expected = blocks.find((block) => block.slug === slug)?.limitedCodes?.length ? 1 : 0;
      const found = wrappersIn(line).length;
      placed += found;
      if (found !== expected) problems.push(`${place}, ${slug}: ${found} invólucros da faixa em vez de ${expected}`);
      if (found === 0) continue;
      const at = line.indexOf(' data-limited-code-lines=');
      if (at < Math.max(line.lastIndexOf('<a '), line.lastIndexOf(' data-copied='))) problems.push(`${place}, ${slug}: a faixa antes do "Copiar" ou do link da loja`);
      else if (line.lastIndexOf('</a>', at) < line.lastIndexOf('<a ', at)) problems.push(`${place}, ${slug}: a faixa dentro do link da loja`);
      if (line.lastIndexOf('<p aria-hidden="true"') < at) problems.push(`${place}, ${slug}: a faixa depois da dica de copiado`);
    }
  }
  if (own.length > 0 && [...places].sort().join() !== 'drawer,end,sidebar,top') {
    problems.push(`linhas em ${places.join(', ') || 'nenhum lugar'} em vez de topo, lateral, fim e gaveta`);
  }
  if (placed !== wrappers.length) problems.push(`${wrappers.length - placed} invólucros da faixa fora das linhas das lojas`);
  return [...problems, ...limitedCodeLeakProblems(body, html, own, allCodes)];
}
// O guarda das várias lojas: a I Wanna Sleep com um prazo ativo e um agendado (o mesmo código, datas diferentes) ao lado de
// uma loja sem prazo. Passa no certo; falha com a faixa na linha errada, a que falta num lugar, a gaveta sem linhas, o
// invólucro com o texto, o código no HTML e o prazo agendado fora do payload.
{
  const own: ArticleLimitedCode[] = [
    { code: 'CECIEMCASA15', startsAt: '2026-11-04T00:00:00-03:00', endsAt: '2026-11-08T23:59:59-03:00', label: 'Até 8 de novembro: 15% OFF com o CECIEMCASA15' },
    { code: 'CECIEMCASA15', startsAt: '2026-11-26T00:00:00-03:00', endsAt: '2026-11-27T23:59:59-03:00', label: 'Até 27 de novembro: 15% OFF com o CECIEMCASA15' },
  ];
  const iws: ArticleStoreBlock = { brand: 'I Wanna Sleep', slug: 'i-wanna-sleep', code: 'CECIEMCASA', rules: [], storeSponsored: true, limitedCodes: own };
  const skull: ArticleStoreBlock = { brand: 'Black Skull', slug: 'black-skull', code: 'CECILIA10', rules: [], storeSponsored: true };
  const wrapper = '<div data-nosnippet="" data-limited-code-lines=""></div>';
  const row = (slug: string, wrap: string) =>
    `<li data-store-code="${slug}"><code>X</code><button data-copied="false">Copiar</button>` +
    `<div><a href="https://loja.example/${slug}" rel="sponsored">Ir</a><a href="/cupons/${slug}">Regras</a></div>${wrap}<p aria-hidden="true">Copiado.</p></li>`;
  type Rows = { iws?: string; skull?: string };
  const section = (place: string, { iws: iwsWrap = wrapper, skull: skullWrap = '' }: Rows = {}) =>
    `<section data-store-codes="${place}"><ul>${row('i-wanna-sleep', iwsWrap)}${row('black-skull', skullWrap)}</ul></section>`;
  const page = ({ top = {} as Rows, drawer = true, extra = '' } = {}) =>
    `<main>${section('top', top)}${section('sidebar')}${section('end')}${extra}</main><dialog><nav></nav>${drawer ? section('drawer') : ''}</dialog>`;
  const flight = (data: string) => `<script>self.__next_f.push([1,${JSON.stringify(data)}])</script>`;
  const check = (markup: string, payload = flight(JSON.stringify({ limitedCodes: own }))) => {
    const html = `<html><head></head><body>${markup}${payload}</body></html>`;
    return multiLimitedCodeProblems(bodyOf(html), html, [iws, skull], ['CECIEMCASA15']);
  };
  const fails = (problems: string[], pattern: RegExp, name: string) =>
    assert.ok(problems.length > 0 && problems.some((problem) => pattern.test(problem)), `${name}: ${problems.join('; ') || 'passou'}`);
  assert.deepEqual(check(page()), [], 'várias lojas: prazo ativo e agendado');
  fails(check(page({ top: { skull: wrapper } })), /top, black-skull: 1 invólucros/, 'faixa na loja sem prazo');
  fails(check(page({ top: { iws: '' } })), /top, i-wanna-sleep: 0 invólucros/, 'faixa que falta no topo');
  fails(check(page({ drawer: false })), /em vez de topo, lateral, fim e gaveta/, 'gaveta sem as linhas');
  fails(check(page({ top: { iws: '<div data-nosnippet="" data-limited-code-lines="">Até 8</div>' } })), /com conteúdo/, 'invólucro com texto');
  fails(check(page({ extra: '<p>Use CECIEMCASA15.</p>' })), /CECIEMCASA15 no HTML/, 'código no HTML');
  fails(check(page(), flight(JSON.stringify({ limitedCodes: own.slice(0, 1) }))), /2026-11-26/, 'prazo agendado fora do payload');
}
// O guarda da faixa do artigo de uma loja (limitedCodeLineProblems) passa no artigo certo, no artigo sem prazo, com outra
// <dialog> antes da gaveta e com um código com prazo
// que só aparece dentro de uma palavra maior. Cada caso de erro falha só pela conferência que ele mira: faixa no HTML,
// invólucro sem o data-nosnippet, faixa antes do "Copiar", dentro do link da loja ou depois da dica, dois invólucros num
// recorte e nenhum na gaveta, invólucro fora dos recortes, recorte que falta, payload sem o campo, sem o código ou sem as
// datas de um prazo, o campo no payload de outro artigo, o código no HTML, no <head> ou no JSON-LD e o código com prazo
// no texto ou no payload de um artigo sem a faixa.
{
  type Place = 'fim' | 'meio' | 'link' | 'depois';
  const own: ArticleLimitedCode[] = [
    { code: 'CECIEMCASA15', startsAt: '2026-11-04T00:00:00-03:00', endsAt: '2026-11-08T23:59:59-03:00', label: 'Até 8 de novembro: 15%\u00a0OFF com o CECIEMCASA15' },
  ];
  const [{ startsAt, endsAt }] = own;
  const wrapper = '<div data-nosnippet="" data-limited-code-lines=""></div>';
  const cutout = (variant: string, wrap: string, place: Place) =>
    `<section data-recorte="${variant}"><code>CECIEMCASA</code>${place === 'meio' ? wrap : ''}<button data-copied="false">Copiar</button>` +
    `<a href="https://loja.example/" rel="sponsored">Ir${place === 'link' ? wrap : ''}</a>${place === 'fim' ? wrap : ''}` +
    `<p aria-hidden="true">Copiado.</p>${place === 'depois' ? wrap : ''}</section>`;
  const page = ({ wrap = wrapper, place = 'fim' as Place, drawer = wrap, extra = '', variants = ['top', 'sidebar', 'end'] } = {}) =>
    `<main>${variants.map((variant) => cutout(variant, wrap, place)).join('')}${extra}</main>` +
    `<dialog><article><code>CECIEMCASA</code>${drawer}</article></dialog>`;
  const flight = (data: string) => `<script>self.__next_f.push([1,${JSON.stringify(data)}])</script>`;
  const check = (
    markup: string,
    { payload = flight(JSON.stringify({ limitedCodes: own })), head = '', codes = own, allCodes = ['CECIEMCASA15'] } = {}
  ) => {
    const html = `<html><head>${head}</head><body>${markup}${payload}</body></html>`;
    return limitedCodeLineProblems(bodyOf(html), html, codes, allCodes);
  };
  const failsOnlyWith = (problems: string[], pattern: RegExp, name: string) =>
    assert.ok(problems.length > 0 && problems.every((problem) => pattern.test(problem)), `${name}: ${problems.join('; ') || 'passou'}`);
  const noBand = { payload: '', codes: [] };
  assert.deepEqual(check(page()), []);
  assert.deepEqual(check(page({ wrap: '' }), noBand), [], 'artigo sem prazo barrado');
  assert.deepEqual(check(page({ extra: '<dialog><p>Foto ampliada</p></dialog>' })), [], 'outra <dialog> antes da gaveta barrada');
  assert.deepEqual(check(page({ wrap: '', extra: '<p>Por CECILIA, com o CECILIA10</p>' }), { ...noBand, allCodes: ['CECI'] }), [], 'código dentro de palavra maior barrado');
  failsOnlyWith(check(page({ wrap: wrapper.replace('></div>', '><span>Copiar</span></div>') })), /^invólucro da faixa com conteúdo/, 'faixa no HTML');
  failsOnlyWith(check(page({ wrap: wrapper.replace(' data-nosnippet=""', '') })), /^invólucro da faixa com conteúdo ou sem data-nosnippet/, 'invólucro sem data-nosnippet');
  failsOnlyWith(check(page({ place: 'meio' })), /: a faixa antes do "Copiar"/, 'faixa antes do "Copiar"');
  failsOnlyWith(check(page({ place: 'link' })), /: a faixa dentro do link da loja$/, 'faixa dentro do link da loja');
  failsOnlyWith(check(page({ place: 'depois' })), /: a faixa depois da dica de copiado$/, 'faixa depois da dica');
  assert.deepEqual(check(page({ drawer: '' }).replace(wrapper, wrapper + wrapper)), ['recorte top: 2 invólucros da faixa em vez de 1', 'gaveta: 0 invólucros da faixa em vez de 1']);
  assert.deepEqual(check(page({ drawer: '', extra: wrapper })), ['gaveta: 0 invólucros da faixa em vez de 1', '1 invólucros da faixa fora dos recortes e da gaveta']);
  assert.deepEqual(check(page({ variants: ['sidebar', 'end'] })), ['recortes sidebar, end em vez de top, sidebar e end']);
  assert.deepEqual(check(page(), { payload: flight(`"CECIEMCASA15 ${startsAt} ${endsAt}"`) }), ['payload sem o campo limitedCodes']);
  assert.deepEqual(check(page(), { payload: flight(JSON.stringify({ limitedCodes: [{ code: 'OUTROCODIGO', startsAt, endsAt }] })) }), ['CECIEMCASA15 ausente do payload']);
  assert.deepEqual(check(page(), { payload: flight('{"limitedCodes":[{"code":"CECIEMCASA15"}]}') }), [`prazo do CECIEMCASA15 de ${startsAt} a ${endsAt} ausente do payload`]);
  assert.deepEqual(check(page({ wrap: '' }), { codes: [], allCodes: [] }), ['campo limitedCodes no payload de artigo sem código com prazo']);
  assert.deepEqual(check(page({ extra: '<p>Use o CECIEMCASA15 agora</p>' })), ['CECIEMCASA15 no HTML da página']);
  assert.deepEqual(check(page(), { head: '<meta name="description" content="Use o CECIEMCASA15">' }), ['CECIEMCASA15 no <head>']);
  assert.deepEqual(check(page({ extra: '<script type="application/ld+json">{"description":"CECIEMCASA15"}</script>' })), ['CECIEMCASA15 no JSON-LD']);
  assert.deepEqual(check(page({ wrap: '', extra: '<p>Use o CECIEMCASA15 agora</p>' }), noBand), ['CECIEMCASA15 em artigo sem a faixa dele']);
  assert.deepEqual(check(page({ wrap: '' }), { ...noBand, payload: flight('{"coupon":{"code":"CECIEMCASA15"}}') }), ['CECIEMCASA15 em artigo sem a faixa dele']);
}

// O topo do artigo (data-article="topo": trilha, título, dados, idiomas, histórico, recorte e foto) e o corpo
// (data-article="corpo": ficha, seções, linha do tempo, FAQ e veredito em texto) no visual da D2: nenhuma cor antiga,
// nem em classe nem em estilo. O fundo do artigo é branco, sem o caderno nem os pontos.
const OLD_ARTICLE_COLORS = /#(?:1a4d2e|ff6b35|0f1d3a|faf8f3)\b/gi;
function articleBodyProblems(body: string): string[] {
  const problems: string[] = [];
  for (const part of ['topo', 'corpo'] as const) {
    const regions = [...body.matchAll(new RegExp(`<[a-zA-Z][\\w-]*\\s[^>]*\\bdata-article="${part}"[^>]*>`, 'g'))].map((match) => elementAt(body, match.index));
    if (regions.length !== 1) {
      problems.push(`${regions.length} regiões data-article="${part}" em vez de uma`);
      continue;
    }
    const [region] = regions;
    problems.push(...[...new Set(region.match(OLD_ARTICLE_COLORS) ?? [])].map((hex) => `cor antiga ${hex} no ${part}`));
    if (part === 'corpo' && !/<section\b/.test(region)) problems.push('corpo sem nenhuma seção');
    // O código destacado no texto é o marca-codigo, já pintado no HTML; o coupon-highlight das receitas sai em 0%.
    if (part === 'corpo' && /\sclass="[^"]*(?<![\w-])coupon-highlight(?![\w-])/.test(region)) problems.push('destaque das receitas (coupon-highlight) no corpo');
    if (part === 'topo' && !/<h1\b/.test(region)) problems.push('topo sem o título');
    // Movimento só com o movimento liberado (motion-safe:). Animação sem essa guarda fica de fora, como a
    // pulse-respiro, que pulsava em laranja sem parar.
    for (const [, animation] of region.matchAll(/class="[^"]*?(?<![\w:-])(animate-[\w-]+)/g)) problems.push(`animação sem guarda no ${part} (${animation})`);
  }
  // Só nas classes: endereço de produto pode ter "notebook-" no caminho (a mochila para notebook da Bagaggio).
  for (const [, classes] of body.matchAll(/\sclass="([^"]*)"/g)) {
    for (const background of classes.match(/(?<![\w-])(?:review-page-bg|notebook-[\w-]+)/g) ?? []) problems.push(`fundo de caderno (${background})`);
  }
  return [...new Set(problems)];
}
// O guarda acima passa no artigo certo e falha sem o topo ou o corpo, com uma cor antiga ou uma animação sem guarda
// num deles e com o fundo de caderno; cor antiga fora dos dois (o menu, o rodapé) não conta.
{
  const ok =
    '<header style="background:#0f1d3a"></header><main><header data-article="topo" class="text-marinho"><h1>T</h1><div class="border-marinho">EN</div></header>' +
    '<div data-article="corpo" class="text-marinho"><section id="a"><h2>A</h2></section></div><div class="text-[#1a4d2e]"></div></main>';
  assert.deepEqual(articleBodyProblems(ok), []);
  assert.notDeepEqual(articleBodyProblems(ok.replace(' data-article="corpo"', '')), [], 'artigo sem o corpo passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('text-marinho', 'text-[#1A4D2E]')), [], 'cor antiga no corpo passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('<h2>', '<h2 style="background-color:#ff6b35">')), [], 'cor antiga em estilo passou');
  assert.notDeepEqual(articleBodyProblems(`<article class="review-page-bg">${ok}</article>`), [], 'fundo de caderno passou');
  assert.notDeepEqual(articleBodyProblems(`<article class="p-4 notebook-paper">${ok}</article>`), [], 'fundo notebook- passou');
  assert.deepEqual(
    articleBodyProblems(ok.replace('<h2>A</h2>', '<h2>A</h2><a href="https://loja.com/mochila-para-notebook-horizonte/p">M</a>')),
    [],
    'notebook- no endereço de um link barrado'
  );
  assert.notDeepEqual(articleBodyProblems(ok.replace(/<section[\s\S]*<\/section>/, '')), [], 'corpo vazio passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('<h2>', '<h2 class="font-bold animate-pulse-respiro">')), [], 'animação sem guarda passou');
  assert.deepEqual(articleBodyProblems(ok.replace('<h2>', '<h2 class="motion-safe:animate-spin">')), [], 'animação com motion-safe barrada');
  assert.notDeepEqual(articleBodyProblems(ok.replace(' data-article="topo"', '')), [], 'artigo sem o topo passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('border-marinho">EN', 'border-[#1a4d2e]/10">EN')), [], 'cor antiga no topo passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('<h1>', '<h1 class="animate-bounce">')), [], 'animação sem guarda no topo passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('<h1>T</h1>', '')), [], 'topo sem título passou');
  assert.notDeepEqual(articleBodyProblems(ok.replace('<h2>A</h2>', '<h2>A</h2><p><span class="coupon-highlight ">X1</span></p>')), [], 'destaque das receitas no corpo passou');
  assert.deepEqual(articleBodyProblems(ok.replace('<h2>A</h2>', '<h2>A</h2><p><span class="marca-codigo">X1</span></p>')), [], 'marca-codigo barrado');
}

// O código da loja do artigo citado no texto do corpo copia ao toque: um <span data-copy-code> com o botão de
// copiar no corpo, só para o código da loja (storeBlock.code), com o rótulo de cópia do idioma do artigo. O
// CECILIA010 é código de recompensa: o rótulo nunca o chama de cupom. Fora do corpo não há botão desses.
const inlineCopyButtonsOf = (html: string) =>
  [...html.matchAll(/<span\b[^>]*\sdata-copy-code="([^"]*)"/g)].map((match) => {
    const button = elementAt(html, match.index).match(/<button\b[^>]*\sdata-copied="[^"]*"[^>]*>/)?.[0];
    return { code: decodeHtml(match[1]), hasButton: Boolean(button), label: decodeHtml(button?.match(/\saria-label="([^"]*)"/)?.[1] ?? '') };
  });
// `blocks`: o bloco da loja do artigo, ou um por loja ativa no artigo de várias lojas, em que o código que duas lojas
// dividem fica só destacado, sem botão. `cites` diz se o corpo cita o código.
function inlineCopyProblems(body: string, locale: Locale, blocks: readonly ArticleStoreBlock[], cites: (code: string) => boolean): string[] {
  const start = body.search(/<[a-zA-Z][\w-]*\s[^>]*\bdata-article="corpo"/);
  const region = start < 0 ? '' : elementAt(body, start);
  const buttons = inlineCopyButtonsOf(region);
  const upper = blocks.flatMap(({ code }) => (code ? [code.toUpperCase()] : []));
  const copyable = blocks.filter(({ code }) => code && upper.filter((item) => item === code.toUpperCase()).length === 1);
  const codes = copyable.map(({ code }) => code).join(', ') || 'nenhum';
  const problems: string[] = [];
  if (inlineCopyButtonsOf(body).length !== buttons.length) problems.push('botão de copiar do texto fora do corpo');
  for (const { code } of copyable) {
    if (cites(code!) && !buttons.some((button) => button.code.toUpperCase() === code!.toUpperCase())) {
      problems.push(`o corpo cita ${code} sem o botão de copiar`);
    }
  }
  for (const button of buttons) {
    const block = copyable.find(({ code }) => button.code.toUpperCase() === code!.toUpperCase());
    if (!block) {
      problems.push(`botão de copiar de ${button.code}, que não é o código da loja (${codes})`);
      continue;
    }
    const code = block.code!;
    if (!button.hasButton) problems.push(`${code} sem o botão de copiar no data-copy-code`);
    const expected = getCouponCopyLabels(locale).copyCoupon(code);
    if (button.label !== expected) problems.push(`rótulo "${button.label}" em vez de "${expected}"`);
    if (block.codeKind === 'reward' && /cupo|coupon/i.test(button.label)) problems.push(`"${button.label}" chama o código de recompensa de cupom`);
  }
  return problems;
}
// O texto das seções do corpo (os parágrafos, que sempre passam pelo destaque) cita o código fora de um link.
function bodyCitesCode(review: Review, code: string): boolean {
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${code.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u');
  const headings = new Set(getBodySections(review.contentSections ?? [], inferReviewKind(review)).map(({ heading }) => heading));
  return (review.contentSections ?? []).some(
    (section) =>
      section.heading &&
      headings.has(section.heading) &&
      (section.paragraphs ?? []).some((paragraph) => splitInlineMarkdown(paragraph).some((segment) => segment.type !== 'link' && pattern.test(segment.text)))
  );
}
// O guarda passa no botão certo e falha sem o botão, com o código de outra loja, fora do corpo, com o rótulo em
// português numa página em inglês e com o CECILIA010 chamado de cupom.
{
  const block: ArticleStoreBlock = { brand: 'YesStyle', slug: 'yesstyle', code: 'CECILIA010', codeKind: 'reward', rules: [], storeSponsored: true };
  const button = (code: string, label: string) => `<span data-copy-code="${code}"><button type="button" aria-label="${label}" data-copied="false">${code}</button></span>`;
  const page = (inner: string, outside = '') => `<main><div data-article="corpo"><p>Use ${inner} no carrinho.</p></div>${outside}</main>`;
  const en = getCouponCopyLabels('en').copyCoupon('CECILIA010');
  const yes = () => true;
  const no = () => false;
  assert.deepEqual(inlineCopyProblems(page(button('CECILIA010', en)), 'en', [block], yes), []);
  assert.deepEqual(inlineCopyProblems(page('CECILIA010'), 'en', [{ ...block, code: undefined }], yes), []);
  assert.notDeepEqual(inlineCopyProblems(page('CECILIA010'), 'en', [block], yes), [], 'código citado sem botão passou');
  assert.notDeepEqual(inlineCopyProblems(page(button('CECI', getCouponCopyLabels('en').copyCoupon('CECI'))), 'en', [block], no), [], 'botão de outro código passou');
  assert.notDeepEqual(inlineCopyProblems(page('x', button('CECILIA010', en)), 'en', [block], no), [], 'botão fora do corpo passou');
  assert.notDeepEqual(inlineCopyProblems(page(button('CECILIA010', getCouponCopyLabels('pt').copyCoupon('CECILIA010'))), 'en', [block], yes), [], 'rótulo em português passou');
  assert.notDeepEqual(inlineCopyProblems(page(button('CECILIA010', 'Copy the coupon CECILIA010')), 'en', [block], yes), [], 'CECILIA010 chamado de cupom passou');
  assert.notDeepEqual(inlineCopyProblems(page('<span data-copy-code="CECILIA010">CECILIA010</span>'), 'en', [block], yes), [], 'data-copy-code sem botão passou');
  // Várias lojas: cada código copia com a loja dele; o que duas dividem não copia.
  const skull: ArticleStoreBlock = { brand: 'Black Skull', slug: 'black-skull', code: 'CECILIA10', rules: [], storeSponsored: true };
  const max: ArticleStoreBlock = { brand: 'Max Titanium', slug: 'max-titanium', code: 'MAX10', rules: [], storeSponsored: true };
  const pt = (code: string) => button(code, getCouponCopyLabels('pt').copyCoupon(code));
  assert.deepEqual(inlineCopyProblems(page(`${pt('CECILIA10')} e ${pt('MAX10')}`), 'pt', [skull, max], yes), []);
  assert.notDeepEqual(inlineCopyProblems(page(pt('CECILIA10')), 'pt', [skull, max], yes), [], 'código de uma das lojas sem botão passou');
  assert.deepEqual(inlineCopyProblems(page('CECILIA10'), 'pt', [skull, { ...max, code: 'CECILIA10' }], yes), [], 'código dividido sem botão');
  assert.notDeepEqual(inlineCopyProblems(page(pt('CECILIA10')), 'pt', [skull, { ...max, code: 'CECILIA10' }], yes), [], 'código dividido com botão passou');
}

// O fim do artigo, nesta ordem: galeria, veredito (só produto), bloco da loja (#loja, no lugar do bloco verde
// "Interessou?"), caixa da Cecília, caixa do Bruno (quando assina), compartilhar e relacionados.
// - A galeria não repete o vídeo do topo e, com um item só, não vira carrossel; sem item, não existe. O título diz
//   o que ela mostra: "Fotos e vídeos" só com os dois.
// - Prós e contras são duas listas, cada uma só com os itens dela, sem linha vazia de enchimento.
// - O bloco da loja traz o título, o recorte (os mesmos textos do recorte do topo), as regras e os links de
//   "Ver todas as regras" e "Todos os N artigos" só quando a página existe.
// - Sem loja e com o link de afiliado do artigo (cta), o #loja é só o botão desse link, exatamente o do cta, com
//   rel="sponsored" quando o link é patrocinado, sem código; sem loja e sem cta, nada.
// - A caixa da Cecília leva à /sobre em português e à home do idioma nos outros.
// - A caixa do Bruno (só nos artigos em que ele assina) vem logo depois da da Cecília; em português leva só o link do
//   Sonar de Ofertas, e nos outros idiomas não tem link nenhum.
// - Os relacionados são os de pickRelatedReviews, na ordem (mesma loja, depois o relatedArticles do JSON, depois
//   categoria, tipo e data), e o "Ver todos" leva à subpágina da loja ou à lista
//   de guias do idioma.
type ArticleEndExpectation = {
  locale: Locale;
  storeBlock: ArticleStoreBlock | null;
  // As linhas do artigo de várias lojas (getArticleStoreBlocks); [] nos outros.
  storeBlocks: readonly ArticleStoreBlock[];
  affiliateCta: { url: string; label: string; text?: string; sponsored: boolean } | null;
  galleryItems: number;
  galleryVideos: number;
  topVideoId: string | null;
  verdict: boolean;
  pros: number;
  cons: number;
  authorHref: string;
  // null: artigo sem o Bruno, sem a caixa dele.
  brunoBox: { link: string | null } | null;
  related: string[];
  relatedAllHref: string;
};
const tagsWith = (html: string, attribute: string) =>
  [...html.matchAll(/<[a-zA-Z][\w-]*\s[^>]*>/g)].filter(([tag]) => tag.includes(` ${attribute}`)).map((match) => ({ at: match.index, html: elementAt(html, match.index) }));
const shownTextsOf = (html: string) => html.split(/<[^>]+>/).map((text) => decodeHtml(text).trim()).filter(Boolean);
const hrefsOf = (html: string) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map(([, href]) => decodeHtml(href));
function articleEndProblems(body: string, expected: ArticleEndExpectation): string[] {
  const problems: string[] = [];
  const copy = getArticleCopy(expected.locale);
  const ui = getTemplateUi(expected.locale);
  const single = (attribute: string, name: string) => {
    const found = tagsWith(body, attribute);
    if (found.length > 1) problems.push(`${found.length} ${name}`);
    return found[0];
  };
  const present = (found: unknown, wanted: boolean, name: string) => {
    if (wanted && !found) problems.push(`sem ${name}`);
    if (!wanted && found) problems.push(`${name} que não devia existir`);
  };

  const gallery = single('data-article="galeria"', 'galerias');
  present(gallery, expected.galleryItems > 0, 'a galeria');
  if (gallery) {
    const cards = gallery.html.match(/\sdata-gallery-card/g)?.length ?? 0;
    if (expected.galleryItems === 1 && cards > 0) problems.push('galeria de um item em carrossel');
    if (expected.galleryItems > 1 && cards === 0) problems.push('galeria sem os cartões do carrossel');
    if (expected.topVideoId && gallery.html.includes(expected.topVideoId)) problems.push('galeria repete o vídeo do topo');
    const galleryCopy = getGalleryCopy(expected.locale);
    const photos = expected.galleryItems - expected.galleryVideos;
    const heading = photos && expected.galleryVideos ? galleryCopy.heading : photos ? galleryCopy.tabPhotos : galleryCopy.tabVideos;
    const h2 = gallery.html.match(/<h2\b[^>]*>[\s\S]*?<\/h2>/)?.[0] ?? '';
    const shown = shownTextsOf(h2).join(' ');
    if (shown !== heading) problems.push(`galeria com o título "${shown}" em vez de "${heading}"`);
  }

  const verdict = single('id="veredito"', 'vereditos');
  present(verdict, expected.verdict, 'o veredito');
  const prosCons = single('id="pros-e-contras"', 'blocos de prós e contras');
  present(prosCons, expected.pros + expected.cons > 0, 'os prós e contras');
  if (prosCons) {
    for (const [list, count] of [['pros', expected.pros], ['contras', expected.cons]] as const) {
      const ul = tagsWith(prosCons.html, `data-lista="${list}"`)[0];
      const items = ul?.html.match(/<li\b/g)?.length ?? 0;
      if (items !== count) problems.push(`${items} itens em ${list} em vez de ${count}`);
    }
    if (shownTextsOf(prosCons.html).includes('—')) problems.push('linha vazia nos prós e contras');
  }

  const store = single('id="loja"', 'blocos da loja');
  present(store, Boolean(expected.storeBlock || expected.affiliateCta || expected.storeBlocks.length > 0), 'o bloco da loja');
  if (store && expected.storeBlock) {
    const block = expected.storeBlock;
    const texts = shownTextsOf(store.html);
    const hrefs = hrefsOf(store.html);
    if (!texts.includes(copy.storeBlockTitle(block))) problems.push(`bloco da loja sem "${copy.storeBlockTitle(block)}"`);
    const cutout = tagsWith(store.html, 'aria-label=').find(({ html }) => html.startsWith('<section'));
    if (!cutout) problems.push('bloco da loja sem o recorte');
    else problems.push(...cutoutProblems(cutout.html, expected.locale, block).map((problem) => `recorte do fim: ${problem}`));
    if (block.storeHref && !hrefs.includes(block.storeHref)) problems.push('bloco da loja sem o link da loja');
    for (const rule of block.rules) {
      if (!texts.includes(rule.label) || !texts.includes(rule.value)) problems.push(`bloco da loja sem a regra "${rule.label}"`);
    }
    const productsDiv = single('data-article="produtos-loja"', 'listas de produtos da loja');
    present(productsDiv, Boolean(block.productLinks?.length), 'os links por produto da loja');
    if (productsDiv && block.productLinks?.length) {
      const storeCopy = COUPON_STORE_COPY[expected.locale];
      const productTexts = shownTextsOf(productsDiv.html);
      if (!productTexts.includes(storeCopy.productLinks.title(block.brand))) {
        problems.push(`links por produto sem o título "${storeCopy.productLinks.title(block.brand)}"`);
      }
      const productAnchors = [...productsDiv.html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
      if (productAnchors.length !== block.productLinks.length) {
        problems.push(`${productAnchors.length} links por produto em vez de ${block.productLinks.length}`);
      }
      for (const item of block.productLinks) {
        if (!productTexts.includes(item.name) || !productTexts.includes(item.description)) {
          problems.push(`links por produto sem "${item.name}" ou a descrição`);
        }
        if (!hrefs.includes(item.url)) problems.push(`links por produto sem ${item.url}`);
      }
      for (const tag of productAnchors) {
        if (!/\srel="[^"]*\bsponsored\b/.test(tag)) problems.push(`link por produto sem rel="sponsored": ${tag}`);
      }
    }
    if (block.couponPageHref ? !hrefs.includes(block.couponPageHref) || !texts.includes(copy.allRules) : texts.includes(copy.allRules)) {
      problems.push('"Ver todas as regras" fora da regra');
    }
    const allArticles = block.articleCount ? copy.allStoreArticles(block.articleCount, block) : undefined;
    const storeArticleLinks = hrefs.filter((href) => href.startsWith('/reviews/loja/'));
    if (block.articlesHref ? !hrefs.includes(block.articlesHref) || !allArticles || !texts.includes(allArticles) : storeArticleLinks.length > 0) {
      problems.push('"Todos os N artigos" fora da regra');
    }
  } else if (store && expected.affiliateCta) {
    const { url, label, text, sponsored } = expected.affiliateCta;
    const links = [...store.html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
    if (links.length !== 1) problems.push(`${links.length} links no bloco do link de afiliado`);
    const href = decodeHtml(links[0]?.match(/\shref="([^"]*)"/)?.[1] ?? '');
    const rel = links[0]?.match(/\srel="([^"]*)"/)?.[1].split(' ') ?? [];
    if (href !== url) problems.push(`bloco do link de afiliado leva a ${href} em vez de ${url}`);
    if (rel.includes('sponsored') !== sponsored) problems.push(`bloco do link de afiliado ${sponsored ? 'sem' : 'com'} rel="sponsored"`);
    const texts = shownTextsOf(store.html);
    if (!texts.includes(label)) problems.push(`bloco do link de afiliado sem "${label}"`);
    if (text && !texts.includes(text)) problems.push('bloco do link de afiliado sem o texto do cta');
    if (/<code\b|\sdata-copied=/.test(store.html)) problems.push('bloco do link de afiliado com código');
  } else if (store && expected.storeBlocks.length > 0) {
    // O artigo de várias lojas: o título e uma linha por loja ativa, na ordem do artigo, com o código, o link da loja
    // e o das regras dela. A loja só de link não tem código nem regras, e com ela o título fala de lojas.
    const texts = shownTextsOf(store.html);
    const hrefs = hrefsOf(store.html);
    const title = getStoreListTitle(copy, expected.storeBlocks);
    if (!texts.includes(title)) problems.push(`fim sem "${title}"`);
    if (!store.html.includes('data-store-codes="end"')) problems.push('fim sem as linhas de código');
    const slugs = [...store.html.matchAll(/data-store-code="([^"]+)"/g)].map(([, slug]) => slug);
    if (slugs.join() !== expected.storeBlocks.map(({ slug }) => slug).join()) problems.push(`linhas do fim ${slugs.join(', ')} fora das lojas ativas`);
    for (const block of expected.storeBlocks) {
      if (block.code && !texts.includes(block.code)) problems.push(`linha da ${block.brand} sem o código`);
      if (block.storeHref && !hrefs.includes(block.storeHref)) problems.push(`linha da ${block.brand} sem o link da loja`);
      if (block.couponPageHref && !hrefs.includes(block.couponPageHref)) problems.push(`linha da ${block.brand} sem o link das regras`);
    }
  }

  const author = single('data-article="autora"', 'caixas da Cecília');
  present(author, true, 'a caixa da Cecília');
  if (author) {
    const texts = shownTextsOf(author.html);
    for (const text of [copy.authorBoxTitle, copy.authorBoxBody, copy.authorBoxLink]) if (!texts.includes(text)) problems.push(`caixa da Cecília sem "${text}"`);
    if (!hrefsOf(author.html).includes(expected.authorHref)) problems.push(`caixa da Cecília sem o link ${expected.authorHref}`);
  }

  const bruno = single('data-article="autor-bruno"', 'caixas do Bruno');
  present(bruno, Boolean(expected.brunoBox), 'a caixa do Bruno');
  if (bruno && expected.brunoBox) {
    const texts = shownTextsOf(bruno.html);
    for (const text of [copy.brunoBoxTitle, copy.brunoBoxBody]) if (!texts.includes(text)) problems.push(`caixa do Bruno sem "${text}"`);
    const links = [...bruno.html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
    if (expected.brunoBox.link === null) {
      if (links.length > 0) problems.push(`caixa do Bruno com ${links.length} link(s) fora do português`);
    } else {
      if (links.length !== 1) problems.push(`${links.length} links na caixa do Bruno em vez de 1`);
      const href = decodeHtml(links[0]?.match(/\shref="([^"]*)"/)?.[1] ?? '');
      if (href !== 'https://sonardeofertas.com.br') problems.push(`caixa do Bruno leva a ${href} em vez do Sonar de Ofertas`);
      if (!texts.includes(expected.brunoBox.link)) problems.push(`caixa do Bruno sem o link "${expected.brunoBox.link}"`);
      if (/\ssponsored|rel="[^"]*sponsored/.test(links[0] ?? '')) problems.push('link do Sonar de Ofertas com rel="sponsored"');
    }
  }

  const related = single('data-article="relacionados"', 'blocos de relacionados');
  present(related, expected.related.length > 0, 'os relacionados');
  if (related) {
    const list = tagsWith(related.html, 'data-relacionados-cartoes')[0];
    const cards = list ? hrefsOf(list.html) : [];
    if (JSON.stringify(cards) !== JSON.stringify(expected.related)) problems.push(`relacionados ${JSON.stringify(cards)} em vez de ${JSON.stringify(expected.related)}`);
    if (list && elementsWithClass(list.html, 'revela').length !== cards.length) problems.push('relacionados sem a cascata');
    const rest = related.html.replace(list?.html ?? '', '');
    if (!hrefsOf(rest).includes(expected.relatedAllHref) || !shownTextsOf(rest).includes(ui.viewAll)) {
      problems.push(`relacionados sem o "${ui.viewAll}" para ${expected.relatedAllHref}`);
    }
  }

  const share = body.indexOf(`aria-label="${escapeHtml(getShareCopy(expected.locale).shareByEmail)}"`);
  if (share < 0) problems.push('sem a barra de compartilhar');
  const order = [gallery, verdict, store, author, bruno]
    .flatMap((found) => (found ? [found.at] : []))
    .concat(share < 0 ? [] : [share], related ? [related.at] : []);
  if (order.some((at, index) => index > 0 && at < order[index - 1])) {
    problems.push('fim do artigo fora da ordem galeria, veredito, loja, Cecília, Bruno, compartilhar, relacionados');
  }
  return problems;
}
// O guarda acima passa no fim certo e falha sem o bloco da loja, com relacionados fora da ordem, com o vídeo do
// topo na galeria, com a caixa da Cecília levando à /sobre fora do PT, com linha vazia nos prós e contras e com
// as peças fora da ordem.
{
  const block: ArticleStoreBlock = {
    brand: 'Damie', slug: 'damie', code: 'CECILIA12', rules: [{ label: 'Vale para', value: 'Tudo' }],
    storeHref: 'https://damie.example/', storeSponsored: true, couponPageHref: '/cupons/damie', articlesHref: '/reviews/loja/damie', articleCount: 9,
  };
  const pt = getArticleCopy('pt');
  const cutout =
    `<section aria-label="${getCodeTitle(getSidebarCopy('pt'), undefined, 'Damie')}" class="recorte"><p>${getCodeTitle(getSidebarCopy('pt'), undefined, 'Damie')}</p><code>CECILIA12</code>` +
    `<a href="https://damie.example/" target="_blank" data-copied="false">${getCouponCopyLabels('pt').copyAndGo}</a>` +
    `<button data-copied="false">${getCouponCopyLabels('pt').copyOnly}</button><p>${getCouponCopyLabels('pt').goHint()}</p><p>${pt.copiedHint(block)}</p></section>`;
  const shareBlock = `<div><a aria-label="${escapeHtml(getShareCopy('pt').shareByEmail)}" href="mailto:">e</a></div>`;
  const end =
    `<section data-article="galeria"><h2><span class="marca-texto">${getGalleryCopy('pt').tabPhotos}</span></h2><button data-gallery-card="">1</button><button data-gallery-card="">2</button></section>` +
    '<section id="veredito"><div id="pros-e-contras"><ul data-lista="pros"><li>a</li><li>b</li></ul><ul data-lista="contras"><li>c</li></ul></div></section>' +
    `<section id="loja"><h2>${pt.storeBlockTitle(block)}</h2>${cutout}<dl><dt>Vale para</dt><dd>Tudo</dd></dl>` +
    `<a href="/cupons/damie">${pt.allRules}</a><a href="/reviews/loja/damie">${pt.allStoreArticles(9, block)}</a></section>` +
    `<section data-article="autora"><p>${pt.authorBoxTitle}</p><p>${pt.authorBoxBody}</p><a href="/sobre">${pt.authorBoxLink}</a></section>` +
    `<section data-article="autor-bruno"><p>${pt.brunoBoxTitle}</p><p>${pt.brunoBoxBody}</p><a href="https://sonardeofertas.com.br" target="_blank" rel="noopener">${pt.brunoBoxLink}</a></section>` +
    shareBlock +
    '<section data-article="relacionados"><ul data-relacionados-cartoes=""><li class="revela"><a href="/reviews/a">A</a></li><li class="revela"><a href="/reviews/b">B</a></li></ul>' +
    `<a href="/reviews/loja/damie">${getTemplateUi('pt').viewAll}</a></section>`;
  const expected: ArticleEndExpectation = {
    locale: 'pt', storeBlock: block, storeBlocks: [], affiliateCta: null, galleryItems: 2, galleryVideos: 0, topVideoId: 'abcdefghijk', verdict: true, pros: 2, cons: 1,
    authorHref: '/sobre', brunoBox: { link: pt.brunoBoxLink }, related: ['/reviews/a', '/reviews/b'], relatedAllHref: '/reviews/loja/damie',
  };
  assert.deepEqual(articleEndProblems(end, expected), []);
  assert.notDeepEqual(articleEndProblems(end.replace(tagsWith(end, 'id="loja"')[0].html, ''), expected), [], 'fim sem o bloco da loja passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, storeBlock: null }), [], 'bloco da loja em artigo sem loja passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, related: ['/reviews/b', '/reviews/a'] }), [], 'relacionados fora da ordem passaram');
  assert.notDeepEqual(articleEndProblems(end.replace('<button data-gallery-card="">2</button>', '<a href="https://youtu.be/abcdefghijk">v</a>'), { ...expected, galleryItems: 1 }), [], 'vídeo do topo na galeria passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, galleryItems: 1 }), [], 'galeria de um item em carrossel passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, authorHref: '/en' }), [], 'caixa da Cecília com o link errado passou');
  const brunoSection = tagsWith(end, 'data-article="autor-bruno"')[0].html;
  assert.notDeepEqual(articleEndProblems(end.replace(brunoSection, ''), expected), [], 'fim sem a caixa do Bruno esperada passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, brunoBox: null }), [], 'caixa do Bruno em artigo sem ele passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, brunoBox: { link: null } }), [], 'link na caixa do Bruno fora do PT passou');
  assert.notDeepEqual(articleEndProblems(end.replace('https://sonardeofertas.com.br', 'https://example.com'), expected), [], 'caixa do Bruno com o link errado passou');
  assert.notDeepEqual(articleEndProblems(end.replace(brunoSection, '').replace(/(<section data-article="autora">)/, `${brunoSection}$1`), expected), [], 'caixa do Bruno antes da Cecília passou');
  assert.notDeepEqual(articleEndProblems(end.replace(brunoSection, '').replace(shareBlock, `${shareBlock}${brunoSection}`), expected), [], 'caixa do Bruno depois do compartilhar passou');
  assert.notDeepEqual(articleEndProblems(end.replace(shareBlock, '') + shareBlock, expected), [], 'compartilhar depois dos relacionados passou');
  assert.notDeepEqual(articleEndProblems(end.replace('<li>c</li>', '<li>c</li><li>—</li>'), expected), [], 'linha vazia nos prós e contras passou');
  assert.notDeepEqual(articleEndProblems(end.replace(pt.allRules, 'x'), expected), [], 'bloco da loja sem "Ver todas as regras" passou');
  assert.notDeepEqual(articleEndProblems(end, { ...expected, storeBlock: { ...block, articlesHref: undefined, articleCount: undefined } }), [], '"Todos os N artigos" sem a subpágina passou');
  assert.notDeepEqual(articleEndProblems(end.replace(/ class="revela"/g, ''), expected), [], 'relacionados sem a cascata passaram');
  const verdictFirst = end.replace(/(<section data-article="galeria">[\s\S]*?<\/section>)(<section id="veredito">[\s\S]*?<\/section>)/, '$2$1');
  assert.notDeepEqual(articleEndProblems(verdictFirst, expected), [], 'veredito antes da galeria passou');
  const mixedHeading = end.replace(getGalleryCopy('pt').tabPhotos, getGalleryCopy('pt').heading);
  assert.notDeepEqual(articleEndProblems(mixedHeading, expected), [], '"Fotos e vídeos" em galeria sem vídeo passou');
  assert.deepEqual(articleEndProblems(mixedHeading, { ...expected, galleryItems: 3, galleryVideos: 1 }), []);
  assert.notDeepEqual(articleEndProblems(end, { ...expected, galleryItems: 3, galleryVideos: 1 }), [], 'galeria mista só com "Fotos" passou');

  // Sem loja, com o cta: o botão do link de afiliado do artigo, no lugar do bloco da loja.
  const cta = { url: 'https://link.amazon/B07YTVmpB', label: 'Ver na Amazon', text: 'Confira a lava e seca', sponsored: true };
  const ctaBlock =
    `<section id="loja" aria-label="${cta.label}"><p>${cta.text}</p>` +
    `<a href="${cta.url}" target="_blank" rel="sponsored noopener noreferrer">${cta.label}<svg aria-hidden="true"></svg></a></section>`;
  const ctaEnd = end.replace(tagsWith(end, 'id="loja"')[0].html, ctaBlock);
  const ctaExpected = { ...expected, storeBlock: null, affiliateCta: cta };
  assert.deepEqual(articleEndProblems(ctaEnd, ctaExpected), []);
  assert.notDeepEqual(articleEndProblems(ctaEnd.replace(ctaBlock, ''), ctaExpected), [], 'artigo com cta sem o bloco do link passou');
  assert.notDeepEqual(articleEndProblems(ctaEnd, { ...ctaExpected, affiliateCta: null }), [], 'bloco do link em artigo sem cta passou');
  assert.notDeepEqual(articleEndProblems(ctaEnd.replace(cta.url, 'https://www.amazon.com.br/'), ctaExpected), [], 'link comum da loja no lugar do cta passou');
  assert.notDeepEqual(articleEndProblems(ctaEnd.replace('rel="sponsored noopener noreferrer"', 'rel="noopener noreferrer"'), ctaExpected), [], 'link patrocinado sem rel="sponsored" passou');
  assert.notDeepEqual(articleEndProblems(ctaEnd, { ...ctaExpected, affiliateCta: { ...cta, sponsored: false } }), [], 'link sem patrocínio com rel="sponsored" passou');
  assert.notDeepEqual(articleEndProblems(ctaEnd.replace(`<p>${cta.text}</p>`, '<code>CECILIA12</code>'), ctaExpected), [], 'bloco do link com código e sem o texto passou');

  // Várias lojas: com código em todas, "Códigos deste artigo"; com uma loja só de link (sem código nem regras), "Lojas
  // deste artigo", e a linha dela só deve o link da loja.
  const coded: ArticleStoreBlock = { brand: 'Loja A', slug: 'loja-a', code: 'LOJA10', rules: [], storeHref: 'https://a.example/', storeSponsored: true, couponPageHref: '/cupons/loja-a' };
  const linkOnly: ArticleStoreBlock = { brand: 'Loja B', slug: 'loja-b', rules: [], storeHref: 'https://b.example/', storeSponsored: true };
  const rowOf = ({ slug, code, storeHref, couponPageHref }: ArticleStoreBlock) =>
    `<li data-store-code="${slug}"><a href="${storeHref}">${pt.storeGoShort}</a>` +
    `${couponPageHref ? `<a href="${couponPageHref}">${pt.storeRulesShort}</a>` : ''}${code ? `<button>${code}</button>` : ''}</li>`;
  const multiEnd = (title: string, blocks: ArticleStoreBlock[]) =>
    end.replace(tagsWith(end, 'id="loja"')[0].html, `<section id="loja"><h2>${title}</h2><section data-store-codes="end"><ul>${blocks.map(rowOf).join('')}</ul></section></section>`);
  const multiExpected = (blocks: ArticleStoreBlock[]) => ({ ...expected, storeBlock: null, storeBlocks: blocks });
  assert.deepEqual(articleEndProblems(multiEnd(pt.storeCodesTitle, [coded, coded]), multiExpected([coded, coded])), []);
  assert.deepEqual(articleEndProblems(multiEnd(pt.storeListTitle, [coded, linkOnly]), multiExpected([coded, linkOnly])), []);
  assert.notDeepEqual(articleEndProblems(multiEnd(pt.storeCodesTitle, [coded, linkOnly]), multiExpected([coded, linkOnly])), [], '"Códigos deste artigo" com loja sem código passou');
  assert.notDeepEqual(articleEndProblems(multiEnd(pt.storeListTitle, [coded, coded]), multiExpected([coded, coded])), [], '"Lojas deste artigo" com código em todas passou');
  assert.notDeepEqual(articleEndProblems(multiEnd(pt.storeListTitle, [coded]), multiExpected([coded, linkOnly])), [], 'fim sem a linha da loja só de link passou');
  assert.notDeepEqual(articleEndProblems(multiEnd(pt.storeListTitle, [linkOnly, coded]), multiExpected([coded, linkOnly])), [], 'linhas fora da ordem do artigo passaram');
}
// As linhas do artigo de várias lojas (ArticleStoreCodes) no idioma do artigo, em cada lugar (topo, lateral, fim e
// gaveta): o nome da seção, o "Ir à loja" de cada loja, o botão de copiar e o aviso de copiado do código (o de indicação,
// na SHEIN) e o link das regras para a página da loja nesse idioma, que a lateral não leva. Fora do português, nenhum
// link para /cupons. O título do fim fica com o articleEndProblems.
function storeRowsProblems(body: string, locale: Locale, blocks: readonly ArticleStoreBlock[]): string[] {
  const problems: string[] = [];
  const copy = getArticleCopy(locale);
  const labels = getCouponCopyLabels(locale);
  const title = getStoreListTitle(copy, blocks);
  for (const match of body.matchAll(/<section\b[^>]*\sdata-store-codes="(\w+)"[^>]*>/g)) {
    const place = match[1];
    const html = elementAt(body, match.index);
    if (place !== 'end' && decodeHtml(match[0].match(/\saria-label="([^"]*)"/)?.[1] ?? '') !== title) problems.push(`${place}: seção sem o nome "${title}"`);
    const names = [...html.matchAll(/\saria-label="([^"]*)"/g)].map(([, label]) => decodeHtml(label));
    const texts = shownTextsOf(html);
    const hrefs = hrefsOf(html);
    for (const { slug, brand, code, codeKind, storeHref, couponPageHref } of blocks) {
      if (storeHref && !names.includes(`${copy.storeGoShort}: ${brand}`)) problems.push(`${place}, ${slug}: link da loja sem o nome "${copy.storeGoShort}: ${brand}"`);
      if (code && !names.includes(`${labels.copyCoupon(code)} (${brand})`)) problems.push(`${place}, ${slug}: botão de copiar sem o nome do idioma`);
      if (code && !texts.includes(copy.copiedHint({ slug, brand }, codeKind))) problems.push(`${place}, ${slug}: sem o aviso de copiado do idioma`);
      if (couponPageHref && hrefs.includes(couponPageHref) !== (place !== 'sidebar')) {
        problems.push(`${place}, ${slug}: link das regras ${place === 'sidebar' ? 'na lateral' : `sem ${couponPageHref}`}`);
      }
    }
    if (locale !== 'pt' && hrefs.some((href) => href.startsWith('/cupons'))) problems.push(`${place}: link para /cupons fora do português`);
  }
  return problems;
}
// O guarda das linhas por idioma: a SHEIN (código de indicação) ao lado da Temu (sem código), em inglês. Passa no certo;
// falha com o nome em português, a página da loja em português, as regras na lateral, o aviso do cupom comum no lugar do
// de indicação e o título de "códigos" com loja sem código.
{
  const shein: ArticleStoreBlock = { brand: 'SHEIN', slug: 'shein', code: '4CW5Y', codeKind: 'referral', rules: [], storeHref: 'https://loja.example/shein', storeSponsored: true, couponPageHref: '/en/coupons/shein' };
  const temu: ArticleStoreBlock = { brand: 'Temu', slug: 'temu', rules: [], storeHref: 'https://loja.example/temu', storeSponsored: true, couponPageHref: '/en/coupons/temu' };
  const en = getArticleCopy('en');
  const row = ({ slug, brand, code, codeKind, storeHref, couponPageHref }: ArticleStoreBlock, rules: boolean) =>
    `<li data-store-code="${slug}"><a href="${storeHref}" aria-label="${en.storeGoShort}: ${brand}" rel="sponsored">${en.storeGoShort}</a>` +
    `${rules ? `<a href="${couponPageHref}">${en.storeRulesShort}</a>` : ''}` +
    `${code ? `<button aria-label="${getCouponCopyLabels('en').copyCoupon(code)} (${brand})">${code}</button><p aria-hidden="true">${en.copiedHint({ slug, brand }, codeKind)}</p>` : ''}</li>`;
  const section = (place: string) =>
    `<section data-store-codes="${place}"${place === 'end' ? '' : ` aria-label="${en.storeListTitle}"`}><ul>${[shein, temu].map((block) => row(block, place !== 'sidebar')).join('')}</ul></section>`;
  const page = ['top', 'sidebar', 'end', 'drawer'].map(section).join('');
  const check = (markup: string) => storeRowsProblems(markup, 'en', [shein, temu]);
  const fails = (problems: string[], pattern: RegExp, name: string) =>
    assert.ok(problems.some((problem) => pattern.test(problem)), `linhas das lojas, ${name}: ${problems.join('; ') || 'passou'}`);
  assert.deepEqual(check(page), [], 'linhas das lojas em inglês');
  fails(check(page.replace(`${en.storeGoShort}: Temu`, `${getArticleCopy('pt').storeGoShort}: Temu`)), /top, temu: link da loja sem o nome/, '"Ir à loja" em português');
  fails(check(page.replace('/en/coupons/temu', '/cupons/temu')), /top, temu: link das regras sem|top: link para \/cupons/, 'página da loja em português');
  fails(check(page.replace(section('sidebar'), section('sidebar').replace('<button', '<a href="/en/coupons/shein">x</a><button'))), /sidebar, shein: link das regras na lateral/, 'regras na lateral');
  fails(check(page.replace(en.copiedHint(shein, 'referral'), en.copiedHint(shein))), /top, shein: sem o aviso de copiado/, 'aviso do cupom comum no código de indicação');
  fails(check(page.replace(`aria-label="${en.storeListTitle}"`, `aria-label="${en.storeCodesTitle}"`)), /top: seção sem o nome/, 'título de códigos com loja sem código');
  fails(storeRowsProblems(page, 'ja', [shein, temu]), /seção sem o nome/, 'linhas em inglês num artigo em japonês');
}
// O fundo editorial dos artigos é branco e sem a camada de manchas (::before); o das receitas segue como está.
assert.match(css, /\.editorial-ambient-bg-review\{[^}]*background-color:(?:#fff|#ffffff|white)\b/, 'CSS: o fundo dos artigos não é branco');
assert.match(css, /\.editorial-ambient-bg-review:{1,2}before\{[^}]*content:none/, 'CSS: o fundo dos artigos ainda tem a camada de manchas');

// Todo artigo tem o dock do sumário no celular (ReviewMobileBottomBar) e a sidebar no desktop
// (ReviewSidebar). Um artigo sem nenhuma seção com título fica sem dock e sem o sumário da sidebar;
// se um dia isso for de propósito, tire-o desta conferência. A /reviews/outros é lista, não artigo.
const articleUrls = sitemapUrls.filter(
  (url) => /\/reviews\/[^/]+$/.test(new URL(url).pathname) && new URL(url).pathname !== '/reviews/outros'
);
assert.ok(articleUrls.length > 0, 'sitemap.xml sem artigos');
let familyHeads = 0;
let discoverArticles = 0;
let notedArticles = 0;
let faqArticles = 0;
let decisionArticles = 0;
let bannerArticles = 0;
let cutoutArticles = 0;
let multiStoreArticles = 0;
let dockStoreLinks = 0;
let dockCopyAndGoLinks = 0;
let limitedCodeArticles = 0;
let codeNoticeCutouts = 0;
// Todos os códigos com prazo dos dados, vencidos ou não: o artigo sem a faixa não leva nenhum deles.
const ALL_LIMITED_CODES = [
  ...new Set(getActiveCoupons().flatMap((store) => (store.offerMode === 'discount-code' ? (store.limitedCodes ?? []).map((item) => item.code) : []))),
];
let cutoutStoreLinks = 0;
let codeHighlightArticles = 0;
let sidebarCutoutArticles = 0;
let inlineCopyArticles = 0;
let endStoreBlocks = 0;
let endWithoutStore = 0;
let endAffiliateBlocks = 0;
let sectionSponsoredDestinations = 0;
let endPhotoGalleries = 0;
let endStoreArticleLinks = 0;
let endStoreRules = 0;
let endGalleries = 0;
let endTopVideos = 0;
let endProsCons = 0;
let endFullRelated = 0;
let endBrunoBoxes = 0;
// Quem o Bruno assina: todo artigo da Hostinger (a conta do site é dele) e, fora dela, a família do guia de
// cupons da YesStyle, a Dolce Gusto Genio S Touch, a Mini Me 2.0 (teste dele), as duas poltronas da Damie,
// os dois artigos da Haier (a opinião da batata é dele), os onze guias da Starlink (SL1–SL11) e o Proton
// Mail vale a pena (PN8: o uso do plano grátis é dele).
// Família nova da Hostinger entra sozinha; artigo que perde a assinatura por engano, ou que ganha uma fora desta
// regra, para aqui.
const BRUNO_OUTSIDE_HOSTINGER = new Set([
  'yesstyle-coupon-guide',
  'proton-mail-vale-a-pena',
  'dolce-gusto-genio-s-touch-vale-a-pena',
  'dolce-gusto-mini-me-2-0-vale-a-pena',
  'poltrona-damie-e-boa',
  'poltronas-reclinaveis-damie-vale-o-investimento',
  'air-fryer-haier-12l-espeto-giratorio-primeiras-impressoes',
  'haier-e-boa-marca-de-onde-e',
  'starlink-indicacao',
  'starlink-black-friday',
  'starlink-vale-a-pena',
  'starlink-fidelidade',
  'starlink-trust-guide',
  'starlink-reputation',
  'starlink-onde-comprar',
  'starlink-mini-ou-padrao',
  'starlink-planos-residenciais',
  'starlink-mini-x-primeiras-impressoes',
  'starlink-viagem-roam',
]);
for (const url of articleUrls) {
  const pagePath = new URL(url).pathname;
  const file = builtFile(url);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  const body = bodyOf(html);
  assert.equal(openElementsAt(body, body.length), 0, `${pagePath}: as tags do <body> não fecham`);
  assertCeciliaAuthorId(personNodesChecked.artigo, pagePath, html);
  assert.deepEqual(articleBodyProblems(body), [], `${pagePath}: corpo do artigo fora do visual da D2`);
  const articleCorpo = elementAt(body, body.search(/<[a-zA-Z][\w-]*\s[^>]*\bdata-article="corpo"/));
  if (/\sclass="[^"]*(?<![\w-])marca-codigo(?![\w-])/.test(articleCorpo)) codeHighlightArticles++;

  const dialogs = body.match(/<dialog\b[\s\S]*?<\/dialog>/g) ?? [];
  assert.equal(dialogs.length, 1, `${pagePath}: ${dialogs.length} gavetas de sumário em vez de uma`);
  const [dialog] = dialogs;
  const dialogStart = body.indexOf('<dialog');
  const progressbar = body.lastIndexOf('role="progressbar"', dialogStart);
  assert.ok(progressbar >= 0, `${pagePath}: dock sem a barra de progresso antes da gaveta`);
  // Dentro do fundo editorial, `.editorial-ambient-bg > *` troca o sticky do dock por relative.
  assert.equal(openElementsAt(body, dialogStart), 0, `${pagePath}: a gaveta do sumário não é filha direta do <body>`);
  assert.equal(openElementsAt(body, progressbar), 1, `${pagePath}: o dock do sumário não é filho direto do <body>`);
  // O HTML do servidor leva o dock escondido e inerte, como o CouponDock: ele só aparece depois da rolagem.
  const dockTag = body.slice(body.lastIndexOf('<div', body.lastIndexOf('<div', progressbar) - 1)).match(/^<div\b[^>]*>/)?.[0] ?? '';
  assert.match(dockTag, /\sinert=""/, `${pagePath}: dock do servidor sem inert`);
  assert.ok(classesOf(dockTag).includes('invisible'), `${pagePath}: dock do servidor visível antes da rolagem`);

  const review = reviewByPathname.get(pagePath);
  assert.ok(review, `${pagePath}: artigo do sitemap sem review publicada`);

  const ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  const targets = [...dialog.matchAll(/href="#([^"]+)"/g)].map(([, id]) => id);
  assert.ok(targets.length > 0, `${pagePath}: gaveta sem links do sumário`);
  assert.deepEqual(targets.filter((id) => !ids.has(id)), [], `${pagePath}: link do sumário sem seção na página`);

  if (html.match(/<html lang="([^"]+)"/)?.[1] !== 'pt-BR') {
    const dockAndSheet = body.slice(body.lastIndexOf('<div', progressbar), dialogStart + dialog.length);
    assert.deepEqual(PT_DOCK_TEXT.filter((text) => dockAndSheet.includes(text)), [], `${pagePath}: dock ou gaveta em português`);
    // O card com desconto e regra (canhoto de 92px) usa os textos de /cupons, que só existem em português.
    assert.ok(!dialog.includes('w-[92px]'), `${pagePath}: card completo do cupom fora do português`);
  }

  // A sidebar segue o idioma do artigo, com os textos de sidebarCopy.ts. A outra <aside> dos artigos
  // é a nota editorial, sem <nav>.
  const locale = LOCALE_KEYS.find((key) => key === pagePath.split('/')[1]) ?? 'pt';
  // A hora em que o build gerou a página (o mtime do HTML): a faixa do código com prazo e os banners de campanha são os
  // dessa hora, não os da hora do teste, que às vezes já está do outro lado do início ou do fim de um prazo.
  const builtTime = fs.statSync(file).mtime;
  // O bloco de loja ativa que o template recebeu: recorte do topo, lateral e bloco do fim.
  const storeBlock = getArticleStoreBlock(review, locale, builtTime.getTime());
  const copy = getSidebarCopy(locale);

  // O artigo de várias lojas troca o botão de copiar do dock pelo "Ver códigos (N)" ("Ver lojas (N)" quando alguma loja
  // não tem código), que abre a gaveta nas linhas de cada loja ativa (sem o id do recorte do topo, que é do corpo); o de
  // uma loja não tem nem o botão nem as linhas.
  const dockHtml = body.slice(body.lastIndexOf('<div', body.lastIndexOf('<div', progressbar) - 1), dialogStart);
  const multiBlocks = getArticleStoreBlocks(review, locale, builtTime.getTime());
  if (multiBlocks.length > 0) {
    multiStoreArticles++;
    const count = multiBlocks.length;
    assert.ok(dockHtml.includes(`data-dock-codes="${count}"`), `${pagePath}: dock sem o "Ver códigos" das ${count} lojas`);
    assert.ok(dockHtml.includes(`>${getViewStoresLabel(copy, multiBlocks)}<`), `${pagePath}: "Ver códigos" sem o texto do idioma`);
    assert.ok(!dockHtml.includes('data-copied='), `${pagePath}: dock do artigo de várias lojas com botão de copiar`);
    assert.ok(dialog.includes('data-store-codes="drawer"'), `${pagePath}: gaveta sem as linhas de código`);
    assert.deepEqual(
      [...dialog.matchAll(/data-store-code="([^"]+)"/g)].map(([, slug]) => slug),
      multiBlocks.map(({ slug }) => slug),
      `${pagePath}: linhas da gaveta fora das lojas ativas ou da ordem do artigo`
    );
    assert.ok(!dialog.includes('id="cupom-artigo"'), `${pagePath}: a gaveta repete o id do recorte do topo`);
    assert.deepEqual(storeRowsProblems(body, locale, multiBlocks), [], `${pagePath}: linhas das lojas fora do idioma do artigo`);
  } else {
    assert.ok(!dockHtml.includes('data-dock-codes='), `${pagePath}: "Ver códigos" fora do artigo de várias lojas`);
    assert.ok(!dialog.includes('data-store-codes='), `${pagePath}: linhas de código na gaveta fora do artigo de várias lojas`);
  }
  // Fora do artigo de várias lojas, o dock leva o link da loja da gaveta (o laranja), com o mesmo destino, a mesma aba e o
  // mesmo rel: sem código, como o próprio link; com código e link externo, como o "copiar e ir" (o código à vista e o data-copied).
  const dockLinks = dockHtml.match(/<a\b[^>]*>/g) ?? [];
  const drawerStoreLink = (dialog.match(/<a\b[^>]*>/g) ?? []).find((tag) => classesOf(tag).includes('bg-laranja'));
  const attributeOf = (tag: string, attribute: string) => tag.match(new RegExp(`\s${attribute}="([^"]*)"`))?.[1];
  const dockCopyAndGo = Boolean(
    review.coupon && drawerStoreLink && !isInternalLink(decodeHtml(attributeOf(drawerStoreLink, 'href') ?? ''))
  );
  if (multiBlocks.length > 0 || !drawerStoreLink || (review.coupon && !dockCopyAndGo)) {
    assert.deepEqual(dockLinks, [], `${pagePath}: link da loja no dock com várias lojas ou sem o link externo da gaveta`);
  } else {
    assert.equal(dockLinks.length, 1, `${pagePath}: dock sem o link da loja`);
    const [dockLink] = dockLinks;
    for (const attribute of ['href', 'target', 'rel']) {
      assert.equal(attributeOf(dockLink, attribute), attributeOf(drawerStoreLink, attribute), `${pagePath}: ${attribute} do link do dock diferente do da gaveta`);
    }
    if (dockCopyAndGo) {
      assert.match(dockLink, /\sdata-copied="false"/, `${pagePath}: o "copiar e ir" do dock sem o estado de copiado`);
      assert.ok(dockHtml.includes(`>${review.coupon}<`), `${pagePath}: o "copiar e ir" do dock sem o código à vista`);
      dockCopyAndGoLinks++;
    } else {
      dockStoreLinks++;
    }
  }
  const sidebars = [...body.matchAll(/<aside\b[\s\S]*?<\/aside>/g)].map(([aside]) => aside).filter((aside) => aside.includes('<nav '));
  assert.equal(sidebars.length, 1, `${pagePath}: ${sidebars.length} sidebars em vez de uma`);
  const [sidebar] = sidebars;
  const shownTexts = [
    ...[...sidebar.matchAll(/aria-label="([^"]*)"/g)].map(([, label]) => decodeHtml(label)),
    ...sidebar.split(/<[^>]+>/).map((text) => decodeHtml(text).trim()).filter(Boolean),
  ];
  // O código e o tipo dele (cupom, recompensa ou indicação) saem da review, como no template.
  // O veredito só existe em artigo de produto com nota; título, recomendação e nota seguem o idioma.
  // Uma review antiga guarda `rating` como objeto ({ score, max, stars }); a sidebar só mostra nota numérica.
  const rawStars = review.verdict?.stars ?? review.rating;
  const verdictStars = typeof rawStars === 'number' ? rawStars : undefined;
  const hasVerdict = sidebar.includes('role="img"');
  if (hasVerdict) assert.equal(typeof verdictStars, 'number', `${pagePath}: sidebar com nota, mas a review não tem`);
  assert.deepEqual(
    verdictProblems(locale, shownTexts, hasVerdict, verdictStars ?? 0, review.verdict?.recommendation),
    [],
    `${pagePath}: veredito da sidebar fora do idioma do artigo`
  );

  // Fora do PT, nenhum texto fixo da interface do artigo (selo, ficha, vídeo, galeria, compartilhar) sobra em português.
  if (locale !== 'pt') {
    const own = new Set(articleUiTexts(locale));
    const portuguese = new Set(articleUiTexts('pt').filter((text) => !own.has(text)));
    const ownBody = withoutRelatedCards(body);
    const pageTexts = [
      ...[...ownBody.matchAll(/aria-label="([^"]*)"/g)].map(([, label]) => decodeHtml(label)),
      ...ownBody.split(/<[^>]+>/).map((text) => decodeHtml(text).trim()),
    ];
    // O `type` da própria review, rótulo livre do conteúdo, aparece uma vez no cabeçalho.
    const typeAt = pageTexts.indexOf(review.type);
    if (typeAt >= 0) pageTexts.splice(typeAt, 1);
    assert.deepEqual([...new Set(pageTexts.filter((text) => portuguese.has(text)))], [], `${pagePath}: interface do artigo em português`);
  }

  // A trilha vai da home do idioma à lista de artigos, à subpágina da loja em PT (quando existe) e ao artigo,
  // e o JSON-LD repete a da página. Ela é procurada antes da gaveta, cujo sumário também é uma <nav><ol>.
  const reviewHub = locale === 'pt' ? { label: 'Guias & Análises', href: '/reviews' } : getInternationalReviewHub(locale);
  const crumbs = visibleTrailOf(body.slice(0, dialogStart), pagePath);
  assert.deepEqual(
    crumbs,
    [
      { name: getShellCopy(locale).homeLabel, href: getShellHomeHref(locale) },
      { name: reviewHub.label, href: reviewHub.href },
      ...(storeBlock?.articlesHref ? [{ name: storeBlock.brand, href: storeBlock.articlesHref }] : []),
      { name: review.title, href: pagePath },
    ].map(({ name, href }) => ({ name, url: new URL(href, SITE_URL).href })),
    `${pagePath}: a trilha visível não bate com o esperado`
  );
  assert.deepEqual(
    schemaTrailOf(jsonLdOf(html).find((schema) => schema['@type'] === 'BreadcrumbList')),
    crumbs,
    `${pagePath}: trilha do JSON-LD diferente da trilha na página`
  );
  // O leitor de tela anuncia a trilha e a nota editorial no idioma do artigo; a trilha tem o nome
  // que as páginas de loja usam.
  assert.equal(
    trailLabelOf(body.slice(0, dialogStart)),
    getArticleCopy(locale).breadcrumbLabel,
    `${pagePath}: nome da trilha para o leitor de tela fora do idioma do artigo`
  );
  // Recorte do topo: em todo artigo de loja ativa (o mesmo bloco que o template recebe), uma vez; sem loja, nenhum. No de
  // várias lojas, o id vai nas linhas do topo, também uma vez.
  const cutoutCount = body.match(/\sid="cupom-artigo"/g)?.length ?? 0;
  assert.equal(cutoutCount, storeBlock || multiBlocks.length > 0 ? 1 : 0, `${pagePath}: ${cutoutCount} recortes do topo (loja: ${storeBlock?.slug ?? 'nenhuma'})`);
  if (storeBlock) {
    assert.deepEqual(cutoutProblems(sectionIn(body, 'cupom-artigo') ?? '', locale, storeBlock), [], `${pagePath}: recorte do topo`);
    cutoutArticles++;
    const storeLinks = cutoutStoreLinkProblems(body);
    assert.deepEqual(storeLinks.problems, [], `${pagePath}: link da loja nos recortes`);
    cutoutStoreLinks += storeLinks.links;
    assert.deepEqual(drawerStoreLinkProblems(dialog), [], `${pagePath}: link da loja na gaveta do celular`);
  }
  // No artigo de várias lojas, a faixa vai na linha de cada loja com prazo.
  const ownLimitedCodes = storeBlock?.limitedCodes ?? multiBlocks.flatMap((block) => block.limitedCodes ?? []);
  assert.deepEqual(
    multiBlocks.length > 0
      ? multiLimitedCodeProblems(body, html, multiBlocks, ALL_LIMITED_CODES)
      : limitedCodeLineProblems(body, html, ownLimitedCodes, ALL_LIMITED_CODES),
    [],
    `${pagePath}: faixa do código com prazo`
  );
  if (ownLimitedCodes.length > 0) limitedCodeArticles++;
  // O aviso de temporada vai no recorte do topo e no do fim; a lateral, o dock e as linhas do artigo de várias lojas não o levam.
  const noticeCutouts = storeBlock?.codeNotice
    ? [...body.matchAll(/<section\b[^>]*\sdata-recorte="(?:top|end)"/g)].map((match) => elementAt(body, match.index))
    : [];
  assert.deepEqual(codeSeasonNoticeProblems(body, noticeCutouts, storeBlock?.codeNotice), [], `${pagePath}: aviso de temporada`);
  if (storeBlock?.codeNotice) {
    assert.equal(noticeCutouts.length, 2, `${pagePath}: ${noticeCutouts.length} recortes para o aviso de temporada em vez de 2 (topo e fim)`);
    codeNoticeCutouts += noticeCutouts.length;
  }
  const codeBlocks = storeBlock ? [storeBlock] : multiBlocks;
  const citesStoreCode = codeBlocks.some(({ code }) => code && bodyCitesCode(review, code));
  assert.deepEqual(inlineCopyProblems(body, locale, codeBlocks, (code) => bodyCitesCode(review, code)), [], `${pagePath}: código copiável no texto`);
  if (citesStoreCode) inlineCopyArticles++;
  // O fim do artigo, contra os dados que o montam. O bloco verde "Interessou?" e os botões de loja do veredito
  // em texto saíram: nem o texto nem as medições deles ficam na página (o payload do React leva o placement).
  assert.ok(!/review_final_cta|review_verdict/.test(html), `${pagePath}: medição do bloco verde ou do veredito em texto`);
  assert.ok(!shownTextsOf(body).includes('Interessou?'), `${pagePath}: bloco verde "Interessou?"`);
  const endKind = inferReviewKind(review);
  const pros = endKind === 'produto' ? review.pros?.length ?? 0 : 0;
  const cons = endKind === 'produto' ? review.cons?.length ?? 0 : 0;
  const topVideoId = getYoutubeEmbedUrl(review.youtubeUrl) ? getYoutubeVideoId(review.youtubeUrl) : null;
  const galleryVideos = review.youtubeUrl && !topVideoId ? 1 : 0;
  const galleryItems = (review.gallery ?? []).filter((item) => item.image || (item as { url?: string }).url).length + galleryVideos;
  // O cta do artigo com a marcação de patrocínio que o template dá a ele (ReviewNotebookTemplate).
  const hasCommercialRelationship = Boolean(getReviewStoreSlugs(review).length > 0 || (review.coupon && review.editorialNote));
  const affiliateCta =
    !storeBlock && review.cta?.url && review.cta.label
      ? { url: review.cta.url, label: review.cta.label, text: review.cta.text, sponsored: review.cta.sponsored ?? hasCommercialRelationship }
      : null;
  const relatedReviews = pickRelatedReviews(review, publishedReviews);
  // Mesma loja primeiro; logo depois, os do relatedArticles na ordem do JSON (o articleEndProblems confere o HTML nesta ordem).
  const relatedOrder = relatedOrderProblem(review, relatedReviews);
  assert.equal(relatedOrder, null, `${pagePath}: ${relatedOrder}`);
  const related = relatedReviews.map(getReviewCanonicalPathname);
  const hasBrunoBox = Boolean(review.authors?.some((author) => author.slug === 'bruno-luiz'));
  assert.equal(
    hasBrunoBox,
    getSingleStoreSlug(review) === 'hostinger' || BRUNO_OUTSIDE_HOSTINGER.has(review.translationKey ?? review.slug),
    `${pagePath}: assinatura do Bruno fora da regra (Hostinger e BRUNO_OUTSIDE_HOSTINGER)`
  );
  assert.deepEqual(
    articleEndProblems(body, {
      locale,
      storeBlock,
      storeBlocks: multiBlocks,
      affiliateCta,
      galleryItems,
      galleryVideos,
      topVideoId,
      verdict: endKind === 'produto' && (Boolean(review.verdict?.stars) || typeof review.rating === 'number' || pros + cons > 0),
      pros,
      cons,
      authorHref: locale === 'pt' ? '/sobre' : getShellHomeHref(locale),
      brunoBox: hasBrunoBox ? { link: getArticleCopy(locale).brunoBoxLink } : null,
      related,
      relatedAllHref: storeBlock?.articlesHref ?? reviewHub.href,
    }),
    [],
    `${pagePath}: fim do artigo`
  );
  if (storeBlock) endStoreBlocks++;
  else if (affiliateCta) endAffiliateBlocks++;
  else endWithoutStore++;
  if (galleryItems && !galleryVideos) endPhotoGalleries++;
  if (storeBlock?.articlesHref) endStoreArticleLinks++;
  if (storeBlock?.rules.length) endStoreRules++;
  if (galleryItems) endGalleries++;
  if (topVideoId) endTopVideos++;
  if (pros + cons) endProsCons++;
  if (related.length === 6) endFullRelated++;
  if (hasBrunoBox) endBrunoBoxes++;
  // O id de cada seção sai do título (generateSectionIds, indexado pelo título): dois títulos iguais dão
  // o mesmo id às duas seções, e o sumário e a nota ancorada nelas se confundem.
  const headings = (review.contentSections ?? []).map((section) => section.heading).filter(Boolean);
  assert.equal(new Set(headings).size, headings.length, `${pagePath}: seções com o mesmo título`);
  // Cada nota da review aparece uma vez, com o título do idioma, e nenhuma outra; com rótulos repetidos,
  // uma nota em dobro esconderia outra faltando. O Review legado de data.ts não declara as notas, que vêm
  // no índice.
  const noteTitle = getArticleCopy(locale).editorialNoteTitle;
  const notes = (review as { notes?: EditorialNoteData[] }).notes ?? [];
  const noteLabels = notes.map((note) => `${noteTitle}: ${note.label}`);
  assert.equal(new Set(noteLabels).size, noteLabels.length, `${pagePath}: notas editoriais com o mesmo rótulo`);
  assert.deepEqual(
    editorialNoteLabelsIn(body).sort(),
    [...noteLabels].sort(),
    `${pagePath}: nota editorial fora do idioma do artigo, faltando ou repetida`
  );
  // A nota ancorada numa seção do corpo sai dentro da <section> dela, e não no topo. As seções do corpo
  // são as do template (getBodySections); a nota ancorada em outra parte (veredito, passo do guia) sai no topo.
  const bodySectionIds = new Set(getBodySections(review.contentSections ?? [], inferReviewKind(review)).map(({ id }) => id));
  for (const [index, note] of notes.entries()) {
    if (!note.anchor || !bodySectionIds.has(note.anchor)) continue;
    const section = sectionIn(body, note.anchor);
    assert.ok(section, `${pagePath}: a seção ${note.anchor} da nota "${note.label}" não está na página`);
    assert.ok(
      editorialNoteLabelsIn(section).includes(noteLabels[index]),
      `${pagePath}: nota "${note.label}" fora da seção ${note.anchor}`
    );
  }
  if (notes.length) notedArticles++;

  // O FAQPage repete, na mesma ordem, as perguntas e as respostas do acordeão de todas as seções de FAQ:
  // o título (isFaqHeading) e o item (getFaqItems) saem de src/lib/faq.ts para os dois. Quando o acordeão
  // tinha uma lista própria, sem os títulos em francês, alemão e italiano, essas perguntas saíam como lista
  // comum. Nos guias, a seção de FAQ pode ser um passo. A resposta vai em trechos (faqAnswerPartsOf): o
  // link do texto chegava ao schema em markdown cru.
  const sectionIds = generateSectionIds(review.contentSections ?? []);
  const visibleFaq = (review.contentSections ?? [])
    .filter(({ heading }) => isFaqHeading(heading))
    .flatMap(({ heading }) => {
      const id = sectionIds.get(heading);
      const section = id && sectionIn(body, id);
      assert.ok(section, `${pagePath}: a seção de FAQ "${heading}" não está na página`);
      return [...section.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(([, question, answer]) => ({
        question: textOf(question.replace(/<span\b[^>]*>\+<\/span>$/, '')),
        answer: faqAnswerPartsOf(answer, url),
      }));
    });
  const faqPage = jsonLdOf(html).find((schema) => schema['@type'] === 'FAQPage');
  assert.deepEqual(
    faqPage?.mainEntity.map(({ name, acceptedAnswer }: { name: string; acceptedAnswer: { text: string } }) => ({
      question: name,
      answer: faqAnswerPartsOf(acceptedAnswer.text),
    })) ?? [],
    visibleFaq,
    `${pagePath}: FAQPage diferente das perguntas e respostas do acordeão`
  );
  if (visibleFaq.length) faqArticles++;

  // O card de estilo (ArticleStyling): um por seção com `styling`, no modelo dela, com os rótulos do idioma, o texto de
  // todas as peças no HTML (o das abas fechadas também) e cada link da loja com sponsored.
  const stylingSections = (review.contentSections ?? []).flatMap((section) => (section.styling ? [section.styling] : []));
  const stylingCards = [...body.matchAll(/<div\b[^>]*\sdata-article="styling"/g)].map(({ index }) => elementAt(body, index));
  assert.equal(stylingCards.length, stylingSections.length, `${pagePath}: ${stylingCards.length} cards de estilo para ${stylingSections.length} seções com styling`);
  stylingSections.forEach((styling, index) => {
    const card = stylingCards[index];
    assert.match(card, new RegExp(`^<div\\b[^>]*\\sdata-layout="${styling.layout ?? 'tabs'}"`), `${pagePath}: card de estilo ${index + 1} fora do modelo`);
    const text = textOf(card);
    const copy = getStylingCopy(locale);
    const urls = styling.items.flatMap((item) => [item.url, ...(item.pairsWith ?? []).map((pair) => pair.url)]).filter(Boolean);
    for (const item of styling.items) {
      const parts = [
        item.piece,
        item.howTo,
        item.occasion,
        ...(item.pairsWith ?? []).flatMap((pair) => [pair.label, pair.note]),
        ...(item.variants ?? []).flatMap((variant) => [variant.color, variant.avoid]),
      ];
      for (const part of parts) if (part) assert.ok(text.includes(part), `${pagePath}: card de estilo sem "${part}"`);
      if (item.howTo) assert.ok(text.includes(copy.howTo), `${pagePath}: card de estilo sem o rótulo "${copy.howTo}"`);
      if (item.occasion) assert.ok(text.includes(copy.occasion), `${pagePath}: card de estilo sem o rótulo "${copy.occasion}"`);
    }
    const links = card.match(/<a\b[^>]*>/g) ?? [];
    assert.equal(links.length, urls.length, `${pagePath}: card de estilo com ${links.length} links para ${urls.length} endereços`);
    for (const link of links) assert.match(link, /\srel="sponsored noopener noreferrer"/, `${pagePath}: link do card de estilo sem sponsored`);
  });

  // Os 4 blocos interativos do caderno (metrics, table-filters, checklist, simulator): contagem exata no HTML, rótulos do idioma e 100% do conteúdo no SSR.
  const nbCopy = getNotebookCopy(locale);
  const metricsSections = (review.contentSections ?? []).flatMap((section) => (section.metrics ? [section.metrics] : []));
  const metricsCards = [...body.matchAll(/<section\b[^>]*\sdata-article="metrics"/g)].map(({ index }) => elementAt(body, index));
  assert.equal(metricsCards.length, metricsSections.length, `${pagePath}: ${metricsCards.length} blocos metrics para ${metricsSections.length} seções`);
  metricsSections.forEach((metrics, index) => {
    const text = textOf(metricsCards[index]);
    for (const item of metrics.items) {
      assert.ok(text.includes(item.label) && text.includes(item.value), `${pagePath}: metrics ${index + 1} sem "${item.label}" ou "${item.value}"`);
    }
  });

  const filterTables = (review.contentSections ?? []).flatMap((section) =>
    section.comparisonTable?.filters?.length ? [section.comparisonTable] : []
  );
  const filterBars = [...body.matchAll(/<div\b[^>]*\sdata-article="table-filters"/g)].map(({ index }) => elementAt(body, index));
  assert.equal(filterBars.length, filterTables.length, `${pagePath}: ${filterBars.length} barras de filtro para ${filterTables.length} tabelas com filtro`);
  filterTables.forEach((table, index) => {
    const barText = textOf(filterBars[index]);
    assert.ok(barText.includes(nbCopy.tableFilterAll), `${pagePath}: filtro de tabela ${index + 1} sem "${nbCopy.tableFilterAll}"`);
    for (const filter of table.filters ?? []) {
      assert.ok(barText.includes(filter.label), `${pagePath}: filtro de tabela ${index + 1} sem "${filter.label}"`);
    }
  });

  const checklistSections = (review.contentSections ?? []).flatMap((section) => (section.checklist ? [section.checklist] : []));
  const checklistBoxes = [...body.matchAll(/<section\b[^>]*\sdata-article="checklist"/g)].map(({ index }) => elementAt(body, index));
  assert.equal(checklistBoxes.length, checklistSections.length, `${pagePath}: ${checklistBoxes.length} checklists para ${checklistSections.length} seções`);
  checklistSections.forEach((checklist, index) => {
    const boxHtml = checklistBoxes[index];
    assert.ok(!/<button\b[^>]*>(?:(?!<\/button>)[\s\S])*<button\b/.test(boxHtml), `${pagePath}: checklist ${index + 1} com <button> aninhado`);
    assert.ok(textOf(boxHtml).includes(checklist.title || nbCopy.checklistTitle), `${pagePath}: checklist ${index + 1} sem o título`);
  });

  const simulatorSections = (review.contentSections ?? []).flatMap((section) => (section.simulator ? [section.simulator] : []));
  const simulatorBoxes = [...body.matchAll(/<section\b[^>]*\sdata-article="simulator"/g)].map(({ index }) => elementAt(body, index));
  assert.equal(simulatorBoxes.length, simulatorSections.length, `${pagePath}: ${simulatorBoxes.length} simuladores para ${simulatorSections.length} seções`);
  simulatorSections.forEach((simulator, index) => {
    const boxText = textOf(simulatorBoxes[index]);
    assert.ok(boxText.includes(simulator.title || nbCopy.simulatorTitle), `${pagePath}: simulador ${index + 1} sem o título`);
    for (const sc of simulator.scenarios) {
      assert.ok(boxText.includes(sc.label), `${pagePath}: simulador ${index + 1} sem o cenário "${sc.label}"`);
    }
  });

  // O quadro "Leve se / Passe se" (ArticleDecision): só no artigo com `decision`, uma vez, com os títulos do idioma e todas
  // as frases, logo antes do FAQ (sem FAQ, depois da última seção do corpo) e fora de todo JSON-LD.
  const decisionBoxes = [...body.matchAll(/<section\b[^>]*\sdata-article="decisao"/g)].map(({ index }) => ({ index, html: elementAt(body, index) }));
  assert.equal(decisionBoxes.length, review.decision ? 1 : 0, `${pagePath}: ${decisionBoxes.length} quadros de decisão`);
  if (review.decision) {
    const [box] = decisionBoxes;
    const boxText = textOf(box.html);
    const articleCopy = getArticleCopy(locale);
    assert.match(box.html, new RegExp(`^<section\\b[^>]*\\saria-label="${escapeHtml(articleCopy.decisionLabel)}"`), `${pagePath}: quadro de decisão sem o nome do idioma`);
    for (const part of [articleCopy.decisionTakeIf, articleCopy.decisionSkipIf, ...review.decision.takeIf, ...review.decision.skipIf]) {
      assert.ok(boxText.includes(part), `${pagePath}: quadro de decisão sem "${part}"`);
    }
    const decisionBodySections = getBodySections(review.contentSections ?? [], inferReviewKind(review));
    const decisionFaqIndex = decisionBodySections.findIndex(({ heading }) => isFaqHeading(heading));
    const sectionStart = (id: string) => body.search(new RegExp(`<section\\b[^>]*\\sid="${id}"`));
    const previous = decisionBodySections[decisionFaqIndex >= 0 ? decisionFaqIndex - 1 : decisionBodySections.length - 1];
    if (previous) assert.ok(sectionStart(previous.id) < box.index, `${pagePath}: quadro de decisão antes da seção ${previous.id}`);
    if (decisionFaqIndex >= 0) {
      assert.ok(box.index < sectionStart(decisionBodySections[decisionFaqIndex].id), `${pagePath}: quadro de decisão depois do FAQ`);
    }
    const schemas = JSON.stringify(jsonLdOf(html));
    for (const part of [...review.decision.takeIf, ...review.decision.skipIf]) {
      assert.ok(!schemas.includes(part), `${pagePath}: frase do quadro de decisão no JSON-LD: "${part}"`);
    }
    decisionArticles++;
  }

  // Os botões dos links de seção: patrocinado em laranja, o resto em branco.
  const bodySectionHeadings = new Set(getBodySections(review.contentSections ?? [], inferReviewKind(review)).map(({ heading }) => heading));
  const sectionLinks = sectionLinkProblems(
    body,
    (review.contentSections ?? [])
      .filter((section) => bodySectionHeadings.has(section.heading ?? ''))
      .flatMap((section) => section.links ?? [])
      .filter((link) => link.sponsored && /^https?:/.test(link.href))
      .map((link) => link.href)
  );
  assert.deepEqual(sectionLinks.problems, [], `${pagePath}: botões dos links de seção`);
  sectionSponsoredDestinations += sectionLinks.sponsored;

  // As fotos com link de produto (`href` da imagem da seção): cada uma vira um link sponsored com o nome "Ver na
  // <loja>: <alt>" do idioma, e o "Ampliar" segue como botão logo depois do link, fora dele.
  const photoLinks = (review.contentSections ?? []).flatMap((section) =>
    [...(typeof section.image === 'object' && section.image ? [section.image] : []), ...(section.images ?? [])].flatMap((image) => (image.href ? [image] : []))
  );
  // No artigo de várias lojas, o nome do link vem do `store` de cada foto, e a foto de loja pausada fica sem o link
  // (withoutPausedHref). O mesmo endereço pode seguir nas tabelas, sem aria-label: a conferência é a do link da foto.
  const activeStores = new Set(multiBlocks.map(({ slug }) => slug));
  for (const { href, store } of photoLinks) {
    const hrefPattern = escapeHtml(href).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (isMultiStoreReview(review) && !(store && activeStores.has(store))) {
      assert.doesNotMatch(body, new RegExp(`<a\\b[^>]*\\shref="${hrefPattern}"[^>]*\\saria-label=`), `${pagePath}: foto da loja pausada ${store ?? '(sem store)'} com o link ${href}`);
      continue;
    }
    // No artigo de várias lojas, a loja da foto é a do bloco dela (a de couponsData.ts ou o afiliado sem página).
    const storeSlug = store ?? getSingleStoreSlug(review);
    const photoStore = multiBlocks.find(({ slug }) => slug === storeSlug) ?? (storeSlug ? getCouponBySlug(storeSlug) : undefined);
    const viewLabel = escapeHtml(getGalleryCopy(locale).viewProduct(photoStore ? { slug: photoStore.slug, brand: photoStore.brand } : undefined));
    const start = body.search(new RegExp(`<a\\b[^>]*\\shref="${hrefPattern}"[^>]*\\saria-label="${viewLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    assert.ok(start >= 0, `${pagePath}: foto sem o link de produto ${href} com o nome "${viewLabel}…"`);
    const link = elementAt(body, start);
    assert.match(link, /^<a\b[^>]*\srel="sponsored noopener noreferrer"/, `${pagePath}: link da foto ${href} sem sponsored`);
    assert.doesNotMatch(link, /<button\b/, `${pagePath}: botão dentro do link da foto ${href}`);
    assert.match(body.slice(start + link.length), /^<button\b/, `${pagePath}: foto ${href} sem o botão Ampliar logo depois do link`);
  }

  // Os banners de campanha da loja (storeBanners.ts): o `top` logo depois da 1ª seção do corpo, o `mid` logo antes
  // do FAQ (sem FAQ, da última) e o `end` logo depois da última seção (ou do quadro de decisão que vem nela), com o link da campanha, rel sponsored e os textos do idioma; nenhum em outra loja.
  // O que leva ao nosso artigo da campanha tem link interno, sem sponsored, e não sai no próprio artigo. Campanha que
  // ainda não começou não vem no HTML.
  const bannerStore = getSingleStoreSlug(review) ? getCouponBySlug(getSingleStoreSlug(review)!) : undefined;
  // Da fila de cada lugar, só a campanha no ar na hora do build sai no HTML; as outras ficam para o navegador mostrar no
  // prazo delas.
  const bannerNow = builtTime;
  const banners = Object.fromEntries(
    Object.entries(bannerStore ? getArticleStoreBanners(bannerStore.slug, review.slug, locale, bannerNow) : {})
      .map(([slot, queue]) => [slot, queue.find((banner) => isStoreBannerLive(banner, bannerNow))])
      .filter(([, banner]) => banner)
  ) as Partial<Record<StoreBannerSlot, StoreBanner>>;
  const articleSections = getBodySections(review.contentSections ?? [], inferReviewKind(review));
  const bannerPlaces = placeStoreBanners(
    articleSections.map(({ id }) => id),
    articleSections.findIndex(({ heading }) => isFaqHeading(heading)),
  );
  const bannerTags = [...body.matchAll(/<aside\b[^>]*\bdata-promo-banner="(top|mid|end)"[^>]*>/g)];
  assert.deepEqual(
    bannerTags.map(([, slot]) => slot),
    (['top', 'mid', 'end'] as const).filter((slot) => banners[slot] && bannerPlaces[slot]),
    `${pagePath}: banners de campanha fora do esperado`
  );
  for (const match of bannerTags) {
    const slot = match[1] as StoreBannerSlot;
    const banner = banners[slot]!;
    const aside = elementAt(body, match.index);
    const sectionTag = [...body.matchAll(/<section\b([^>]*)>/g)].find(([, attributes]) => attributes.includes(` id="${bannerPlaces[slot]}"`));
    assert.ok(sectionTag, `${pagePath}: a seção do banner ${slot} não está na página`);
    const sectionEnd = sectionTag.index + elementAt(body, sectionTag.index).length;
    if (slot === 'top') assert.equal(match.index, sectionEnd, `${pagePath}: banner top fora do fim da 1ª seção`);
    else if (slot === 'end') {
      // Sem FAQ, o quadro de decisão fica depois da última seção, e o banner do fim vem logo abaixo dele.
      const afterSection = body.slice(sectionEnd);
      const expected = /^<section\b[^>]*\sdata-article="decisao"/.test(afterSection) ? sectionEnd + elementAt(body, sectionEnd).length : sectionEnd;
      assert.equal(match.index, expected, `${pagePath}: banner end fora do fim da seção ${bannerPlaces[slot]}`);
    } else assert.equal(match.index + aside.length, sectionTag.index, `${pagePath}: banner mid fora do começo da seção ${bannerPlaces[slot]}`);
    const link = aside.match(/<a\b[^>]*>/)?.[0] ?? '';
    assert.ok(link.includes(` href="${escapeHtml(banner.href)}"`), `${pagePath}: banner ${slot} sem o link da campanha`);
    if (isArticleBannerHref(banner.href)) assert.doesNotMatch(link, /\bsponsored\b/, `${pagePath}: banner ${slot} do artigo com sponsored`);
    else assert.match(link, /\srel="[^"]*\bsponsored\b/, `${pagePath}: banner ${slot} sem rel="sponsored"`);
    const text = textOf(aside);
    const { headline, text: bannerText, action } = banner.copy[locale]!;
    for (const part of [getArticleCopy(locale).adLabel, headline, bannerText, action]) {
      assert.ok(text.includes(part), `${pagePath}: banner ${slot} sem "${part}"`);
    }
  }
  if (bannerTags.length) bannerArticles++;

  // Discover: o robots libera a imagem grande e o schema do artigo sempre diz quando foi modificado.
  assertDiscoverHead(pagePath, headOf(html));
  assertArticleSchema(pagePath, html, typeof (review.rating ?? review.verdict?.stars) === 'number');
  assert.ok(headOf(html).includes('<meta property="article:modified_time"'), `${pagePath}: <head> sem article:modified_time`);
  discoverArticles++;

  // O <head> de um artigo de família: canonical da própria página e hreflang dos 10 idiomas, com x-default no inglês.
  if (review.translationKey) {
    const family = familyPaths.get(review.translationKey) ?? {};
    assert.deepEqual(LOCALE_KEYS.filter((key) => !family[key]), [], `${pagePath}: família ${review.translationKey} sem todos os idiomas`);
    const alternates = [
      ...LOCALE_KEYS.map((key) => `${LOCALES[key].hreflang} ${SITE_URL}${family[key]}`),
      `x-default ${SITE_URL}${family.en}`,
    ].sort();
    assertLocalizedHead(pagePath, headOf(html), alternates, LOCALES[locale].openGraphLocale);
    familyHeads++;
  }

  // Artigo de loja ativa: a lateral traz o recorte compacto (o mesmo do topo, sem o id dele), com o código, o tipo
  // e a frase de depois de copiar no idioma do artigo. Sem loja, o código e o cta, com as frases da lateral.
  const sidebarCutouts = [...sidebar.matchAll(/<section\b[^>]*\sdata-recorte="sidebar"/g)].map((match) => elementAt(sidebar, match.index));
  assert.equal(sidebarCutouts.length, storeBlock ? 1 : 0, `${pagePath}: ${sidebarCutouts.length} recortes na lateral (loja: ${storeBlock?.slug ?? 'nenhuma'})`);
  assert.ok(!sidebar.includes('id="cupom-artigo"'), `${pagePath}: a lateral leva o id do recorte do topo`);
  const store = getSingleStoreSlug(review) ? getCouponBySlug(getSingleStoreSlug(review)!) : undefined;
  const codeKind = getStoreCodeKind(store, review.coupon);
  const hints = getCodeHints(copy, codeKind, store);
  let code: string | undefined;
  if (storeBlock) {
    assert.deepEqual(cutoutProblems(sidebarCutouts[0], locale, storeBlock), [], `${pagePath}: recorte da lateral`);
    const codeHtml = sidebarCutouts[0].match(/<code\b[^>]*>([\s\S]*?)<\/code>/)?.[1];
    code = codeHtml ? textOf(codeHtml) : undefined;
    sidebarCutoutArticles++;
  } else {
    code = sidebar.match(/data-copied="false"[^>]*>([^<]+)</)?.[1];
  }
  assert.equal(code, review.coupon, `${pagePath}: código da sidebar diferente do da review`);
  const expectedTexts = [
    copy.sectionsNav,
    copy.tocTitle,
    ...(code && !(storeBlock && isCopyAndGo(storeBlock)) ? [getCouponCopyLabels(locale).copyCoupon(code)] : []),
    ...(code && !storeBlock ? [hints.copy, hints.copied] : []),
    ...(codeKind === 'referral' ? [getCodeTitle(copy, codeKind, store?.brand)] : []),
  ];
  assert.deepEqual(expectedTexts.filter((text) => !shownTexts.includes(text)), [], `${pagePath}: sidebar sem os textos do idioma`);
  const foreign = foreignSidebarText(locale);
  assert.deepEqual(shownTexts.filter((text) => foreign.has(text)), [], `${pagePath}: sidebar com texto de outro idioma`);
  // A gaveta do celular dá ao código o mesmo tipo.
  if (code) {
    const drawerTitle = getCodeTitle(copy, codeKind, store?.brand);
    assert.ok(
      dialog.split(/<[^>]+>/).some((text) => decodeHtml(text).trim() === drawerTitle),
      `${pagePath}: gaveta sem o título "${drawerTitle}" no card do código`
    );
  }
}
// O artigo fora do sitemap (hideFromListings) também é gerado e leva a faixa do código com prazo do mesmo jeito.
const sitemapArticlePaths = new Set(articleUrls.map((url) => new URL(url).pathname));
for (const review of publishedReviews) {
  const pagePath = getReviewCanonicalPathname(review);
  if (sitemapArticlePaths.has(pagePath)) continue;
  const file = builtFile(new URL(pagePath, SITE_URL).href);
  assert.ok(file, `${pagePath}: artigo publicado fora do sitemap sem página no build`);
  const html = read(file);
  const locale = LOCALE_KEYS.find((key) => key === pagePath.split('/')[1]) ?? 'pt';
  const own = getArticleStoreBlock(review, locale, fs.statSync(file).mtimeMs)?.limitedCodes ?? [];
  assert.deepEqual(limitedCodeLineProblems(bodyOf(html), html, own, ALL_LIMITED_CODES), [], `${pagePath}: faixa do código com prazo (fora do sitemap)`);
  if (own.length > 0) limitedCodeArticles++;
}
// O <title> de todo artigo publicado, no sitemap ou fora dele, é o da regra: o título de busca, com o nome do site só
// quando o conjunto cabe em 590 px (src/lib/reviewDocumentTitle.ts).
let titlesWithBrand = 0;
for (const review of publishedReviews) {
  const pagePath = getReviewCanonicalPathname(review);
  const file = builtFile(new URL(pagePath, SITE_URL).href);
  assert.ok(file, `${pagePath}: artigo publicado sem página no build`);
  const shown = decodeHtml(headOf(read(file)).match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const seoTitle = getReviewSeoTitle(review);
  const expected = getReviewDocumentTitle(seoTitle, resolveReviewLocale(review.locale));
  assert.equal(shown, expected, `${pagePath}: <title> fora da regra do nome do site`);
  if (expected !== seoTitle) titlesWithBrand++;
}
assert.ok(titlesWithBrand > 0, 'nenhum artigo com o nome do site no <title>: a conferência passaria à toa');
// Sem nenhum artigo com nota, a conferência da nota editorial passaria à toa.
assert.ok(notedArticles > 0, 'nenhum artigo com nota editorial');
assert.ok(faqArticles > 0, 'nenhum artigo com FAQ');
assert.ok(cutoutArticles > 0, 'nenhum artigo com o recorte do topo');
assert.ok(dockStoreLinks > 0, 'nenhum artigo sem código com o link da loja no dock');
assert.ok(dockCopyAndGoLinks > 0, 'nenhum artigo com o "copiar e ir" no dock');
assert.ok(codeHighlightArticles > 0, 'nenhum artigo com o código destacado (marca-codigo) no corpo');
assert.ok(cutoutStoreLinks >= cutoutArticles * 3, `só ${cutoutStoreLinks} links da loja nos recortes de ${cutoutArticles} artigos`);
assert.equal(sidebarCutoutArticles, cutoutArticles, 'recorte da lateral e recorte do topo em artigos diferentes');
assert.ok(inlineCopyArticles > 0, 'nenhum artigo cita o código da loja no corpo');
// Cada ramo do fim do artigo conferido em algum artigo: com e sem loja, com a subpágina da loja e com regras,
// com galeria, com o vídeo do topo e com prós e contras. Todo idioma tem mais de 6 artigos: todos levam 6.
assert.equal(endStoreBlocks, cutoutArticles, 'bloco da loja e recorte do topo em artigos diferentes');
for (const [count, name] of [
  [endWithoutStore, 'sem loja e sem cta'],
  [endAffiliateBlocks, 'sem loja com o botão do cta'],
  [endPhotoGalleries, 'com galeria só de fotos'],
  [endStoreArticleLinks, 'com "Todos os N artigos"'],
  [endStoreRules, 'com as regras da loja'],
  [endGalleries, 'com galeria'],
  [endTopVideos, 'com o vídeo do topo'],
  [endProsCons, 'com prós e contras'],
  [endBrunoBoxes, 'com a caixa do Bruno'],
] as const) {
  assert.ok(count > 0, `nenhum artigo ${name} no fim do artigo`);
}
assert.equal(endFullRelated, articleUrls.length, 'artigo com menos de 6 relacionados');
assert.ok(sectionSponsoredDestinations > 0, 'nenhum destino patrocinado de seção conferido nos artigos');
console.log(`destinos patrocinados de seção conferidos, por página: ${sectionSponsoredDestinations}`);
console.log(
  `fim dos ${articleUrls.length} artigos: ${endStoreBlocks} com o bloco da loja (${endStoreRules} com regras, ${endStoreArticleLinks} com "Todos os N artigos"), ` +
    `${endAffiliateBlocks} sem loja com o botão do cta, ${endWithoutStore} sem loja e sem cta, ${endGalleries} com galeria (${endPhotoGalleries} só de fotos), ${endTopVideos} com o vídeo do topo fora da galeria, ${endProsCons} com prós e contras, ${endFullRelated} com 6 relacionados, ${endBrunoBoxes} com a caixa do Bruno`
);

// As receitas só existem em português; a trilha delas tem o mesmo nome da dos artigos.
const recipeUrls = sitemapUrls.filter((url) => /^\/receitas\/[^/]+$/.test(new URL(url).pathname));
assert.ok(recipeUrls.length > 0, 'sitemap.xml sem receitas');
for (const url of recipeUrls) {
  const pagePath = new URL(url).pathname;
  const file = builtFile(url);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  assert.equal(trailLabelOf(bodyOf(html)), getArticleCopy('pt').breadcrumbLabel, `${pagePath}: nome da trilha da receita`);
  assertCeciliaAuthorId(personNodesChecked.receita, pagePath, html);
}

// A home de cada idioma (/en, /ja…):
// - no <head>, canonical, hreflang das 10 homes com x-default em inglês, e o mesmo hreflang na raiz;
// - no <main>, o Person e o FAQPage, que repete as perguntas da página;
// - nenhum texto em português, nenhum link de loja (só as páginas das lojas no idioma) e nenhum código
//   chamado de cupom;
// - nada escondido pela rolagem no HTML;
// - o logo das páginas do idioma levando a ela, e a home no sitemap e no llms.txt.
const homeAlternates = Object.entries(getHomeLanguageLinks()).map(([hreflang, href]) => `${hreflang} ${href}`).sort();
// O selo da Hostinger no painel da Cecília, nas 10 homes: uma vez, com o nome acessível (é marca, não se traduz).
const assertPartnerBadge = (where: string, html: string) =>
  assert.equal(html.split('role="img" aria-label="Hostinger Partner"').length - 1, 1, `${where}: selo da Hostinger não aparece uma vez na home`);
{
  const rootHead = headOf(read(path.join(APP_DIR, 'index.html')));
  assert.deepEqual(
    [...rootHead.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map(([, hreflang, href]) => `${hreflang} ${href}`).sort(),
    homeAlternates,
    '/: hreflang das homes de cada idioma'
  );
}

// Os textos fixos do menu, do rodapé (com o link das preferências de cookies) e do seletor de um idioma.
// Ficam de fora o campo `locale`, que não é texto de tela, e o modelo do aria-label das redes (com
// `{social}`), que o rodapé monta uma vez por rede.
const shellTexts = (locale: Locale) => {
  const copy = getShellCopy(locale);
  return [
    ...fixedTexts({ ...copy, locale: undefined }).filter((text) => !text.includes('{')),
    ...socialMedias.map((social) => copy.followAria.replace('{social}', social.name)),
    getConsentCopy(locale).preferences,
  ];
};
// A categoria e o título do código de cada loja da home em português, e não só os da YesStyle e da SHEIN.
const { categories: PT_STORE_CATEGORIES, codeTitles: PT_CODE_TITLES } = getPtStoreTexts();
// Os textos do campo de busca do PT que o servidor traz no header (o campo do celular, inerte).
const PT_SEARCH_TEXTS = (({ placeholder, inputLabel, clearLabel }) => [placeholder, inputLabel, clearLabel])(getSearchCopy('pt'));
// Os textos do header que só existem em português: a lista Mais, as categorias, a busca e os Dicas.
function ptHeaderTexts() {
  const menu = getShellMenu('pt');
  const copy = getShellCopy('pt');
  return [
    ...PT_SEARCH_TEXTS,
    menu.moreLabel,
    menu.reviewsListLabel,
    menu.searchLabels?.open,
    menu.searchLabels?.close,
    menu.dicasLabels?.short,
    menu.dicasLabels?.long,
    menu.footerLabels?.partners,
    menu.mediaKitLabel,
    copy.openMenuLabel,
    copy.closeMenuLabel,
    ...menu.more.map((item) => item.label),
    ...menu.primary.flatMap((item) => (item.children ?? []).map((child) => child.label)),
  ].filter((text): text is string => Boolean(text));
}
// Todo texto fixo do site em português (menu, rodapé, seletor) mais os da home em português, para a home
// de cada idioma não deixar nenhum passar. O que o idioma escreve igual ao português sai por locale.
const PT_ONLY_TEXTS = [
  ...Object.values(CECILIA_PHOTO_COPY_PT),
  ...shellTexts('pt'),
  ...ptHeaderTexts(),
  'Da minha casa',
  'Mais sobre mim',
  'Entre no grupo de promoções',
  ...Object.values(PT_HOME_CHROME),
  ...PT_STORE_CATEGORIES,
  ...PT_CODE_TITLES.map(({ title }) => title),
];

for (const locale of LOCALE_HOME_LOCALES) {
  const pagePath = getLocaleHomePath(locale);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  const content = getLocaleHomeContent(locale, publishedReviews);
  assertLocalizedHead(pagePath, headOf(html), homeAlternates, LOCALES[locale].openGraphLocale);
  assertDiscoverHead(pagePath, headOf(html));
  // A imagem de compartilhamento é a foto da Cecília, no og:image, no cartão do X e no Person.
  assertShareImage(pagePath, headOf(html), { url: content.photoUrl, alt: content.panel.photo.alt });

  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const body = bodyOf(html);
  assertPartnerBadge(pagePath, body);
  assert.equal((body.match(/<h1\b/g) ?? []).length, 1, `${pagePath}: H1`);
  assert.ok(!html.includes('data-reveal'), `${pagePath}: data-reveal no HTML`);
  // O aviso de cookies só monta no navegador.
  assert.ok(!body.includes(`aria-label="${getConsentCopy(locale).regionLabel}"`), `${pagePath}: aviso de cookies no HTML`);

  const schemas = jsonLdOf(main);
  assert.deepEqual(schemas.map((schema) => schema['@type']), ['Person'], `${pagePath}: tipos do JSON-LD`);
  const person = schemas[0];
  assert.equal(person.name, CECILIA_FULL_NAME, `${pagePath}: Person sem o nome completo`);
  assert.equal(person['@id'], CECILIA_PERSON_ID, `${pagePath}: Person sem o @id da Cecília`);
  personNodesChecked.home.push(pagePath);
  assert.deepEqual(person.sameAs, content.sameAs, `${pagePath}: Person.sameAs diferente das redes da página`);
  assert.equal(person.image, content.photoUrl, `${pagePath}: Person.image diferente da foto do og:image`);

  // Link de loja na home: só o da loja da própria home (o link de afiliado, com sponsored), e os cartões das lojas
  // levam à página delas no idioma, dentro do <main>. O menu e o rodapé não levam a lojas.
  const hrefsIn = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => decodeHtml(href));
  const hrefOfTag = (tag: string) => decodeHtml(tag.match(/\shref="([^"]*)"/)?.[1] ?? '');
  const storeAnchors = [...body.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag).filter((tag) => isStoreLink(hrefOfTag(tag)));
  const storeUrls = content.stores.map((store) => store.storeUrl);
  for (const tag of storeAnchors) {
    assert.ok(storeUrls.includes(hrefOfTag(tag)), `${pagePath}: link de loja que não é o da própria home: ${hrefOfTag(tag)}`);
    assert.match(tag, /\brel="[^"]*sponsored/, `${pagePath}: link de loja sem sponsored: ${hrefOfTag(tag)}`);
  }
  assert.ok(storeAnchors.length >= content.stores.length, `${pagePath}: sem o link de cada loja da vitrine`);
  const mainHrefs = hrefsIn(main);
  const stores = getLocaleHomeStores(locale);
  for (const store of stores) assert.ok(mainHrefs.includes(store.href), `${pagePath}: sem ${store.href}`);

  const ownTexts = new Set([...fixedTexts(getLocaleHomeCopy(locale)), ...fixedTexts(getLocaleHomeCopy(locale).chrome), ...shellTexts(locale)]);
  const sameAsPortuguese = [
    ...PT_CODE_TITLES.filter(({ kind }) => LABEL_SAME_AS_PORTUGUESE.has(`${locale}:${kind}`)).map(({ title }) => title),
    ...getCategoriesSameAsPortuguese(locale),
  ];
  const ptTexts = new Set(PT_ONLY_TEXTS.filter((text) => !ownTexts.has(text) && !sameAsPortuguese.includes(text)));
  const shownTexts = [
    ...[...body.matchAll(/>([^<>]+)</g)].map(([, text]) => decodeHtml(text).trim()),
    ...[...body.matchAll(/\s(?:alt|aria-label)="([^"]*)"/g)].map(([, text]) => decodeHtml(text).trim()),
  ].filter(Boolean);
  // Sem este controle, um extrator que devolvesse a lista vazia faria a conferência de português passar à toa.
  assert.ok(shownTexts.includes(getLocaleHomeCopy(locale).chrome.latestTitle), `${pagePath}: o texto extraído da página sem o título das lojas`);
  assert.deepEqual([...new Set(shownTexts.filter((text) => ptTexts.has(text)))], [], `${pagePath}: texto em português`);
  // Só o código que não é cupom (o de recompensa e o de indicação); o SONAR20 da Hostinger é cupom de verdade.
  const codeAsCoupon = codeAsCouponRegExp(
    stores.flatMap((store) => (store.code && getStoreCodeKind(getCouponBySlug(store.slug), store.code) ? [store.code] : []))
  );
  if (codeAsCoupon) assert.doesNotMatch(shownTexts.join(' '), codeAsCoupon, `${pagePath}: código chamado de cupom`);

  // Na lista de artigos do idioma, o logo do cabeçalho e o do rodapé levam à home do idioma. O cabeçalho é
  // o primeiro <header> da página e o rodapé, o último <footer>.
  const hubFile = builtFile(`${SITE_URL}/${locale}/reviews`);
  assert.ok(hubFile, `/${locale}/reviews: página não gerada no build`);
  const hubBody = bodyOf(read(hubFile));
  const header = hubBody.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
  const footer = [...hubBody.matchAll(/<footer\b[\s\S]*?<\/footer>/g)].at(-1)?.[0] ?? '';
  assert.ok(header.includes(`href="${pagePath}"`), `/${locale}/reviews: logo do cabeçalho sem a home do idioma`);
  assert.ok(footer.includes(`href="${pagePath}"`), `/${locale}/reviews: logo do rodapé sem a home do idioma`);

  assert.ok(sitemapUrls.includes(`${SITE_URL}${pagePath}`), `sitemap.xml sem ${pagePath}`);
  assert.ok(llmsUrls.includes(`${SITE_URL}${pagePath}`), `llms.txt sem ${pagePath}`);
}

// O rodapé em colunas (o último <footer> da página): lê do mesmo menu do header, e fora do PT leva a lista de
// artigos, as lojas e o e-mail de contato, sem página em português.
const footerOf = (html: string) => [...bodyOf(html).matchAll(/<footer\b[^]*?<\/footer>/g)].at(-1)?.[0] ?? '';
const footerAnchors = (footer: string) =>
  [...footer.matchAll(/<a\b([^>]*)>/g)].flatMap(([, attrs]) => {
    const href = attrs.match(/\shref="([^"]*)"/)?.[1];
    return href === undefined ? [] : [{ href: decodeHtml(href), className: attrs.match(/class="([^"]*)"/)?.[1] ?? '' }];
  });

function footerProblems(footer: string, locale: Locale): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, message: string) => {
    if (!ok) problems.push(message);
  };
  const anchors = footerAnchors(footer);
  const hrefs = anchors.map((anchor) => anchor.href);
  const copy = getShellCopy(locale);
  const menu = getShellMenu(locale);
  check(hrefs.includes('/privacidade'), 'sem /privacidade');
  check(footer.includes(`>${getConsentCopy(locale).privacyLabel}<`) || locale === 'pt', 'Privacidade sem o rótulo do idioma');
  check(footer.includes(`>${copy.footerExploreLabel}<`), 'sem o título da coluna Explorar');
  check(hrefs.every((href) => !isStoreLink(href)), 'link de loja no rodapé');

  if (locale === 'pt') {
    check(footer.includes(`>${copy.footerHelpLabel}<`), 'sem o título Em Casa');
    check(menu.footerLabels !== null && footer.includes(`>${menu.footerLabels.partners}<`), 'sem o título Parceiros');
    for (const href of ['/reviews', '/cupons', '/receitas', '/videos', '/sobre', '/faqs', '/contato', brandLinks.mediaKit, brandLinks.dicas, brandLinks.damie]) {
      check(hrefs.includes(href), `sem o link ${href}`);
    }
    check(hrefs.filter((href) => href === '/contato').length === 1, '/contato não aparece uma vez só');
    check(anchors.find((anchor) => anchor.href === brandLinks.mediaKit)?.className.split(' ').includes('font-bold') ?? false, 'Media Kit sem font-bold');
    check(!footer.includes('mailto:'), 'e-mail no rodapé em português');
    return problems;
  }

  // Fora do PT, o rodapé tem Guias e Coupons, a coluna de ajuda com FAQ, contato (mailto) e o mídia kit em nova aba.
  for (const href of menu.primary.map((item) => item.href)) check(hrefs.includes(href), `sem o link ${href}`);
  check(menu.footerFaq !== null && hrefs.includes(menu.footerFaq.href) && footer.includes(`>${menu.footerFaq.label}<`), 'sem o FAQ');
  check(footer.includes(`>${copy.footerHelpLabel}<`), 'sem o título da coluna de ajuda');
  check(footer.includes(`href="${brandLinks.mediaKit}" target="_blank"`) && footer.includes(`>${menu.mediaKitLabel}<`), 'sem o mídia kit em nova aba');
  check(hrefs.includes('mailto:contato@emcasacomcecilia.com'), 'sem o mailto de contato');
  check(footer.includes(`>${copy.contactLabel}<`), 'sem o link de contato');
  for (const href of ['/sobre', '/faqs', '/contato', brandLinks.dicas, brandLinks.damie]) {
    check(!hrefs.includes(href), `link ${href} no rodapé de outro idioma`);
  }
  return problems;
}

{
  const ptFooter = footerOf(read(builtFile(`${SITE_URL}/`)!));
  assert.ok(ptFooter, '/: sem <footer>');
  assert.deepEqual(footerProblems(ptFooter, 'pt'), [], '/: rodapé');

  const enFile = builtFile(`${SITE_URL}/en/reviews`);
  assert.ok(enFile, '/en/reviews: página não gerada no build');
  const enFooter = footerOf(read(enFile));
  assert.ok(enFooter, '/en/reviews: sem <footer>');
  assert.deepEqual(footerProblems(enFooter, 'en'), [], '/en/reviews: rodapé');

  // Caso negativo: o conferidor pega /contato duas vezes e o Media Kit sem destaque.
  const twice = ptFooter.replace('</footer>', '<a href="/contato">Contato</a></footer>');
  assert.ok(footerProblems(twice, 'pt').some((problem) => problem.includes('/contato')), 'rodapé com /contato duas vezes passou');
  const plainKit = ptFooter.replaceAll('font-bold', 'font-normal');
  assert.ok(footerProblems(plainKit, 'pt').some((problem) => problem.includes('Media Kit')), 'Media Kit sem destaque passou');
}

// O Person da /sobre é a mesma Cecília das homes, e nenhum grupo de nós conferidos fica vazio: sem isto, um
// extrator que não achasse nada faria a conferência do @id passar à toa.
{
  const sobreFile = builtFile(`${SITE_URL}/sobre`);
  assert.ok(sobreFile, '/sobre: página não gerada no build');
  const sobrePerson = jsonLdOf(read(sobreFile)).find((schema) => schema['@type'] === 'Person');
  assert.ok(sobrePerson, '/sobre: sem o Person no JSON-LD');
  assert.equal(sobrePerson['@id'], CECILIA_PERSON_ID, '/sobre: Person sem o @id da Cecília');
  assert.equal(sobrePerson.url, `${SITE_URL}/sobre`, '/sobre: o @id aponta para a página, e o url dela mudou');
  personNodesChecked.sobre.push('/sobre');
  assert.equal(personNodesChecked.home.length, LOCALE_HOME_LOCALES.length, 'o @id da Cecília não foi conferido nas 9 homes de idioma');
  assert.ok(personNodesChecked.artigo.length > 0, 'nenhum autor de artigo conferido para o @id da Cecília');
  assert.ok(personNodesChecked.receita.length > 0, 'nenhum autor de receita conferido para o @id da Cecília');
}

// Toda página que cita o CECILIA010 segue a regra: as 10 da YesStyle, os artigos, /cupons e as lojas
// com o card da YesStyle em "Outros cupons". Cada bloco de texto conta sozinho, para o código não
// "encostar" no título da seção seguinte; tags inline não cortam o trecho, senão o destaque do
// código nos artigos (um <span>) separaria "cupom" do código.
const INLINE_TAGS = /<\/?(?:a|abbr|b|code|em|i|mark|small|span|strong|sub|sup|time|u)\b[^>]*>/g;
const COUPON_WORD = new RegExp(`(?:${COUPON_WORDS})`, 'iu');
const stringsOf = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(stringsOf) : [];
const builtPages = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? builtPages(full) : entry.name.endsWith('.html') ? [full] : [];
  });

// Os <article> sem outro <article> dentro, com o conteúdo até o </article> que os fecha.
function innermostArticles(body: string) {
  const articles: { attributes: string; inner: string }[] = [];
  const open: { attributes: string; start: number }[] = [];
  for (const match of body.matchAll(/<(\/?)article\b([^>]*)>/g)) {
    if (!match[1]) {
      open.push({ attributes: match[2], start: match.index + match[0].length });
      continue;
    }
    const article = open.pop();
    const inner = article ? body.slice(article.start, match.index) : '';
    if (article && !inner.includes('<article')) articles.push({ attributes: article.attributes, inner });
  }
  return articles;
}

let rewardCodePages = 0;
for (const file of builtPages(APP_DIR)) {
  const html = read(file);
  if (!html.includes(rewardCode)) continue;
  rewardCodePages++;
  const pagePath = `/${path.relative(APP_DIR, file).replace(/\\/g, '/').replace(/\.html$/, '').replace(/^index$/, '')}`;
  const head = headOf(html);
  const body = bodyOf(html);
  const texts = [
    ...body.replace(INLINE_TAGS, '').split(/<[^>]+>/).map(decodeHtml),
    ...[...body.matchAll(/aria-label="([^"]*)"/g)].map(([, label]) => decodeHtml(label)),
    decodeHtml(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
    ...[...head.matchAll(/<meta [^>]*content="([^"]*)"/g)].map(([, content]) => decodeHtml(content)),
    ...jsonLdOf(html).flatMap(stringsOf),
  ].map((text) => text.replace(/\s+/g, ' ').trim());
  assert.deepEqual(
    texts.filter((text) => REWARD_CODE_AS_COUPON.test(text)),
    [],
    `${pagePath}: texto que chama o ${rewardCode} de cupom`
  );

  // O nome do card que mostra o código (gaveta do dock, /cupons e "Outros cupons") fica longe dele,
  // fora do alcance das regras acima. Os recortes dos artigos (o do topo e o do bloco da loja no fim) são
  // <section> com nome próprio, dentro do <article> da página, que não tem nome: cada um conta por si e sai do
  // <article>.
  const cutouts = tagsWith(body, 'aria-label=')
    .map(({ html }) => html)
    .filter((cutout) => cutout.startsWith('<section') && classesOf(cutout).includes('recorte') && cutout.includes(`>${rewardCode}</code>`));
  for (const cutout of cutouts) {
    const name = cutout.match(/aria-label="([^"]*)"/)?.[1];
    assert.ok(name, `${pagePath}: recorte do ${rewardCode} sem nome`);
    assert.doesNotMatch(decodeHtml(name), COUPON_WORD, `${pagePath}: recorte do ${rewardCode} com nome de cupom`);
  }
  for (const { attributes, inner } of innermostArticles(cutouts.reduce((rest, cutout) => rest.replace(cutout, ''), body))) {
    if (!inner.includes(`>${rewardCode}</code>`)) continue;
    const labelledBy = attributes.match(/aria-labelledby="([^"]+)"/)?.[1];
    const name =
      attributes.match(/aria-label="([^"]*)"/)?.[1] ?? body.split(`id="${labelledBy}"`)[1]?.match(/>([^<]*)</)?.[1];
    assert.ok(name, `${pagePath}: card do ${rewardCode} sem nome`);
    assert.doesNotMatch(decodeHtml(name), COUPON_WORD, `${pagePath}: card do ${rewardCode} com nome de cupom`);
  }
}
assert.ok(rewardCodePages > yesStyleHubs.length, `só ${rewardCodePages} páginas citam o ${rewardCode}`);

// A ItemList de /cupons dá a cada loja o nome do card.
const couponsHubFile = builtFile(`${SITE_URL}/cupons`);
assert.ok(couponsHubFile, '/cupons: página não gerada no build');
const yesStyleListItem = jsonLdOf(read(couponsHubFile))
  .find((schema) => schema['@type'] === 'ItemList')
  ?.itemListElement.find(({ url }) => url === `${SITE_URL}${YESSTYLE_LOCALES.pt.hubPath}`);
assert.ok(yesStyleListItem?.name.includes(rewardCode), `/cupons: YesStyle fora da ItemList ou sem o ${rewardCode}`);
assert.doesNotMatch(yesStyleListItem.name, COUPON_WORD, `/cupons: a ItemList chama o ${rewardCode} de cupom`);

// O movimento de /cupons e das páginas de loja (D2.2), contra os dados que montam cada página. O recorte
// com código (.recorte) é toda caixa tracejada com botão de copiar, e só ela: a cor e o soltar reagem ao
// data-copied do botão, e um recorte sem botão nunca reagiria. A tesoura que corre (.recorte-tesoura) é a
// dos recortes que a têm: os cartões do hub com código e o recorte do topo das lojas com código.
const hasCopyCode = (coupon: Coupon) => coupon.offerMode === 'discount-code' && !coupon.tiers?.length;
type CutoutCount = { total: number; withScissors: number };
function assertCopyCutouts(where: string, body: string, expected: CutoutCount) {
  const cutouts = elementsWithClass(body, 'recorte');
  assert.equal(cutouts.length, expected.total, `${where}: ${cutouts.length} recortes com código (.recorte); os dados pedem ${expected.total}`);
  for (const cutout of cutouts) {
    assert.ok(cutout.includes(' data-copied="'), `${where}: .recorte sem botão de copiar: ${cutout.slice(0, 200)}`);
  }
  const scissors = elementsWithClass(body, 'recorte-tesoura');
  assert.equal(scissors.length, expected.withScissors, `${where}: ${scissors.length} tesouras que correm (.recorte-tesoura); os dados pedem ${expected.withScissors}`);
  assert.equal(
    cutouts.filter((cutout) => elementsWithClass(cutout, 'recorte-tesoura').length === 1).length,
    expected.withScissors,
    `${where}: tesoura (.recorte-tesoura) fora de um .recorte, ou duas no mesmo recorte`
  );
}

// O hub: os recortes e as tesouras contados pelos dados, o fundo de papel de cada tesoura (ela fica metade
// sobre o cartão e metade sobre o recorte, e no verde o fundo dela é o do papel) e nenhuma classe
// has-[[data-copied=true]] de antes, porque o verde é do .recorte, no globals.css. A trava olha o HTML: o
// dock dos artigos usa as mesmas classes, e elas seguem no CSS.
function assertHubCutouts(body: string, expected: CutoutCount) {
  assertCopyCutouts('/cupons', body, expected);
  for (const scissors of elementsWithClass(body, 'recorte-tesoura')) {
    assert.ok(classesOf(scissors).includes('recorte-tesoura-papel'), '/cupons: tesoura sem o fundo de papel (.recorte-tesoura-papel)');
  }
  assert.ok(!body.includes('has-[[data-copied=true]]'), '/cupons: classe has-[[data-copied=true]] no HTML (o verde é do .recorte)');
}

const couponsHubBody = bodyOf(read(couponsHubFile));
const hubSections = getCouponHubSections();
const hubCoupons = [...hubSections.featured, ...hubSections.categories.flatMap(({ coupons }) => coupons)];
const hubCodeCards = hubCoupons.filter(hasCopyCode).length;
assert.ok(hubCodeCards > 0, '/cupons: nenhum cartão com código nos dados');
assertHubCutouts(couponsHubBody, { total: hubCodeCards, withScissors: hubCodeCards });
// Controles no HTML de /cupons: o recorte que perde a classe, a classe num recorte sem botão de copiar
// (por conta e no lugar de outro), a tesoura que perde a classe ou o fundo de papel e a classe
// has-[[data-copied=true]] que volta derrubam a trava.
{
  assert.ok(
    hubCoupons.some((coupon) => !hasCopyCode(coupon)),
    'controle: /cupons sem cartão sem código (faixas ou link); troque o controle abaixo'
  );
  const noCodeCutout = 'flex flex-col gap-2 px-2.5 pt-3 pb-2.5';
  const expected = { total: hubCodeCards, withScissors: hubCodeCards };
  const mutations: [string, RegExp][] = [
    [couponsHubBody.replace(' recorte ', ' '), /recortes com código/],
    [couponsHubBody.replace(noCodeCutout, `recorte ${noCodeCutout}`), /recortes com código/],
    [couponsHubBody.replace(' recorte ', ' ').replace(noCodeCutout, `recorte ${noCodeCutout}`), /sem botão de copiar/],
    [couponsHubBody.replace('recorte-tesoura recorte-tesoura-papel', 'recorte-tesoura-papel'), /tesouras que correm/],
    [couponsHubBody.replace('recorte-tesoura recorte-tesoura-papel', 'recorte-tesoura'), /sem o fundo de papel/],
    [couponsHubBody.replace(' recorte ', ' recorte has-[[data-copied=true]]:bg-verde-claro '), /has-\[\[data-copied=true\]\] no HTML/],
  ];
  for (const [mutated, message] of mutations) {
    assert.notEqual(mutated, couponsHubBody, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertHubCutouts(mutated, expected), message);
  }
}

// As páginas de loja. O recorte do topo (id="cupom") é .recorte, com a tesoura que corre, só quando tem
// botão de copiar. A caixa de indicação, os cupons da lista da YesStyle e as caixas de código dos "Outros
// cupons" (só em PT) são recortes sem tesoura.
const builtBody = (pagePath: string) => {
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  return bodyOf(read(file));
};
// A hora em que o build gerou a página (o mtime do HTML). Os prazos e as campanhas que o HTML mostra são os dessa hora,
// não os da hora do teste: o build que cruza o início ou o fim de um deles não quebra.
const builtAt = (pagePath: string) => {
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  return fs.statSync(file).mtime;
};
function assertStoreCutout(where: string, body: string, copyable: boolean) {
  const at = body.indexOf('<section id="cupom"');
  assert.ok(at >= 0, `${where}: sem o recorte do topo (id="cupom")`);
  const cutout = elementAt(body, at);
  assert.equal(classesOf(cutout).includes('recorte'), copyable, `${where}: o recorte do topo ${copyable ? 'sem' : 'com'} o .recorte`);
  assert.equal(
    elementsWithClass(cutout, 'recorte-tesoura').length,
    copyable ? 1 : 0,
    `${where}: ${copyable ? 'a tesoura do recorte do topo parada' : 'a tesoura do recorte do topo corre sem botão de copiar'}`
  );
  // O círculo da tesoura do topo é amarelo e continua amarelo no verde: não leva o fundo de papel do hub.
  assert.ok(!cutout.includes('recorte-tesoura-papel'), `${where}: a tesoura do recorte do topo com o fundo de papel (.recorte-tesoura-papel)`);
}

// A etiqueta carimbada. Nas lojas: o número do topo, dentro do h1, num bloco (um span inline ignora scale
// e rotate), e o recorte do topo que assenta. No hub: o número de cada Destaque, com a escala de 1,05 e o giro de −3° (o
// cartão não corta o número) e o atraso pela posição, de 150 em 150 ms.
function assertStoreArrival(where: string, body: string) {
  const stamps = elementsWithClass(body, 'etiqueta-entra');
  assert.equal(stamps.length, 1, `${where}: ${stamps.length} números com a etiqueta (.etiqueta-entra)`);
  const h1At = body.indexOf('<h1');
  assert.ok(h1At >= 0, `${where}: sem h1`);
  assert.equal(elementsWithClass(elementAt(body, h1At), 'etiqueta-entra').length, 1, `${where}: a etiqueta fora do h1`);
  assert.ok(classesOf(stamps[0]).includes('block'), `${where}: a etiqueta sem o block`);
  const cutoutAt = body.indexOf('<section id="cupom"');
  assert.ok(cutoutAt >= 0, `${where}: sem o recorte do topo (id="cupom")`);
  assert.ok(classesOf(elementAt(body, cutoutAt)).includes('recorte-entra'), `${where}: o recorte do topo sem o .recorte-entra`);
}
function assertHubStamps(body: string, featuredCount: number) {
  const stamps = elementsWithClass(body, 'etiqueta-entra');
  assert.equal(stamps.length, featuredCount, `/cupons: ${stamps.length} números com a etiqueta (.etiqueta-entra); os Destaques são ${featuredCount}`);
  const featuredSection = between(body, 'aria-labelledby="destaques"', ['aria-labelledby="prateleira-', 'aria-labelledby="perguntas"']);
  assert.equal(elementsWithClass(featuredSection, 'etiqueta-entra').length, featuredCount, '/cupons: etiqueta fora dos Destaques');
  stamps.forEach((stamp, index) => {
    assert.equal(
      stamp.match(/^<[^>]*\sstyle="([^"]*)"/)?.[1],
      `--etiqueta-escala:1.05;--etiqueta-rotacao:-3deg;--etiqueta-atraso:${150 * (index + 1)}ms`,
      `/cupons: a escala e o atraso da etiqueta do Destaque ${index + 1}`
    );
  });
  assert.equal(
    elementsWithClass(body, 'recorte-entra').length,
    0,
    '/cupons: recorte com .recorte-entra no hub (os recortes dos Destaques ficam parados)'
  );
}

assert.ok(hubSections.featured.length > 0, '/cupons: sem Destaques nos dados');
assertHubStamps(couponsHubBody, hubSections.featured.length);

// As prateleiras em cascata com ímã. Cada cartão das prateleiras do hub e dos "Outros cupons" é um item
// com a cascata (.revela, com --i pela posição). Dentro dele, o do meio leva o grupo do hover, a inclinação
// e o ímã do couponCardDecorAt da posição, sempre à direita e nunca amarelo. O cartão leva a sombra do hover.
// Os Destaques ficam sem cascata e sem ímã.
const magnetsIn = (element: string) => elementsWithClass(element, 'size-10').filter((span) => classesOf(span).includes('rounded-full'));
function assertCouponShelf(where: string, section: string, coupons: readonly Coupon[]) {
  const items = elementsWithClass(section, 'revela');
  assert.equal(items.length, coupons.length, `${where}: ${items.length} cartões com a cascata (.revela); a prateleira tem ${coupons.length}`);
  items.forEach((item, index) => {
    const card = `${where}, cartão ${index + 1}`;
    assert.equal(item.match(/^<[^>]*\sstyle="([^"]*)"/)?.[1], `--i:${index}`, `${card}: sem --i:${index}`);
    assert.ok(item.includes(`href="/cupons/${coupons[index].slug}"`), `${card}: não é ${coupons[index].brand}`);
    const middle = elementAt(item, item.indexOf('<', 1));
    const middleClasses = classesOf(middle);
    const decor = couponCardDecorAt(index);
    assert.ok(middleClasses.includes('group/cupom'), `${card}: sem o grupo do hover (group/cupom)`);
    assert.ok(middleClasses.includes('min-w-0'), `${card}: o meio sem min-w-0 (o cartão passaria da coluna)`);
    for (const name of ['motion-safe:transition-[translate,rotate]', 'motion-safe:hover:-translate-y-1', 'motion-safe:hover:rotate-0']) {
      assert.ok(middleClasses.includes(name), `${card}: o meio sem ${name} (o hover só com o movimento liberado)`);
    }
    assert.ok(
      !middleClasses.some((name) => name.startsWith('hover:')),
      `${card}: hover sem motion-safe: no meio (mexeria com "reduzir movimento")`
    );
    assert.deepEqual(
      middleClasses.filter((name) => /^-?rotate-/.test(name)),
      decor.tilt.split(' ').filter(Boolean),
      `${card}: a inclinação não é a do couponCardDecorAt`
    );
    const magnets = magnetsIn(middle);
    assert.equal(magnets.length, decor.magnet ? 1 : 0, `${card}: ${magnets.length} ímãs; o couponCardDecorAt pede ${decor.magnet ? 1 : 0}`);
    if (decor.magnet) {
      const magnetClasses = classesOf(magnets[0]);
      for (const name of decor.magnet.split(' ')) assert.ok(magnetClasses.includes(name), `${card}: o ímã sem ${name}`);
      assert.ok(!magnetClasses.includes('-start-3'), `${card}: ímã no início, sobre o número do desconto`);
      assert.ok(!magnetClasses.includes('bg-amarelo-cupom'), `${card}: ímã amarelo, que some na faixa amarela do preço`);
      assert.ok(magnetClasses.includes('pointer-events-none'), `${card}: o ímã sem pointer-events-none`);
      assert.match(magnets[0], /^<span[^>]*\saria-hidden="true"/, `${card}: o ímã sem aria-hidden`);
    }
    const article = elementAt(middle, middle.indexOf('<article'));
    assert.ok(
      classesOf(article).includes('motion-safe:group-hover/cupom:shadow-[4px_4px_0_var(--color-marinho)]'),
      `${card}: o cartão sem a sombra do hover`
    );
  });
}

// Na fila dos "Outros cupons", o item de fora é o item flex da fila que rola para o lado no celular: ele leva
// a largura, o não encolher e o snap.
function assertOthersRow(where: string, section: string) {
  for (const item of elementsWithClass(section, 'revela')) {
    for (const name of ['w-[200px]', 'shrink-0', 'snap-start', 'md:w-auto']) {
      assert.ok(classesOf(item).includes(name), `${where}: o item sem ${name} (a fila do celular)`);
    }
  }
}

// O ímã dos cupons, à direita e sem o amarelo, é uma variante: a home, a home de cada idioma e as Novidades
// de /reviews seguem com a tabela de antes, com o ímã no início na posição 2.
assert.deepEqual([0, 1, 2, 3, 4, 5].map((index) => cardDecorAt(index)), [
  { magnet: '-top-3 -end-3 bg-amarelo-cupom', tilt: '-rotate-1' },
  { magnet: null, tilt: '' },
  { magnet: '-top-3 -start-3 bg-laranja', tilt: 'rotate-[0.5deg]' },
  { magnet: null, tilt: '' },
  { magnet: '-top-3 -end-3 bg-marinho', tilt: 'rotate-[-0.6deg]' },
  { magnet: '-top-3 -end-3 bg-amarelo-cupom', tilt: '-rotate-1' },
]);
assert.deepEqual([0, 1, 2, 3, 4, 5].map((index) => couponCardDecorAt(index)), [
  { magnet: '-top-3 -end-3 bg-marinho', tilt: '-rotate-1' },
  { magnet: null, tilt: '' },
  { magnet: '-top-3 -end-3 bg-laranja', tilt: 'rotate-[0.5deg]' },
  { magnet: null, tilt: '' },
  { magnet: '-top-3 -end-3 bg-marinho', tilt: 'rotate-[-0.6deg]' },
  { magnet: '-top-3 -end-3 bg-marinho', tilt: '-rotate-1' },
]);

for (const category of hubSections.categories) {
  const section = between(couponsHubBody, `aria-labelledby="prateleira-${category.id}"`, ['aria-labelledby="prateleira-', 'aria-labelledby="perguntas"']);
  assertCouponShelf(`/cupons, ${category.label}`, section, category.coupons);
}
const featuredShelf = between(couponsHubBody, 'aria-labelledby="destaques"', ['aria-labelledby="prateleira-']);
assert.equal(elementsWithClass(featuredShelf, 'revela').length, 0, '/cupons: os Destaques com a cascata');
assert.equal(magnetsIn(featuredShelf).length, 0, '/cupons: os Destaques com ímã');
assert.ok(!couponsHubBody.includes('data-reveal'), '/cupons: data-reveal no HTML');
assert.ok(couponsHubBody.includes('id="busca-cupons"'), '/cupons: sem o campo de busca por loja no HTML');
assert.ok(couponsHubBody.includes('role="status" aria-live="polite"'), '/cupons: região aria-live ausente do HTML inicial');
for (const category of hubSections.categories) {
  assert.ok(couponsHubBody.includes(`href="#${category.id}"`), `/cupons: sem a pílula compartilhável #${category.id}`);
  assert.ok(couponsHubBody.includes(`id="${category.id}"`), `/cupons: sem a âncora curta #${category.id} na prateleira`);
  assert.ok(couponsHubBody.includes(`id="prateleira-${category.id}"`), `/cupons: âncora antiga #prateleira-${category.id} removida`);
}

// O HTML do servidor não distingue o RevealSection de uma <section> comum, e o RevealSection está no
// manifest de cliente de toda página, pelo layout: a trava das prateleiras olha o código.
const REVEAL_IMPORT = "import { RevealSection } from '@/components/ui/RevealSection';";
function assertRevealShelves(where: string, source: string, shelf: RegExp) {
  assert.ok(source.includes(REVEAL_IMPORT), `${where}: sem o import do RevealSection`);
  assert.match(source, shelf, `${where}: a prateleira não é um RevealSection`);
}
const REVEAL_SHELVES: [string, RegExp][] = [
  ['src/app/(pt)/cupons/page.tsx', /<RevealSection\b[^>]*\saria-labelledby=\{`prateleira-/],
  ['src/components/coupons/CouponStorePage.tsx', /<RevealSection\b[^>]*\saria-labelledby="outros-cupons"/],
];
for (const [file, shelf] of REVEAL_SHELVES) {
  const source = read(path.resolve(file));
  assertRevealShelves(file, source, shelf);
  assert.throws(() => assertRevealShelves(file, source.replaceAll('<RevealSection', '<section'), shelf), /não é um RevealSection/);
}

// Controles numa prateleira do hub: a posição trocada, o item sem a cascata, o ímã no início (sem a direita,
// ou com as duas), o ímã amarelo, o cartão sem a sombra do hover, o meio sem o min-w-0, o hover sem
// motion-safe: e o ímã sem pointer-events-none derrubam a trava.
{
  const [category] = hubSections.categories;
  const section = between(couponsHubBody, `aria-labelledby="prateleira-${category.id}"`, ['aria-labelledby="prateleira-', 'aria-labelledby="perguntas"']);
  const mutations: [string, RegExp][] = [
    [section.replace('style="--i:0"', 'style="--i:1"'), /sem --i:0/],
    [section.replace('class="revela ', 'class="'), /cartões com a cascata/],
    [section.replace('-top-3 -end-3', '-top-3 -start-3'), /o ímã sem -end-3/],
    [section.replace('-top-3 -end-3', '-top-3 -end-3 -start-3'), /ímã no início/],
    [section.replace('-top-3 -end-3 bg-marinho', '-top-3 -end-3 bg-marinho bg-amarelo-cupom'), /ímã amarelo/],
    [section.replace('motion-safe:group-hover/cupom:shadow-[4px_4px_0_var(--color-marinho)]', ''), /sem a sombra do hover/],
    [section.replace('group/cupom relative flex min-w-0 flex-1', 'group/cupom relative flex flex-1'), /o meio sem min-w-0/],
    [section.replace('motion-safe:hover:-translate-y-1', 'hover:-translate-y-1'), /o meio sem motion-safe:hover:-translate-y-1/],
    [section.replace('pointer-events-none absolute z-10 size-10', 'absolute z-10 size-10'), /o ímã sem pointer-events-none/],
  ];
  for (const [mutated, message] of mutations) {
    assert.notEqual(mutated, section, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertCouponShelf('/cupons', mutated, category.coupons), message);
  }
}

// As campanhas da loja na página dela (StorePageBanners): só as no ar na hora do build saem no HTML, todas logo antes
// da seção das regras, com o link da campanha, o rel sponsored (o link interno do nosso artigo, sem), os textos do
// idioma e, com código, a frase de pesquisar no app.
let storePageBannerPages = 0;
function assertStorePageBanners(pagePath: string, body: string, affiliate: string, brand: string, locale: Locale, rulesId: string) {
  const bannerNow = builtAt(pagePath);
  const live = getStorePageBanners(affiliate, locale, bannerNow).filter((banner) => isStoreBannerLive(banner, bannerNow));
  const tags = [...body.matchAll(/<aside\b[^>]*\bdata-promo-banner="pagina"[^>]*>/g)];
  assert.equal(tags.length, live.length, `${pagePath}: ${tags.length} banners de campanha na página, esperado ${live.length}`);
  if (!live.length) return;
  const rules = body.search(new RegExp(`<section\\b[^>]*\\saria-labelledby="${rulesId}"`));
  assert.ok(rules > 0, `${pagePath}: sem a seção ${rulesId}`);
  const group = body.lastIndexOf('<div data-store-page-banners=""', rules);
  assert.ok(group > 0 && group + elementAt(body, group).length === rules, `${pagePath}: as campanhas fora do lugar, logo antes de ${rulesId}`);
  tags.forEach((match, index) => {
    const banner = live[index];
    const aside = elementAt(body, match.index);
    const link = aside.match(/<a\b[^>]*>/)?.[0] ?? '';
    assert.ok(link.includes(` href="${escapeHtml(banner.href)}"`), `${pagePath}: banner ${banner.id} sem o link da campanha`);
    if (isArticleBannerHref(banner.href)) assert.doesNotMatch(link, /\bsponsored\b/, `${pagePath}: banner ${banner.id} do artigo com sponsored`);
    else assert.match(link, /\srel="[^"]*\bsponsored\b/, `${pagePath}: banner ${banner.id} sem rel="sponsored"`);
    const text = textOf(aside);
    const { headline, text: bannerText, action } = banner.copy[locale]!;
    const article = getArticleCopy(locale);
    const parts = [article.adLabel, headline, bannerText, action, ...(banner.code ? [article.bannerCodeHint(banner.code, brand)] : [])];
    for (const part of parts) assert.ok(text.includes(part), `${pagePath}: banner ${banner.id} sem "${part}"`);
  });
  storePageBannerPages++;
}

// O código com prazo que já tinha começado na hora do build: a caixa, com o id que a linha do recorte do topo usa, e a
// linha. As duas levam o fim do prazo, que separa prazos com o mesmo código (os dois da I Wanna Sleep). Os problemas
// vão juntos, para a falha mostrar a caixa e a linha de uma vez.
const limitedEnd = (endsAt: string) =>
  new Date(endsAt).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' });
function limitedCodeProblems(body: string, limited: readonly { code: string; discount: string; endsAt: string }[]): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, message: string) => {
    if (!ok) problems.push(message);
  };
  const boxes = elementsWithAttribute(body, 'data-limited-code');
  check(boxes.length === limited.length, `${boxes.length} caixas de código com prazo no HTML; o prazo na hora do build pede ${limited.length}`);
  check(
    body.split(' id="codigo-com-prazo"').length - 1 === limited.length,
    'o id da caixa do código com prazo (codigo-com-prazo) não sai uma vez por caixa'
  );
  const topCutoutAt = body.indexOf('<section id="cupom"');
  check(topCutoutAt >= 0, 'sem o recorte do topo (id="cupom")');
  const pointers = topCutoutAt >= 0 ? elementsWithAttribute(elementAt(body, topCutoutAt), 'data-limited-code-pointer') : [];
  check(
    pointers.length === limited.length,
    `${pointers.length} linhas do código com prazo no recorte do topo; o prazo na hora do build pede ${limited.length}`
  );
  limited.forEach((item, index) => {
    const end = limitedEnd(item.endsAt);
    const box = boxes[index] ?? '';
    check(box.includes(` data-limited-code="${item.code}"`), `a caixa ${index + 1} de código com prazo não é a do ${item.code}`);
    check(textOf(box).includes(`Por tempo limitado: até ${end}`), `a caixa do ${item.code} sem o fim do prazo (${end})`);
    const pointer = pointers[index] ?? '';
    check(pointer.startsWith('<a ') && pointer.includes(' href="#codigo-com-prazo"'), `a linha do ${item.code} no recorte do topo não leva à caixa`);
    check(
      textOf(pointer).includes(`Até ${end}: ${item.discount} com o ${item.code}`),
      `a linha do ${item.code} no recorte do topo sem o fim do prazo (${end})`
    );
  });
  return problems;
}
// O guarda acima passa na página certa e na página sem prazo. Falha na página do prazo conferida depois do fim (a
// caixa e a linha que sobram, como num build depois da virada), na página sem as duas durante o prazo, na caixa sem
// o fim do prazo e na linha que não leva à caixa.
{
  const item = { code: 'PRAZOUM', discount: '15% OFF', endsAt: '2026-01-08T23:59:59-03:00' };
  const box = '<article id="codigo-com-prazo" data-limited-code="PRAZOUM" class="recorte"><p>Por tempo limitado: até 8 de janeiro</p></article>';
  const pointer = '<a href="#codigo-com-prazo" data-limited-code-pointer="PRAZOUM"><span>Até 8 de janeiro: <span>15% OFF</span> com o PRAZOUM</span></a>';
  const page = (top: string, content: string) => `<section id="cupom" class="recorte"><code>CODIGO</code>${top}</section><div>${content}</div>`;
  assert.deepEqual(limitedCodeProblems(page(pointer, box), [item]), [], 'código com prazo: a página certa barrada');
  assert.deepEqual(limitedCodeProblems(page('', ''), []), [], 'código com prazo: a página sem prazo barrada');
  const late = limitedCodeProblems(page(pointer, box), []);
  assert.ok(
    late.some((problem) => problem.includes(' caixas de código com prazo no HTML')) && late.some((problem) => problem.includes(' linhas do código com prazo no recorte')),
    'código com prazo: a caixa e a linha que sobram depois do prazo passaram'
  );
  assert.notDeepEqual(limitedCodeProblems(page('', ''), [item]), [], 'código com prazo: a página sem a caixa e a linha passou');
  assert.notDeepEqual(limitedCodeProblems(page(pointer, box.replace(': até 8 de janeiro', '')), [item]), [], 'código com prazo: a caixa sem o fim do prazo passou');
  assert.notDeepEqual(limitedCodeProblems(page(pointer.replace('#codigo-com-prazo', '#cupom'), box), [item]), [], 'código com prazo: a linha que não leva à caixa passou');
}

let couponMotionPages = 0;
let storeCutouts = 0;
let referralPages = 0;
let othersRows = 0;
let othersSample = '';
assert.ok(couponStorePages.length > 0, 'páginas de loja: nenhuma loja de couponsData para conferir');
for (const { pagePath, store } of couponStorePages) {
  assert.ok(store, `${pagePath}: sem a loja em couponsData`);
  const body = builtBody(pagePath);
  // Os "Outros cupons" só existem em português (CouponStorePage).
  const others = pagePath.startsWith('/cupons/') ? getOtherActiveCoupons(store.slug) : [];
  const copyable = hasCopyCode(store);
  // O código com prazo sai no HTML só em português e só em loja sem faixas, pela hora em que o build gerou a página.
  const limited =
    pagePath.startsWith('/cupons/') && copyable ? getPendingLimitedCodes(store, builtAt(pagePath).getTime()).filter((item) => item.inHtml) : [];
  assert.deepEqual(limitedCodeProblems(body, limited), [], `${pagePath}: código com prazo`);
  // O aviso de temporada: só em português e só em loja de cupom (fora a de link, a SHEIN e a YesStyle).
  const codeNotice =
    pagePath.startsWith('/cupons/') && storeTakesCodeSeasonNotice(store) ? getPendingCodeSeasonNotice(builtAt(pagePath).getTime()) : undefined;
  const topCutoutAt = body.indexOf('<section id="cupom"');
  assert.deepEqual(
    codeSeasonNoticeProblems(body, codeNotice && topCutoutAt >= 0 ? [elementAt(body, topCutoutAt)] : [], codeNotice),
    [],
    `${pagePath}: aviso de temporada`
  );
  if (codeNotice) codeNoticeCutouts++;
  const expected = {
    total: Number(copyable) + Number(Boolean(store.referral)) + others.filter(hasCopyCode).length + limited.length,
    withScissors: Number(copyable),
  };
  assertStoreCutout(pagePath, body, copyable);
  assertStoreArrival(pagePath, body);
  // O título leva o mês do calendário da hora do build (metaTitleMonth), e o topo da loja com teste no carrinho
  // mostra a validade da parceria, sem a data do teste.
  const title = read(builtFile(`${SITE_URL}${pagePath}`)!).match(/<title>([^<]*)<\/title>/)?.[1];
  assert.equal(decodeHtml(title ?? ''), getCouponMetaTitle(store!, builtAt(pagePath).getTime()), `${pagePath}: <title> sem o mês do build`);
  if (store!.offerMode === 'discount-code' && store!.testNote) {
    const cutout = textOf(elementAt(body, body.indexOf('<section id="cupom"')));
    assert.ok(cutout.includes(store!.validity), `${pagePath}: o topo sem a validade da parceria`);
    // "Como testamos o cupom" fecha, só em português, com o link do método na /sobre; o canal de aviso fica em
    // "Por que o cupom não funcionou?".
    const method = between(body, 'aria-labelledby="como-testamos"', ['</section>']);
    assert.equal(method.includes('href="/sobre#titulo-como-testamos"'), pagePath.startsWith('/cupons/'), `${pagePath}: o link do método em "Como testamos o cupom"`);
    assert.ok(!method.includes('href="/contato"'), `${pagePath}: o canal de aviso voltou para "Como testamos o cupom"`);
  }
  // "O que acumula" (só com linhas no dado do idioma) e o print (só com o print do idioma) saem em todo idioma. Só em
  // português: "Por que o cupom não funcionou?" (toda loja de código) e "Vantagens além do cupom". "Vídeos" sai em todo
  // idioma em que a loja tem vídeo cadastrado.
  {
    const isPortuguese = pagePath.startsWith('/cupons/');
    const isCode = store!.offerMode === 'discount-code';
    const rows = store!.offerMode === 'discount-code' ? (store!.stacking ?? []) : [];
    const at = (id: string) => body.indexOf(`aria-labelledby="${id}"`);
    assert.equal(at('o-que-acumula') !== -1, rows.length > 0, `${pagePath}: "O que acumula com o cupom" fora da regra`);
    assert.equal(body.includes('href="#o-que-acumula"'), rows.length > 0, `${pagePath}: link para "O que acumula" sem a seção, ou a seção sem o link`);
    if (rows.length > 0) {
      const table = between(body, 'aria-labelledby="o-que-acumula"', ['</section>']);
      assert.equal((table.match(/<th role="rowheader"/g) ?? []).length, rows.length, `${pagePath}: linhas de "O que acumula"`);
      for (const row of rows) assert.ok(textOf(table).includes(row.condition), `${pagePath}: "O que acumula" sem a condição de ${row.benefit}`);
      assert.ok(between(body, 'aria-labelledby="regras"', ['</section>']).includes('href="#o-que-acumula"'), `${pagePath}: as regras sem o link para "O que acumula"`);
      // No celular a linha é uma grade (a tabela de três colunas não cabe em 375 px), e a caixa não rola para o lado.
      assert.ok(!table.includes('overflow-x-auto') && table.includes('md:table-row'), `${pagePath}: "O que acumula" voltou a ser tabela larga no celular`);
      assert.ok(at('regras') < at('o-que-acumula') && at('o-que-acumula') < at('como-usar'), `${pagePath}: "O que acumula" fora do lugar`);
    }
    assert.equal(at('nao-funcionou') !== -1, isPortuguese && isCode, `${pagePath}: "Por que o cupom não funcionou?" fora da regra`);
    if (isPortuguese && isCode) {
      const failed = between(body, 'aria-labelledby="nao-funcionou"', ['</section>']);
      assert.ok(failed.includes('href="/contato"'), `${pagePath}: "Por que o cupom não funcionou?" sem o canal de aviso`);
      assert.equal((failed.match(/<li/g) ?? []).length, 3, `${pagePath}: "Por que o cupom não funcionou?" sem as três causas`);
      assert.ok(at('como-usar') < at('nao-funcionou') && at('nao-funcionou') < at('sobre'), `${pagePath}: "Por que o cupom não funcionou?" fora do lugar`);
      if (at('como-testamos') !== -1) assert.ok(at('como-testamos') < at('nao-funcionou'), `${pagePath}: "Por que o cupom não funcionou?" antes do teste`);
    }
    // "Vantagens além do cupom": só em português e só na loja com `paymentPerks`, entre "Por que o cupom não
    // funcionou?" e "Sobre a loja", com cada frase do dado e o Pix e o frete da tabela "O que acumula".
    const perks = isPortuguese && store!.offerMode === 'discount-code' ? (store!.paymentPerks ?? []) : [];
    assert.equal(at('vantagens') !== -1, perks.length > 0, `${pagePath}: "Vantagens além do cupom" fora da regra`);
    if (perks.length > 0) {
      const section = between(body, 'aria-labelledby="vantagens"', ['</section>']);
      const shown = textOf(section);
      const repeated = rows.filter((row) => ['pix', 'frete', 'retirada'].includes(row.benefit)).map((row) => row.condition);
      for (const item of [...perks, ...repeated]) assert.ok(shown.includes(item), `${pagePath}: "Vantagens além do cupom" sem "${item}"`);
      assert.equal(section.includes('data-perks="shipping"'), rows.some((row) => row.benefit === 'frete' || row.benefit === 'retirada'), `${pagePath}: o cartão de frete das vantagens fora da regra`);
      assert.ok(at('nao-funcionou') < at('vantagens') && at('vantagens') < at('sobre'), `${pagePath}: "Vantagens além do cupom" fora do lugar`);
    }
    // O print do carrinho fecha "Como usar", só na loja que tem o print no idioma da página; com `article`, leva o link
    // do passo a passo, no idioma da página. Fora do PT o print é o do site em inglês.
    const print = store!.cartPrint;
    if (!isPortuguese && print) assert.ok(/-en\.webp$/.test(print.src), `${pagePath}: fora do PT o print é o do site em inglês`);
    assert.equal(body.includes('data-cart-print'), Boolean(print), `${pagePath}: print do carrinho fora da regra`);
    if (print) {
      const howTo = between(body, 'aria-labelledby="como-usar"', ['</section>']);
      assert.ok(howTo.includes('data-cart-print'), `${pagePath}: o print do carrinho fora de "Como usar"`);
      if (print.article) assert.ok(howTo.includes(`href="${pagePath.split(/\/(?:cupons|coupons)\//)[0]}/reviews/${print.article}"`), `${pagePath}: o print sem o link do passo a passo do idioma`);
      assert.ok(decodeHtml(howTo).includes(print.alt), `${pagePath}: o print sem o alt`);
      // Legenda própria (código que não entra no carrinho): sai no lugar da padrão, sem cupom, data nem valor.
      if (print.caption) {
        assert.ok(textOf(howTo).includes(print.caption), `${pagePath}: o print sem a legenda da loja`);
        assert.ok(!/cupom|carrinho/i.test(print.caption) && !/\d{1,2}\/\d{1,2}|R\$|\d\s?%/.test(print.caption), `${pagePath}: a legenda do print fala em cupom, carrinho, data ou valor`);
      }
      // A imagem sai pelo endereço de entrega (CDN), não pelo caminho local: o componente de cliente não resolve sozinho.
      if (resolveMediaUrl(print.src) !== print.src) {
        assert.ok(!howTo.includes(encodeURIComponent(print.src)) && !howTo.includes(`"${print.src}"`), `${pagePath}: o print saiu com o caminho local`);
      }
    }
    const pageLocale: Locale = isPortuguese ? 'pt' : (pagePath.split('/')[1] as Locale);
    const expectedRelated = resolveStoreRelatedContent(store!, pageLocale);
    assert.equal(at('leia-antes') !== -1, expectedRelated.items.length > 0, `${pagePath}: "Leia antes de comprar" fora da regra`);
    if (expectedRelated.items.length > 0) {
      const relatedSection = between(body, 'aria-labelledby="leia-antes"', ['</section>']);
      const relatedShown = textOf(relatedSection);
      for (const item of expectedRelated.items) {
        assert.ok(relatedSection.includes(`href="${item.url}"`), `${pagePath}: #leia-antes sem o link ${item.url}`);
        assert.ok(relatedShown.includes(item.title), `${pagePath}: #leia-antes sem o título "${item.title}"`);
      }
      assert.ok(at('sobre') < at('leia-antes') && at('leia-antes') < at('perguntas'), `${pagePath}: #leia-antes fora do lugar`);
      if (expectedRelated.articlesHref) {
        const allLabel = getArticleCopy(pageLocale).allStoreArticles(expectedRelated.articleCount, store!);
        assert.ok(
          relatedSection.includes(`href="${expectedRelated.articlesHref}"`) && relatedShown.includes(allLabel),
          `${pagePath}: #leia-antes sem o "${allLabel}" para ${expectedRelated.articlesHref}`
        );
      } else {
        assert.ok(!relatedSection.includes('/reviews/loja/'), `${pagePath}: #leia-antes com link /reviews/loja/ indevido`);
      }
    }
    const videos = store!.videos ?? [];
    assert.equal(at('videos') !== -1, videos.length > 0, `${pagePath}: seção de vídeos fora da regra`);
    if (videos.length > 0) {
      const section = between(body, 'aria-labelledby="videos"', ['</section>']);
      for (const video of videos) assert.ok(section.includes(`href="${video.url}"`), `${pagePath}: vídeo fora da seção (${video.url})`);
      if (at('leia-antes') !== -1) assert.ok(at('leia-antes') < at('videos'), `${pagePath}: #leia-antes depois dos vídeos`);
      assert.ok(at('videos') < at('perguntas'), `${pagePath}: os vídeos depois das perguntas`);
    }
  }
  assertCopyCutouts(pagePath, body, expected);
  if (store.referral) {
    const referral = between(body, 'aria-labelledby="indicacao"', ['</section>']);
    assert.equal(elementsWithClass(referral, 'recorte').length, 1, `${pagePath}: a caixa do código de indicação sem o .recorte`);
    referralPages++;
  }
  if (others.length > 0) {
    const othersSection = between(body, 'aria-labelledby="outros-cupons"', ['</section>']);
    assert.equal(
      elementsWithClass(othersSection, 'recorte').length,
      others.filter(hasCopyCode).length,
      `${pagePath}: as caixas de código dos "Outros cupons" sem o .recorte`
    );
    assertCouponShelf(`${pagePath}, Outros cupons`, othersSection, others);
    assertOthersRow(`${pagePath}, Outros cupons`, othersSection);
    othersSample ||= othersSection;
    othersRows++;
  }
  assert.ok(!body.includes('data-reveal'), `${pagePath}: data-reveal no HTML`);
  assertStorePageBanners(pagePath, body, store.slug, store.brand, pagePath.startsWith('/cupons/') ? 'pt' : (pagePath.split('/')[1] as Locale), 'regras');
  storeCutouts += expected.total;
  couponMotionPages++;
}

let yesStyleWithoutPromos = false;
assert.ok(yesStyleHubs.length > 0, 'páginas de loja: nenhuma página da YesStyle para conferir');
for (const { locale, hubPath } of yesStyleHubs) {
  const resolved = resolveYesStylePage(locale);
  assert.ok(resolved, `${hubPath}: sem os dados da YesStyle`);
  const body = builtBody(hubPath);
  const promos = resolved.activePromoOffers.length;
  assertStoreCutout(hubPath, body, true);
  assertStoreArrival(hubPath, body);
  assertCopyCutouts(hubPath, body, { total: 1 + promos, withScissors: 1 });
  const list = between(body, 'aria-labelledby="cupons-da-loja"', ['</section>']);
  assert.equal(elementsWithClass(list, 'recorte').length, promos, `${hubPath}: os cupons da lista sem o .recorte`);
  yesStyleWithoutPromos ||= promos === 0;
  assertStorePageBanners(hubPath, body, 'yesstyle', 'YesStyle', locale, 'como-funcionam');
  // A tabela "O que acumula na YesStyle" e o print do código aplicado saem nos 10 idiomas, cada um no lugar dele,
  // e nenhum dos dois chama o código de recompensa de cupom. O print leva ao artigo do app no idioma da página.
  {
    const at = (id: string) => body.indexOf(`aria-labelledby="${id}"`);
    const rows = resolved.stacking.rows;
    assert.equal(rows.length, 4, `${hubPath}: a tabela "O que acumula" sem as quatro combinações`);
    assert.equal(at('o-que-acumula') !== -1, rows.length > 0, `${hubPath}: "O que acumula na YesStyle" fora da regra`);
    assert.equal(body.includes('href="#o-que-acumula"'), rows.length > 0, `${hubPath}: link para "O que acumula" sem a seção, ou a seção sem o link`);
    if (rows.length > 0) {
      const table = between(body, 'aria-labelledby="o-que-acumula"', ['</section>']);
      assert.equal((table.match(/<th role="rowheader"/g) ?? []).length, rows.length, `${hubPath}: linhas de "O que acumula"`);
      for (const row of rows) {
        assert.ok(textOf(table).includes(row.label) && textOf(table).includes(row.condition), `${hubPath}: "O que acumula" sem a linha ${row.label}`);
        assert.ok(!/\{\w+\}/.test(row.label + row.condition), `${hubPath}: marcação sem preencher em "O que acumula"`);
      }
      assert.ok(between(body, 'aria-labelledby="como-funcionam"', ['</section>']).includes('href="#o-que-acumula"'), `${hubPath}: as regras sem o link para "O que acumula"`);
      assert.ok(at('como-funcionam') < at('o-que-acumula') && at('o-que-acumula') < at('como-usar'), `${hubPath}: "O que acumula" fora do lugar`);
      assert.ok(!new RegExp(`cupom (de recompensa )?${resolved.rewardCode}`, 'i').test(textOf(table)), `${hubPath}: "O que acumula" chama o ${resolved.rewardCode} de cupom`);
    }
    const print = resolved.cartPrint;
    assert.equal(body.includes('data-cart-print'), Boolean(print), `${hubPath}: print do código aplicado fora da regra`);
    if (print) {
      const howTo = between(body, 'aria-labelledby="como-usar"', ['</section>']);
      assert.ok(howTo.includes('data-cart-print'), `${hubPath}: o print fora de "Como aplicar"`);
      const articleHref = `${locale === 'pt' ? '' : `/${locale}`}/reviews/${print.article}`;
      assert.ok(print.article && howTo.includes(`href="${articleHref}"`), `${hubPath}: o print sem o link do passo a passo do idioma`);
      assert.ok(publishedReviews.some((review) => review.slug === print.article && (review.locale ?? 'pt') === locale), `${hubPath}: o artigo do print é de outro idioma`);
      assert.ok(decodeHtml(howTo).includes(print.alt) && textOf(howTo).includes(print.caption), `${hubPath}: o print sem o alt ou sem a legenda`);
      assert.ok(!/cupom/i.test(print.caption + print.alt) && !/\d{1,2}\/\d{1,2}|R\$|US\$/.test(print.caption), `${hubPath}: a legenda do print fala em cupom, data ou valor`);
      if (resolveMediaUrl(print.src) !== print.src) {
        assert.ok(!howTo.includes(encodeURIComponent(print.src)) && !howTo.includes(`"${print.src}"`), `${hubPath}: o print saiu com o caminho local`);
      }
    }
  }
  storeCutouts += 1 + promos;
  couponMotionPages++;
}
assert.ok(storeCutouts > 0, 'páginas de loja: nenhum recorte com código nos dados');
assert.ok(referralPages > 0, 'páginas de loja: nenhuma caixa de código de indicação conferida');
assert.ok(othersRows > 0, 'páginas de loja: nenhuma fila de "Outros cupons" conferida');
// Controles na fila dos "Outros cupons": o item que perde a largura ou o não encolher derruba a trava.
const othersRowMutations: [string, RegExp][] = [
  [othersSample.replace('revela flex w-[200px] ', 'revela flex '), /o item sem w-\[200px\]/],
  [othersSample.replace('revela flex w-[200px] shrink-0 ', 'revela flex w-[200px] '), /o item sem shrink-0/],
];
for (const [mutated, message] of othersRowMutations) {
  assert.notEqual(mutated, othersSample, `controle: a mutação não achou o trecho (${message})`);
  assert.throws(() => assertOthersRow('Outros cupons', mutated), message);
}
if (yesStyleWithoutPromos) {
  console.log('ℹ️ YesStyle sem cupons da loja ativos: a trava dos cupons da lista não teve o que conferir.');
}
// Controles: derrubam a trava o recorte do topo que perde o .recorte numa loja com código ou o ganha numa
// loja sem código, a tesoura que perde a classe, a que corre numa loja sem código e a que ganha o fundo de
// papel do hub.
{
  const sample = (copyable: boolean) => {
    const page = couponStorePages.find(({ store }) => store && hasCopyCode(store) === copyable);
    assert.ok(page, `controle: sem página de loja ${copyable ? 'com' : 'sem'} código; troque o controle`);
    return { pagePath: page.pagePath, body: builtBody(page.pagePath) };
  };
  const withCode = sample(true);
  const withoutCode = sample(false);
  const mutations: [string, string, boolean, RegExp][] = [
    [withCode.pagePath, withCode.body.replace(/(<section id="cupom"[^>]*\sclass="[^"]*?) recorte(?=[ "])/, '$1'), true, /sem o \.recorte/],
    [withCode.pagePath, withCode.body.replace(/ recorte-tesoura(?=[ "])/, ''), true, /tesoura do recorte do topo parada/],
    [withoutCode.pagePath, withoutCode.body.replace(/(<section id="cupom"[^>]*\sclass=")/, '$1recorte '), false, /com o \.recorte/],
    [withCode.pagePath, withCode.body.replace(/(<section id="cupom"[\s\S]*? recorte-tesoura)(?=[ "])/, '$1 recorte-tesoura-papel'), true, /com o fundo de papel/],
    [withoutCode.pagePath, withoutCode.body.replace(/(<section id="cupom"[\s\S]*?bg-amarelo-cupom)(?=[ "])/, '$1 recorte-tesoura'), false, /corre sem botão de copiar/],
  ];
  for (const [pagePath, mutated, copyable, message] of mutations) {
    const original = copyable ? withCode.body : withoutCode.body;
    assert.notEqual(mutated, original, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertStoreCutout(pagePath, mutated, copyable), message);
  }
  // A chegada: derrubam a trava a etiqueta que some, a que perde o block, a que sai do h1 e o recorte do
  // topo sem o .recorte-entra; no hub, o atraso ou a escala trocados e a etiqueta que sai dos Destaques.
  const arrivalMutations: [string, RegExp][] = [
    [withCode.body.replace('etiqueta-entra ', ''), /0 números com a etiqueta/],
    [withCode.body.replace('etiqueta-entra block', 'etiqueta-entra'), /a etiqueta sem o block/],
    [
      withCode.body.replace('etiqueta-entra block', 'block').replace(/(<section id="cupom"[^>]*\sclass=")/, '$1etiqueta-entra block '),
      /a etiqueta fora do h1/,
    ],
    [withCode.body.replace(' recorte-entra', ''), /sem o \.recorte-entra/],
  ];
  for (const [mutated, message] of arrivalMutations) {
    assert.notEqual(mutated, withCode.body, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertStoreArrival(withCode.pagePath, mutated), message);
  }
  const stampMutations: [string, RegExp][] = [
    [couponsHubBody.replace('--etiqueta-atraso:150ms', '--etiqueta-atraso:450ms'), /atraso da etiqueta do Destaque 1/],
    [couponsHubBody.replace('--etiqueta-escala:1.05', '--etiqueta-escala:1.12'), /escala e o atraso da etiqueta do Destaque 1/],
    [couponsHubBody.replace('--etiqueta-rotacao:-3deg;', ''), /escala e o atraso da etiqueta do Destaque 1/],
    [couponsHubBody.replace(/(class="[^"]*\srecorte)(\s)/, '$1 recorte-entra$2'), /recorte com \.recorte-entra no hub/],
    [
      couponsHubBody
        .replace('etiqueta-entra relative z-10', 'relative z-10')
        .replace(/(aria-labelledby="prateleira-[^"]*"[^>]*>)/, '$1<span class="etiqueta-entra"></span>'),
      /etiqueta fora dos Destaques/,
    ],
  ];
  for (const [mutated, message] of stampMutations) {
    assert.notEqual(mutated, couponsHubBody, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertHubStamps(mutated, hubSections.featured.length), message);
  }
}

// /categorias ficou sem link no site, saiu do sitemap e do Google, mas segue no ar (decisão do Bruno, 08/10).
assert.ok(!sitemapUrls.includes(`${SITE_URL}/categorias`), 'sitemap.xml com /categorias');
const categoriasFile = builtFile(`${SITE_URL}/categorias`);
assert.ok(categoriasFile, '/categorias: página não gerada no build');
assert.ok(headOf(read(categoriasFile)).includes('<meta name="robots" content="noindex, follow"/>'), '/categorias: sem robots noindex, follow no <head>');
assert.ok(!headOf(read(categoriasFile)).includes('<meta name="googlebot"'), '/categorias: googlebot do layout vazou para a página noindex');

// As páginas indexáveis de cada família também levam o robots que libera a imagem grande no Discover.
for (const pagePath of ['/', '/reviews', '/receitas/pao-naan-indiano-caseiro', '/cupons/damie']) {
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  assertDiscoverHead(pagePath, headOf(read(file)));
}

// A home (D2) como o build a gerou, contra os mesmos dados que a montam: a vitrine, o "Acabou de
// sair", a data comercial e as seções de baixo. As ofertas (no card do Dicas & Ofertas) e os vídeos
// dependem do feed e da API do YouTube na hora do build: só são conferidos quando aparecem.
type HomeExpectations = {
  tabs: ReturnType<typeof getHomeStoreTabs>;
  latest: ReturnType<typeof getHomeLatest>;
  hasEvent: boolean;
  // Na reta final da data (boost), a faixa sobe para logo depois da vitrine, com os guias em cards compactos, e as
  // receitas saem da home.
  guides: NonNullable<ReturnType<typeof resolveActiveHomeEvent>>['guides'];
  recipeCount: number;
};

const LATEST_SECTION = 'aria-labelledby="titulo-acabou-de-sair"';
const EVENT_SECTION = 'aria-labelledby="titulo-data-comercial"';
const LOWER_SECTIONS = ['titulo-receitas', 'titulo-explore-a-casa', 'titulo-ultimos-videos'];
const WHATSAPP_LINK = /<a [^>]*href="https:\/\/chat\.whatsapp\.com\/[^"]+"[^>]*>/;
const hrefOf = (url: string) => `href="${url.replace(/&/g, '&amp;')}"`;
const COPY_LABELS = getCouponCopyLabels('pt');

// O trecho do HTML de `start` até o primeiro dos `ends` que vem depois dele (ou até o fim).
function between(html: string, start: string, ends: string[]) {
  const from = html.indexOf(start);
  if (from < 0) return '';
  const to = Math.min(...ends.map((end) => html.indexOf(end, from + start.length)).filter((index) => index >= 0));
  return html.slice(from, Number.isFinite(to) ? to : undefined);
}

// Um painel da vitrine (`cecilia` ou `loja-<slug>`): vai até o próximo painel, até a faixa da data (na reta final ela
// vem logo depois da vitrine) ou até o "Acabou de sair".
const panelIn = (html: string, id: string) => between(html, `id="painel-${id}"`, ['id="painel-loja-', EVENT_SECTION, LATEST_SECTION]);
// Os nós de texto, um por trecho entre tags: igualdade com um nó confere código, oferta e dica sem pegar
// o título de um artigo que os cite (CECI em CECILIA, 5% OFF em 15% OFF).
const textNodes = (html: string) => html.split(/<[^>]+>/).map((text) => decodeHtml(text).trim());

// A faixa das bolinhas e o "Acabou de sair", iguais na home em português e na de cada idioma: as bolinhas carregam já,
// a faixa é uma linha que rola com as setas fora do tablist, o título leva o marca-texto, os cards entram pela rolagem
// (.revela com --i) e nada chega escondido no HTML do servidor.
const REVEAL_CARD = /<li class="[^"]*\brevela\b[^"]*" style="--i:\d+"/g;
function shelfMotionProblems(
  body: string,
  {
    stripIds,
    labels,
    latestCount,
  }: { stripIds: string[]; labels: Pick<HomeChromeCopy, 'previousStores' | 'nextStores'>; latestCount: number }
): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, message: string) => {
    if (!ok) problems.push(message);
  };

  // As bolinhas da faixa (a da Cecília e uma por loja) estão sempre na primeira tela: carregam já, sem competir
  // com a imagem do story, que é a de fetchpriority alto. Menos de 2 imagens é a faixa que o extrator não achou.
  const stripImages = between(body, 'role="tablist"', ['</div>']).match(/<img\b[^>]*>/g) ?? [];
  check(stripImages.length >= 2, `faixa das bolinhas: ${stripImages.length} imagens, esperava a da Cecília e a das lojas`);
  check(stripImages.every((image) => /\sloading="eager"/.test(image)), 'faixa das bolinhas: imagem sem loading="eager"');
  check(stripImages.every((image) => !/\sfetchpriority=/i.test(image)), 'faixa das bolinhas: imagem com fetchpriority, que é do story');

  // A ordem das bolinhas: a Cecília primeiro e as lojas pelo artigo mais novo (a mesma de /reviews). A faixa é uma
  // linha só que rola, com as setas fora do tablist (que só leva abas).
  const stripHtml = between(body, 'role="tablist"', ['</div>']);
  // Só as bolinhas esperadas: o autoteste da loja pausada tira o painel e deixa a bolinha no HTML.
  const stripTabIds = [...stripHtml.matchAll(/<button[^>]*\sid="(cecilia|loja-[a-z0-9-]+)"/g)]
    .map(([, id]) => id)
    .filter((id) => stripIds.includes(id));
  check(
    JSON.stringify(stripTabIds) === JSON.stringify(stripIds),
    `faixa das bolinhas: ordem ${stripTabIds.join(', ')} diferente de ${stripIds.join(', ')}`
  );
  const stripOpenTag = body.slice(body.lastIndexOf('<div', body.indexOf('role="tablist"')), body.indexOf('>', body.indexOf('role="tablist"')));
  check(!/md:flex-wrap/.test(stripOpenTag) && /overflow-x-auto/.test(stripOpenTag), 'faixa das bolinhas: tem de ser uma linha que rola, também no computador');
  check(
    body.includes(`aria-label="${labels.previousStores}"`) &&
      body.includes(`aria-label="${labels.nextStores}"`) &&
      !stripHtml.includes(`aria-label="${labels.nextStores}"`),
    `faixa das bolinhas: as setas ("${labels.previousStores}" e "${labels.nextStores}") faltam ou estão dentro do tablist`
  );

  check(/<h2 id="titulo-acabou-de-sair"[^>]*><span class="marca-texto[ "]/.test(body), 'titulo-acabou-de-sair: título sem o marca-texto');
  // As duas listas do "Acabou de sair" (celular e tela larga).
  const latest = between(body, LATEST_SECTION, ['</section>']);
  check((latest.match(REVEAL_CARD) ?? []).length === latestCount * 2, 'Acabou de sair: cards sem a entrada da rolagem (revela)');
  check(!body.includes('data-reveal'), 'home com seção escondida no HTML do servidor (data-reveal)');
  return problems;
}

function homeProblems(body: string, expected: HomeExpectations): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, message: string) => {
    if (!ok) problems.push(message);
  };

  // Painel da Cecília: "Mais sobre mim", o grupo de WhatsApp em outra aba e os números, nessa ordem.
  const cecilia = panelIn(body, 'cecilia');
  const whatsapp = cecilia.match(WHATSAPP_LINK);
  const whatsappTag = whatsapp?.[0] ?? '';
  const whatsappAt = whatsapp?.index ?? -1;
  const about = cecilia.indexOf('>Mais sobre mim<');
  check(
    whatsappTag.includes('target="_blank"') && whatsappTag.includes('rel="noopener noreferrer"'),
    'painel da Cecília: o grupo de WhatsApp não abre em outra aba'
  );
  check(
    about >= 0 && whatsappAt > about && cecilia.indexOf('<dl', whatsappAt) > whatsappAt,
    'painel da Cecília: o grupo de WhatsApp fora do lugar (depois de "Mais sobre mim", antes dos números)'
  );
  // O pulso do grupo de WhatsApp acontece uma vez (WCAG 2.2.2), e só com o movimento liberado.
  check(/\bmotion-safe:animate-\[pulse-subtle_[^\]\s]*_1\]/.test(whatsappTag), 'painel da Cecília: o pulso do WhatsApp sem parar depois de uma vez');

  problems.push(
    ...shelfMotionProblems(body, {
      stripIds: ['cecilia', ...expected.tabs.map(({ slug }) => `loja-${slug}`)],
      labels: PT_HOME_CHROME,
      latestCount: expected.latest.length,
    })
  );

  // Um painel por loja ativa, inteiro: título, código com a dica e o rótulo exato do botão de copiar,
  // oferta, os dois links e a lista de artigos (ou o aviso de loja sem artigo).
  for (const tab of expected.tabs) {
    const panel = panelIn(body, `loja-${tab.slug}`);
    const nodes = textNodes(panel);
    const title = panel.match(new RegExp(`<h2 id="titulo-loja-${tab.slug}"[^>]*>([^<]*)</h2>`))?.[1];
    check(title !== undefined && decodeHtml(title) === tab.label, `painel ${tab.slug}: título diferente de "${tab.label}"`);
    check(panel.includes(hrefOf(tab.storePageUrl)), `painel ${tab.slug}: sem o link de ${tab.storePageUrl}`);
    // No prazo de um código com prazo (o CECIEMCASA15 da I Wanna Sleep), o recorte mostra ele, o desconto dele e o fim
    // do prazo, e não o código de sempre.
    const live = tab.limitedCodes?.find((item) => item.inHtml);
    const shownCode = live?.code ?? tab.code;
    const shownDiscount = live?.discount ?? tab.discount;
    if (shownCode) {
      check(nodes.includes(shownCode), `painel ${tab.slug}: sem o código ${shownCode}`);
      check(nodes.includes(tab.hints.copy), `painel ${tab.slug}: sem a dica de copiar`);
      const copyLabel = COPY_LABELS.copyCoupon(shownCode);
      check(panel.includes(`aria-label="${escapeHtml(copyLabel)}"`), `painel ${tab.slug}: botão de copiar sem o rótulo "${copyLabel}"`);
    }
    check(nodes.includes(shownDiscount), `painel ${tab.slug}: sem a oferta "${shownDiscount}"`);
    const deadlines = panel.match(/\sdata-limited-code-deadline=""/g) ?? [];
    check(deadlines.length === (live ? 1 : 0), `painel ${tab.slug}: ${deadlines.length} avisos de prazo no recorte; o prazo na hora do build pede ${live ? 1 : 0}`);
    if (live) {
      check(nodes.includes(live.deadline), `painel ${tab.slug}: sem "${live.deadline}"`);
      check(!tab.code || !nodes.includes(tab.code), `painel ${tab.slug}: o código de sempre (${tab.code}) junto do código com prazo`);
    }
    check(panel.includes(hrefOf(tab.storeUrl)), `painel ${tab.slug}: sem o link da loja`);
    // Os artigos do painel são exatamente os da expectativa (o "Ver os N artigos" fica de fora: /reviews/loja/...).
    const articleLinks = [...new Set(panel.match(/href="\/reviews\/[^"/]+"/g) ?? [])].sort();
    const expectedLinks = tab.articles.map((article) => hrefOf(article.href)).sort();
    check(articleLinks.join(' ') === expectedLinks.join(' '), `painel ${tab.slug}: artigos diferentes dos ${expectedLinks.length} esperados`);
    // Até 6 artigos no computador; no celular, só os 4 primeiros (os outros itens levam max-lg:hidden).
    const listItems = panel.match(/<li class="border-b-\[1\.5px\][^"]*"/g) ?? [];
    const hiddenOnPhone = listItems.map((item) => item.includes('max-lg:hidden'));
    check(
      listItems.length === tab.articles.length &&
        hiddenOnPhone.every((hidden, index) => hidden === index >= MOBILE_VISIBLE_ARTICLES),
      `painel ${tab.slug}: no celular a lista tem de mostrar só os ${MOBILE_VISIBLE_ARTICLES} primeiros artigos`
    );
    if (tab.articles.length === 0) {
      check(nodes.includes(tab.emptyText), `painel ${tab.slug}: loja sem artigo e sem o aviso`);
    }
    if (tab.allArticles) {
      check(panel.includes(hrefOf(tab.allArticles.href)), `painel ${tab.slug}: sem o link ${tab.allArticles.href}`);
      check(nodes.includes(tab.allArticles.label), `painel ${tab.slug}: sem "${tab.allArticles.label}"`);
    } else {
      check(!panel.includes('href="/reviews/loja/'), `painel ${tab.slug}: link para os artigos de uma loja que não tem a subpágina`);
    }
  }
  check(
    (body.match(/id="painel-loja-/g) ?? []).length === expected.tabs.length,
    'vitrine: número de painéis de loja diferente do de lojas ativas'
  );
  // Só a aba que abre com a página leva imagens no HTML; as fechadas ganham as delas no clique. Com as fotos e os
  // srcset de todas, a home passava de 3 MB e o rodapé ficava depois do corte de leitura dos robôs de IA.
  const [openTab, ...closedTabs] = expected.tabs;
  if (openTab) {
    check(/<img\b/.test(panelIn(body, `loja-${openTab.slug}`)), `painel ${openTab.slug}: a aba que abre com a página sem imagem`);
  }
  for (const tab of closedTabs) {
    check(!/<img\b/.test(panelIn(body, `loja-${tab.slug}`)), `painel ${tab.slug}: aba fechada com imagem no HTML do servidor`);
  }
  // Os textos que o negócio exige de três lojas só valem enquanto a loja estiver ativa: pausá-la em
  // couponsData.ts é mudança de conteúdo e tira a aba e o painel dela.
  const isActive = (slug: string) => expected.tabs.some((tab) => tab.slug === slug);
  if (isActive('yesstyle')) {
    const yesStyle = textOf(panelIn(body, 'loja-yesstyle'));
    check(yesStyle.includes('Código de recompensa') && !yesStyle.includes('Cupom YesStyle'), 'painel da YesStyle: o CECILIA010 sem o rótulo de recompensa');
  }
  if (isActive('shein')) {
    const shein = textOf(panelIn(body, 'loja-shein'));
    check(shein.includes('Código de indicação') && !shein.includes('Cupom SHEIN'), 'painel da SHEIN: o 4CW5Y sem o rótulo de indicação');
  }
  if (isActive('nestle-nutre')) {
    check(textOf(panelIn(body, 'loja-nestle-nutre')).includes('fórmulas infantis de 0 a 12 meses'), 'painel da Nestlé Nutre: sem a exclusão das fórmulas infantis');
  }

  // "Acabou de sair": os 5 mais novos e o link para /reviews, sem código e sem botão de copiar.
  const latest = between(body, LATEST_SECTION, [EVENT_SECTION, ...LOWER_SECTIONS.map((id) => `aria-labelledby="${id}"`)]);
  check(latest !== '', 'sem o "Acabou de sair"');
  for (const article of expected.latest) {
    check(latest.includes(hrefOf(article.href)), `Acabou de sair: sem ${article.href}`);
  }
  // Cada artigo tem um link em cada um dos dois desenhos, a lista do celular e depois a grade da tela
  // larga, os dois na ordem dos dados: os links são a lista esperada duas vezes.
  const latestLinks = latest.match(/href="\/reviews\/[^"]+"/g) ?? [];
  const latestHrefs = expected.latest.map((article) => hrefOf(article.href));
  check(
    latestLinks.join(' ') === [...latestHrefs, ...latestHrefs].join(' '),
    `Acabou de sair: artigos ou ordem diferentes dos ${expected.latest.length} mais novos, no celular ou na tela larga`
  );
  check(latest.includes('href="/reviews"'), 'Acabou de sair: sem o link para /reviews');
  check(!/<button\b|font-codigo/.test(latest), 'Acabou de sair: com código ou botão de copiar');

  // Data comercial: a faixa só existe com uma data em campanha.
  check(
    body.includes(EVENT_SECTION) === expected.hasEvent,
    expected.hasEvent ? 'sem a faixa da data em campanha' : 'faixa de data comercial sem campanha'
  );

  // Seções de baixo, na ordem, depois do "Acabou de sair".
  const at = (id: string) => body.indexOf(`aria-labelledby="${id}"`);
  const positions = LOWER_SECTIONS.map(at).filter((index) => index >= 0);
  if (expected.guides) {
    check(at('titulo-receitas') < 0 && !body.includes('href="/receitas/'), 'reta final: com a faixa de receitas');
    check(at('titulo-explore-a-casa') > body.indexOf(LATEST_SECTION), 'sem o Explore a casa depois do "Acabou de sair"');
  } else {
    check(at('titulo-receitas') > body.indexOf(LATEST_SECTION) && at('titulo-explore-a-casa') >= 0, 'sem a faixa de receitas ou o Explore a casa');
  }
  check(positions.every((index, order) => order === 0 || index > positions[order - 1]), 'seções de baixo fora de ordem');
  // A última seção de baixo acaba no rodapé, que também linka a DAMIE e o Dicas & Ofertas.
  const sectionOf = (id: string) =>
    between(body, `aria-labelledby="${id}"`, [
      ...LOWER_SECTIONS.filter((other) => other !== id).map((other) => `aria-labelledby="${other}"`),
      '<footer',
    ]);

  if (!expected.guides) {
    const recipesSection = sectionOf('titulo-receitas');
    check(textOf(recipesSection).includes(`${expected.recipeCount} receitas prontas para fazer`), 'Receitas: sem o total de receitas');
    check((recipesSection.match(/href="\/receitas\/[^"]+"/g) ?? []).length === 4, 'Receitas: sem 4 links de receita');
  }
  check(!/href="\/receitas\?categoria=|href="\/categorias"/.test(body), 'home com atalho de categoria de receita');

  const explore = sectionOf('titulo-explore-a-casa');
  check(explore.includes(hrefOf(brandLinks.damie)) && explore.includes(hrefOf(brandLinks.dicas)), 'Explore a casa: sem o link da DAMIE ou do Dicas & Ofertas');
  // Com ofertas, o carrossel fica dentro do card do Dicas & Ofertas, com o "Ver todas as ofertas".
  if (explore.includes('aria-label="Ver próximas ofertas"')) {
    check(explore.includes('>Ver todas as ofertas</a>'), 'Explore a casa: ofertas sem o "Ver todas as ofertas"');
  }
  // O e-book saiu. O carrossel fica de fora da busca: os títulos das ofertas vêm do feed.
  check(!/E-book Air Fryer|Avise-me/.test(explore.replace(/<ul class="hide-scrollbar[\s\S]*?<\/ul>/, '')), 'Explore a casa: com o e-book');

  // O marca-texto em cada título das seções de baixo (e no "Acabou de sair"), e nada escondido pela
  // rolagem no HTML do servidor.
  for (const id of LOWER_SECTIONS) {
    if (at(id) < 0 && (id === 'titulo-ultimos-videos' || (id === 'titulo-receitas' && expected.guides))) continue;
    check(new RegExp(`<h2 id="${id}"[^>]*><span class="marca-texto[ "]`).test(body), `${id}: título sem o marca-texto`);
  }

  // A faixa da data também entra pela rolagem. Na reta final, ela fica entre a vitrine e o "Acabou de sair", com um
  // link por guia no carrossel, na ordem das bolinhas da vitrine (a dos dados), e sem a entrada da rolagem nos cards.
  if (expected.guides) {
    const event = between(body, EVENT_SECTION, [LATEST_SECTION]);
    check(body.indexOf(EVENT_SECTION) < body.indexOf(LATEST_SECTION), 'reta final: a faixa da data não vem antes do "Acabou de sair"');
    check(body.indexOf(EVENT_SECTION) > body.indexOf('role="tablist"'), 'reta final: a faixa da data antes da vitrine');
    const guideLinks = (event.match(/href="\/reviews\/[^"]+"/g) ?? []).join(' ');
    check(guideLinks === expected.guides.map((guide) => hrefOf(guide.href)).join(' '), 'reta final: guias ou ordem diferentes dos dados');
    check(!event.match(REVEAL_CARD), 'reta final: cards com a entrada da rolagem');
    // O carrossel traz todos os guias no HTML, sem botão de mostrar todos, e o link da página da data diz quantos são.
    check(!event.includes('Mostrar todos os') && !event.includes('guias-data-comercial'), 'reta final: a grade compacta no lugar do carrossel');
    check(event.includes(`>Ver todos os ${expected.guides.length} guias<`), 'reta final: sem o "Ver todos os N guias"');
    check(
      expected.guides.every((guide) => !guide.tab || event.includes(`data-tab="${guide.tab}"`)),
      'reta final: guia sem a aba da loja no carrossel'
    );
  } else if (expected.hasEvent) {
    const event = between(body, EVENT_SECTION, LOWER_SECTIONS.map((id) => `aria-labelledby="${id}"`));
    check((event.match(REVEAL_CARD) ?? []).length > 0, 'faixa da data: cards sem a entrada da rolagem (revela)');
  }

  return problems;
}

const homeFile = builtFile(`${SITE_URL}/`);
assert.ok(homeFile, '/: página não gerada no build');
const homeBody = bodyOf(read(homeFile));
assertPartnerBadge('/', homeBody);
// O código com prazo da vitrine e a faixa da data valem pela hora em que a página foi gerada, não pela de agora.
const homeBuiltAt = fs.statSync(homeFile).mtime;
const homeEvent = resolveActiveHomeEvent(homeEventsConfig, publishedReviews, homeBuiltAt);
const homeExpected: HomeExpectations = {
  tabs: getHomeStoreTabs(publishedReviews, getActiveCoupons(), homeBuiltAt.getTime()),
  latest: getHomeLatest(publishedReviews),
  hasEvent: homeEvent !== null,
  guides: homeEvent?.guides,
  recipeCount: recipes.length,
};
// Com a DAMIE ativa, a aba dela leva à página de cupom, não ao subdomínio (Bruno, 08/10).
const damieTab = homeExpected.tabs.find(({ slug }) => slug === 'damie');
if (damieTab) assert.equal(damieTab.storePageUrl, '/cupons/damie', 'a aba da DAMIE leva a /cupons/damie');
assert.deepEqual(homeProblems(homeBody, homeExpected), [], '/: home');

// A Black Friday na home de um idioma, pela hora em que a página foi gerada: na reta final, a seção fica entre a vitrine
// e o "Acabou de sair", com um link por guia, na ordem dos dados e no idioma, sem botão nem "Ver tudo"; fora dela, nada.
function localeEventProblems(body: string, locale: string, event: ReturnType<typeof getLocaleHomeEvent>): string[] {
  const problems: string[] = [];
  const at = body.indexOf(EVENT_SECTION);
  if (!event) {
    if (at >= 0) problems.push('seção de data comercial fora da reta final');
    return problems;
  }
  if (!(at > body.indexOf('role="tablist"') && at < body.indexOf(LATEST_SECTION))) {
    problems.push('a seção de data comercial não fica entre a vitrine e o "Acabou de sair"');
  }
  const section = between(body, EVENT_SECTION, [LATEST_SECTION]);
  const links = (section.match(/href="[^"]+"/g) ?? []).join(' ');
  if (links !== (event.guides ?? []).map((guide) => hrefOf(guide.href)).join(' ')) problems.push('guias, ordem ou link a mais na seção');
  if (!(event.guides ?? []).every((guide) => guide.href.startsWith(`/${locale}/reviews/`))) problems.push('guia fora do idioma');
  if (/<button\b/.test(section) !== (event.guides ?? []).length > MOBILE_VISIBLE_GUIDES) problems.push('o botão de mostrar todos não segue o número de guias');
  if (!section.includes(escapeHtml(event.countdownLabel))) problems.push('sem a contagem do idioma');
  return problems;
}

// A home de cada idioma tem a mesma vitrine e o mesmo "Acabou de sair", com o mesmo movimento.
for (const locale of LOCALE_HOME_LOCALES) {
  const pagePath = getLocaleHomePath(locale);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const body = bodyOf(read(file));
  const builtAt = fs.statSync(file).mtime;
  const content = getLocaleHomeContent(locale, publishedReviews, builtAt);
  const expected = {
    stripIds: ['cecilia', ...content.stores.map(({ slug }) => `loja-${slug}`)],
    labels: getHomeCopy(locale),
    latestCount: content.latest.length,
  };
  assert.deepEqual(shelfMotionProblems(body, expected), [], `${pagePath}: vitrine e "Acabou de sair"`);
  assert.deepEqual(localeEventProblems(body, locale, content.event), [], `${pagePath}: Black Friday`);
  if (locale !== 'en') continue;
  // Controle da Black Friday: sem um guia, com a seção depois do "Acabou de sair" ou sem ela na reta final.
  if (content.event?.guides) {
    const lastGuide = hrefOf(content.event.guides[content.event.guides.length - 1].href);
    const eventAt = body.indexOf(EVENT_SECTION);
    const latestAt = body.indexOf(LATEST_SECTION);
    for (const mutated of [
      body.slice(0, eventAt) + body.slice(eventAt, latestAt).replace(lastGuide, 'href="/outra"') + body.slice(latestAt),
      body.replace(EVENT_SECTION, 'aria-labelledby="titulo-outra"'),
      body.replace(EVENT_SECTION, 'aria-labelledby="titulo-outra"').replace('<footer', `<section ${EVENT_SECTION}></section><footer`),
    ]) {
      assert.notEqual(mutated, body, `${pagePath}: o controle da Black Friday não achou o trecho`);
      assert.notDeepEqual(localeEventProblems(mutated, locale, content.event), [], `${pagePath}: o controle da Black Friday passou`);
    }
  }
  // Controle: sem o marca-texto, sem a cascata ou com a faixa quebrando em linhas, a home não passa.
  for (const mutated of [
    body.replace('<span class="marca-texto">', '<span>'),
    body.replace(/<li class="revela /, '<li class="'),
    body.replace('overflow-x-auto', 'md:flex-wrap'),
  ]) {
    assert.notEqual(mutated, body, `${pagePath}: o controle da vitrine não achou o trecho`);
    assert.notDeepEqual(shelfMotionProblems(mutated, expected), [], `${pagePath}: o controle da vitrine passou`);
  }
}

type HomeTab = HomeExpectations['tabs'][number];

// Troca só o painel de uma loja: o "Acabou de sair" repete os links de artigo e a mutação não pode pegá-lo.
const inPanel = (tab: HomeTab, change: (panel: string) => string) => {
  const panel = panelIn(homeBody, `loja-${tab.slug}`);
  return homeBody.replace(panel, () => change(panel));
};
// A loja de cada mutação de HTML, pelos dados de hoje. Estas existem enquanto a vitrine tiver lojas com código
// e com artigo; o que um artigo novo pode desfazer (loja sem artigo, "Ver os N artigos") é provado pela expectativa.
const storeWhere = (what: string, find: (tab: HomeTab) => boolean) => {
  const tab = homeExpected.tabs.find(find);
  assert.ok(tab, `autoteste da home: sem loja ${what} para a mutação`);
  return tab;
};
const [firstTab] = homeExpected.tabs;
// A loja no prazo de um código com prazo mostra ele no recorte: as mutações do código e da oferta de sempre vão a
// outra loja, e a dela ganha as próprias.
const liveLimited = (tab: HomeTab) => tab.limitedCodes?.find((item) => item.inHtml);
const codeTab = storeWhere('com código', (tab) => !!tab.code && !liveLimited(tab));
const offerTab = storeWhere('com a oferta de sempre', (tab) => !liveLimited(tab));
const limitedTab = homeExpected.tabs.find(liveLimited);
const articleTab = storeWhere('com artigo', (tab) => tab.articles.length > 0);
// As mutações dos textos que o guarda exige de uma loja pelo nome: só existem com a loja ativa, como a trava.
const forStore = (slug: string, mutations: string[]) =>
  homeExpected.tabs.some((tab) => tab.slug === slug) ? mutations : [];

// Os links de artigo do "Acabou de sair" na ordem do HTML: primeiro a lista do celular, depois a grade.
const latestStart = homeBody.indexOf(LATEST_SECTION);
const latestMutationLinks = [...homeBody.matchAll(/href="\/reviews\/[^"]+"/g)].filter((link) => link.index > latestStart);
const latestCount = homeExpected.latest.length;
const replaceLink = (link: RegExpMatchArray, text: string) =>
  homeBody.slice(0, link.index) + text + homeBody.slice(link.index + link[0].length);
const swapLinks = (first: RegExpMatchArray, second: RegExpMatchArray) =>
  homeBody.slice(0, first.index) + second[0] + homeBody.slice(first.index + first[0].length, second.index) + first[0] + homeBody.slice(second.index + second[0].length);
const doubleLink = (link: RegExpMatchArray) => replaceLink(link, `${link[0]}></a><a ${link[0]}`);
const openPanel = (tab: HomeTab) => `id="painel-loja-${tab.slug}"`;

// A faixa das bolinhas: do role="tablist" até o primeiro </div>, que a fecha (as bolinhas são só <button> e <span>).
const stripAt = homeBody.indexOf('role="tablist"');
const stripEnd = homeBody.indexOf('</div>', stripAt);
const inStrip = (change: (strip: string) => string) => homeBody.slice(0, stripAt) + change(homeBody.slice(stripAt, stripEnd)) + homeBody.slice(stripEnd);

// O guarda acima recusa a home errada: cada mutação abaixo precisa achar o trecho e dar problema.
const brokenHomes = [
  // A primeira e a última imagem da faixa em lazy, com fetchpriority, e a faixa que o extrator não acha.
  inStrip((strip) => strip.replace('loading="eager"', 'loading="lazy"')),
  inStrip((strip) => strip.slice(0, strip.lastIndexOf('loading="eager"')) + 'loading="lazy"' + strip.slice(strip.lastIndexOf('loading="eager"') + 'loading="eager"'.length)),
  inStrip((strip) => strip.replace('<img ', '<img fetchpriority="high" ')),
  homeBody.replace('role="tablist"', 'role="outra"'),
  ...forStore('yesstyle', [homeBody.replace('>Código de recompensa YesStyle<', '>Cupom YesStyle<')]),
  homeBody.replace(WHATSAPP_LINK, (tag) => tag.replace(' target="_blank"', '').replace(' rel="noopener noreferrer"', '')),
  homeBody.split(hrefOf(homeExpected.latest[0].href)).join('href="/outra"'),
  homeBody.replace(LATEST_SECTION, `${LATEST_SECTION}><button>Copiar</button`),
  ...(homeExpected.guides
    ? [
        // Na reta final: a faixa das receitas de volta, um guia a menos e a faixa da data depois do "Acabou de sair".
        homeBody.replace(LATEST_SECTION, `aria-labelledby="titulo-receitas"></section><section ${LATEST_SECTION}`),
        // Só dentro da faixa: o mesmo guia aparece antes, no painel da loja na vitrine.
        (() => {
          const eventAt = homeBody.indexOf(EVENT_SECTION);
          const endAt = homeBody.indexOf(LATEST_SECTION, eventAt);
          const lastGuide = hrefOf(homeExpected.guides[homeExpected.guides.length - 1].href);
          return homeBody.slice(0, eventAt) + homeBody.slice(eventAt, endAt).replace(lastGuide, 'href="/outra"') + homeBody.slice(endAt);
        })(),
        homeBody.replace(EVENT_SECTION, 'aria-labelledby="titulo-outra"').replace('<footer', `<section ${EVENT_SECTION}></section><footer`),
      ]
    : [
        homeBody.replace('aria-labelledby="titulo-receitas"', 'aria-labelledby="titulo-outra"'),
        homeBody.replace(/<h2 id="titulo-receitas"([^>]*)><span class="marca-texto[^"]*">/, '<h2 id="titulo-receitas"$1><span>'),
      ]),
  // O menu também linka a DAMIE: troca todos, senão a mutação pegaria só o do menu.
  homeBody.split(hrefOf(brandLinks.damie)).join('href="/outra"'),
  ...forStore('shein', [homeBody.split('Código de indicação').join('Cupom')]),
  ...forStore('nestle-nutre', [homeBody.split('fórmulas infantis de 0 a 12 meses').join('fórmulas infantis')]),
  // Sem vídeos (a API fora do ar no build), o Explore a casa acaba no rodapé, que também linka o
  // Dicas & Ofertas: o link que some do Explore precisa dar problema.
  (() => {
    const exploreAt = homeBody.indexOf('aria-labelledby="titulo-explore-a-casa"');
    const endAt = [homeBody.indexOf('aria-labelledby="titulo-ultimos-videos"'), homeBody.indexOf('<footer')]
      .filter((index) => index > exploreAt)
      .reduce((first, index) => Math.min(first, index));
    const explore = homeBody.slice(exploreAt, endAt).split(hrefOf(brandLinks.dicas)).join('href="/outra"');
    return homeBody.slice(0, exploreAt) + explore + homeBody.slice(endAt);
  })(),
  homeBody.replace('aria-labelledby="titulo-explore-a-casa"', 'data-reveal="pending" aria-labelledby="titulo-explore-a-casa"'),
  // O primeiro card com `revela` da home é o primeiro da lista do celular do "Acabou de sair".
  homeBody.replace('<li class="revela ', '<li class="'),
  homeBody.replace(LATEST_SECTION, `id="painel-loja-inativa" ${LATEST_SECTION}`),
  // Uma imagem no painel de uma aba fechada (a última da vitrine).
  ...(homeExpected.tabs.length > 1
    ? [homeBody.replace(`id="painel-loja-${homeExpected.tabs.at(-1)!.slug}"`, (open) => `${open}><img src="/x.webp" alt=""`)]
    : []),
  homeBody.replace(LATEST_SECTION, `${LATEST_SECTION}><a href="/reviews/artigo-a-mais"></a`),
  ...forStore('shein', [homeBody.replace('id="painel-loja-shein"', 'id="painel-loja-shein"><span>Cupom SHEIN</span')]),
  // Fora de ordem, sem um artigo ou com um artigo repetido em só um dos desenhos: a lista do celular e a grade.
  swapLinks(latestMutationLinks[0], latestMutationLinks[1]),
  swapLinks(latestMutationLinks[latestCount], latestMutationLinks[latestCount + 1]),
  replaceLink(latestMutationLinks[2 * latestCount - 1], 'href="/outra"'),
  doubleLink(latestMutationLinks[0]),
  doubleLink(latestMutationLinks[latestCount]),
  // O painel de uma loja por inteiro, uma mutação por trava: o rótulo do botão de copiar (código nunca
  // é cupom), o código, a dica, a oferta, o link da loja e os artigos. O texto de dados é escapado como
  // o React o escreve.
  inPanel(codeTab, (panel) => panel.replace(`aria-label="${escapeHtml(COPY_LABELS.copyCoupon(codeTab.code))}"`, `aria-label="Copiar o cupom ${codeTab.code}"`)),
  inPanel(codeTab, (panel) => panel.replace(`>${escapeHtml(codeTab.code)}<`, '>OUTRO<')),
  inPanel(codeTab, (panel) => panel.replace(`>${escapeHtml(codeTab.hints.copy)}<`, '>Outra dica.<')),
  inPanel(offerTab, (panel) => panel.replace(`>${escapeHtml(offerTab.discount)}<`, '>Outra oferta<')),
  // No prazo de um código com prazo: sem o aviso do prazo, ou com o código de sempre no lugar do dele.
  ...(limitedTab
    ? [
        inPanel(limitedTab, (panel) => panel.replace(`>${escapeHtml(liveLimited(limitedTab)!.deadline)}<`, '>Outro prazo<')),
        inPanel(limitedTab, (panel) => panel.replace(`>${escapeHtml(liveLimited(limitedTab)!.code)}<`, `>${escapeHtml(limitedTab.code ?? '')}<`)),
      ]
    : []),
  inPanel(firstTab, (panel) => panel.replace(hrefOf(firstTab.storeUrl), 'href="/outra"')),
  // O artigo aparece no story e na lista do painel: troca todas as ocorrências, senão a outra o esconderia.
  inPanel(articleTab, (panel) => panel.split(hrefOf(articleTab.articles[0].href)).join('href="/outra"')),
  inPanel(firstTab, (panel) => panel.replace(openPanel(firstTab), `${openPanel(firstTab)}><a href="/reviews/artigo-a-mais"></a`)),
];
for (const broken of brokenHomes) {
  assert.notEqual(broken, homeBody, 'a mutação do autoteste da home não achou o trecho');
  assert.ok(homeProblems(broken, homeExpected).length > 0, 'o guarda da home deixou passar uma home errada');
}

// Pausar uma loja em couponsData.ts tira a aba e o painel dela: sem a loja nos dados e no HTML, o guarda
// não pode acusar nada pelo nome dela.
for (const slug of ['yesstyle', 'shein', 'nestle-nutre']) {
  const tab = homeExpected.tabs.find((item) => item.slug === slug);
  // A aba que abre com a página não entra: pausada de verdade, a seguinte abriria com as imagens, e apagar o
  // painel no HTML não reproduz isso (a loja do artigo mais novo vira a primeira, como a YesStyle com a KB1).
  if (!tab || tab === homeExpected.tabs[0]) continue;
  const paused = inPanel(tab, () => '');
  assert.notEqual(paused, homeBody, `a loja ${slug} pausada: o autoteste não achou o painel`);
  assert.deepEqual(
    homeProblems(paused, { ...homeExpected, tabs: homeExpected.tabs.filter((item) => item !== tab) }),
    [],
    `/: home sem a loja ${slug}`
  );
}

// O que um artigo novo pode criar ou desfazer (loja sem artigo, loja com "Ver os N artigos") não dá para
// mutar no HTML: o painel é que está certo e a expectativa é que muda, com a primeira loja, qualquer que seja.
const withFirstTab = (change: Partial<HomeTab>, html = homeBody) => ({
  html,
  expected: { ...homeExpected, tabs: [{ ...firstTab, ...change }, ...homeExpected.tabs.slice(1)] },
});
const wrongExpectations = [
  // Sem artigo, com um aviso que o painel não traz (o painel perde os links de artigo, para só o aviso faltar).
  withFirstTab(
    { articles: [], emptyText: 'Aviso que o painel não tem' },
    inPanel(firstTab, (panel) => panel.replace(/href="\/reviews\/[^"/]+"/g, 'href="/outra"'))
  ),
  // "Ver os N artigos" com o link de outra página e, em seguida, com o texto de outro.
  withFirstTab({ allArticles: { href: '/reviews/loja/x', label: firstTab.label } }),
  withFirstTab({ allArticles: { href: firstTab.storePageUrl, label: 'Ver os 9 artigos' } }),
  // Sem o "Ver os N artigos" na expectativa, com um link de subpágina no painel.
  withFirstTab(
    { allArticles: undefined },
    inPanel(firstTab, (panel) => panel.replace(openPanel(firstTab), `${openPanel(firstTab)}><a href="/reviews/loja/x"></a`))
  ),
];
for (const { html, expected } of wrongExpectations) {
  assert.ok(homeProblems(html, expected).length > 0, 'o guarda da home deixou passar uma home errada');
}

// Os slugs dos links de artigo e das bolinhas (subpágina de loja, ou "outros" na bolinha da casa) de um
// trecho do HTML, na ordem.
const articleLinksIn = (html: string) =>
  [...html.matchAll(/<a\b[^>]*\bhref="\/reviews\/([^"/?#]+)"/g)].map(([, slug]) => slug);
const storeLinksIn = (html: string) =>
  [...html.matchAll(/<a\b[^>]*\bhref="\/reviews\/(?:loja\/([^"/?#]+)|(outros))"/g)].map(([, store, others]) => store ?? others);

// A estante (ReviewsBrowser) no HTML do servidor: os 12 primeiros artigos na ordem "Mais novos", cada
// link com o anel de foco da casa, nenhum nome de transição (a foto só o ganha no clique: no HTML, o
// review-hero- fica só no data-vt-name) e a busca com rótulo só quando a página tem busca.
function assertShelfPage(
  where: string,
  body: string,
  expected: { articles: readonly { slug: string }[]; searchLabel: string | null }
) {
  const list = between(body, '<ul data-estante="grade"', ['</ul>']);
  assert.ok(list, `${where}: sem a estante`);
  assert.deepEqual(
    articleLinksIn(list),
    expected.articles.slice(0, GRID_PAGE_SIZE).map(({ slug }) => slug),
    `${where}: os ${GRID_PAGE_SIZE} primeiros artigos, do mais novo`
  );
  for (const [tag] of list.matchAll(/<a\b[^>]*\bhref="\/reviews\/[^"/]+"[^>]*>/g)) {
    assert.match(tag, /\bclass="[^"]* focus-visible:outline-marinho[ "]/, `${where}: cartão sem o anel de foco da casa: ${tag}`);
  }
  assert.ok(!body.includes('view-transition-name'), `${where}: nome de transição no HTML`);
  const heroNames = body.match(/data-vt-name="review-hero-/g)?.length ?? 0;
  assert.ok(heroNames > 0, `${where}: nenhuma foto com o nome da transição (data-vt-name)`);
  assert.equal(body.match(/review-hero-/g)?.length ?? 0, heroNames, `${where}: review-hero- fora do data-vt-name`);
  const label = body.match(/<label for="busca-estante"[^>]*>([^<]*)<\/label>/)?.[1];
  assert.equal(body.includes('role="search"'), expected.searchLabel !== null, `${where}: busca onde não devia, ou faltando`);
  assert.equal(label === undefined ? null : decodeHtml(label), expected.searchLabel, `${where}: rótulo da busca`);
}

// Os nomes dos itens do CollectionPage da página (JSON-LD), na ordem.
function assertCollectionNames(where: string, html: string, titles: readonly string[]) {
  const collection = jsonLdOf(html).find((schema) => schema['@type'] === 'CollectionPage');
  const names = collection?.mainEntity?.itemListElement?.map((item: { name: string }) => item.name);
  assert.deepEqual(names, titles, `${where}: nomes dos itens do CollectionPage`);
}

// /reviews: o h1 (um só), a estante, as Novidades (os 12 artigos mais novos com o selo "Novo" e o "Ver todos" quando há mais), as bolinhas das
// lojas com subpágina e o JSON-LD de lista com a imagem de compartilhamento (assertListPageSeo, mais
// abaixo no arquivo, é uma declaração de função e vale aqui).
const reviewsHub = getReviewsHubContent(publishedReviews);
const reviewsFile = builtFile(`${SITE_URL}/reviews`);
assert.ok(reviewsFile, '/reviews: página não gerada no build');
const reviewsHtml = read(reviewsFile);
const reviewsBody = bodyOf(reviewsHtml);
const reviewsH1s = [...reviewsBody.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1));
assert.equal(reviewsH1s.length, 1, `/reviews: ${reviewsH1s.length} h1`);
assert.equal(reviewsH1s[0], 'Guias & Análises', '/reviews: h1');
const reviewsShelf = { articles: reviewsHub.articles, searchLabel: 'Buscar nos guias e análises' };
assertShelfPage('/reviews', reviewsBody, reviewsShelf);
assertListPageSeo('/reviews', reviewsHtml, { items: reviewsHub.articles.length, image: reviewsHub.socialImage });
const reviewsTitles = reviewsHub.articles.map(({ title }) => title);
assertCollectionNames('/reviews', reviewsHtml, reviewsTitles);
const reviewsNewRow = between(reviewsBody, 'id="titulo-novidades"', ['</section>']);
assert.deepEqual(articleLinksIn(reviewsNewRow), reviewsHub.newArticles.map(({ slug }) => slug), '/reviews: Novidades');
assert.ok(reviewsHub.newArticles.length <= NEW_ROW_LIMIT, `/reviews: Novidades com mais de ${NEW_ROW_LIMIT} artigos`);
assert.equal(
  reviewsNewRow.match(/<li\b/g)?.length ?? 0,
  reviewsHub.newArticles.length,
  '/reviews: Novidades com um cartão por artigo da fila'
);
// O "Ver todos" só existe com a fila cortada, e o destino dele (o título da estante) está na página.
assert.equal(
  /<a\b[^>]*\bhref="#titulo-estante"/.test(reviewsNewRow),
  reviewsHub.newArticlesTotal > reviewsHub.newArticles.length,
  '/reviews: Ver todos das Novidades'
);
assert.ok(/<h2\b[^>]*\bid="titulo-estante"/.test(reviewsBody), '/reviews: sem o h2#titulo-estante, destino do Ver todos');
assert.deepEqual(
  storeLinksIn(between(reviewsBody, 'id="titulo-por-loja"', ['</section>'])),
  reviewsHub.stores.map(({ slug }) => slug),
  '/reviews: bolinhas das lojas'
);
assert.equal(
  storeLinksIn(between(reviewsBody, 'id="titulo-por-loja"', ['</section>'])).at(-1),
  reviewsHub.stores.at(-1)?.slug,
  '/reviews: a última bolinha'
);
assert.ok(!reviewsHtml.includes('data-reveal'), '/reviews: data-reveal no HTML');

// Os guardas acusam cada defeito: sem a lista, ordem trocada, cartão sem o anel, nome de transição no
// HTML, busca sobrando ou faltando e itens do CollectionPage em outra ordem.
{
  const withoutSearch = reviewsBody
    .replaceAll('role="search"', 'data-x="search"')
    .replace(/<label for="busca-estante"[^>]*>[^<]*<\/label>/, '');
  assert.ok(
    !withoutSearch.includes('role="search"') && !withoutSearch.includes('<label for="busca-estante"'),
    '/reviews: o controle de busca faltando não tirou a busca do HTML'
  );
  const listStart = reviewsBody.indexOf('<ul data-estante="grade"');
  const withoutRing =
    reviewsBody.slice(0, listStart) + reviewsBody.slice(listStart).replace('focus-visible:outline-marinho', '');
  assert.throws(() => assertShelfPage('/reviews', reviewsBody.replace('data-estante="grade"', 'data-x="grade"'), reviewsShelf), /sem a estante/);
  assert.throws(
    () => assertShelfPage('/reviews', reviewsBody, { ...reviewsShelf, articles: [...reviewsShelf.articles].reverse() }),
    /primeiros artigos/
  );
  assert.throws(() => assertShelfPage('/reviews', withoutRing, reviewsShelf), /anel de foco/);
  assert.throws(
    () => assertShelfPage('/reviews', reviewsBody.replace('<ul data-estante="grade"', '<p style="view-transition-name:x"></p><ul data-estante="grade"'), reviewsShelf),
    /nome de transição/
  );
  assert.throws(
    () => assertShelfPage('/reviews', reviewsBody.replace('data-vt-name="review-hero-', 'data-x="review-hero-'), reviewsShelf),
    /review-hero- fora do data-vt-name/
  );
  assert.throws(
    () => assertShelfPage('/reviews', reviewsBody.replaceAll(/ data-vt-name="review-hero-[^"]*"/g, ''), reviewsShelf),
    /nenhuma foto com o nome da transição/
  );
  assert.throws(() => assertShelfPage('/reviews', reviewsBody, { ...reviewsShelf, searchLabel: null }), /busca onde/);
  assert.throws(() => assertShelfPage('/reviews', withoutSearch, reviewsShelf), /busca onde/);
  assert.throws(
    () => assertCollectionNames('/reviews', reviewsHtml, [...reviewsTitles].reverse()),
    /nomes dos itens do CollectionPage/
  );
}

// O <head> e o JSON-LD de uma página que lista artigos (/reviews, subpágina de loja e página de data): a imagem
// de compartilhamento (assertShareImage), o idioma, um CollectionPage com um item por artigo e um
// BreadcrumbList que termina na página.
function assertListPageSeo(pagePath: string, html: string, expected: { items: number; image: SocialImage }) {
  const head = headOf(html);
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, `${pagePath}: sem canonical`);

  assertShareImage(pagePath, head, expected.image);
  assert.equal(metaOf(head, 'og:locale'), LOCALES.pt.openGraphLocale, `${pagePath}: og:locale`);

  const schemas = jsonLdOf(html);
  const collection = schemas.find((schema) => schema['@type'] === 'CollectionPage');
  assert.equal(collection?.url, canonical, `${pagePath}: url do CollectionPage`);
  assert.equal(collection?.mainEntity?.itemListElement?.length, expected.items, `${pagePath}: itens do CollectionPage`);
  const breadcrumb = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumb?.itemListElement?.at(-1)?.item, canonical, `${pagePath}: último item do BreadcrumbList`);
}

// O guarda passa no HTML certo (uma capa ou o logo do site) e falha em cada defeito, com a mensagem do
// defeito e nenhuma outra: og:image de outra imagem (sozinho ou junto com o cartão do X), inclusive o
// logo no lugar da capa e a capa no lugar do logo, cartão do X com outra imagem, alt trocado ou vazio,
// página sem nome do site ou com outro idioma, lista de outro tamanho e CollectionPage ou
// BreadcrumbList que apontam para outra página.
{
  const page = '/reviews/loja/fixture';
  const canonical = `${SITE_URL}${page}`;
  const image = { url: 'https://cdn.emcasacomcecilia.com/v1/image/fixture.webp', alt: 'Capa de teste' };
  const other = 'https://cdn.emcasacomcecilia.com/v1/image/outra.webp';
  const right = {
    ogImage: image.url,
    twitterImage: image.url,
    alt: image.alt,
    siteName: SITE_NAME,
    locale: 'pt_BR',
    items: 2,
    collectionUrl: canonical,
    lastCrumb: canonical,
  };
  const fixture = (defect: Partial<typeof right> = {}) => {
    const { ogImage, twitterImage, alt, siteName, locale, items, collectionUrl, lastCrumb } = { ...right, ...defect };
    const itemList = Array.from({ length: items }, (_, index) => ({ '@type': 'ListItem', position: index + 1 }));
    const schemas = [
      { '@type': 'CollectionPage', url: collectionUrl, mainEntity: { '@type': 'ItemList', itemListElement: itemList } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', item: SITE_URL }, { '@type': 'ListItem', item: lastCrumb }] },
    ];
    return [
      `<head><link rel="canonical" href="${canonical}"/>`,
      `<meta property="og:site_name" content="${siteName}"/><meta property="og:locale" content="${locale}"/>`,
      `<meta property="og:image" content="${ogImage}"/><meta property="og:image:alt" content="${alt}"/>`,
      `<meta name="twitter:image" content="${twitterImage}"/></head>`,
      `<body>${schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join('')}</body>`,
    ].join('');
  };
  assertListPageSeo(page, fixture(), { items: 2, image });
  // Página de data sem capa em nenhum artigo: o logo do site, com o alt dele.
  const siteLogo = { url: 'https://cdn.emcasacomcecilia.com/v1/image/logo.png', alt: SITE_NAME };
  const logoPage = fixture({ ogImage: siteLogo.url, twitterImage: siteLogo.url, alt: SITE_NAME });
  assertListPageSeo(page, logoPage, { items: 2, image: siteLogo });
  const failures: Array<[string, RegExp, string]> = [
    [fixture({ ogImage: other, twitterImage: other }), /: og:image diferente da esperada/, 'og:image e cartão do X de outra imagem passam'],
    [fixture({ ogImage: other }), /: og:image diferente da esperada/, 'og:image de outra imagem, com o cartão do X certo, passa'],
    [fixture({ twitterImage: other }), /: twitter:image diferente do og:image/, 'cartão do X de outra imagem passa'],
    [fixture({ ogImage: '/images/capa.webp', twitterImage: '/images/capa.webp' }), /: og:image diferente da esperada/, 'og:image relativo passa'],
    [logoPage, /: og:image diferente da esperada/, 'o logo no lugar da capa esperada passa'],
    [fixture({ alt: 'Outro alt' }), /: og:image:alt/, 'alt trocado passa'],
    [fixture({ alt: '' }), /: og:image:alt/, 'alt vazio passa'],
    [fixture({ siteName: '' }), /: og:site_name/, 'og:site_name vazio passa'],
    [fixture({ locale: 'en_US' }), /: og:locale/, 'og:locale de outro idioma passa'],
    [fixture({ items: 1 }), /: itens do CollectionPage/, 'lista de outro tamanho passa'],
    [fixture({ collectionUrl: `${SITE_URL}/reviews` }), /: url do CollectionPage/, 'CollectionPage de outra página passa'],
    [fixture({ lastCrumb: `${SITE_URL}/reviews` }), /: último item do BreadcrumbList/, 'BreadcrumbList de outra página passa'],
  ];
  for (const [html, message, why] of failures) {
    assert.throws(() => assertListPageSeo(page, html, { items: 2, image }), message, why);
  }
  assert.throws(
    () => assertListPageSeo(page, fixture(), { items: 2, image: siteLogo }),
    /: og:image diferente da esperada/,
    'a capa de um artigo no lugar do logo esperado passa'
  );
}

// O lastmod de uma página de lista no sitemap é a data do artigo mais novo dela: a da atualização, ou
// a da publicação.
function assertSitemapLastmod(pagePath: string, articles: readonly { updatedAt?: string; publishedAtISO?: string }[]) {
  const newestDate = articles.map((article) => article.updatedAt ?? article.publishedAtISO).filter(Boolean).sort().at(-1);
  assert.ok(newestDate, `${pagePath}: nenhum artigo com data`);
  const sitemapEntry = sitemapBody.split('<url>').find((chunk) => chunk.includes(`<loc>${SITE_URL}${pagePath}</loc>`));
  assert.equal(sitemapEntry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1], newestDate, `${pagePath}: lastmod no sitemap.xml`);
}

// A trilha visível de uma subpágina de loja, de /videos ou de uma página de vídeo (o <nav> com o rótulo da trilha dos artigos em português), item por
// item: o nome, o endereço e o aria-current.
const PAGE_TRAIL_LABEL = getArticleCopy('pt').breadcrumbLabel;
function pageTrailOf(body: string) {
  const nav = between(body, `<nav aria-label="${PAGE_TRAIL_LABEL}"`, ['</nav>']);
  return [...nav.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => {
    const href = item.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1];
    return {
      name: textOf(item).replace(/›$/, '').trim(),
      href: href === undefined ? null : decodeHtml(href),
      current: /<span\b[^>]*\baria-current="page"/.test(item),
    };
  });
}

// Os itens da trilha com o nome e o endereço da lista da página; o último é a própria página, um
// <span aria-current="page"> sem link. O BreadcrumbList do JSON-LD tem os mesmos nomes e as mesmas URLs.
function assertPageTrail(pagePath: string, html: string, trail: readonly { name: string; path: string }[]) {
  const crumbs = pageTrailOf(bodyOf(html));
  assert.deepEqual(
    crumbs,
    trail.map(({ name, path }, index) => {
      const last = index === trail.length - 1;
      return { name, href: last ? null : path, current: last };
    }),
    `${pagePath}: trilha visível`
  );
  assert.deepEqual(
    schemaTrailOf(jsonLdOf(html).find((schema) => schema['@type'] === 'BreadcrumbList')),
    crumbs.map(({ name, href }) => ({ name, url: new URL(href ?? pagePath, SITE_URL).href })),
    `${pagePath}: trilha visível diferente do BreadcrumbList`
  );
}

// O h2 da estante na subpágina fica só para o leitor de tela (o h1 já é o título).
const STORE_SHELF_HEADING = 'Lista de artigos';
const STORE_ALL_REVIEWS_LABEL = 'Ver todos os guias e análises';

// Subpágina de cada loja com 3 artigos ou mais: o h1 (um só), o canonical, a trilha visível (nome, endereço
// e aria-current) igual ao BreadcrumbList, a estante (com o h2 só para leitor de tela, busca só acima de 12
// artigos e só as categorias da loja), o link da página da loja, Outras lojas sem a loja da página, o link
// para todos os guias, a imagem de compartilhamento, o JSON-LD e a data no sitemap.
const storeArticleSlugs = getStoreArticlePageSlugs(publishedReviews);
for (const slug of storeArticleSlugs) {
  const page = getStoreShelfContent(publishedReviews, slug);
  const storeReviews = getStoreArticlesPage(publishedReviews, slug)?.articles;
  assert.ok(page && storeReviews, `${slug}: sem dados da subpágina`);
  const pagePath = page.path;
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  const body = bodyOf(html);
  assert.equal(headOf(html).match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${SITE_URL}${pagePath}`, `${pagePath}: canonical`);
  const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1));
  assert.equal(h1s.length, 1, `${pagePath}: ${h1s.length} h1`);
  assert.equal(h1s[0], page.title, `${pagePath}: h1`);
  assert.ok(body.includes(hrefOf(page.storePageUrl)), `${pagePath}: sem o link de ${page.storePageUrl}`);
  assert.ok(!html.includes('data-reveal'), `${pagePath}: data-reveal no HTML`);

  assertPageTrail(pagePath, html, page.trail);

  assertShelfPage(pagePath, body, { articles: page.articles, searchLabel: page.search?.label ?? null });
  const shelfTitle = [...body.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g)].find(([, attributes]) => /\bid="titulo-estante"/.test(attributes));
  assert.ok(shelfTitle, `${pagePath}: sem o h2#titulo-estante`);
  assert.match(shelfTitle[1], /\bclass="(?:[^"]*\s)?sr-only(?:\s[^"]*)?"/, `${pagePath}: h2 da estante visível, sem a classe sr-only`);
  assert.equal(textOf(shelfTitle[2]), STORE_SHELF_HEADING, `${pagePath}: texto do h2 da estante`);
  assert.equal(body.includes('data-categorias="true"'), page.categories.length > 1, `${pagePath}: categorias onde não devia, ou faltando`);
  const chips = between(body, 'data-categorias="true"', ['</div>']);
  assert.deepEqual(
    [...chips.matchAll(/<button\b[^>]*aria-pressed="(?:true|false)"[^>]*>([^<]*)<\/button>/g)].map(([, label]) => decodeHtml(label)),
    page.categories.length > 1 ? ['Todos', ...page.categories.map(({ label }) => label)] : [],
    `${pagePath}: categorias da loja`
  );
  // Sem outras lojas, a seção nem é desenhada (ReviewsStoreStrip devolve null): o título tem de estar ausente.
  if (page.otherStores.length === 0) {
    assert.ok(!body.includes('id="titulo-outras-lojas"'), `${pagePath}: Outras lojas sem nenhuma outra loja`);
  } else {
    assert.deepEqual(
      storeLinksIn(between(body, 'id="titulo-outras-lojas"', ['</section>'])),
      page.otherStores.map((store) => store.slug),
      `${pagePath}: Outras lojas`
    );
  }
  const allReviewsLink = [...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].find(
    ([, attributes, content]) => /\bhref="\/reviews"/.test(attributes) && textOf(content) === STORE_ALL_REVIEWS_LABEL
  );
  assert.ok(allReviewsLink, `${pagePath}: sem o link "${STORE_ALL_REVIEWS_LABEL}" para /reviews`);

  const store = getCouponBySlug(slug);
  assert.ok(store, `${pagePath}: sem a loja ${slug} em couponsData`);
  assertListPageSeo(pagePath, html, { items: page.articles.length, image: getStoreSocialImage(store) });
  assertCollectionNames(pagePath, html, page.articles.map(({ title }) => title));
  assertSitemapLastmod(pagePath, storeReviews);
}

// /reviews/outros: o h1 (um só), o canonical, a trilha visível igual ao BreadcrumbList, a estante e seus cartões
// (os de getOthersShelfContent), a bolinha da casa no topo, nenhum link para /cupons/ no miolo (a página não tem
// botão de código), Outras lojas só com as lojas, o link para todos os guias, a imagem de compartilhamento, o
// JSON-LD de lista e a data no sitemap. Sem artigos suficientes (menos de 3), a página não existe nem no sitemap.
{
  const pagePath = '/reviews/outros';
  const page = getOthersShelfContent(publishedReviews);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  if (!page) {
    assert.ok(!file, `${pagePath}: página gerada sem artigos suficientes`);
    assert.ok(!sitemapBody.includes(`<loc>${SITE_URL}${pagePath}</loc>`), `${pagePath}: no sitemap sem artigos suficientes`);
    assert.ok(!reviewsHub.stores.some(({ slug }) => slug === 'outros'), '/reviews: bolinha Outros sem a página');
  } else {
    assert.ok(file, `${pagePath}: página não gerada no build`);
    const html = read(file);
    const body = bodyOf(html);
    const main = between(body, '<main', ['</main>']);
    assert.equal(headOf(html).match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${SITE_URL}${pagePath}`, `${pagePath}: canonical`);
    const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1));
    assert.deepEqual(h1s, ['Outros artigos'], `${pagePath}: h1`);
    assert.ok(!html.includes('data-reveal'), `${pagePath}: data-reveal no HTML`);
    assert.deepEqual(page.trail.map(({ name }) => name), ['Início', 'Guias & Análises', 'Outros'], `${pagePath}: trilha`);
    assertPageTrail(pagePath, html, page.trail);

    assertShelfPage(pagePath, body, { articles: page.articles, searchLabel: page.search?.label ?? null });
    const heading = [...body.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g)].find(([, attributes]) => /\bid="titulo-estante"/.test(attributes));
    assert.ok(heading, `${pagePath}: sem o h2#titulo-estante`);
    assert.match(heading[1], /\bclass="(?:[^"]*\s)?sr-only(?:\s[^"]*)?"/, `${pagePath}: h2 da estante visível`);
    assert.equal(textOf(heading[2]), STORE_SHELF_HEADING, `${pagePath}: texto do h2 da estante`);
    assert.equal(body.includes('data-categorias="true"'), page.categories.length > 1, `${pagePath}: categorias onde não devia, ou faltando`);

    const beforeH1 = main.slice(0, main.indexOf('<h1'));
    assert.ok(beforeH1.includes('lucide-house'), `${pagePath}: sem a casa na bolinha do topo`);
    assert.ok(!/<img\b/.test(beforeH1), `${pagePath}: imagem na bolinha do topo`);
    assert.ok(!main.includes('href="/cupons/'), `${pagePath}: link para uma página de cupom`);

    assert.deepEqual(
      storeLinksIn(between(body, 'id="titulo-outras-lojas"', ['</section>'])),
      page.otherStores.map(({ slug }) => slug),
      `${pagePath}: Outras lojas`
    );
    assert.ok(!page.otherStores.some(({ slug }) => slug === 'outros'), `${pagePath}: Outras lojas com a própria Outros`);
    const allReviewsLink = [...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].find(
      ([, attributes, content]) => /\bhref="\/reviews"/.test(attributes) && textOf(content) === STORE_ALL_REVIEWS_LABEL
    );
    assert.ok(allReviewsLink, `${pagePath}: sem o link "${STORE_ALL_REVIEWS_LABEL}" para /reviews`);

    assertListPageSeo(pagePath, html, { items: page.articles.length, image: page.socialImage });
    assertCollectionNames(pagePath, html, page.articles.map(({ title }) => title));
    const othersSlugs = new Set(page.articles.map(({ slug }) => slug));
    assertSitemapLastmod(pagePath, publishedReviews.filter((review) => othersSlugs.has(review.slug)));

    // A Outros fecha o "Outras lojas" de toda subpágina de loja.
    for (const slug of storeArticleSlugs) {
      const store = getStoreShelfContent(publishedReviews, slug);
      const storeFile = store && builtFile(`${SITE_URL}${store.path}`);
      assert.ok(store && storeFile, `${slug}: subpágina para a Outros`);
      assert.equal(
        storeLinksIn(between(bodyOf(read(storeFile)), 'id="titulo-outras-lojas"', ['</section>'])).at(-1),
        'outros',
        `${store.path}: Outras lojas sem a Outros no fim`
      );
    }

    // A leitura das bolinhas pega a das lojas e a da Outros, e deixa o link de artigo de fora.
    assert.deepEqual(
      storeLinksIn('<a class="x" href="/reviews/loja/damie">D</a><a href="/reviews/outros">O</a><a href="/reviews/poltrona">P</a>'),
      ['damie', 'outros'],
      'storeLinksIn: as bolinhas de loja e a Outros, sem artigo'
    );
  }
}

// Os guardas da trilha acusam cada defeito: o último item com outro nome, o endereço de um item trocado, o
// último item sem o aria-current e um BreadcrumbList com outro nome ou outra URL.
{
  const [slug] = storeArticleSlugs;
  const page = getStoreShelfContent(publishedReviews, slug);
  const file = page && builtFile(`${SITE_URL}${page.path}`);
  assert.ok(page && file, 'sem subpágina para o controle da trilha');
  const html = read(file);
  assertPageTrail(page.path, html, page.trail);

  const navStart = html.indexOf(`<nav aria-label="${PAGE_TRAIL_LABEL}"`);
  const navEnd = html.indexOf('</nav>', navStart);
  assert.ok(navStart >= 0 && navEnd > navStart, 'sem a trilha para o controle da trilha');
  const inNav = (edit: (nav: string) => string) => html.slice(0, navStart) + edit(html.slice(navStart, navEnd)) + html.slice(navEnd);
  const inBreadcrumb = (edit: (items: Array<{ name: string; item: string }>) => void) =>
    html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (script, json) => {
      const schema = JSON.parse(json);
      if (schema['@type'] !== 'BreadcrumbList') return script;
      edit(schema.itemListElement);
      return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
    });

  const visibleDefects: Array<[string, string]> = [
    [inNav((nav) => nav.replace(`>${escapeHtml(page.title)}<`, '>Outro título<')), 'o último item com outro nome passa'],
    [inNav((nav) => nav.replace('href="/reviews"', 'href="/outra-pagina"')), 'o endereço trocado de "Guias & Análises" passa'],
    [inNav((nav) => nav.replace(' aria-current="page"', '')), 'o último item sem aria-current passa'],
  ];
  for (const [mutated, why] of visibleDefects) {
    assert.notEqual(mutated, html, `o controle da trilha não mudou nada: ${why}`);
    assert.throws(() => assertPageTrail(page.path, mutated, page.trail), /: trilha visível(?! diferente do BreadcrumbList)/, why);
  }

  const schemaDefects: Array<[string, string]> = [
    [inBreadcrumb((items) => void (items[1].name = 'Outro nome')), 'um nome trocado no BreadcrumbList passa'],
    [inBreadcrumb((items) => void (items[1].item = `${SITE_URL}/outra-pagina`)), 'uma URL trocada no BreadcrumbList passa'],
  ];
  for (const [mutated, why] of schemaDefects) {
    assert.notEqual(mutated, html, `o controle do BreadcrumbList não mudou nada: ${why}`);
    assert.throws(() => assertPageTrail(page.path, mutated, page.trail), /: trilha visível diferente do BreadcrumbList/, why);
  }
}

// Página de cada data com edição no home-events.json: o h1, o canonical, a imagem de compartilhamento,
// o JSON-LD, a data no sitemap e um card por artigo, com o "Ver o código" levando à aba da loja na
// vitrine ou, na loja fora dela (hideFromPortugueseHome), à página da loja em /cupons.
const eventHubPaths = getEventHubPaths(homeEventsConfig, publishedReviews);
for (const hubPath of eventHubPaths) {
  const file = builtFile(`${SITE_URL}${hubPath}`);
  assert.ok(file, `${hubPath}: página não gerada no build`);
  // Como na home: a data vale pela hora em que a página foi gerada.
  const page = getEventHubPage(homeEventsConfig, publishedReviews, hubPath.slice(1), fs.statSync(file).mtime);
  assert.ok(page, `${hubPath}: sem edição`);
  const html = read(file);
  const body = bodyOf(html);
  assert.equal(headOf(html).match(/<link rel="canonical" href="([^"]+)"/)?.[1], `${SITE_URL}${hubPath}`, `${hubPath}: canonical`);
  assert.equal(textOf(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''), page.title, `${hubPath}: h1`);
  // A capa é a que os dados escolhem (getEventHubPage, testada no test:home-events): a do artigo mais
  // novo, ou o logo do site.
  assertListPageSeo(hubPath, html, { items: page.cards.length, image: page.socialImage });
  const cardSlugs = new Set(page.cards.map((card) => card.slug));
  assertSitemapLastmod(hubPath, publishedReviews.filter((review) => cardSlugs.has(review.slug)));
  for (const card of page.cards) {
    assert.ok(body.includes(hrefOf(card.href)), `${hubPath}: sem o card de ${card.slug}`);
    if (card.codeLink) {
      const [, tabSlug, pageSlug] = card.codeLink.href.match(/^(?:\/#loja-([a-z0-9-]+)|\/cupons\/([a-z0-9-]+))$/) ?? [];
      const codeStore = getCouponBySlug(tabSlug ?? pageSlug ?? '');
      assert.ok(codeStore, `${hubPath}: "Ver o código" de ${card.slug} fora da vitrine e da página da loja`);
      assert.equal(
        pageSlug !== undefined,
        codeStore.hideFromPortugueseHome === true,
        `${hubPath}: "Ver o código" de ${card.slug} leva à aba da vitrine, e só a loja fora dela, à página em /cupons`
      );
      assert.ok(body.includes(hrefOf(card.codeLink.href)), `${hubPath}: sem o "Ver o código" de ${card.slug}`);
    }
  }
}

// /videos: um h1, o destaque, a grade com todos os vídeos na ordem e o anel de foco, os chips das lojas com 2
// ou mais vídeos ("Todos" escolhido), a trilha igual ao BreadcrumbList, o JSON-LD de lista com a imagem, o
// canal com o "Inscrever-se no canal" (quando a API respondeu no build) e nenhum nome de transição no HTML
// (no HTML, o video-player- fica só no data-vt-name).
const videoSources = { reviews: publishedReviews, recipes };
const videosHub = getVideosHubContent(videoSources);
const videoLinksIn = (html: string) => [...html.matchAll(/<a\b[^>]*\bhref="\/videos\/([^"/?#]+)"/g)].map(([, slug]) => slug);
// Os videoId dos vídeos que têm página no site (só os do YouTube têm um): o canal e a home abrem a página
// desses, nunca o YouTube.
const videoIdsWithPage = new Set<string>(videoPages.flatMap((page) => (page.kind === 'youtube' ? [page.videoId] : [])));
assert.ok(videoIdsWithPage.size > 0, 'video-pages.js sem nenhum vídeo do YouTube: a trava do canal e da home ficaria vazia');
function assertNoYoutubeLinkForPage(where: string, section: string) {
  for (const [, id] of section.matchAll(/<a\b[^>]*\bhref="https:\/\/www\.youtube\.com\/watch\?v=([^"&]+)"/g)) {
    assert.ok(!videoIdsWithPage.has(id), `${where}: vídeo com página no site abrindo o YouTube: ${id}`);
  }
}
const videosFile = builtFile(`${SITE_URL}/videos`);
assert.ok(videosFile, '/videos: página não gerada no build');
const videosHtml = read(videosFile);
const videosBody = bodyOf(videosHtml);
assert.deepEqual(
  [...videosBody.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1)),
  ['Vídeos'],
  '/videos: h1'
);
const featuredLinks = videoLinksIn(between(videosBody, 'aria-labelledby="titulo-destaque"', ['</section>']));
assert.equal(
  featuredLinks.filter((slug) => slug === videosHub.featured.slug).length,
  2,
  `/videos: o destaque tem de ter dois links para ${videosHub.featured.slug}, a miniatura e o título`
);
assert.deepEqual([...new Set(featuredLinks)], [videosHub.featured.slug], '/videos: destaque');
const videosGrid = between(videosBody, '<ul data-estante="videos"', ['</ul>']);
assert.deepEqual(videoLinksIn(videosGrid), videosHub.videos.map(({ slug }) => slug), '/videos: a grade, do mais novo');
for (const [tag] of videosGrid.matchAll(/<a\b[^>]*>/g)) {
  assert.match(tag, /\bclass="[^"]* focus-visible:outline-marinho[ "]/, `/videos: cartão sem o anel de foco da casa: ${tag}`);
}
const videoChips = [...between(videosBody, 'data-lojas="true"', ['</div>']).matchAll(/<button\b([^>]*)>([^<]*)<\/button>/g)];
assert.deepEqual(
  videoChips.map(([, , label]) => decodeHtml(label)),
  ['Todos', ...videosHub.stores.map(({ name }) => name)],
  '/videos: chips'
);
assert.deepEqual(
  videoChips.map(([, attributes]) => attributes.includes('aria-pressed="true"')),
  videoChips.map((_, index) => index === 0),
  '/videos: só "Todos" escolhido no HTML'
);
assert.ok(!videosBody.includes('view-transition-name'), '/videos: nome de transição no HTML');
const videoMorphNames = videosBody.match(/data-vt-name="video-player-/g)?.length ?? 0;
assert.ok(videoMorphNames > 0, '/videos: nenhuma miniatura com o nome da transição (data-vt-name)');
assert.equal(videosBody.match(/video-player-/g)?.length ?? 0, videoMorphNames, '/videos: video-player- fora do data-vt-name');
assertPageTrail('/videos', videosHtml, VIDEOS_TRAIL);
assertListPageSeo('/videos', videosHtml, { items: videosHub.videos.length, image: videosHub.socialImage });
assertCollectionNames('/videos', videosHtml, videosHub.videos.map(({ title }) => title));
// O canal some, com razão, quando a API do YouTube falha ou a chave falta na hora do build; cobrar a seção
// derrubaria um deploy por um soluço externo. Por isso estas travas só valem com a seção no HTML: um bug que
// a tire com a API respondendo não é pego aqui, e só aparece como "canal: ausente" na linha final do log.
const videosChannel = between(videosBody, 'aria-labelledby="titulo-canal"', ['</section>']);
if (videosChannel) {
  assertNoYoutubeLinkForPage('/videos', videosChannel);
  // O React escreve o target antes do href: o link é achado pelo endereço, e os atributos conferidos à parte.
  const subscribeLink = [...videosChannel.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].find(([, attributes]) =>
    attributes.includes(hrefOf(YOUTUBE_SUBSCRIBE_URL))
  );
  assert.ok(subscribeLink, '/videos: canal sem o "Inscrever-se no canal"');
  assert.ok(subscribeLink[1].includes('target="_blank"'), '/videos: "Inscrever-se no canal" sem aba nova');
  assert.equal(textOf(subscribeLink[2]), 'Inscrever-se no canal', '/videos: texto do "Inscrever-se no canal"');
}

// As páginas de vídeo (docs/GUIA-EDITORIAL-VIDEOS.md, seção 6): um h1, igual ao name do VideoObject; o player
// logo depois do h1 (nenhum <iframe>, <video>, imagem ou fila entre os dois), no formato do aspect e com o
// nome da transição da miniatura; um player só; o link da origem; o botão da loja e a duração só quando
// existem; "Mais vídeos" sem o vídeo aberto; a trilha igual ao BreadcrumbList; o JSON-LD sem "<" cru.
function assertVideoWatchPage(pagePath: string, html: string, content: VideoPageContent) {
  const body = bodyOf(html);
  const { video } = content;
  const article = between(body, '<article', ['</article>']);
  const videoObject = jsonLdOf(html).find((schema) => schema['@type'] === 'VideoObject');
  assert.equal(videoObject?.name, video.title, `${pagePath}: name do VideoObject`);
  assert.deepEqual(
    [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1)),
    [videoObject?.name],
    `${pagePath}: h1 diferente do name do VideoObject`
  );
  const afterH1 = body.slice(body.indexOf('</h1>'));
  const playerAt = afterH1.indexOf('data-player="');
  assert.ok(playerAt > 0, `${pagePath}: sem o player`);
  assert.doesNotMatch(afterH1.slice(0, playerAt), /<(?:iframe|video|img|ul)\b/, `${pagePath}: algo entre o h1 e o player`);
  const frame = afterH1.slice(playerAt).match(/^data-player="[^"]+"[^>]*>/)?.[0] ?? '';
  assert.ok(frame.startsWith(`data-player="${video.aspect}"`), `${pagePath}: player fora do formato ${video.aspect}`);
  // O nome vai até o `;` ou o `"` que fecha o style: um sufixo (video-player-<slug>-extra) não passa.
  assert.equal(frame.match(/view-transition-name:([^;"]+)/)?.[1], videoMorphName(video.slug), `${pagePath}: player sem o nome da transição`);
  assert.equal(body.match(/<(?:iframe|video)\b/g)?.length ?? 0, 1, `${pagePath}: mais de um player`);
  assert.ok(article.includes(`href="${video.source.href}"`), `${pagePath}: sem o link da origem`);
  const articleText = textOf(article);
  if (video.codeLink) {
    assert.ok(articleText.includes(video.codeLink.label), `${pagePath}: botão da loja onde não devia, ou faltando`);
    assert.ok(article.includes(`href="${video.codeLink.href}"`), `${pagePath}: botão sem a página de cupom`);
  } else {
    assert.ok(!articleText.includes('Ver o código'), `${pagePath}: botão da loja onde não devia, ou faltando`);
  }
  assert.equal(articleText.includes('Duração:'), video.duration !== null, `${pagePath}: duração onde não devia, ou faltando`);
  // Texto quebrado na tela e nos valores de alt, aria-label, title e meta (os atributos, não o HTML cru: um id
  // do YouTube ou um endereço pode ter essas letras). Na tela vale a palavra solta ou colada ("NaNmin",
  // "R$undefined": o `${x}min` que falha sai assim); só nos atributos exige-se a palavra inteira, porque um id
  // ou um endereço pode ter essas letras por acaso.
  assert.doesNotMatch(decodeHtml(article.replace(/<[^>]+>/g, ' ')), /undefined|NaN/, `${pagePath}: texto quebrado`);
  const BROKEN_WORD = /\bundefined\b|\bNaN\b/;
  const articleAttributes = [...article.matchAll(/\s(?:alt|aria-label|title)="([^"]*)"/g)].map(([, value]) => decodeHtml(value));
  const metaContents = [...headOf(html).matchAll(/<meta\b[^>]*\bcontent="([^"]*)"/g)].map(([, value]) => decodeHtml(value));
  assert.ok(articleAttributes.length > 0 && metaContents.length > 0, `${pagePath}: sem atributos de texto nem meta para conferir`);
  for (const value of [...articleAttributes, ...metaContents]) {
    assert.doesNotMatch(value, BROKEN_WORD, `${pagePath}: texto quebrado num atributo: ${value}`);
  }
  assert.deepEqual(
    videoLinksIn(between(body, 'aria-labelledby="titulo-mais-videos"', ['</section>'])),
    content.more.videos.map(({ slug }) => slug),
    `${pagePath}: Mais vídeos`
  );
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    assert.ok(!json.includes('<'), `${pagePath}: JSON-LD com "<" cru`);
  }
  assertPageTrail(pagePath, html, content.trail);
}

const videoWatchPages = videoPages.map((page) => {
  const pagePath = `/videos/${page.slug}`;
  const content = getVideoPageContent(videoSources, page.slug);
  assert.ok(content, `${pagePath}: sem conteúdo`);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  assertVideoWatchPage(pagePath, html, content);
  return { pagePath, html, content };
});

// Controles numa página com loja: cada defeito derruba a trava com a mensagem dele.
{
  const sample = videoWatchPages.find(({ content }) => content.video.codeLink);
  assert.ok(sample, 'controle: há página de vídeo com loja');
  const { pagePath, html, content } = sample;
  const otherAspect = content.video.aspect === 'horizontal' ? 'vertical' : 'horizontal';
  const label = content.video.codeLink?.label ?? '';
  const morphName = videoMorphName(content.video.slug);
  const failures: Array<[string, RegExp]> = [
    [html.replace('</h1>', '</h1><ul></ul>'), /algo entre o h1 e o player/],
    [html.replace(`data-player="${content.video.aspect}"`, `data-player="${otherAspect}"`), /player fora do formato/],
    [html.replace(/<h1\b([^>]*)>/, '<h1$1>Outro título '), /h1 diferente do name do VideoObject/],
    [html.replace('</article>', '<iframe></iframe></article>'), /mais de um player/],
    [html.split(escapeHtml(label)).join('Outro texto'), /botão da loja onde não devia, ou faltando/],
    // Só o nome da loja errado: o "Ver o código" continua na página, e o rótulo inteiro não.
    [html.split(escapeHtml(label)).join('Ver o código da OUTRA'), /botão da loja onde não devia, ou faltando/],
    [html.replace(`view-transition-name:${morphName}`, `view-transition-name:${morphName}-extra`), /player sem o nome da transição/],
    [html.replace('Sobre este vídeo</h2>', 'Sobre este vídeo</h2><p>undefined</p>'), /texto quebrado/],
    // Colado ao resto do texto, como sai de um `${x}min`: na tela o \b não pode deixar passar. A expressão
    // termina em "quebrado" para pegar a mensagem da tela, não a dos atributos (": texto quebrado num atributo").
    [html.replace('Sobre este vídeo</h2>', 'Sobre este vídeo</h2><p>NaNmin</p>'), /: texto quebrado$/],
    [html.replace('aria-label="Player do vídeo:', 'aria-label="undefined Player do vídeo:'), /texto quebrado num atributo/],
    [html.replace('<meta name="description" content="', '<meta name="description" content="NaN '), /texto quebrado num atributo/],
    [html.replace('aria-labelledby="titulo-mais-videos"', 'aria-labelledby="titulo-outro"'), /Mais vídeos/],
  ];
  for (const [mutated, message] of failures) {
    assert.notEqual(mutated, html, `controle: a mutação não achou o trecho (${message})`);
    assert.throws(() => assertVideoWatchPage(pagePath, mutated, content), message);
  }
}

// Os Últimos vídeos da home (quando a API do YouTube respondeu no build): o "Ver todos os vídeos"; o vídeo com
// página no site abre a página na mesma aba, e o do YouTube numa aba nova, com rel="noopener noreferrer", e
// nunca é o de um vídeo que tem página. Todo cartão da fila é de um dos dois tipos, para os dois laços não
// passarem vazios quando os 6 uploads são de um tipo só.
function assertHomeVideoLinks(section: string) {
  assert.match(section, /<a\b[^>]*href="\/videos"[^>]*>Ver todos os vídeos<\/a>/, 'home: sem o "Ver todos os vídeos"');
  const row = between(section, '<ul class="hide-scrollbar', ['</ul>']);
  const cardCount = row.match(/<li[\s>]/g)?.length ?? 0;
  const links = [...row.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
  assert.ok(cardCount > 0, 'home: Últimos vídeos sem a fila de cartões');
  assert.equal(links.length, cardCount, 'home: cartão de vídeo sem link, ou com mais de um');
  for (const tag of links) {
    if (/\bhref="\/videos\/[^"]+"/.test(tag)) {
      assert.ok(!tag.includes('target="_blank"'), `home: vídeo com página abrindo em aba nova: ${tag}`);
    } else {
      assert.match(tag, /\bhref="https:\/\/www\.youtube\.com\/watch\?v=[^"]+"/, `home: vídeo sem a página nem o link do YouTube: ${tag}`);
      assert.ok(tag.includes('target="_blank"'), `home: vídeo do YouTube sem aba nova: ${tag}`);
      assert.ok(tag.includes('rel="noopener noreferrer"'), `home: vídeo do YouTube sem rel="noopener noreferrer": ${tag}`);
    }
  }
  assertNoYoutubeLinkForPage('home', row);
}
// Como o canal de /videos, a fila da home some, com razão, quando a API do YouTube falha ou a chave falta na
// hora do build, e cobrá-la derrubaria um deploy por um soluço externo. Estas travas só valem com a seção no
// HTML: um bug que a tire com a API respondendo não é pego aqui, e só aparece como "vídeos: ausentes" na
// linha final do log.
const homeVideos = between(homeBody, 'aria-labelledby="titulo-ultimos-videos"', ['aria-labelledby="titulo-', '<footer']);
if (homeVideos) assertHomeVideoLinks(homeVideos);

// O guarda acusa cada defeito, também com os dois tipos de cartão que o HTML de hoje pode não ter.
{
  const youtubeCard = '<li><a target="_blank" rel="noopener noreferrer" class="x" href="https://www.youtube.com/watch?v=abc">T</a></li>';
  const pageCard = '<li><a class="x" href="/videos/um-video">T</a></li>';
  const section = (...cards: string[]) =>
    `<ul class="hide-scrollbar x">${cards.join('')}</ul><a class="y" href="/videos">Ver todos os vídeos</a>`;
  const good = section(youtubeCard, pageCard);
  assertHomeVideoLinks(good);
  // Um id real de video-pages.js no lugar do `abc`: o cartão abriria o YouTube em vez da página do site.
  const [pageVideoId] = videoIdsWithPage;
  const cardWithPage = youtubeCard.replace('abc', () => pageVideoId);
  const failures: Array<[string, RegExp]> = [
    [section(youtubeCard, pageCard.replace('<a ', '<a target="_blank" ')), /vídeo com página abrindo em aba nova/],
    [section(youtubeCard.replace(' target="_blank"', ''), pageCard), /vídeo do YouTube sem aba nova/],
    [section(youtubeCard.replace(' rel="noopener noreferrer"', ''), pageCard), /vídeo do YouTube sem rel="noopener noreferrer"/],
    [section(youtubeCard, '<li><a class="x" href="https://example.com/">T</a></li>'), /vídeo sem a página nem o link do YouTube/],
    [section(youtubeCard, pageCard).replace('Ver todos os vídeos', 'Ver tudo'), /sem o "Ver todos os vídeos"/],
    [section(), /sem a fila de cartões/],
    [section(cardWithPage, pageCard), new RegExp(`home: vídeo com página no site abrindo o YouTube: ${pageVideoId}`)],
  ];
  for (const [mutated, message] of failures) {
    assert.notEqual(mutated, good, `controle: a mutação não mudou nada (${message})`);
    assert.throws(() => assertHomeVideoLinks(mutated), message);
  }
  // O mesmo guarda no canal de /videos, com o texto dele.
  assertNoYoutubeLinkForPage('/videos', good);
  assert.throws(
    () => assertNoYoutubeLinkForPage('/videos', cardWithPage),
    new RegExp(`/videos: vídeo com página no site abrindo o YouTube: ${pageVideoId}`)
  );
}

// O 404 do site (src/app/global-not-found.js), que o Next gera na build: o HTML inteiro, não o
// __next_error__ vazio do bug vercel/next.js#99793, com menu, rodapé, noindex e uma linha por idioma.
{
  const notFoundHtml = read(path.join(APP_DIR, '_not-found.html'));
  assert.match(notFoundHtml, /<html lang="pt-BR" dir="ltr">/, '404: sem <html lang="pt-BR" dir="ltr">');
  assert.ok(!notFoundHtml.includes('__next_error__'), '404: HTML vazio de erro');
  const expected: Array<[string, string]> = [
    ['menu', '<nav'],
    ['rodapé', '<footer'],
    ['noindex', '<meta name="robots" content="noindex'],
    ['título', '<title>Página não encontrada - Em Casa com Cecília</title>'],
    ['h1', 'Esta página não existe</span></h1>'],
    ['busca', 'placeholder="Buscar receitas e artigos"'],
  ];
  for (const [label, needle] of expected) assert.ok(notFoundHtml.includes(needle), `404: sem ${label}`);
  const notFoundHead = headOf(notFoundHtml);
  assert.ok(!notFoundHead.includes('max-image-preview'), '404: robots do layout vazou para a página noindex');
  assert.ok(!notFoundHead.includes('<meta name="googlebot"'), '404: googlebot do layout vazou para a página noindex');
  for (const locale of LOCALE_KEYS.filter((key) => key !== 'pt')) {
    assert.ok(notFoundHtml.includes(`<li lang="${LOCALES[locale].htmlLang}"`), `404: sem a linha do idioma ${locale}`);
  }
}

// O header (o primeiro <header> da página) marca a seção atual uma vez em cada peça do HTML: a navegação do
// computador (tudo antes da gaveta) e a gaveta do celular (<nav id="header-gaveta">, que o servidor já traz,
// inerte). A marca fica em qualquer elemento (um link, ou o botão de uma lista), por isso a conferência lê
// todo aria-current, não só os <a>. Na seção Mais (Vídeos, Sobre…) o computador marca o botão da lista e a
// gaveta só o item aberto; na gaveta, o item de dentro de uma lista (Todos os guias, a categoria) vem junto
// com a marca da linha da seção e não conta como a segunda.
function headerPieces(html: string) {
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
  const drawerAt = header.indexOf('<nav id="header-gaveta"');
  return { header, desktop: drawerAt < 0 ? header : header.slice(0, drawerAt), drawer: drawerAt < 0 ? '' : header.slice(drawerAt) };
}
function currentMarks(piece: string) {
  return [...piece.matchAll(/<(\w+)\b[^>]*\saria-current="(\w+)"[^>]*>/g)].map(([tag, , value]) => ({
    value,
    href: tag.match(/\shref="([^"]*)"/)?.[1] ?? null,
    controls: tag.match(/\saria-controls="([^"]*)"/)?.[1] ?? null,
  }));
}
function headerProblems(html: string, pathname: string, locale: Locale) {
  const problems: string[] = [];
  const { header, desktop, drawer } = headerPieces(html);
  if (!header) return ['sem <header>'];
  if (!drawer) problems.push('header sem a gaveta do celular');
  const active = getActiveNav(pathname, '', locale);
  const desktopMarks = currentMarks(desktop);
  const allDrawerMarks = currentMarks(drawer);
  if (!active.section) {
    if (desktopMarks.length + allDrawerMarks.length > 0) problems.push('aria-current numa página fora das seções');
    return problems;
  }
  const menu = getShellMenu(locale);
  // O item aberto da grade do Mais (ex.: /videos numa página de vídeo) leva a marca dele, que não é a da linha da seção.
  const openMoreHref = active.section === 'more' ? menu.more.find((item) => item.id === active.item)?.href : undefined;
  const drawerMarks = allDrawerMarks.filter(
    (mark) => !(active.item && mark.href === active.pageHref) && !(openMoreHref && mark.href === openMoreHref),
  );
  const sectionHref = menu.primary.find((item) => item.id === active.section)?.href ?? '';
  if (desktopMarks.length !== 1) problems.push(`computador com ${desktopMarks.length} aria-current (esperado 1)`);
  else if (active.section === 'more') {
    if (desktopMarks[0].controls !== 'header-lista-more') problems.push('a seção Mais não marca o botão da lista');
  } else {
    const [mark] = desktopMarks;
    const wantedValue = sectionHref === active.pageHref ? 'page' : 'true';
    if (mark.href !== sectionHref) problems.push(`computador marca ${mark.href}, esperado ${sectionHref}`);
    if (mark.value !== wantedValue) problems.push(`computador com aria-current="${mark.value}", esperado "${wantedValue}"`);
  }
  const wantedInDrawer = active.section === 'more' ? 0 : 1;
  if (drawerMarks.length !== wantedInDrawer) problems.push(`gaveta com ${drawerMarks.length} aria-current na linha da seção (esperado ${wantedInDrawer})`);
  // O /receitas só é marcado na página de receita.
  for (const piece of [desktop, drawer]) {
    if (currentMarks(piece).some((mark) => mark.href === '/receitas') !== (active.section === 'receitas')) {
      problems.push('o link /receitas marcado fora da seção das receitas (ou sem marca nela)');
    }
  }
  return problems;
}

const publishedRecipe = recipes.find((recipe) => builtFile(`${SITE_URL}/receitas/${recipe.slug}`));
assert.ok(publishedRecipe, 'header: nenhuma receita publicada gerada no build');
const HEADER_PAGES: Array<[string, Locale]> = [
  ['/reviews/poltrona-damie-e-boa', 'pt'],
  ['/reviews', 'pt'],
  ['/cupons/damie', 'pt'],
  [`/receitas/${publishedRecipe.slug}`, 'pt'],
  ['/videos', 'pt'],
  [`/videos/${videoPages[0].slug}`, 'pt'],
  ['/', 'pt'],
  ['/en/reviews/how-to-find-valid-yesstyle-coupon-codes', 'en'],
  ['/en/coupons/yesstyle', 'en'],
  ['/en/coupons', 'en'],
  ['/de/coupons/yesstyle', 'de'],
];
const headerHtmlOf: Record<string, string> = {};
for (const [pagePath, locale] of HEADER_PAGES) {
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build (header)`);
  const html = read(file);
  headerHtmlOf[pagePath] = html;
  assert.deepEqual(headerProblems(html, pagePath, locale), [], `${pagePath}: header`);
  // Fora do PT, o header não traz nenhum dos textos novos do PT.
  if (locale !== 'pt') {
    const { header } = headerPieces(html);
    const own = new Set(shellTexts(locale));
    for (const text of ptHeaderTexts().filter((candidate) => !own.has(candidate))) {
      assert.ok(!header.includes(`>${text}<`) && !header.includes(`"${text}"`), `${pagePath}: header com o texto do PT "${text}"`);
    }
  }
}

// Fora do PT, o header leva a Coupons ao hub do idioma; a YesStyle e a SHEIN saíram do cabeçalho, então nenhum
// link de loja nem página de loja aparece nele.
for (const locale of LOCALE_HOME_LOCALES) {
  const hubFile = builtFile(`${SITE_URL}/${locale}/reviews`);
  assert.ok(hubFile, `/${locale}/reviews: página não gerada no build (header)`);
  const { header } = headerPieces(read(hubFile));
  const hrefs = [...header.matchAll(/href="([^"]+)"/g)].map(([, href]) => decodeHtml(href));
  assert.ok(hrefs.includes(`/${locale}/coupons`), `/${locale}/reviews: header sem o hub de cupons`);
  assert.ok(header.includes(`>${COUPON_STORE_COPY[locale].couponsLabel}</a>`), `/${locale}/reviews: header sem o rótulo "${COUPON_STORE_COPY[locale].couponsLabel}"`);
  assert.deepEqual(hrefs.filter(isStoreLink), [], `/${locale}/reviews: header com link de loja`);
  assert.deepEqual(hrefs.filter((href) => href.startsWith(`/${locale}/coupons/`)), [], `/${locale}/reviews: header com página de loja`);
}

// A lupa do header nos 10 idiomas: na home e num artigo de cada idioma, o botão com o rótulo do idioma e o
// campo do celular (que o servidor já traz, inerte) com o rótulo e o placeholder dele; fora do PT, nenhum
// texto da busca do PT.
function searchHeaderProblems(html: string, locale: Locale) {
  const { header } = headerPieces(html);
  const { open } = getShellMenu(locale).searchLabels;
  const copy = getSearchCopy(locale);
  const problems: string[] = [];
  if (!header.includes(`aria-label="${escapeHtml(open)}"`)) problems.push(`sem a lupa "${open}"`);
  if (!header.includes(`aria-label="${escapeHtml(copy.inputLabel)}"`)) problems.push(`sem o campo "${copy.inputLabel}"`);
  if (!header.includes(`placeholder="${escapeHtml(copy.placeholder)}"`)) problems.push(`sem o placeholder "${copy.placeholder}"`);
  if (locale !== 'pt') {
    problems.push(...PT_SEARCH_TEXTS.filter((text) => header.includes(`"${text}"`)).map((text) => `texto da busca do PT "${text}"`));
  }
  return problems;
}
const SEARCH_HEADER_PAGES: Array<[string, Locale]> = [
  ['/', 'pt'],
  ['/reviews/poltrona-damie-e-boa', 'pt'],
  ...REVIEW_HUB_LOCALES.flatMap((locale): Array<[string, Locale]> => {
    const [article] = getPublishedReviewsForLocale(locale, publishedReviews);
    assert.ok(article, `/${locale}/reviews: sem artigo para conferir a lupa`);
    return [
      [getShellHomeHref(locale), locale],
      [getReviewCanonicalPathname(article), locale],
    ];
  }),
];
const searchHtmlOf: Record<string, string> = {};
for (const [pagePath, locale] of SEARCH_HEADER_PAGES) {
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build (lupa)`);
  searchHtmlOf[pagePath] = read(file);
  assert.deepEqual(searchHeaderProblems(searchHtmlOf[pagePath], locale), [], `${pagePath}: lupa do header`);
}
// Controle: a lupa em português numa página em inglês, e a página sem a lupa, não passam.
{
  const enHome = searchHtmlOf['/en'];
  const enCopy = getSearchCopy('en');
  const ptCopy = getSearchCopy('pt');
  assert.notDeepEqual(searchHeaderProblems(enHome.replace(`placeholder="${enCopy.placeholder}"`, `placeholder="${ptCopy.placeholder}"`), 'en'), [], 'placeholder em português passou');
  assert.notDeepEqual(searchHeaderProblems(enHome.replaceAll(`aria-label="${getShellMenu('en').searchLabels.open}"`, ''), 'en'), [], 'página sem a lupa passou');
}

// Controles: os guardas falham nos casos errados.
{
  const review = headerHtmlOf['/reviews/poltrona-damie-e-boa'];
  const markedLink = review.match(/<a aria-current="true"[^>]*href="\/reviews">/)?.[0];
  assert.ok(markedLink, 'controle: o link marcado do computador não foi achado');
  const reviewPath = '/reviews/poltrona-damie-e-boa';
  assert.notDeepEqual(headerProblems(review.replace(markedLink, markedLink + markedLink), reviewPath, 'pt'), [], 'dois aria-current passaram');
  assert.notDeepEqual(headerProblems(review.replace(markedLink, markedLink.replace(' aria-current="true"', '')), reviewPath, 'pt'), [], 'seção sem marca passou');
  assert.notDeepEqual(headerProblems(headerHtmlOf['/'].replace('<a ', '<a aria-current="page" '), '/', 'pt'), [], 'home com aria-current passou');
  assert.notDeepEqual(headerProblems(headerHtmlOf['/cupons/damie'], '/receitas/x', 'pt'), [], 'seção errada passou');
}

// O movimento do header (as regras .header- do globals.css) só vale com o movimento liberado.
const HEADER_MOTION_PROPERTY = /^(?:animation|transition)(?:-[a-z-]+)?$/;
function assertHeaderMotionOnlyWhenAllowed(source: string) {
  let motionRules = 0;
  for (let at = source.indexOf('.header-'); at !== -1; at = source.indexOf('.header-', at + 1)) {
    const properties = declarationsAt(source, at)
      .split(';')
      .map((declaration) => declaration.split(':')[0].trim())
      .filter((property) => HEADER_MOTION_PROPERTY.test(property));
    if (properties.length === 0) continue;
    motionRules++;
    assert.match(
      enclosingBlockHeader(source, at),
      /prefers-reduced-motion:\s*no-preference/,
      `CSS com ${properties.join(', ')} de uma regra .header- fora do @media de prefers-reduced-motion: no-preference`
    );
  }
  assert.ok(motionRules > 0, 'CSS sem nenhum movimento .header-');
}
assertHeaderMotionOnlyWhenAllowed(css);
assert.throws(() => assertHeaderMotionOnlyWhenAllowed(`${css}\n.header-solto{transition:opacity .2s}`), /fora do @media/);
assert.throws(() => assertHeaderMotionOnlyWhenAllowed(`${css}\n.header-solto{animation:x 1s}`), /fora do @media/);
assert.doesNotThrow(() => assertHeaderMotionOnlyWhenAllowed(`${css}\n.header-solto{color:red}`));

// O mesmo vale para os componentes do header: transition-transform sem o motion-safe: anima mesmo com "reduzir movimento".
const looseTransformTransitions = (source: string) => [...source.matchAll(/(?<!motion-safe:)\btransition-transform\b/g)].length;
for (const file of fs.readdirSync('src/components/header').filter((name) => name.endsWith('.tsx'))) {
  const source = fs.readFileSync(path.join('src/components/header', file), 'utf8');
  assert.equal(looseTransformTransitions(source), 0, `header/${file}: transition-transform sem motion-safe:`);
}
assert.equal(looseTransformTransitions('className="transition-transform"'), 1, 'controle: transition-transform solto passou');
assert.equal(looseTransformTransitions('className="motion-safe:transition-transform"'), 0, 'controle: motion-safe: barrado');

// O feed do Dicas & Ofertas e a API do YouTube decidem na hora do build se ofertas e vídeos
// aparecem; a linha final diz quantos cards cada um teve, para o log do build mostrar.
const cardsIn = (section: string) => {
  const row = between(section, '<ul class="hide-scrollbar', ['</ul>']);
  return row ? String((row.match(/<li[\s>]/g) ?? []).length) : 'ausentes';
};
const sectionCards = (id: string) => cardsIn(between(homeBody, `aria-labelledby="${id}"`, ['aria-labelledby="titulo-', '<footer']));

// O hub de cada idioma (/<locale>/coupons) e o /cupons: canonical e hreflang, os cartões no endereço do idioma,
// a ItemList igual aos cartões, e nenhum português nem "cupom" para o código da YesStyle fora do PT.
const PT_HUB_WORDS = [PT_COUPON_HUB_TEXT.title, PT_COUPON_HUB_TEXT.lead, PT_COUPON_HUB_TEXT.featuredTitle, PT_COUPON_HUB_TEXT.faqTitle, 'Sem código', 'Outras lojas', 'Cupons válidos', 'Brasil'];
const couponHubPages = [{ file: 'cupons', locale: 'pt' as Locale }, ...TRANSLATED_LOCALES.map((locale) => ({ file: `${locale}/coupons`, locale }))];
for (const { file, locale } of couponHubPages) {
  const page = path.join(APP_DIR, `${file}.html`);
  assert.ok(fs.existsSync(page), `${file}: página do hub não gerada`);
  const html = read(page);
  const head = headOf(html);
  const hubPath = getCouponHubPath(locale);
  assert.ok(head.includes(`rel="canonical" href="${SITE_URL}${hubPath}"`), `${file}: canonical do hub diferente de ${hubPath}`);
  assert.ok(/hreflang="x-default"/i.test(head), `${file}: sem x-default no hub`);
  const alternates = [...head.matchAll(/hreflang="([^"]+)"/gi)].length;
  assert.equal(alternates, LOCALE_KEYS.length + 1, `${file}: hreflang dos 10 idiomas mais x-default`);

  const itemList = jsonLdOf(html).find((schema) => schema['@type'] === 'ItemList');
  const expectedUrls = (locale === 'pt' ? [] : getCouponHubEntries(locale)).map((entry) => `${SITE_URL}${entry.href}`);
  if (locale !== 'pt') {
    assert.deepEqual(
      itemList?.itemListElement.map((item: { url: string }) => item.url),
      expectedUrls,
      `${file}: ItemList do hub diferente dos cartões`
    );
    for (const href of expectedUrls) {
      assert.ok(html.includes(`href="${href.replace(SITE_URL, '')}"`), `${file}: cartão sem link para ${href}`);
    }
    const visible = textOf(bodyOf(html));
    for (const word of PT_HUB_WORDS) {
      assert.ok(!visible.includes(word), `${file}: texto em português no hub (“${word}”)`);
    }
    // O código da YesStyle é de recompensa: o nome do cartão e o botão nunca o chamam de cupom.
    const yesCard = html.match(/<article[^>]*aria-label="([^"]*YesStyle)"/)?.[1] ?? '';
    assert.ok(yesCard, `${file}: cartão da YesStyle ausente`);
    assert.ok(!/cupom|coupon|cupón|gutschein|buono|쿠폰|クーポン|優惠碼|优惠码|bon /i.test(yesCard), `${file}: o nome do cartão da YesStyle chama o código de cupom`);
    // O número da YesStyle é um teto (5% na 1ª compra, 2% nas seguintes): a palavra do idioma vem acima dele,
    // no cartão e no nome do item da ItemList, e nenhum "até" em português sobra na página.
    const upToLabel = COUPON_HUB_COPY[locale].upTo;
    const yesPercent = getPrimaryRewardCode().newCustomerDiscount;
    const yesCardHtml = html.match(/<article[^>]*aria-label="[^"]*YesStyle"[\s\S]*?<\/article>/)?.[0] ?? '';
    assert.ok(
      textOf(yesCardHtml).startsWith(`${upToLabel} ${yesPercent}`),
      `${file}: o número do cartão da YesStyle não começa com “${upToLabel}” acima de ${yesPercent}%`
    );
    assert.ok(
      itemList?.itemListElement[0]?.name.includes(`${upToLabel} ${yesPercent}`),
      `${file}: o nome do item da YesStyle na ItemList sem “${upToLabel} ${yesPercent}”`
    );
    const portugueseUpTo = /(^|[^\p{L}])até([^\p{L}]|$)/iu;
    assert.ok(!portugueseUpTo.test(visible), `${file}: “até” em português no hub`);
    assert.ok(!portugueseUpTo.test(JSON.stringify(jsonLdOf(html))), `${file}: “até” em português no JSON-LD do hub`);
  }
}

// O FAQ de cada idioma (/<locale>/faq) e o /faqs em português: canonical e hreflang dos 10 idiomas com x-default
// em inglês, o FAQPage igual às perguntas da página, a trilha igual ao BreadcrumbList, nenhum texto em português
// e nenhum link para página que só existe em PT. A sitemap leva os 9.
const FAQ_PT_ONLY_PATH = /^\/(sobre|contato|receitas|videos|cupons|reviews|faqs|privacidade|buscar)(\/|$)/;
const FAQ_PT_WORDS = /não|também|você|vocês|ção|ções|cupom|\bpelo\b|\bpela\b/i;
const hreflangOf = (head: string, lang: string) =>
  head
    .split('<link')
    .find((tag) => new RegExp(`hreflang="${escapeRegExp(lang)}"`, 'i').test(tag))
    ?.match(/href="([^"]+)"/)?.[1];
for (const locale of TRANSLATED_LOCALES) {
  const pagePath = getFaqPath(locale);
  const file = builtFile(`${SITE_URL}${pagePath}`);
  assert.ok(file, `${pagePath}: página não gerada no build`);
  const html = read(file);
  const head = headOf(html);
  assert.ok(head.includes(`rel="canonical" href="${SITE_URL}${pagePath}"`), `${pagePath}: canonical`);
  assert.equal([...head.matchAll(/hreflang="([^"]+)"/gi)].length, LOCALE_KEYS.length + 1, `${pagePath}: hreflang dos 10 idiomas mais x-default`);
  assert.equal(hreflangOf(head, LOCALES[locale].hreflang), `${SITE_URL}${pagePath}`, `${pagePath}: hreflang do próprio idioma`);
  assert.equal(hreflangOf(head, 'pt-BR'), `${SITE_URL}/faqs`, `${pagePath}: hreflang do português`);
  assert.equal(hreflangOf(head, 'x-default'), `${SITE_URL}/en/faq`, `${pagePath}: x-default`);
  assert.ok(sitemapUrls.includes(`${SITE_URL}${pagePath}`), `${pagePath}: fora da sitemap`);

  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const mainText = textOf(main.replace(/<script\b[\s\S]*?<\/script>/g, ''));
  const schemas = jsonLdOf(main);
  assert.deepEqual(schemas.map((schema) => schema['@type']).sort(), ['BreadcrumbList', 'FAQPage'], `${pagePath}: tipos do JSON-LD`);
  assert.equal((main.match(/<h1\b/g) ?? []).length, 1, `${pagePath}: H1`);

  const page = getLocaleFaqPage(locale);
  const visibleFaq = [...main.matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>\s*<div\b[^>]*>\s*<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(
    ([, question, answer]) => ({ question: textOf(question), answer: textOf(answer) })
  );
  assert.equal(visibleFaq.length, page.categories.flatMap((category) => category.perguntas).length, `${pagePath}: perguntas na página`);
  assert.deepEqual(
    schemas.find((schema) => schema['@type'] === 'FAQPage').mainEntity.map(
      ({ name, acceptedAnswer }: { name: string; acceptedAnswer: { text: string } }) => ({ question: name, answer: acceptedAnswer.text })
    ),
    visibleFaq,
    `${pagePath}: FAQPage diferente das perguntas na página`
  );
  assert.deepEqual(
    schemas.find((schema) => schema['@type'] === 'BreadcrumbList'),
    getBreadcrumbListJsonLd(page.text.trail),
    `${pagePath}: trilha diferente do BreadcrumbList`
  );
  assert.ok(!FAQ_PT_WORDS.test(mainText.replace(/mídia kit/gi, '')), `${pagePath}: palavra em português na página`);
  assert.ok(!/\bBrasil\b/.test(mainText), `${pagePath}: "Brasil" na página`);
  for (const entry of FAQ_SOURCE_PT.categories.flatMap((category) => category.entries)) {
    if ('question' in entry) assert.ok(!mainText.includes(entry.question), `${pagePath}: pergunta em português: ${entry.question}`);
  }
  for (const [, href] of main.matchAll(/href="([^"]+)"/g)) {
    const target = decodeHtml(href);
    if (target.startsWith('#') || target.startsWith('mailto:') || target.startsWith('https://')) continue;
    assert.ok(target === `/${locale}` || target.startsWith(`/${locale}/`), `${pagePath}: link interno fora do idioma: ${target}`);
    assert.doesNotMatch(target, FAQ_PT_ONLY_PATH, `${pagePath}: link para página só do PT: ${target}`);
  }
  // Nenhuma resposta diz que toda loja parceira tem página no idioma, e a de "onde uso cada código" é a do FAQ, não a da home.
  const homeCopy = getLocaleHomeCopy(locale);
  for (const item of visibleFaq) assert.doesNotMatch(item.answer, EVERY_STORE_TRANSLATED_CLAIM[locale], `${pagePath}: o FAQ diz que toda loja tem página no idioma: ${item.answer}`);
  const whereOverride = HOME_FAQ_OVERRIDES[locale].where;
  const whereItem = visibleFaq.find((item) => item.question === textOf(whereOverride?.question ?? homeCopy.faqWhereQuestion));
  assert.ok(whereItem, `${pagePath}: sem a pergunta "onde uso cada código"`);
  assert.equal(whereItem.answer, textOf(whereOverride?.answer ?? ''), `${pagePath}: a resposta de "onde uso" não é a do FAQ`);
  assert.ok(main.includes(`href="/${locale}/coupons"`), `${pagePath}: sem o link do hub de cupons`);
  const cecilia = visibleFaq.find((item) => item.question.includes('CECILIA010'));
  assert.ok(cecilia?.answer.includes('Reward Code'), `${pagePath}: resposta do CECILIA010 sem o Reward Code`);
  assert.ok(main.includes(`href="/${locale}/coupons/shein"`), `${pagePath}: sem o link da página da SHEIN na resposta do 4CW5Y`);
  if (locale === 'de') assert.doesNotMatch(mainText, /\b(?:du|dein\w*|dir|dich|euch|eure\w*)\b|\bSchreib\s/i, `${pagePath}: tratamento por "du" no FAQ alemão`);
}

// O /faqs em português: o mesmo canonical e hreflang, e o x-default do inglês apontando para o FAQ do idioma.
const ptFaqFile = builtFile(`${SITE_URL}/faqs`);
assert.ok(ptFaqFile, '/faqs: página não gerada no build');
const ptFaqHead = headOf(read(ptFaqFile));
assert.ok(ptFaqHead.includes(`rel="canonical" href="${SITE_URL}/faqs"`), '/faqs: canonical');
assert.equal([...ptFaqHead.matchAll(/hreflang="([^"]+)"/gi)].length, LOCALE_KEYS.length + 1, '/faqs: hreflang dos 10 idiomas mais x-default');
assert.equal(hreflangOf(ptFaqHead, 'pt-BR'), `${SITE_URL}/faqs`, '/faqs: hreflang do português');
assert.equal(hreflangOf(ptFaqHead, 'x-default'), `${SITE_URL}/en/faq`, '/faqs: x-default');

// robots.txt: libera explicitamente os buscadores e os crawlers de IA, bloqueando /api/ e apontando para o sitemap.xml.
{
  const robotsBody = read(path.join(APP_DIR, 'robots.txt.body'));
  for (const bot of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    assert.ok(robotsBody.includes(`User-Agent: ${bot}`), `robots.txt sem User-Agent: ${bot}`);
  }
  assert.ok(robotsBody.includes('Disallow: /api/'), 'robots.txt sem Disallow: /api/');
  assert.ok(robotsBody.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), 'robots.txt sem Sitemap');
  // O Content-Signal em cada grupo: o robô com grupo próprio não lê o do *.
  const groups = robotsBody.split(/\n\s*\n/).filter((block) => block.includes('User-Agent:'));
  assert.equal(groups.length, 2, `robots.txt: ${groups.length} grupos, esperava o * e o dos buscadores e da IA`);
  for (const block of groups) {
    assert.ok(block.includes('Content-Signal: search=yes, ai-input=yes, ai-train=yes'), `robots.txt: grupo sem o Content-Signal\n${block}`);
  }
}

// sitemap.xml: lastmod real nas páginas agregadoras com fonte de data e ausente nas páginas sem data verificada.
{
  const lastmodOf = (url: string) =>
    sitemapBody
      .split('<url>')
      .find((chunk) => chunk.includes(`<loc>${url}</loc>`))
      ?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];

  for (const withDate of [SITE_URL, `${SITE_URL}/reviews`, `${SITE_URL}/videos`, `${SITE_URL}/cupons`, `${SITE_URL}/en`, `${SITE_URL}/en/reviews`, `${SITE_URL}/ar`, `${SITE_URL}/ar/reviews`]) {
    assert.match(lastmodOf(withDate) ?? '', /^\d{4}-\d{2}-\d{2}/, `sitemap.xml: ${withDate} sem lastmod real`);
  }
  for (const withoutDate of [`${SITE_URL}/receitas`, `${SITE_URL}/sobre`, `${SITE_URL}/contato`, `${SITE_URL}/faqs`, `${SITE_URL}/privacidade`, `${SITE_URL}/en/faq`]) {
    assert.equal(lastmodOf(withoutDate), undefined, `sitemap.xml: ${withoutDate} não deve inventar lastmod`);
  }
}

// /blackfriday e /blackfriday/[slug]: páginas de evento fora do Google e fora do sitemap/llms, og:image e twitter:image
// apontando para rota gerada no build (sem 404), todos os links externos de loja marcados com sponsored + aba nova,
// nenhum link interno com sponsored, códigos ativos presentes e filtro 15%+ só para descontos percentuais fixos de código.
function blackFridayPageProblems(
  html: string,
  inSitemap: boolean,
  inLlms: boolean,
  expectedCodes: readonly string[],
): string[] {
  const problems: string[] = [];
  if (inSitemap) problems.push('presente no sitemap.xml');
  if (inLlms) problems.push('presente no llms.txt');
  if (!/<html lang="pt-BR" dir="ltr"/.test(html)) problems.push('sem <html lang="pt-BR" dir="ltr">');
  const head = headOf(html);
  if (!head.includes('<meta name="robots" content="noindex, nofollow"/>')) problems.push('sem robots noindex, nofollow');
  if (head.includes('<meta name="googlebot"')) problems.push('googlebot do layout vazou para página noindex');
  if (head.includes('max-image-preview')) problems.push('robots do Discover vazou para página noindex');
  const ogImage = decodeHtml(head.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? '');
  if (!ogImage.startsWith(`${SITE_URL}/`)) {
    problems.push(`og:image ausente ou fora do site: ${ogImage || 'vazio'}`);
  } else if (!builtFile(ogImage)) {
    problems.push(`og:image aponta para rota inexistente (404): ${ogImage}`);
  }
  const twitterImage = decodeHtml(head.match(/<meta name="twitter:image" content="([^"]*)"/)?.[1] ?? '');
  if (!twitterImage.startsWith(`${SITE_URL}/`)) {
    problems.push(`twitter:image ausente ou fora do site: ${twitterImage || 'vazio'}`);
  } else if (!builtFile(twitterImage)) {
    problems.push(`twitter:image aponta para rota inexistente (404): ${twitterImage}`);
  }
  const body = bodyOf(html);
  let externalStoreLinks = 0;
  for (const [tag] of body.matchAll(/<a\b[^>]*>/g)) {
    const href = decodeHtml(tag.match(/\shref="([^"]*)"/)?.[1] ?? '');
    if (!href) continue;
    if (isInternalLink(href)) {
      if (/\bsponsored\b/.test(tag)) problems.push(`link interno com sponsored: ${href}`);
      if (href.startsWith('/') && !href.startsWith('//')) {
        const cleanPath = href.split(/[?#]/)[0];
        if (cleanPath && !builtFile(`${SITE_URL}${cleanPath}`)) {
          problems.push(`link interno aponta para rota inexistente (404): ${href}`);
        }
      }
    } else if (href.startsWith('https://')) {
      externalStoreLinks++;
      if (!tag.includes('target="_blank"')) problems.push(`link externo sem target="_blank": ${href}`);
      if (!/\srel="[^"]*\bsponsored\b/.test(tag)) problems.push(`link externo sem sponsored: ${href}`);
      if (!/\srel="[^"]*\bnoopener\b/.test(tag) || !/\srel="[^"]*\bnoreferrer\b/.test(tag)) {
        problems.push(`link externo sem noopener noreferrer: ${href}`);
      }
    }
  }
  if (externalStoreLinks === 0) problems.push('sem links externos de lojas parceiras');
  for (const code of expectedCodes) {
    if (!body.includes(escapeHtml(code))) problems.push(`sem o código esperado (${code})`);
  }
  return problems;
}
{
  // Classificação de 15%+: descontos em reais (Magalu), links (Proton/Starlink) e tetos "Até X%" (YesStyle) dão 0.
  for (const zeroSlug of ['magalu', 'proton', 'starlink', 'yesstyle']) {
    const c = getCouponBySlug(zeroSlug);
    if (c) assert.equal(inferCouponPercentValue(c), 0, `/blackfriday: ${zeroSlug} não deve contar como percentual fixo`);
  }
  for (const pctSlug of ['insider', 'hostinger']) {
    const c = getCouponBySlug(pctSlug);
    if (c && c.status === 'ativo') assert.ok(inferCouponPercentValue(c) >= 15, `/blackfriday: ${pctSlug} deve contar como 15%+`);
  }

  const bfUrl = `${SITE_URL}/blackfriday`;
  const bfFile = builtFile(bfUrl);
  assert.ok(bfFile, '/blackfriday: página não gerada no build');
  const bfHtml = read(bfFile);
  const bfHead = headOf(bfHtml);
  assert.ok(!bfHtml.includes('sofás na caixa'), '/blackfriday: frase sem lastro "sofás na caixa"');
  assert.doesNotMatch(
    bfHead.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '',
    /\(\d+\s+lojas/i,
    '/blackfriday: og:title não deve trazer "(N lojas)"',
  );
  assert.match(
    bfHead.match(/<meta property="og:description" content="([^"]*)"/)?.[1] ?? '',
    /\b\d+\s+lojas parceiras\b/i,
    '/blackfriday: og:description deve manter a contagem de lojas no subtítulo',
  );
  assert.deepEqual(
    blackFridayPageProblems(bfHtml, sitemapUrls.includes(bfUrl), llmsUrls.includes(bfUrl), []),
    [],
    '/blackfriday',
  );
  for (const store of getActiveCoupons()) {
    if (store.offerMode === 'discount-code') {
      const validCodes = [store.code, ...(store.limitedCodes ?? []).map((lc) => lc.code)];
      assert.ok(
        validCodes.some((c) => bodyOf(bfHtml).includes(escapeHtml(c))),
        `/blackfriday: sem o código ativo da ${store.brand}`,
      );
    }
    const partnerUrl = `${SITE_URL}/blackfriday/${store.slug}`;
    const partnerFile = builtFile(partnerUrl);
    assert.ok(partnerFile, `/blackfriday/${store.slug}: página do parceiro não gerada no build`);
    const partnerHtml = read(partnerFile);
    assert.deepEqual(
      blackFridayPageProblems(partnerHtml, sitemapUrls.includes(partnerUrl), llmsUrls.includes(partnerUrl), []),
      [],
      `/blackfriday/${store.slug}`,
    );
    if (store.offerMode === 'discount-code') {
      const validCodes = [store.code, ...(store.limitedCodes ?? []).map((lc) => lc.code)];
      assert.ok(
        validCodes.some((c) => bodyOf(partnerHtml).includes(escapeHtml(c))),
        `/blackfriday/${store.slug}: sem o código ativo da ${store.brand}`,
      );
    }
  }
  const buildCheckNowMs = Date.now();
  assert.ok(
    !bfHtml.includes('ad.linksynergy.com'),
    '/blackfriday: servidor de imagem externo da Rakuten não deve ser carregado sem previsão no aviso de cookies',
  );
  for (const strip of FESTIVAL_BANNER_STRIPS) {
    assert.ok(strip.endsAt, `/blackfriday: faixa ${strip.id} deve ter endsAt definido`);
    if (strip.bannerImgSrc) {
      const resolvedStripImg = resolveMediaUrl(strip.bannerImgSrc);
      assert.ok(
        resolvedStripImg.startsWith('https://cdn.emcasacomcecilia.com/'),
        `/blackfriday: arte opcional da faixa ${strip.id} deve vir da CDN própria, não de servidor externo (${resolvedStripImg})`,
      );
    }
    if (buildCheckNowMs <= Date.parse(strip.endsAt)) {
      assert.ok(
        bodyOf(bfHtml).includes(escapeHtml(strip.href)),
        `/blackfriday: sem o link especial da faixa ${strip.id}`,
      );
    }
  }
  {
    const bfNov27 = getFestivalBlackFridayData(new Date('2026-11-27T12:00:00-03:00'));
    assert.ok(
      bfNov27.bannerStrips.some((s) => s.id === 'netshoes-maior-barato-2026'),
      '/blackfriday: faixa Netshoes deve estar ativa em 27/11/2026',
    );
    const dec1 = new Date('2026-12-01T12:00:00-03:00');
    const bfDec1 = getFestivalBlackFridayData(dec1);
    assert.ok(
      !bfDec1.bannerStrips.some((s) => s.slug === 'netshoes'),
      '/blackfriday: faixa Black Friday da Netshoes deve expirar em 01/12/2026',
    );
    const netshoesDec1 = getFestivalPartnerPageData('netshoes', dec1);
    assert.ok(netshoesDec1, '/blackfriday/netshoes: dados da subpágina em 01/12/2026');
    assert.equal(
      netshoesDec1.bannerStrips.length,
      0,
      '/blackfriday/netshoes: faixa Black Friday deve expirar em 01/12/2026',
    );
    assert.equal(
      netshoesDec1.store.campaigns.length,
      0,
      '/blackfriday/netshoes: campanha Black Friday deve expirar em 01/12/2026',
    );
    assert.doesNotMatch(
      netshoesDec1.store.discount,
      /black friday/i,
      '/blackfriday/netshoes: desconto base não deve reter rótulo Black Friday após 30/11',
    );
  }
  for (const extra of FESTIVAL_EXTRA_LINK_PARTNERS) {
    assert.ok(
      bodyOf(bfHtml).includes(escapeHtml(extra.brand)),
      `/blackfriday: sem o parceiro de link convertido ${extra.brand}`,
    );
    assert.ok(
      !bfHtml.includes(`/cupons/${extra.slug}`),
      `/blackfriday: não deve apontar para /cupons/${extra.slug} inexistente`,
    );
    const extraUrl = `${SITE_URL}/blackfriday/${extra.slug}`;
    const extraFile = builtFile(extraUrl);
    assert.ok(extraFile, `/blackfriday/${extra.slug}: subpágina do parceiro de link não gerada no build`);
    const extraHtml = read(extraFile);
    assert.deepEqual(
      blackFridayPageProblems(extraHtml, sitemapUrls.includes(extraUrl), llmsUrls.includes(extraUrl), []),
      [],
      `/blackfriday/${extra.slug}`,
    );
    assert.ok(
      !extraHtml.includes('ad.linksynergy.com'),
      `/blackfriday/${extra.slug}: servidor de imagem externo da Rakuten não deve estar presente na página`,
    );
    assert.ok(
      bodyOf(extraHtml).includes(escapeHtml(extra.offerUrl)),
      `/blackfriday/${extra.slug}: sem o link oficial convertido da ${extra.brand}`,
    );
    assert.ok(
      !extraHtml.includes(`/cupons/${extra.slug}`),
      `/blackfriday/${extra.slug}: não deve apontar para /cupons/${extra.slug} inexistente`,
    );
  }
  assert.notDeepEqual(blackFridayPageProblems(bfHtml, true, false, []), [], '/blackfriday: controle do sitemap passou');
  assert.notDeepEqual(
    blackFridayPageProblems(bfHtml.replace('noindex, nofollow', 'index, follow'), false, false, []),
    [],
    '/blackfriday: controle do noindex passou',
  );
  assert.notDeepEqual(
    blackFridayPageProblems(bfHtml.replace('rel="sponsored noopener noreferrer"', 'rel="noopener noreferrer"'), false, false, []),
    [],
    '/blackfriday: controle do sponsored passou',
  );
  const brokenOg404 = bfHtml.replace(
    /<meta property="og:image" content="[^"]*"\/>/,
    `<meta property="og:image" content="${SITE_URL}/blackfriday/opengraph-image"/>`,
  );
  assert.notEqual(brokenOg404, bfHtml, '/blackfriday: controle do og:image 404 não achou a meta tag');
  assert.notDeepEqual(blackFridayPageProblems(brokenOg404, false, false, []), [], '/blackfriday: controle do og:image 404 passou');

  const brokenTw404 = bfHtml.replace(
    /<meta name="twitter:image" content="[^"]*"\/>/,
    `<meta name="twitter:image" content="${SITE_URL}/blackfriday/twitter-image"/>`,
  );
  assert.notEqual(brokenTw404, bfHtml, '/blackfriday: controle do twitter:image 404 não achou a meta tag');
  assert.notDeepEqual(blackFridayPageProblems(brokenTw404, false, false, []), [], '/blackfriday: controle do twitter:image 404 passou');

  const missingOg = bfHtml.replace(/<meta property="og:image" content="[^"]*"\/>/, '');
  assert.notEqual(missingOg, bfHtml, '/blackfriday: controle sem og:image não achou a meta tag');
  assert.notDeepEqual(blackFridayPageProblems(missingOg, false, false, []), [], '/blackfriday: controle sem og:image passou');
}

console.log(
  `✅ build output: o header marca a seção atual em ${HEADER_PAGES.length} páginas, CSS de CJK e da gaveta, sitemap.xml (${sitemapUrls.length} URLs), llms.txt (${llmsUrls.length} URLs), ${translatedUrls.length} páginas de loja traduzida, ${yesStyleHubs.length} páginas da YesStyle, o dock, a sidebar, a trilha e a interface de ${articleUrls.length} artigos (${multiStoreArticles} de várias lojas, com o "Ver códigos" e as linhas na gaveta, e ${dockStoreLinks} sem código, com o link da loja no dock, e ${dockCopyAndGoLinks} com o "copiar e ir" nele), o recorte do topo e da lateral de ${cutoutArticles}, a faixa do código com prazo de ${limitedCodeArticles}, o aviso de temporada em ${codeNoticeCutouts} recortes, o código copiável no texto de ${inlineCopyArticles}, a nota editorial de ${notedArticles}, o FAQ de ${faqArticles} igual ao FAQPage, o quadro de decisão de ${decisionArticles}, os banners de campanha de ${bannerArticles} e de ${storePageBannerPages} páginas de loja, o <head> de ${familyHeads} artigos de família, o robots de imagem grande e o dateModified de ${discoverArticles} artigos e das ${LOCALE_HOME_LOCALES.length} homes de idioma, o ${rewardCode} em ${rewardCodePages} páginas, a home (ofertas: ${sectionCards('titulo-explore-a-casa')}, vídeos: ${sectionCards('titulo-ultimos-videos')}), ${storeArticleSlugs.length} subpáginas de loja, /videos (${videosHub.videos.length} vídeos, canal: ${videosChannel ? 'sim' : 'ausente'}), ${videoWatchPages.length} páginas de vídeo, ${eventHubPaths.length} páginas de data, ${LOCALE_HOME_LOCALES.length} homes de idioma, o 404, o movimento de /cupons (o hub e ${couponMotionPages} páginas de loja) e o @id da Cecília em ${Object.values(personNodesChecked).flat().length} nós de pessoa conferidos.`
);
