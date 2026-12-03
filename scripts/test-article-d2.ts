import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { pickRelatedReviews } from '@/lib/relatedReviews';
import { relatedOrderProblem } from './related-order';
import { getArticleStoreBlock, pickArticleLimitedCodes, shortenRule, storeOwnsCode } from '@/lib/articleStore';
import { getActiveCoupons, getCouponBySlug, type Coupon } from '@/lib/couponsData';
import { getSingleStoreSlug } from '@/lib/reviewStores';
import type { CouponCopyLocale } from '@/components/review/couponCopyLocale';
import { COUPON_STORE_COPY } from '@/components/coupons/couponStoreCopy';
import { resolveYesStylePage } from '@/components/coupons/yesstylePage';
import { LABEL_SAME_AS_PORTUGUESE, OTHER_COUPONS, codeAsCouponRegExp } from './locale-home-guards';
import { getLocalizedCoupon, isTranslatedLocale } from '@/lib/couponTranslations';
import { getStoreCode } from '@/lib/homeStores';
import { isInternalLink } from '@/lib/internalLinks';
import { DropCapParagraph } from '@/components/editorial/DropCapParagraph';
import { AnimatedTextHighlight } from '@/components/editorial/AnimatedTextHighlight';
import { ArticleCodeCopyProvider, HighlightCoupon } from '@/components/review/HighlightCoupon';
import { resolveReviewLocale } from '@/lib/content/review-i18n';
import { getArticleCopy } from '@/components/review/articleCopy';
import { buildSchemaAuthors, contentSectionsToPlainText } from '@/lib/content';
import { BRUNO_AUTHOR, CECILIA_AUTHOR } from '@/lib/content/authors';
import { ReviewGallerySection } from '@/components/review/ReviewGallerySection';
import { getGalleryCopy } from '@/components/review/galleryCopy';
import { getReviewCanonicalPathname } from '@/lib/content/review-i18n';
import { LOCALE_KEYS } from '@/lib/i18n/locales';
import { getShellCopy } from '@/lib/i18n/shellDictionary';
import { getReviewHubCopy } from '@/lib/review-hubs';
import { buildReviewTemplateProps } from '@/lib/review-template-props';
import { publishedReviews } from '@/lib/data';
import { isDockVisible } from '@/components/review/dockVisibility';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { ChangelogDetails } from '@/components/editorial/ChangelogDetails';
import { ArticleMetrics } from '@/components/review/article/ArticleMetrics';
import { ArticleChecklist } from '@/components/review/article/ArticleChecklist';
import { ArticleSimulator } from '@/components/review/article/ArticleSimulator';
import { ComparisonTableBlock } from '@/components/review/article/ComparisonTableBlock';
import { getNotebookCopy } from '@/components/review/notebookCopy';

const mk = (id: number, o: Partial<{ locale: string; affiliate: string; category: string; type: string; publishedAtISO: string }>) =>
  ({ id, slug: `a${id}`, publishedAtISO: '2026-10-01', ...o });
const cur = mk(1, { affiliate: 'damie', category: 'produto', type: 'Review' });
const corpus = [cur, mk(2, { affiliate: 'insider' , category: 'produto' }), mk(3, { affiliate: 'damie', category: 'guia' }),
  mk(4, { category: 'produto', type: 'Review' }), mk(5, { locale: 'en', affiliate: 'damie' }), mk(6, { type: 'Review' }), mk(7, {})];
assert.deepEqual(pickRelatedReviews(cur, corpus).map((r) => r.id), [3, 4, 2, 6, 7]);
assert.ok(pickRelatedReviews(cur, corpus).every((r) => r.id !== 1 && r.locale !== 'en'));
// Com relatedArticles: a mesma loja primeiro; depois a lista, na ordem do JSON (slug de outro idioma, inexistente ou o
// próprio artigo não entram); depois a regra de sempre.
const listedCur = { ...cur, relatedArticles: [{ slug: 'a7' }, { slug: 'a5' }, { slug: 'nada' }, { slug: 'a1' }, { slug: 'a6' }] };
assert.deepEqual(pickRelatedReviews(listedCur, corpus).map((r) => r.id), [3, 7, 6, 4, 2]);
// Sem loja, a lista dá a ordem desde o primeiro cartão.
const noStore = mk(8, { category: 'guia' });
const noStoreListed = { ...noStore, relatedArticles: [{ slug: 'a6' }, { slug: 'a2' }] };
assert.deepEqual(pickRelatedReviews(noStoreListed, [...corpus, noStore]).map((r) => r.id).slice(0, 3), [6, 2, 3]);

// Todo artigo publicado: até 6, mesmo idioma, os da mesma loja primeiro, depois os do relatedArticles.
for (const review of publishedReviews) {
  const related = pickRelatedReviews(review, publishedReviews);
  assert.ok(related.length <= 6 && !related.some((r) => r.id === review.id));
  assert.ok(
    related.every((r) => resolveReviewLocale(r.locale) === resolveReviewLocale(review.locale)),
    `${review.slug}: relacionado de outro idioma`
  );
  const problem = relatedOrderProblem(review, related);
  assert.equal(problem, null, problem ?? '');
}
// Artigo sem loja com a lista editorial: os cartões do fim começam por ela.
{
  const airFryer = publishedReviews.find((r) => r.slug === '10-fatos-surpreendentes-sobre-a-air-fryer-que-voce-nao-sabia');
  if (airFryer?.relatedArticles?.length) {
    const head = pickRelatedReviews(airFryer, publishedReviews).slice(0, airFryer.relatedArticles.length).map((r) => r.slug);
    assert.deepEqual(head, airFryer.relatedArticles.map(({ slug }) => slug), 'air fryer: relacionados do fim fora da lista editorial');
  }
}

// Bloco da loja: Review Focus 1–3.
for (const review of publishedReviews) {
  const block = getArticleStoreBlock(review, (review.locale ?? 'pt') as never);
  if (!getSingleStoreSlug(review)) assert.equal(block, null, review.slug);
  if (block && review.locale && review.locale !== 'pt') {
    assert.ok(!block.couponPageHref?.startsWith('/cupons/'), `${review.slug}: link PT fora do PT`);
    assert.equal(block.articlesHref, undefined);
    const localized = isTranslatedLocale(review.locale) ? getLocalizedCoupon(getSingleStoreSlug(review)!, review.locale) : undefined;
    assert.equal(block.discount, block.code && block.code === getStoreCode(getCouponBySlug(getSingleStoreSlug(review)!)!) ? localized?.discount : undefined, `${review.slug}: desconto em PT fora do PT`);
    assert.ok(block.rules.length === 0 || block.rules.every((r) => r.label && r.value));
  }
  if (block?.code === 'CECILIA010') assert.equal(block.codeKind, 'reward');
}
// "Ir para a loja" leva à loja: um cta.url interno (a página de cupons do site) cede ao link de afiliado da loja,
// que é sempre patrocinado; o cta externo mantém a marcação dele.
for (const review of publishedReviews) {
  const block = getArticleStoreBlock(review, resolveReviewLocale(review.locale) as never);
  if (!block?.storeHref) continue;
  assert.ok(!isInternalLink(block.storeHref), `${review.slug}: link da loja interno (${block.storeHref})`);
  const ctaSponsored = review.cta?.sponsored ?? true;
  assert.equal(block.storeSponsored, block.storeHref === review.cta?.url ? ctaSponsored : true, `${review.slug}: patrocínio do link da loja`);
}
assert.equal(getArticleStoreBlock({ ...publishedReviews[0], affiliate: 'kopenhagen' } as never, 'pt'), null, 'loja pausada');
assert.equal(getCouponBySlug('kopenhagen'), undefined, 'kopenhagen deveria estar pausada');
assert.equal(getArticleStoreBlock({ ...publishedReviews[0], affiliate: 'loja-que-nao-existe' } as never, 'pt'), null);

// Texto longo cortado na última palavra antes de 140, com reticências.
assert.equal(shortenRule('Vale para tudo'), 'Vale para tudo');
const exact = 'a'.repeat(140);
assert.equal(shortenRule(exact), exact);
const long = Array.from({ length: 40 }, (_, i) => `palavra${i}`).join(' ');
assert.ok(long.length > 140);
const cut = shortenRule(long);
assert.ok(cut.length <= 141 && cut.endsWith('…'), cut);
const body = cut.slice(0, -1);
assert.ok(long.startsWith(body) && long[body.length] === ' ', `cortou palavra no meio: ${cut}`);
assert.ok(!/\s$/.test(body));

// Review Focus 2: o código do artigo difere do da loja, sem regras nem desconto; igual, com regras.
const base = publishedReviews.find((r) => getSingleStoreSlug(r) === 'damie' && !r.locale) ?? publishedReviews.find((r) => getSingleStoreSlug(r) && !r.locale)!;
const store = getCouponBySlug(getSingleStoreSlug(base)!)!;
const storeCode = store.offerMode === 'discount-code' ? store.code : store.referral?.code;
assert.ok(storeCode, 'loja de teste sem código');
const other = getArticleStoreBlock({ ...base, coupon: 'CODIGO-DE-CAMPANHA' } as never, 'pt')!;
assert.equal(other.code, 'CODIGO-DE-CAMPANHA');
assert.deepEqual(other.rules, []);
assert.equal(other.discount, undefined);
const same = getArticleStoreBlock({ ...base, coupon: storeCode } as never, 'pt')!;
assert.equal(same.code, storeCode);
assert.ok(same.rules.length > 0 && same.rules.length <= 3);
assert.ok(same.rules.every((r) => r.value.length <= 141));
assert.ok(same.discount);
assert.equal(same.couponPageHref, `/cupons/${store.slug}`);

// Magalu (faixas): código de faixa (ex.: 10EMCASACOMCECILIA) pertence à loja e mantém desconto e regras no bloco.
{
  const magaluStore = getCouponBySlug('magalu')!;
  assert.ok(storeOwnsCode(magaluStore, '10EMCASACOMCECILIA'), 'Magalu deve reconhecer código de faixa');
  assert.ok(!storeOwnsCode(magaluStore, 'OUTROCODIGO'), 'Magalu não deve reconhecer código alheio');
  const magaluReview = publishedReviews.find((r) => r.slug === 'cupom-magalu-em-casa-com-cecilia');
  if (magaluReview) {
    const magaluBlock = getArticleStoreBlock(magaluReview, 'pt')!;
    assert.equal(magaluBlock.code, '10EMCASACOMCECILIA');
    assert.equal(magaluBlock.discount, 'R$ 10 OFF a partir de R$ 499,90', 'cupom-magalu: o recorte mostra a faixa do código do artigo');
    assert.ok(magaluBlock.rules.length > 0, 'cupom-magalu: regras ausentes no bloco da loja');
  }
}

// Loja só de link (sem código): recorte recebe cutoutNote no idioma do artigo e (na Proton) os 5 productLinks.
{
  const protonBlockPt = getArticleStoreBlock({ ...base, affiliate: 'proton', coupon: undefined } as never, 'pt')!;
  const protonBlockEn = getArticleStoreBlock({ ...base, locale: 'en', affiliate: 'proton', coupon: undefined } as never, 'en')!;
  const protonBlockAr = getArticleStoreBlock({ ...base, locale: 'ar', affiliate: 'proton', coupon: undefined } as never, 'ar')!;
  assert.ok(protonBlockPt.cutoutNote, 'proton PT sem cutoutNote');
  assert.ok(protonBlockEn.cutoutNote && protonBlockEn.cutoutNote !== protonBlockPt.cutoutNote, 'proton EN sem cutoutNote traduzido');
  assert.equal(protonBlockPt.productLinks?.length, 5, 'proton PT deve trazer os 5 productLinks');
  assert.equal(protonBlockEn.productLinks?.length, 5, 'proton EN deve trazer os 5 productLinks');
  assert.equal(protonBlockAr.productLinks?.length, 5, 'proton AR deve trazer os 5 productLinks');
  assert.notEqual(protonBlockEn.productLinks![0].description, protonBlockPt.productLinks![0].description, 'proton EN sem descrição traduzida');
}

// contentSectionsToPlainText (botão Ouvir + tempo de leitura): inclui postParagraphs e accordionBlock, sem markdown cru.
{
  const plain = contentSectionsToPlainText([
    {
      heading: 'Capítulo',
      paragraphs: ['Entrada com **negrito**.'],
      accordionBlock: { heading: 'Detalhes extras', paragraphs: ['Item com [link](/cupons/belive).'] },
      postParagraphs: ['Fechamento pós-tabela com **destaque**.'],
    },
  ]);
  assert.ok(plain.includes('Detalhes extras') && plain.includes('Item com link.'), 'accordionBlock fora do plainText');
  assert.ok(plain.includes('Fechamento pós-tabela com destaque.'), 'postParagraphs fora do plainText');
  assert.ok(!plain.includes('**') && !plain.includes(']('), 'markdown cru sobrou no plainText');
}

// Rótulos das regras: nos 10 idiomas, e os de fora do PT diferem do PT.
const ptCopy = getArticleCopy('pt');
for (const loc of LOCALE_KEYS) {
  const c = getArticleCopy(loc);
  assert.ok(c.ruleVerifiedLabel, `${loc}: rótulo ausente`);
  if (loc !== 'pt') assert.notEqual(c.ruleVerifiedLabel, ptCopy.ruleVerifiedLabel, loc);
}

// Fora do PT com tradução (SHEIN): regras reais, rótulos sem espaço duplo e diferentes dos do PT.
const sheinCode = (getCouponBySlug('shein') as { referral?: { code: string } }).referral!.code;
const ptLabels = new Set([ptCopy.ruleVerifiedLabel, 'Vale para', 'Junta com outras promoções?']);
for (const loc of ['ja', 'zh-hant', 'ko', 'en'] as const) {
  const block = getArticleStoreBlock({ ...base, locale: loc, affiliate: 'shein', coupon: sheinCode } as never, loc)!;
  assert.ok(block.rules.length > 0, `${loc}: sem regras`);
  for (const rule of block.rules) {
    assert.ok(rule.label.trim() && rule.value.trim(), `${loc}: regra vazia`);
    assert.ok(!/\s{2,}/.test(`${rule.label} ${rule.value}`), `${loc}: espaço duplo`);
    assert.ok(!ptLabels.has(rule.label), `${loc}: rótulo em português`);
  }
  assert.equal(block.rules.at(-1)!.label, getArticleCopy(loc).ruleVerifiedLabel);
}

// Fora do PT, loja sem página traduzida e fora a YesStyle: sem link de página e sem regras.
const plain = getArticleStoreBlock({ ...base, locale: 'ja', affiliate: 'damie', coupon: 'CECILIA12' } as never, 'ja')!;
assert.equal(plain.couponPageHref, undefined);
assert.deepEqual(plain.rules, []);
assert.equal(plain.articlesHref, undefined);

// Código com prazo (o CECIEMCASA15 da I Wanna Sleep): a faixa do fim dos recortes e da gaveta. Num cupom montado aqui,
// com datas fixas: este teste roda dentro do build, e os dados reais perdem os itens que vencem.
const limitedBase = getActiveCoupons().find((item) => item.offerMode === 'discount-code' && !item.tiers?.length);
assert.ok(limitedBase?.offerMode === 'discount-code', 'nenhuma loja de código sem faixas para o teste');
const limitedWindow = (code: string, startsAt: string, endsAt: string) => ({
  code,
  discount: '15% OFF',
  startsAt,
  endsAt,
  testedAt: '2026-01-01',
  testNote: 'deu 15% no carrinho',
});
const limitedStore: Coupon = {
  ...limitedBase,
  limitedCodes: [
    limitedWindow('PRAZOUM', '2026-01-05T00:00:00-03:00', '2026-01-08T23:59:59-03:00'),
    limitedWindow('PRAZODOIS', '2026-01-20T00:00:00-03:00', '2026-01-21T23:59:59-03:00'),
  ],
};
const limitedAt = (
  iso: string,
  { store = limitedStore, code = limitedBase.code, locale = 'pt' }: { store?: Coupon; code?: string; locale?: CouponCopyLocale } = {}
) => pickArticleLimitedCodes(store, code, locale, Date.parse(iso)).map((item) => item.code);
assert.deepEqual(limitedAt('2026-01-01T12:00:00-03:00'), ['PRAZOUM', 'PRAZODOIS'], 'antes dos prazos: os dois vão ao payload');
assert.deepEqual(limitedAt('2026-01-06T12:00:00-03:00'), ['PRAZOUM', 'PRAZODOIS'], 'no 1º prazo');
assert.deepEqual(limitedAt('2026-01-08T23:59:59-03:00'), ['PRAZOUM', 'PRAZODOIS'], 'o último segundo do 1º prazo ainda vale');
assert.deepEqual(limitedAt('2026-01-12T12:00:00-03:00'), ['PRAZODOIS'], 'entre os prazos: o vencido sai');
assert.deepEqual(limitedAt('2026-01-22T00:00:00-03:00'), [], 'depois dos prazos: nenhum');
const midWindow = '2026-01-06T12:00:00-03:00';
assert.deepEqual(limitedAt(midWindow, { locale: 'en' }), [], 'fora do PT');
assert.deepEqual(limitedAt(midWindow, { code: 'OUTROCODIGO' }), [], 'artigo com outro código');
assert.deepEqual(
  pickArticleLimitedCodes(limitedStore, undefined, 'pt', Date.parse(midWindow)),
  [],
  'artigo sem código'
);
const withTiers = { ...limitedStore, tiers: [{ code: 'FAIXA10', discount: 'R$ 10 OFF', minPurchase: 'R$ 100' }] } as Coupon;
assert.deepEqual(limitedAt(midWindow, { store: withTiers }), [], 'loja com faixas');
const sheinStore = getCouponBySlug('shein')!;
const linkWithWindows = { ...sheinStore, limitedCodes: limitedStore.limitedCodes } as Coupon;
assert.deepEqual(limitedAt(midWindow, { store: linkWithWindows, code: sheinCode }), [], 'loja de link');
// A frase da faixa: o último dia no fuso de Brasília e o desconto sem quebra entre o número e o OFF.
assert.deepEqual(pickArticleLimitedCodes(limitedStore, limitedBase.code, 'pt', Date.parse(midWindow))[0], {
  code: 'PRAZOUM',
  startsAt: '2026-01-05T00:00:00-03:00',
  endsAt: '2026-01-08T23:59:59-03:00',
  label: 'Até 8 de janeiro: 15%\u00a0OFF com o PRAZOUM',
});
// No bloco do artigo, os mesmos do pickArticleLimitedCodes na mesma hora, e sem prazo pendente o campo não existe. As
// horas vêm dos dados (antes de tudo e o começo de cada prazo), não do relógio.
const storesWithWindows = getActiveCoupons().flatMap((item) =>
  item.offerMode === 'discount-code' && item.limitedCodes?.length ? [item.limitedCodes] : []
);
const blockTimes = [Date.parse('2020-01-01T00:00:00-03:00'), ...storesWithWindows.flat().map((item) => Date.parse(item.startsAt))];
for (const now of blockTimes) {
  for (const review of publishedReviews) {
    const locale = resolveReviewLocale(review.locale) as CouponCopyLocale;
    const block = getArticleStoreBlock(review, locale, now);
    if (!block) continue;
    const expected = pickArticleLimitedCodes(getCouponBySlug(getSingleStoreSlug(review)!)!, review.coupon || undefined, locale, now);
    if (expected.length === 0) {
      assert.ok(!('limitedCodes' in block), `${review.slug}: campo limitedCodes sem código com prazo`);
      continue;
    }
    assert.deepEqual(block.limitedCodes, expected, `${review.slug}: códigos com prazo do bloco`);
  }
}
// A regra de quem leva a faixa, dita aqui sem o pickArticleLimitedCodes: no começo de cada prazo, todo artigo em PT da
// loja de código sem faixas que usa o código de sempre leva aquele prazo no bloco, e nenhum outro artigo o leva. Loja com
// prazo e sem artigo assim não tem o que conferir.
for (const store of getActiveCoupons()) {
  if (store.offerMode !== 'discount-code') continue;
  for (const limited of store.limitedCodes ?? []) {
    const at = Date.parse(limited.startsAt);
    for (const review of publishedReviews) {
      const locale = resolveReviewLocale(review.locale) as CouponCopyLocale;
      const expected = !store.tiers?.length && getSingleStoreSlug(review) === store.slug && locale === 'pt' && review.coupon === store.code;
      const got = (getArticleStoreBlock(review, locale, at)?.limitedCodes ?? []).some(
        (item) => item.code === limited.code && item.endsAt === limited.endsAt
      );
      assert.equal(got, expected, `${review.slug} (${locale}): o prazo do ${limited.code} até ${limited.endsAt} ${expected ? 'falta no' : 'sobra no'} bloco`);
    }
  }
}

// Textos novos do artigo: nos 10 idiomas, sem campo vazio e, fora do PT, diferentes dos do PT.
const DAMIE = { slug: 'damie', brand: 'DAMIE' };
const newTexts = (loc: (typeof LOCALE_KEYS)[number]) => {
  const c = getArticleCopy(loc);
  return {
    copiedHint: c.copiedHint(DAMIE),
    copiedHintReward: c.copiedHint({ slug: 'yesstyle', brand: 'YesStyle' }, 'reward'),
    copiedHintReferral: c.copiedHint({ slug: 'shein', brand: 'SHEIN' }, 'referral'),
    storeBlockTitle: c.storeBlockTitle(DAMIE),
    allRules: c.allRules,
    allStoreArticles: c.allStoreArticles(12, DAMIE),
    authorBoxTitle: c.authorBoxTitle,
    authorBoxBody: c.authorBoxBody,
    authorBoxLink: c.authorBoxLink,
    brunoBoxTitle: c.brunoBoxTitle,
    brunoBoxBody: c.brunoBoxBody,
    disclosureMore: c.disclosureMore,
    listenPause: c.listenPause,
    listenResume: c.listenResume,
    listenStop: c.listenStop,
    limitedCodeLine: c.limitedCodeLine('CODIGO15', '15% OFF', 'DIA'),
  };
};
const ptTexts = newTexts('pt');
assert.equal(ptTexts.copiedHint, 'Copiado. Agora é só colar no checkout da DAMIE.');
assert.equal(ptTexts.limitedCodeLine, 'Até DIA: 15% OFF com o CODIGO15');
assert.equal(ptTexts.storeBlockTitle, 'Sua compra na DAMIE');
assert.equal(ptTexts.allStoreArticles, 'Todos os 12 artigos da DAMIE');
// A caixa do Bruno: textos exatos em português; o link do Sonar de Ofertas só existe em português.
assert.equal(ptTexts.brunoBoxTitle, 'Oi, eu sou o Bruno');
assert.equal(ptTexts.brunoBoxBody, 'Marido da Cecília e a outra metade do Em Casa: atrás das câmeras e do computador.');
assert.equal(ptCopy.brunoBoxLink, 'Conheça o Sonar de Ofertas');
for (const loc of LOCALE_KEYS) if (loc !== 'pt') assert.equal(getArticleCopy(loc).brunoBoxLink, null, `${loc}: link da caixa do Bruno fora do PT`);
// No JSON-LD, o autor sem url nos JSONs dos artigos leva a url do autor central de mesmo slug.
const { url: _brunoUrl, ...brunoWithoutUrl } = BRUNO_AUTHOR;
assert.equal(BRUNO_AUTHOR.url, 'https://sonardeofertas.com.br');
assert.deepEqual(buildSchemaAuthors([brunoWithoutUrl], undefined), { '@type': 'Person', name: 'Bruno Luiz', url: 'https://sonardeofertas.com.br' });
const { url: _ceciliaUrl, ...ceciliaWithoutUrl } = CECILIA_AUTHOR;
const schemaAuthors = buildSchemaAuthors([ceciliaWithoutUrl, brunoWithoutUrl], undefined);
assert.ok(Array.isArray(schemaAuthors) && schemaAuthors.length === 2);
assert.equal(schemaAuthors[0].url, 'https://emcasacomcecilia.com/sobre');
assert.equal(schemaAuthors[1].url, 'https://sonardeofertas.com.br');
// O Magalu é masculino, como na home ("do Magalu"); as outras lojas, femininas.
const magalu = { slug: 'magalu', brand: getCouponBySlug('magalu')!.brand };
assert.equal(magalu.brand, 'Magalu');
assert.equal(ptCopy.storeBlockTitle(magalu), 'Sua compra no Magalu');
assert.equal(ptCopy.copiedHint(magalu), 'Copiado. Agora é só colar no checkout do Magalu.');
assert.equal(ptCopy.allStoreArticles(7, magalu), 'Todos os 7 artigos do Magalu');
assert.equal(getArticleCopy('en').storeBlockTitle(magalu), 'Shopping at Magalu');
assert.ok(ptTexts.copiedHintReward.includes('Reward Code da YesStyle'), ptTexts.copiedHintReward);
for (const loc of LOCALE_KEYS) {
  const texts = newTexts(loc);
  for (const [field, text] of Object.entries(texts)) {
    assert.ok(text.trim(), `${loc}: ${field} vazio`);
    assert.ok(!/\s{2,}/.test(text), `${loc}: ${field} com espaço duplo`);
    if (loc !== 'pt') assert.notEqual(text, ptTexts[field as keyof typeof ptTexts], `${loc}: ${field} igual ao PT`);
  }
  // Recompensa vai no campo Reward Code; indicação não se cola no checkout: os três textos diferem.
  assert.equal(new Set([texts.copiedHint, texts.copiedHintReward, texts.copiedHintReferral]).size, 3, `${loc}: copiedHint igual nos três tipos`);
  assert.ok(texts.copiedHintReward.includes('Reward Code'), `${loc}: recompensa sem o campo Reward Code`);
  assert.ok(texts.copiedHintReferral.includes('SHEIN'), `${loc}: indicação sem a loja`);
  assert.ok(texts.allStoreArticles.includes('12'), `${loc}: contagem fora do texto`);
}

// Trilha: home do idioma > lista de guias com o nome do menu do idioma (em PT, Guias & Análises)
// (> subpágina da loja em PT, quando existe) > artigo.
for (const loc of LOCALE_KEYS) {
  const review = publishedReviews.find((r) => resolveReviewLocale(r.locale) === loc);
  assert.ok(review, `${loc}: sem artigo publicado`);
  const { breadcrumbs, breadcrumbJsonLd, storeBlock } = buildReviewTemplateProps(review);
  const hub = breadcrumbs[1]!;
  assert.equal(hub.name, getShellCopy(loc).reviewHubLabel, `${loc}: trilha sem o nome da lista de guias`);
  if (loc === 'pt') assert.equal(hub.name, 'Guias & Análises');
  else assert.equal(hub.name, getReviewHubCopy(loc).title, `${loc}: trilha diferente do título da lista`);
  const expectedTrail = storeBlock?.articlesHref
    ? [breadcrumbs[0].name, hub.name, storeBlock.brand]
    : [breadcrumbs[0].name, hub.name];
  assert.deepEqual(breadcrumbs.map((crumb) => crumb.name), expectedTrail, `${loc}: níveis inesperados na trilha`);
  const items = (breadcrumbJsonLd as { itemListElement: Array<{ name: string }> }).itemListElement;
  assert.deepEqual(
    items.map((item) => item.name),
    [...expectedTrail, review.title],
    `${loc}: BreadcrumbList diferente da trilha`
  );
}
{
  const ptWithStoreHub = publishedReviews.find((r) => {
    if (resolveReviewLocale(r.locale) !== 'pt') return false;
    return Boolean(buildReviewTemplateProps(r).storeBlock?.articlesHref);
  });
  assert.ok(ptWithStoreHub, 'nenhum artigo em PT com subpágina de loja');
  const withHub = buildReviewTemplateProps(ptWithStoreHub);
  assert.equal(withHub.breadcrumbs.length, 3, 'artigo em PT com subpágina de loja sem o 3º nível na trilha');
  assert.equal(withHub.breadcrumbs[2].href, withHub.storeBlock!.articlesHref);

  const ptWithoutStoreHub = publishedReviews.find((r) => {
    if (resolveReviewLocale(r.locale) !== 'pt') return false;
    return !buildReviewTemplateProps(r).storeBlock?.articlesHref;
  });
  assert.ok(ptWithoutStoreHub, 'nenhum artigo em PT sem subpágina de loja');
  assert.equal(buildReviewTemplateProps(ptWithoutStoreHub).breadcrumbs.length, 2, 'artigo sem subpágina de loja ganhou 3º nível');
}

// Os relacionados chegam ao template como cartões da estante: os de pickRelatedReviews, na ordem, com o endereço
// do artigo no idioma dele e a data no formato do idioma. A estante de /reviews segue com DD/MM/AAAA.
for (const loc of LOCALE_KEYS) {
  const review = publishedReviews.find((r) => resolveReviewLocale(r.locale) === loc)!;
  const { relatedReviews } = buildReviewTemplateProps(review);
  const expected = pickRelatedReviews(review, publishedReviews);
  assert.equal(relatedReviews.length, 6, `${loc}: ${relatedReviews.length} relacionados`);
  assert.deepEqual(relatedReviews.map((article) => article.href), expected.map(getReviewCanonicalPathname), `${loc}: relacionados fora da ordem`);
  assert.deepEqual(relatedReviews.map((article) => article.title), expected.map((item) => item.title));
  for (const article of relatedReviews) {
    assert.ok(/\d/.test(article.fullDate) && !/[a-z]/i.test(article.fullDate), `${loc}: data ${article.fullDate}`);
  }
  if (loc === 'pt') assert.match(relatedReviews[0].fullDate, /^\d{2}\/\d{2}\/\d{4}$/);
  if (loc === 'ja') assert.match(relatedReviews[0].fullDate, /^\d{4}\/\d{2}\/\d{2}$/);
}

// A galeria de um item só sai sem carrossel e sem setas; com dois, é o carrossel de sempre.
const galleryOf = (count: number) =>
  renderToStaticMarkup(
    createElement(ReviewGallerySection, {
      images: Array.from({ length: count }, (_, index) => ({ image: `/images/teste-${index}.jpg`, alt: `Foto ${index}` })),
      locale: 'en',
    })
  );
const galleryCopy = getGalleryCopy('en');
const singleGallery = galleryOf(1);
assert.ok(singleGallery.includes('teste-0'), 'galeria de um item sem a foto');
assert.ok(!singleGallery.includes('data-gallery-card'), 'galeria de um item em carrossel');
for (const label of [galleryCopy.previousPhotos, galleryCopy.nextPhotos]) assert.ok(!singleGallery.includes(label), `galeria de um item com "${label}"`);
const pairGallery = galleryOf(2);
assert.equal(pairGallery.match(/data-gallery-card/g)?.length, 2, 'galeria de dois itens sem o carrossel');
assert.ok(pairGallery.includes(galleryCopy.nextPhotos), 'carrossel sem as setas');
assert.equal(galleryOf(0), '', 'galeria vazia renderizou');

// O título da galeria diz o que ela mostra: só fotos, "Photos"; só vídeos, "Videos"; as duas, "Photos and videos".
const headingOf = (html: string) => html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1].replace(/<[^>]+>/g, '');
const galleryVideo = { url: 'https://www.youtube.com/watch?v=abcdefghijk', title: 'Vídeo de teste', thumbnailUrl: '/images/teste-video.jpg' };
const withVideos = (count: number) =>
  renderToStaticMarkup(
    createElement(ReviewGallerySection, {
      images: Array.from({ length: count }, (_, index) => ({ image: `/images/teste-${index}.jpg`, alt: `Foto ${index}` })),
      videos: [galleryVideo],
      locale: 'en',
    })
  );
assert.equal(headingOf(pairGallery), galleryCopy.tabPhotos, 'galeria só de fotos sem o título de fotos');
assert.equal(headingOf(singleGallery), galleryCopy.tabPhotos, 'galeria de uma foto sem o título de fotos');
assert.equal(headingOf(withVideos(0)), galleryCopy.tabVideos, 'galeria só de vídeo sem o título de vídeos');
assert.equal(headingOf(withVideos(2)), galleryCopy.heading, 'galeria mista sem "fotos e vídeos"');
for (const loc of LOCALE_KEYS) {
  const c = getGalleryCopy(loc);
  assert.equal(new Set([c.heading, c.tabPhotos, c.tabVideos]).size, 3, `${loc}: títulos da galeria iguais`);
}

// YesStyle: o bloco do fim usa o que a página da YesStyle diz do código de recompensa (soma com os cupons da loja,
// vai no campo Reward Code) e a data dela, em todo idioma; nada da seção dos cupons da loja. O código nunca é
// chamado de cupom nem posto "com outros cupons", em nenhum ponto do valor; fora do PT, nenhum texto do PT.
const yesStyleCode = getStoreCode(getCouponBySlug('yesstyle')!)!;
const rewardAsCoupon = codeAsCouponRegExp([yesStyleCode])!;
const rewardWithOtherCoupons = new RegExp(`${yesStyleCode}[\\s\\S]*(?:${OTHER_COUPONS})`, 'iu');
const yesStyleBlock = (loc: (typeof LOCALE_KEYS)[number]) =>
  getArticleStoreBlock({ ...base, locale: loc, affiliate: 'yesstyle', coupon: yesStyleCode } as never, loc)!;
const ptYesStyle = yesStyleBlock('pt');
const ptYesStyleTexts = new Set([...ptYesStyle.rules.flatMap((rule) => [rule.label, rule.value]), ...ptLabels]);
for (const loc of LOCALE_KEYS) {
  const page = resolveYesStylePage(loc)!;
  const block = yesStyleBlock(loc);
  const rules = COUPON_STORE_COPY[loc].rules;
  assert.deepEqual(
    block.rules,
    [
      { label: rules.combinable, value: shortenRule(page.intro) },
      { label: page.rewardCodeLabel, value: shortenRule(page.rewardFieldNote) },
      { label: getArticleCopy(loc).ruleVerifiedLabel, value: page.formattedDate },
    ],
    `${loc}: regras da YesStyle diferentes do que a página diz do código`
  );
  const policyTexts = Object.values(page.policyRules).flatMap((text) => [text, shortenRule(text)]);
  for (const rule of block.rules) {
    assert.ok(!policyTexts.includes(rule.value), `${loc}: regra dos cupons da loja no bloco do código: ${rule.value}`);
    assert.ok(!rewardAsCoupon.test(rule.value) && !rewardAsCoupon.test(rule.label), `${loc}: ${yesStyleCode} chamado de cupom: ${rule.value}`);
    assert.ok(!rewardWithOtherCoupons.test(rule.value), `${loc}: ${yesStyleCode} com outros cupons: ${rule.value}`);
    const sameWord = rule.label === page.rewardCodeLabel && LABEL_SAME_AS_PORTUGUESE.has(`${loc}:reward`);
    if (loc !== 'pt') assert.ok((sameWord || !ptYesStyleTexts.has(rule.label)) && !ptYesStyleTexts.has(rule.value), `${loc}: regra em português: ${rule.label}`);
  }
}
// Os artigos da YesStyle publicados, em todo idioma, saem com as regras.
const yesStyleArticles = publishedReviews.filter((review) => getSingleStoreSlug(review) === 'yesstyle' && review.coupon === yesStyleCode);
assert.deepEqual(
  LOCALE_KEYS.filter((loc) => !yesStyleArticles.some((review) => resolveReviewLocale(review.locale) === loc)),
  [],
  'idioma sem artigo da YesStyle'
);
for (const review of yesStyleArticles) {
  const block = getArticleStoreBlock(review, resolveReviewLocale(review.locale) as never)!;
  assert.ok(block.rules.length > 0, `${review.slug}: YesStyle sem regras`);
}

// Loja sem código (Lejour e as demais de link de afiliado): as regras da página da loja, sempre, com a data dela.
const linkStores = getActiveCoupons().filter((coupon) => !getStoreCode(coupon));
assert.ok(linkStores.some((coupon) => coupon.slug === 'lejour'), 'Lejour fora das lojas sem código');
for (const coupon of linkStores) {
  const block = getArticleStoreBlock({ ...base, affiliate: coupon.slug, coupon: undefined } as never, 'pt')!;
  const date = new Date(`${coupon.lastVerified}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  assert.ok(block.rules.length > 0, `${coupon.slug}: loja sem código sem regras`);
  assert.deepEqual(block.rules.at(-1), { label: ptCopy.ruleVerifiedLabel, value: date }, `${coupon.slug}: data diferente da página`);
  if (coupon.eligibleCategories) assert.equal(block.rules[0].value, shortenRule(coupon.eligibleCategories));
}
const lejourArticle = publishedReviews.find((review) => review.slug === 'lejour-como-funciona');
assert.ok(lejourArticle, 'artigo da Lejour ausente');
assert.ok(getArticleStoreBlock(lejourArticle, 'pt')!.rules.length > 0, 'artigo da Lejour sem regras');

// Barra do celular: sem o recorte do topo, aparece quando a leitura chega à primeira seção, como antes; com ele, só
// depois que o recorte sai pela parte de cima da tela. Some enquanto o bloco da loja do fim (#loja) está na tela.
const dockCases: Array<[Parameters<typeof isDockVisible>[0], boolean]> = [
  [{ cutoutPassed: null, sectionReached: false, storeInView: false }, false],
  [{ cutoutPassed: null, sectionReached: true, storeInView: false }, true],
  [{ cutoutPassed: null, sectionReached: true, storeInView: true }, false],
  [{ cutoutPassed: false, sectionReached: true, storeInView: false }, false],
  [{ cutoutPassed: true, sectionReached: false, storeInView: false }, true],
  [{ cutoutPassed: true, sectionReached: true, storeInView: false }, true],
  [{ cutoutPassed: true, sectionReached: true, storeInView: true }, false],
];
for (const [input, expected] of dockCases) assert.equal(isDockVisible(input), expected, `dock: ${JSON.stringify(input)}`);

// Peças do topo do artigo. O LanguageSwitcher só existe no artigo (o do menu é outro, no Navbar): vai direto para a D2.
// O histórico de atualizações é o mesmo das receitas: no artigo (variant="d2"), sem as cores antigas; o padrão
// continua o das receitas.
const OLD_HEX = /#(?:1a4d2e|ff6b35|0f1d3a|faf8f3)/i;
const switcherMarkup = renderToStaticMarkup(
  createElement(LanguageSwitcher, { currentLocale: 'en', links: { pt: '/reviews/a', en: '/en/reviews/a', ar: '/ar/reviews/a' } })
);
assert.ok(!OLD_HEX.test(switcherMarkup), 'LanguageSwitcher com cor antiga');
assert.ok(
  switcherMarkup.includes('aria-expanded="false"') && switcherMarkup.includes('md:hidden') && switcherMarkup.includes('max-md:hidden'),
  'LanguageSwitcher deve iniciar recolhido no celular e aberto no computador'
);
assert.ok(
  switcherMarkup.includes('Read in another language') &&
    switcherMarkup.includes('Read this content in other languages:') &&
    switcherMarkup.includes('<bdi dir="ltr"'),
  'LanguageSwitcher sem rótulos mobile/desktop ou contador isolado para RTL'
);
assert.equal((switcherMarkup.match(/hrefLang="pt"/g) ?? []).length, 1, 'LanguageSwitcher deve ter cada link hreflang uma única vez no HTML');
assert.equal((switcherMarkup.match(/hrefLang="ar"/g) ?? []).length, 1, 'LanguageSwitcher deve ter cada link hreflang uma única vez no HTML');
const changelog = (variant?: 'd2') => renderToStaticMarkup(createElement(ChangelogDetails, { entries: [{ date: '2026-10-01', text: 'Revisado.' }], variant }));
assert.ok(!OLD_HEX.test(changelog('d2')), 'ChangelogDetails d2 com cor antiga');
assert.ok(OLD_HEX.test(changelog()), 'ChangelogDetails padrão (receitas) mudou de cor');

// A capitular é desenhada pelo CSS (::first-letter) e o texto chega inteiro ao HTML: com a letra num elemento à
// parte, a página dizia "CCom certeza" (a letra em dobro), copiar dava "Éboa" e "**Preços:**" virava "*" e "*Preços:**".
const dropCap = (text: string) =>
  renderToStaticMarkup(createElement(DropCapParagraph, { text, variant: 'd2', renderText: (whole: string) => `[${whole}]` }));
const NBSP = ' ';
for (const text of ['Hoje no site.', 'É boa, sim.', '**Preços de hoje:** veja a tabela.', '**A** marca é boa.']) {
  const html = dropCap(text);
  assert.match(html, /^<p data-dropcap="" class="[^"]*\bfirst-letter:float-start\b[^"]*">/, `${text}: parágrafo sem a capitular`);
  assert.equal(html.replace(/<[^>]+>/g, '').replaceAll(NBSP, ' '), `[${text}]`, `${text}: o texto do parágrafo não chegou inteiro`);
  assert.equal(html.match(/<[a-z]/g)?.length, 1, `${text}: a capitular voltou a ser um elemento à parte`);
}
// Depois da palavra de uma letra só, o espaço é o fixo: o comum cai no início da linha, some e copiar dava "Éboa".
assert.ok(dropCap('É boa, sim.').includes(`[É${NBSP}boa, sim.]`), 'palavra de uma letra: o espaço depois da capitular some ao copiar');
assert.ok(dropCap('**A** marca é boa.').includes(`[**A**${NBSP}marca é boa.]`), 'palavra de uma letra em negrito: o espaço some ao copiar');
assert.ok(dropCap('A, B e C.').includes(`[A,${NBSP}B e C.]`), 'letra com vírgula: o espaço depois da capitular some ao copiar');
assert.ok(!dropCap('Hoje no site.').includes(NBSP), 'palavra comum ganhou espaço fixo');
assert.ok(dropCap('É boa, sim.').includes('first-letter:me-2') && dropCap('Hoje no site.').includes('first-letter:me-3'), 'margem da capitular');

// Link do texto (tabela, parágrafo, FAQ) para loja parceira sai com sponsored; para outro site, só com noopener; o interno, sem rel.
const inline = renderToStaticMarkup(
  createElement(AnimatedTextHighlight, { text: '[Caneca](https://letseatit.com.br/products/caneca), [CDC](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) e [cupom](/cupons/letseatit)', variant: 'd2' })
);
assert.ok(inline.includes('href="https://letseatit.com.br/products/caneca" target="_blank" rel="sponsored noopener noreferrer"'), 'link externo do texto sem sponsored');
assert.ok(
  inline.includes('href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" target="_blank" rel="noopener noreferrer"'),
  'link público do texto saiu com sponsored'
);
// A célula de tabela passa pelo HighlightCoupon, que desenha o mesmo link.
const tableCell = renderToStaticMarkup(
  createElement(HighlightCoupon, { text: '[Laranja Moro](https://www.denavita.com.br/products/laranja-moro-cafe-verde-e-cromo-30-caps)' })
);
assert.ok(tableCell.includes('rel="sponsored noopener noreferrer"'), 'link de loja em célula de tabela sem sponsored');
assert.ok(
  renderToStaticMarkup(createElement(HighlightCoupon, { text: '[perfil](https://www.reclameaqui.com.br/empresa/denavita/)' })).includes('rel="noopener noreferrer"'),
  'Reclame Aqui em célula de tabela saiu com sponsored'
);
assert.ok(/href="\/cupons\/letseatit"(?![^>]*rel=)/.test(inline), 'link interno do texto ganhou rel');

// Os 4 blocos interativos do caderno (ArticleMetrics, ComparisonTableBlock com filtros, ArticleChecklist e ArticleSimulator):
// 100% do conteúdo no SSR HTML, zero botões aninhados mesmo com HighlightCoupon copiável, 11 idiomas traduzidos e plainTextBody limpo.
{
  const ptNotebook = getNotebookCopy('pt');
  for (const loc of LOCALE_KEYS) {
    const nb = getNotebookCopy(loc);
    assert.ok(nb.tableFilterAll && nb.checklistTitle && nb.simulatorTitle && nb.metricsLabel, `${loc}: notebookCopy incompleto`);
    if (loc !== 'pt') {
      assert.notEqual(nb.tableFilterAll, ptNotebook.tableFilterAll, `${loc}: tableFilterAll igual ao PT`);
      assert.notEqual(nb.checklistTitle, ptNotebook.checklistTitle, `${loc}: checklistTitle igual ao PT`);
      assert.notEqual(nb.simulatorTitle, ptNotebook.simulatorTitle, `${loc}: simulatorTitle igual ao PT`);
    }
  }

  const metricsHtml = renderToStaticMarkup(
    createElement(ArticleMetrics, {
      locale: 'en',
      metrics: {
        items: [
          { label: 'Score', value: '8.9', unit: '/10', note: 'last 6 months' },
          { label: 'Resolved', value: '91%' },
        ],
        summary: { badge: 'Great', text: '240 verified reviews.' },
      },
    })
  );
  assert.ok(metricsHtml.includes('data-article="metrics"') && metricsHtml.includes('aria-label="Key metrics"'), 'ArticleMetrics sem marcação');
  assert.ok(metricsHtml.includes('<bdi dir="ltr"'), 'ArticleMetrics sem bdi dir="ltr" para valores em RTL');
  assert.ok(metricsHtml.includes('8.9') && metricsHtml.includes('/10') && metricsHtml.includes('240 verified reviews.'), 'ArticleMetrics perdeu dados no SSR');

  const tableHtml = renderToStaticMarkup(
    createElement(ComparisonTableBlock, {
      locale: 'fr',
      reviewTitle: 'Snacks',
      comparisonTable: {
        headers: ['Produit', 'Profil'],
        rows: [
          ['Brownie', 'Sans sucre'],
          ['Cookie', 'Protéiné'],
          ['Muffin', 'Sans sucre'],
        ],
        filters: [
          { label: 'Sans sucre', rows: [0, 2] },
          { label: 'Protéiné', rows: [1] },
        ],
      },
    })
  );
  assert.ok(tableHtml.includes('data-article="table-filters"') && tableHtml.includes('Tout afficher'), 'ComparisonTableBlock sem pílulas em FR');
  assert.ok(tableHtml.includes('Brownie') && tableHtml.includes('Cookie') && tableHtml.includes('Muffin'), 'ComparisonTableBlock escondeu linhas no SSR');
  assert.ok(!tableHtml.includes(' hidden'), 'ComparisonTableBlock marcou linha como hidden no SSR');

  // Checklist com código da própria loja dentro do item: HighlightCoupon desenha <button> copiável sem aninhar dentro de outro <button>.
  const checklistHtml = renderToStaticMarkup(
    createElement(
      ArticleCodeCopyProvider,
      {
        value: {
          code: 'MAUAD',
          brand: 'Belive',
          slug: 'belive',
          reviewSlug: 'teste-belive',
          locale: 'pt',
        },
      } as never,
      createElement(ArticleChecklist, {
        locale: 'pt',
        checklist: {
          items: [
            'Abra a loja e adicione os itens.',
            'No carrinho, aplique o cupom MAUAD antes do Pix.',
          ],
        },
      })
    )
  );
  assert.ok(checklistHtml.includes('data-article="checklist"') && checklistHtml.includes('role="checkbox"'), 'ArticleChecklist sem role="checkbox"');
  assert.ok(checklistHtml.includes('data-copied="false"'), 'ArticleChecklist não manteve o botão copiável do HighlightCoupon');
  assert.ok(!/<button\b[^>]*>(?:(?!<\/button>)[\s\S])*<button\b/.test(checklistHtml), 'ArticleChecklist aninhou <button> dentro de <button>');

  const simHtml = renderToStaticMarkup(
    createElement(ArticleSimulator, {
      locale: 'ar',
      simulator: {
        scenarios: [
          { label: 'مع Pix', lines: [{ label: 'المنتج', value: 'R$ 100,00' }, { label: 'الخصم', value: '-R$ 19,00', highlight: true }], totalValue: 'R$ 81,00', note: 'يشمل الخصم.' },
          { label: 'بالبطاقة', lines: [{ label: 'المنتج', value: '54 يورو قبل الرصيد' }], totalValue: 'R$ 90,00' },
        ],
      },
    })
  );
  assert.ok(simHtml.includes('data-article="simulator"') && simHtml.includes('role="tablist"'), 'ArticleSimulator sem tablist');
  assert.ok(simHtml.includes('<bdi dir="ltr">-R$\u00a019,00</bdi>') && simHtml.includes('<bdi dir="ltr">R$\u00a081,00</bdi>'), 'ArticleSimulator sem bdi dir="ltr" nos valores em árabe');
  assert.ok(simHtml.includes('<bdi dir="rtl">54 يورو قبل الرصيد</bdi>'), 'ArticleSimulator: valor com texto em árabe sem dir="rtl"');
  assert.ok(simHtml.includes('R$\u00a081,00') && simHtml.includes('R$\u00a090,00'), 'ArticleSimulator omitiu cenário fechado do HTML inicial');
  assert.ok([...simHtml.matchAll(/<dd class="([^"]*)"/g)].every(([, classes]) => classes.includes('max-w-')), 'ArticleSimulator: valor sem largura máxima, e o texto longo sai cortado no celular');

  const notebookPlain = contentSectionsToPlainText([
    {
      heading: 'Resumo',
      metrics: { items: [{ label: 'Nota', value: '8,4', unit: '/10' }], summary: { text: 'Em **6 meses**.' } },
      checklist: { items: ['Use [nosso link](/cupons/belive).'] },
      simulator: { scenarios: [{ label: 'Pix', lines: [{ label: 'Cupom **MAUAD**', value: '-10%' }], totalValue: 'R$ 90' }] },
    },
  ]);
  assert.ok(notebookPlain.includes('8,4/10') && notebookPlain.includes('Em 6 meses.') && notebookPlain.includes('Use nosso link.') && notebookPlain.includes('Cupom MAUAD: -10%'));
  assert.ok(!notebookPlain.includes('**') && !notebookPlain.includes(']('), 'markdown cru nos blocos do caderno');
}

console.log(`✅ artigo D2: relacionados, bloco da loja, textos novos, trilha, galeria, a regra da barra do celular (${dockCases.length} casos) e o topo do artigo`);
