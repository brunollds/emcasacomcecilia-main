import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { STORE_VIDEO_HOSTS, getActiveCoupons, getAllActiveCouponSlugs, getCouponBySlug, type CouponCodeOffer } from '../src/lib/couponsData';
import {
  CODE_FIELD_POLICY,
  TRANSLATED_LOCALES,
  getCouponLanguageLinks,
  getCouponTranslation,
  getLocalizedCoupon,
  getTranslatedCouponRoutes,
  localizeCoupon,
  type CodeOfferTranslation,
  type TranslatedLocale,
} from '../src/lib/couponTranslations';
import mediaMap from '../src/lib/generated/media-delivery-map.json';
import { publishedReviews } from '../src/lib/data';
import { LOCALE_KEYS } from '../src/lib/i18n/locales';
import { getCouponStorePath, getTranslatedCouponSlugs } from '../src/lib/couponTranslations';
import { getCouponCardLabels, getCouponHubAlternates, getCouponHubEntries, getCouponHubItemName } from '../src/lib/couponHub';
import { COUPON_HUB_COPY } from '../src/components/coupons/couponHubCopy';
import { getYesStylePage } from '../src/components/coupons/yesstyleCopy';
import { resolveYesStylePage } from '../src/components/coupons/yesstylePage';
import { getYesStyleLocaleConfig } from '../src/lib/i18n/clusters/yesstyle';
import { INTERNATIONAL_STORES } from '../src/lib/storeBanners';
import { getPrimaryRewardCode } from '../src/lib/yesstyleCoupons';

// Cada texto de um objeto, com o caminho até ele.
const leaves = (value: unknown, path = ''): [string, string][] => {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, `${path}[${index}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
  }
  return [];
};
const isUrl = (text: string) => /^https?:\/\//.test(text);

const routes = getTranslatedCouponRoutes();

// Título de busca: até 60 caracteres em toda página de loja traduzida e nas 11 da YesStyle. Na Hostinger, o SONAR20
// está no título de todo idioma e, nos de escrita latina, termina até o caractere 42 (docs/MANUTENCAO-MENSAL.md).
const TITLE_MAX_LENGTH = 60;
const TITLE_CODE_END = 42;
const LATIN_TITLE_LOCALES = ['en', 'es', 'fr', 'de', 'it'];
for (const { slug, locale } of routes) {
  const title = getLocalizedCoupon(slug, locale)!.metaTitle;
  assert.ok([...title].length <= TITLE_MAX_LENGTH, `${slug}/${locale}: metaTitle com ${[...title].length} caracteres (máximo ${TITLE_MAX_LENGTH})`);
  if (slug === 'hostinger') {
    assert.ok(title.includes('SONAR20'), `hostinger/${locale}: metaTitle sem o SONAR20`);
    if (LATIN_TITLE_LOCALES.includes(locale)) {
      const codeEnd = [...title.slice(0, title.indexOf('SONAR20'))].length + 'SONAR20'.length;
      assert.ok(codeEnd <= TITLE_CODE_END, `hostinger/${locale}: o SONAR20 termina no caractere ${codeEnd} do metaTitle (máximo ${TITLE_CODE_END})`);
    }
  }
}
for (const locale of LOCALE_KEYS) {
  const title = resolveYesStylePage(locale)!.title;
  assert.ok([...title].length <= TITLE_MAX_LENGTH, `yesstyle/${locale}: título com ${[...title].length} caracteres (máximo ${TITLE_MAX_LENGTH})`);
}
const translatedSlugs = [...new Set(routes.map((route) => route.slug))];
assert.ok(translatedSlugs.includes('shein'), 'SHEIN deve ter páginas em outros idiomas');

for (const slug of translatedSlugs) {
  const pt = getCouponBySlug(slug);
  assert.ok(pt, `${slug}: rota traduzida sem cupom ativo em PT`);

  assert.deepEqual(
    routes.filter((route) => route.slug === slug).map((route) => route.locale),
    TRANSLATED_LOCALES,
    `${slug}: uma página por idioma fora do PT`
  );
  const links = getCouponLanguageLinks(slug);
  assert.deepEqual(Object.keys(links), LOCALE_KEYS, `${slug}: seletor de idioma com os ${LOCALE_KEYS.length} idiomas`);
  assert.equal(links.pt, `/cupons/${slug}`);
  assert.equal(links.en, `/en/coupons/${slug}`);

  // Texto com espaço é frase; código, data, slug e marca não têm espaço e podem repetir o PT.
  // O nome do produto dos productLinks (Proton VPN) também repete o PT em todo idioma.
  const productNames = new Set(pt.offerMode === 'affiliate-link' ? (pt.productLinks ?? []).map((item) => item.name) : []);
  const ptProse = new Set(
    leaves(pt)
      .map(([, text]) => text)
      .filter((text) => /\s/.test(text) && !isUrl(text) && !productNames.has(text))
  );

  for (const locale of TRANSLATED_LOCALES) {
    const localized = getLocalizedCoupon(slug, locale);
    assert.ok(localized, `${slug}/${locale}: sem tradução`);

    // Códigos, datas e status vêm do PT: reconferir o cupom lá vale para todos os idiomas.
    for (const key of ['slug', 'brand', 'offerMode', 'status', 'lastVerified', 'officialUrl', 'affiliateAccountId'] as const) {
      assert.equal(localized[key], pt[key], `${slug}/${locale}: ${key} diferente do PT`);
    }
    assert.deepEqual(
      localized.referral && { code: localized.referral.code, verifiedAt: localized.referral.verifiedAt },
      pt.referral && { code: pt.referral.code, verifiedAt: pt.referral.verifiedAt },
      `${slug}/${locale}: código de indicação diferente do PT`
    );
    assert.equal(
      localized.faqs.length,
      pt.faqs.length,
      `${slug}/${locale}: o PT ganhou ou perdeu pergunta no FAQ; atualize as traduções`
    );

    if (pt.offerMode === 'affiliate-link' && localized.offerMode === 'affiliate-link') {
      assert.deepEqual(
        (localized.productLinks ?? []).map((item) => [item.name, item.url]),
        (pt.productLinks ?? []).map((item) => [item.name, item.url]),
        `${slug}/${locale}: os links por produto precisam dos mesmos nomes e endereços do PT, na mesma ordem`
      );
    }
    for (const [path, text] of leaves(localized)) {
      assert.ok(!ptProse.has(text), `${slug}/${locale}: texto em PT sobrou em ${path}`);
    }
    // Rótulos de uma palavra escapam da conferência acima; "oferta" também é espanhol. Sem rótulo em PT (loja
    // de código), a página usa o padrão do idioma.
    if (locale !== 'es' && pt.offerTypeLabel) {
      assert.notEqual(localized.offerTypeLabel, pt.offerTypeLabel, `${slug}/${locale}: offerTypeLabel em PT`);
      assert.notEqual(localized.offerTypeLabelPlural, pt.offerTypeLabelPlural, `${slug}/${locale}: offerTypeLabelPlural em PT`);
    }
  }
}

const untranslated = getAllActiveCouponSlugs().find((slug) => !translatedSlugs.includes(slug));
assert.ok(untranslated, 'É preciso um cupom só em PT para conferir o caso sem tradução');
assert.deepEqual(getCouponLanguageLinks(untranslated), {}, 'Cupom só em PT não ganha seletor de idioma nem hreflang');
assert.equal(getLocalizedCoupon(untranslated, 'en'), undefined);

// SHEIN fora do PT: link neutro gerado pelo Bruno no painel (o PT segue no link brasileiro, conferido em
// test-coupon-offer-modes). Não conferir os links clicando: o clique registra atribuição.
const SHEIN_NEUTRAL_LINK = 'https://onelink.shein.com/55/6463grgxf6ru';
// A SHEIN é uma loja só, mundial: nenhum texto fora do PT diz que o código ou as campanhas são de um país.
const SHEIN_BRAZIL: Record<TranslatedLocale, string> = {
  en: 'SHEIN Brazil',
  es: 'SHEIN Brasil',
  fr: 'SHEIN Brésil',
  de: 'SHEIN Brasilien',
  it: 'SHEIN Brasile',
  ko: 'SHEIN 브라질',
  ja: 'SHEIN ブラジル',
  'zh-hant': 'SHEIN 巴西站',
  'zh-hans': 'SHEIN 巴西站',
  // "البرازيل" sozinho: pega "شي إن البرازيل" e "SHEIN البرازيل"; o texto da SHEIN não cita o Brasil.
  ar: 'البرازيل',
};

for (const locale of TRANSLATED_LOCALES) {
  const shein = getLocalizedCoupon('shein', locale);
  assert.ok(shein?.offerMode === 'affiliate-link', `shein/${locale}: deixou de ser oferta por link`);
  assert.equal(shein.offerUrl, SHEIN_NEUTRAL_LINK, `shein/${locale}: link principal não é o neutro`);
  for (const [path, text] of leaves(shein)) {
    assert.ok(!text.includes(SHEIN_BRAZIL[locale]), `shein/${locale}: "${SHEIN_BRAZIL[locale]}" em ${path}`);
  }
  // Os 50% de novos usuários não vão ao título de busca.
  assert.doesNotMatch(`${shein.metaTitle} ${shein.metaDescription}`, /50\s?%/, `shein/${locale}: 50% no título ou na descrição`);
  for (const [path, text] of leaves(shein)) {
    if (!isUrl(text)) assert.ok(!text.includes('br.shein.com'), `shein/${locale}: br.shein.com no texto de ${path}`);
  }
}

// O print fora do PT é o do site em inglês, já no mapa de entrega, com o
// alt do idioma. A linha de "O que acumula" repete a resposta do PT para o mesmo benefício, sem data nem "R$".
for (const { slug, locale } of routes) {
  const localized = getLocalizedCoupon(slug, locale)!;
  const pt = getCouponBySlug(slug)!;
  const print = localized.cartPrint;
  if (print) {
    const where = `${slug}/${locale}: print`;
    assert.ok(/-en\.webp$/.test(print.src) && print.src !== pt.cartPrint?.src, `${where}: é o do PT`);
    assert.ok(print.src in mediaMap || existsSync(`public${print.src}`), `${where}: ${print.src} fora do mapa de entrega e de public/`);
    // O link do passo a passo, quando existe, vai a um artigo da mesma loja no idioma da página.
    if (print.article) {
      const article = publishedReviews.find((review) => review.slug === print.article);
      assert.ok(article && article.locale === locale && [article.affiliate].flat().includes(slug), `${where}: ${print.article} não é artigo da loja neste idioma`);
      // Quando o print é uma imagem do artigo, o alt é o do artigo.
      const inArticle = (article.contentSections ?? []).flatMap((section) => section.images ?? []).find((image) => image.src === print.src);
      if (inArticle) assert.equal(print.alt, inArticle.alt, `${where}: o alt é diferente do alt do artigo`);
    }
    assert.ok(print.alt.trim().length >= 10, `${where}: alt curto demais`);
    assert.equal(Boolean(print.caption), localized.offerMode === 'affiliate-link', `${where}: legenda própria só em loja de link, e nela sempre`);
    assert.doesNotMatch(print.caption ?? '', /\d{1,2}\/\d{1,2}|R\$|US\$|\d\s?%/, `${where}: legenda com data ou valor`);
  }
  if (localized.offerMode !== 'discount-code' || pt.offerMode !== 'discount-code') continue;
  for (const row of localized.stacking ?? []) {
    const ptRow = pt.stacking?.find((item) => item.benefit === row.benefit);
    assert.equal(row.stacks, ptRow?.stacks, `${slug}/${locale}: "O que acumula", ${row.benefit}: resposta diferente da do PT`);
    assert.doesNotMatch(row.condition, /\.$|\d{1,2}\/\d{1,2}|20\d\d|R\$/, `${slug}/${locale}: "O que acumula", ${row.benefit}: ponto final, data ou R$`);
  }
}

// Vídeos fora do PT: só os da tradução, https, no domínio da rede declarada, com título no idioma e sem repetição.
for (const { slug, locale } of routes) {
  const localized = getLocalizedCoupon(slug, locale)!;
  const ptTitles = new Set((getCouponBySlug(slug)!.videos ?? []).map((video) => video.title));
  const videos = localized.videos ?? [];
  assert.equal(new Set(videos.map((video) => video.url)).size, videos.length, `${slug}/${locale}: vídeo repetido`);
  for (const video of videos) {
    const url = new URL(video.url);
    assert.equal(url.protocol, 'https:', `${slug}/${locale}: vídeo sem https (${video.url})`);
    assert.ok(STORE_VIDEO_HOSTS[video.platform].includes(url.hostname.replace(/^(www|m|vm)\./, '')), `${slug}/${locale}: ${video.url} não é do ${video.platform}`);
    assert.ok(video.title.trim().length >= 5 && !ptTitles.has(video.title), `${slug}/${locale}: vídeo sem título no idioma (${video.url})`);
  }
}
// Os vídeos do PT nunca passam para outro idioma, na loja de link e na de código; os da tradução saem.
{
  const ptVideo = { platform: 'youtube' as const, url: 'https://www.youtube.com/watch?v=pt', title: 'Como usar o cupom da loja' };
  const enVideo = { platform: 'youtube' as const, url: 'https://www.youtube.com/watch?v=en', title: 'How to use the store coupon' };
  for (const slug of ['shein', 'hostinger']) {
    const pt = { ...getCouponBySlug(slug)!, videos: [ptVideo] };
    const translation = getCouponTranslation(slug)!;
    assert.equal(localizeCoupon(pt, translation, 'en').videos, undefined, `${slug}: vídeo do PT na página em inglês`);
    const withVideo = { ...translation, locales: { ...translation.locales, en: { ...translation.locales.en, videos: [enVideo] } } } as typeof translation;
    assert.deepEqual(localizeCoupon(pt, withVideo, 'en').videos, [enVideo], `${slug}: vídeo da tradução fora da página em inglês`);
  }
}

// O teste no carrinho fora do PT vem da tradução (testedAt e testNote juntos): sem a data, a página do idioma
// perderia em silêncio o "Como testamos" e o lastReviewed. A data nunca passa da conferência do PT.
for (const { slug, locale } of routes) {
  const localized = getLocalizedCoupon(slug, locale);
  if (localized?.offerMode !== 'discount-code') continue;
  const pt = getCouponBySlug(slug)!;
  assert.equal(Boolean(localized.testNote), Boolean(localized.testedAt), `${slug}/${locale}: testNote e testedAt vão juntos`);
  if (!localized.testedAt) continue;
  assert.match(localized.testedAt, /^\d{4}-\d{2}-\d{2}$/, `${slug}/${locale}: testedAt fora do formato`);
  assert.ok(localized.testedAt <= pt.lastVerified, `${slug}/${locale}: testedAt depois da conferência do PT`);
}

// Hostinger fora do PT (29/10/2026): o SONAR20 no site internacional, com o link de indicação do mesmo código
// (o PT segue no /br, conferido em test-coupon-offer-modes). O "Como testamos" fora do PT só cita o teste do
// site global, em dólar, e o campo do carrinho é o dele, em inglês.
const HOSTINGER_GLOBAL_LINK = 'https://www.hostinger.com/?REFERRALCODE=SONAR20';
assert.ok(translatedSlugs.includes('hostinger'), 'Hostinger deve ter páginas em outros idiomas');
// Total do Premium de 48 meses com o SONAR20 no site regional de cada idioma (teste de 29/11/2026).
const HOSTINGER_REGIONAL_TOTALS: Partial<Record<TranslatedLocale, string>> = {
  es: '68,74',
  fr: '76,42',
  de: '76,42',
  it: '76,42',
  ja: '11,482',
  ko: '106,714',
};
for (const locale of TRANSLATED_LOCALES) {
  const hostinger = getLocalizedCoupon('hostinger', locale);
  assert.ok(hostinger?.offerMode === 'discount-code', `hostinger/${locale}: deixou de ser loja de código`);
  assert.equal(hostinger.code, 'SONAR20', `hostinger/${locale}: código diferente do PT`);
  assert.equal(hostinger.offerUrl, HOSTINGER_GLOBAL_LINK, `hostinger/${locale}: link principal não é o global`);
  assert.equal(hostinger.referral, undefined, `hostinger/${locale}: loja de código sem código de indicação na página`);
  assert.equal(hostinger.codeFieldLabel, 'Have a coupon code?', `hostinger/${locale}: o campo é o do carrinho global, em inglês`);
  // A nota do teste usa o site regional do idioma quando ele existe, em moeda local; sem site regional, o global em dólar.
  const regionalTotal = HOSTINGER_REGIONAL_TOTALS[locale];
  if (regionalTotal) {
    assert.ok(hostinger.testNote?.includes(regionalTotal), `hostinger/${locale}: testNote sem o total do site regional (${regionalTotal})`);
    assert.doesNotMatch(hostinger.testNote ?? '', /\$/, `hostinger/${locale}: testNote cita o dólar do site global`);
  } else {
    assert.ok(hostinger.testNote?.includes('$95.52'), `hostinger/${locale}: testNote sem o teste do site global`);
    assert.ok(hostinger.testNote?.includes('$76.42'), `hostinger/${locale}: testNote sem o total com o cupom`);
  }
  // "O que acumula" fora do PT só leva o que o teste do site global mostrou: os 20% sobre o preço promocional.
  assert.deepEqual(hostinger.stacking?.map((row) => [row.benefit, row.stacks]), [['promocoes', 'sim']], `hostinger/${locale}: "O que acumula" além do teste do site global`);
  assert.equal(hostinger.paymentPerks, undefined, `hostinger/${locale}: as vantagens de pagamento são do site brasileiro`);
  assert.doesNotMatch(hostinger.testNote ?? '', /R\$/, `hostinger/${locale}: testNote cita o teste em reais do /br`);
  assert.equal(hostinger.codeInstructions?.length, 4, `hostinger/${locale}: passos do cupom`);
  for (const [path, text] of leaves(hostinger)) {
    assert.ok(!text.includes('SONARDEOFERTAS'), `hostinger/${locale}: código antigo em ${path}`);
  }
}

// Loja de código fictícia, a partir de uma loja de código de verdade e com tudo o que só existe em PT
// preenchido. Fora do PT, texto sem tradução some (nunca vai em português) e o código, as datas e o
// desconto vêm do PT.
const codeBase = getActiveCoupons().find(
  (coupon): coupon is CouponCodeOffer =>
    coupon.offerMode === 'discount-code' && !coupon.tiers?.length && Boolean(coupon.testNote && coupon.codeInstructions)
);
assert.ok(codeBase, 'É preciso uma loja de código testada, sem faixas, para montar a loja fictícia');
const codeStore: CouponCodeOffer = {
  ...codeBase,
  slug: 'loja-ficticia',
  offerActionLabel: 'Ir para a loja fictícia',
  codeFieldLabel: 'Cupom de desconto',
  monthlyHighlight: { scope: 'em todo o site', note: 'Soma com as promoções da loja' },
  history: [{ date: '01/10/2026', code: 'ANTIGO10', discount: '10% OFF', note: 'Código da campanha passada' }],
  featuredPitch: 'O código que mais rende na vitrine',
  socialImageAlt: 'Capa do guia do cupom da loja',
  relatedContent: [{ title: 'Como usar o cupom da loja', url: '/reviews/x', type: 'review', publishedAt: '2026-10-01' }],
};
const codeText = (locale: TranslatedLocale, extra: Partial<CodeOfferTranslation> = {}): CodeOfferTranslation => ({
  discount: `${locale} 20% off`,
  category: `${locale} category`,
  shortDescription: `${locale} short description`,
  longDescription: `${locale} long description`,
  metaTitle: `${locale} meta title`,
  metaDescription: `${locale} meta description`,
  eligibleCategories: `${locale} eligible products`,
  validity: `${locale} validity rule`,
  reusable: `${locale} reuse rule`,
  shipping: `${locale} shipping rule`,
  combinable: `${locale} stacking rule`,
  aboutBrand: `${locale} about the brand`,
  brandLogoAlt: `${locale} brand logo`,
  faqs: codeStore.faqs.map((_, index) => ({ question: `${locale} question ${index}?`, answer: `${locale} answer ${index}` })),
  ...extra,
});
const codeTranslation = (extra: Partial<CodeOfferTranslation> = {}) => ({
  offerMode: 'discount-code' as const,
  offerUrl: 'https://example.com/?ref=GLOBAL20',
  locales: Object.fromEntries(TRANSLATED_LOCALES.map((locale) => [locale, codeText(locale, extra)])) as Record<
    TranslatedLocale,
    CodeOfferTranslation
  >,
});
const codeStoreProse = new Set(leaves(codeStore).map(([, text]) => text).filter((text) => /\s/.test(text) && !isUrl(text)));

for (const locale of TRANSLATED_LOCALES) {
  const localized = localizeCoupon(codeStore, codeTranslation(), locale);
  assert.ok(localized.offerMode === 'discount-code', `loja fictícia/${locale}: deixou de ser loja de código`);
  // Cada campo segue a tabela: herda do PT, vem da tradução (e fica de fora sem ela) ou nunca sai do PT.
  const text: Partial<Record<keyof CouponCodeOffer, unknown>> = codeText(locale);
  for (const [key, policy] of Object.entries(CODE_FIELD_POLICY)) {
    const field = key as keyof CouponCodeOffer;
    if (field === 'offerUrl') continue;
    const expected = policy === 'pt' ? codeStore[field] : policy === 'translate' ? text[field] : undefined;
    assert.deepEqual(localized[field], expected, `loja fictícia/${locale}: ${field} fora da regra '${policy}'`);
  }
  assert.equal(localized.offerUrl, 'https://example.com/?ref=GLOBAL20', `loja fictícia/${locale}: sem o link do idioma`);
  for (const [path, text] of leaves(localized)) {
    assert.ok(!codeStoreProse.has(text), `loja fictícia/${locale}: texto em PT sobrou em ${path}`);
  }

  // Com a tradução, os campos opcionais entram no idioma.
  const translated = localizeCoupon(
    codeStore,
    codeTranslation({
      testNote: `${locale} test note`,
      codeInstructions: [`${locale} step one`],
      codeFieldLabel: `${locale} coupon field`,
      monthlyHighlight: { scope: `${locale} sitewide`, note: `${locale} stacks with sales` },
    }),
    locale
  );
  assert.ok(translated.offerMode === 'discount-code');
  assert.equal(translated.testNote, `${locale} test note`, `loja fictícia/${locale}: testNote traduzido não entrou`);
  assert.deepEqual(translated.codeInstructions, [`${locale} step one`]);
  assert.equal(translated.codeFieldLabel, `${locale} coupon field`);
  assert.equal(translated.monthlyHighlight?.scope, `${locale} sitewide`);
}

// Faixas trazem R$ e o aviso do Magazine Você; tradução de outro tipo de oferta é erro.
assert.throws(
  () => localizeCoupon({ ...codeStore, tiers: [{ code: 'FAIXA10', discount: 'R$ 10', minPurchase: 'R$ 100' }] }, codeTranslation(), 'en'),
  /faixas de desconto/
);
assert.throws(
  () => localizeCoupon(codeStore, { ...codeTranslation(), offerMode: 'affiliate-link' } as never, 'en'),
  /a tradução é de affiliate-link/
);

// Hub de cada idioma: YesStyle em destaque, depois as lojas traduzidas ativas, cada uma no seu endereço.
const activeTranslated = getTranslatedCouponSlugs();
assert.deepEqual(activeTranslated, translatedSlugs, 'getTranslatedCouponSlugs deve listar as lojas traduzidas ativas');

// Loja internacional ativa tem página nos 9 idiomas (a YesStyle pelas rotas dela). Loja pausada sai dos hubs e não conta.
const withoutLocalePages = (stores: Iterable<string>) =>
  [...stores].filter(
    (slug) => getCouponBySlug(slug) && TRANSLATED_LOCALES.some((locale) => !getCouponHubEntries(locale).some((entry) => entry.coupon.slug === slug))
  );
assert.deepEqual(
  withoutLocalePages(INTERNATIONAL_STORES),
  [],
  'loja em INTERNATIONAL_STORES sem página nos 9 idiomas: falta a entrada em COUPON_TRANSLATIONS (docs/MANUTENCAO-MENSAL.md, "Parceiro internacional")'
);
// Controle: uma loja ativa só em português é barrada; uma que não existe ou está pausada, não.
const portugueseOnly = getActiveCoupons().find(({ slug }) => slug !== 'yesstyle' && !activeTranslated.includes(slug))?.slug;
assert.ok(portugueseOnly, 'nenhuma loja ativa só em português para o controle');
assert.deepEqual(withoutLocalePages([portugueseOnly, 'loja-que-nao-existe']), [portugueseOnly], 'a trava de loja internacional não barrou a loja só em português');

for (const locale of TRANSLATED_LOCALES) {
  const entries = getCouponHubEntries(locale);
  assert.equal(entries[0].coupon.slug, 'yesstyle', `${locale}: a YesStyle abre o hub`);
  assert.equal(entries[0].href, getYesStyleLocaleConfig(locale).hubPath, `${locale}: YesStyle leva à página do idioma`);
  assert.deepEqual(
    entries.slice(1).map((entry) => entry.coupon.slug),
    activeTranslated,
    `${locale}: as lojas traduzidas entram na ordem de COUPON_TRANSLATIONS`
  );
  assert.deepEqual(
    entries.slice(1).map((entry) => entry.href),
    activeTranslated.map((slug) => getCouponStorePath(slug, locale)),
    `${locale}: cada cartão leva à página da loja no idioma`
  );

  // O código da YesStyle é de recompensa: nunca é cupom no nome, no rótulo do tipo nem no texto curto.
  const yesstyle = entries[0].coupon;
  assert.ok(yesstyle.offerMode === 'discount-code');
  assert.equal(yesstyle.code, getPrimaryRewardCode().code, `${locale}: código da YesStyle diferente da fonte`);
  // O número é um teto (5% na 1ª compra, 2% nas seguintes): o texto do desconto não traz a palavra em PT, e o
  // cartão escreve a do idioma acima do número.
  assert.equal(yesstyle.discount, `${getPrimaryRewardCode().newCustomerDiscount}% OFF`);
  assert.equal(entries[0].upTo, true, `${locale}: o número da YesStyle no hub tem de levar o "até" do idioma`);
  assert.ok(entries.slice(1).every((entry) => !entry.upTo), `${locale}: só a YesStyle leva "até" no número`);
  const upToLabel = getCouponCardLabels(locale).upTo;
  assert.equal(upToLabel, COUPON_HUB_COPY[locale].upTo);
  assert.ok(upToLabel.trim() && !/^até$/i.test(upToLabel), `${locale}: "até" do hub vazio ou em português`);
  assert.ok(!/(^|[^\p{L}])até([^\p{L}]|$)/iu.test(getCouponHubItemName(entries[0], locale)), `${locale}: nome do item da YesStyle com "até" em português`);
  assert.ok(getCouponHubItemName(entries[0], locale).includes(upToLabel), `${locale}: nome do item da YesStyle sem o "até" do idioma`);
  assert.equal(yesstyle.offerTypeLabel, getYesStylePage(locale)?.rewardCodeLabel);
  assert.ok(!/coupon|cupom|cupón|bon|gutschein|buono|쿠폰|クーポン|優惠碼|优惠码|كوبون|قسيمة|قسائم|(كود|رمز) (ال)?خصم/i.test(`${yesstyle.offerTypeLabel} ${yesstyle.shortDescription}`), `${locale}: texto curto da YesStyle chama o código de cupom`);
  assert.equal(yesstyle.featuredPitch, undefined, 'featuredPitch é só do PT');

  // Texto de fora do PT não pode ter "Brasil" nem o nome do Brasil em português.
  const hubText = JSON.stringify(COUPON_HUB_COPY[locale]);
  assert.ok(!/Brasil|brasileir/i.test(hubText), `${locale}: textos do hub citam o Brasil`);

  const alternates = getCouponHubAlternates(locale);
  assert.equal(alternates.canonical, `/${locale}/coupons`, `${locale}: canonical do hub`);
  assert.equal(Object.keys(alternates.languages).length, LOCALE_KEYS.length + 1, `${locale}: hreflang dos 10 idiomas mais x-default`);
  assert.equal(alternates.languages['x-default'], 'https://emcasacomcecilia.com/en/coupons');
  assert.equal(alternates.languages['pt-BR'], 'https://emcasacomcecilia.com/cupons');
}

assert.equal(getCouponHubAlternates('pt').canonical, '/cupons', 'PT: canonical continua /cupons');
assert.equal(getCouponHubAlternates('pt').languages['x-default'], 'https://emcasacomcecilia.com/en/coupons');

console.log(
  `✅ coupon translations: ${translatedSlugs.join(', ')} em ${TRANSLATED_LOCALES.length} idiomas além do PT; códigos, datas e campanhas iguais ao PT; loja de código fictícia sem texto em PT; hub de cada idioma com YesStyle e lojas traduzidas, cartões e hreflang conferidos.`
);
