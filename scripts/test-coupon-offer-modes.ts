import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  COUPONS,
  getAllActiveCouponSlugs,
  getCouponBySlug,
  getCouponHubSections,
  getPendingLimitedCodes,
  getStoreCodeKind,
  MERCADO_LIVRE_COUPONS_URL,
  STORE_VIDEO_HOSTS,
  type AffiliateLinkOffer,
} from '../src/lib/couponsData';
import { filterCouponHubStores } from '../src/components/coupons/CouponHubControls';
import { MAX_AUTO_STORE_RELATED, resolveStoreRelatedContent } from '../src/lib/couponRelatedContent';
import type { Review } from '../src/lib/data';
import mediaMap from '../src/lib/generated/media-delivery-map.json';
import { getBrasiliaDate, getCouponMetaTitle, getOfferMonth, META_TITLE_MAX_LENGTH } from '../src/lib/offerMonth';
import { foldSearchText } from '../src/lib/reviewsShelf';
import { parseActiveCouponSlugsFromSource } from './submit-indexnow.mjs';

// Até onde o código pode terminar no título para não cair no corte do Google.
const META_TITLE_CODE_END = 42;

const shein = COUPONS.find((coupon) => coupon.slug === 'shein');
assert.ok(shein && shein.offerMode === 'affiliate-link', 'SHEIN deve existir como affiliate-link');
assert.equal('code' in shein, false, 'SHEIN não pode expor referral como coupon.code');
assert.equal('discountNumber' in shein, false, 'SHEIN não tem percentual fixo para o schema da oferta');
assert.equal(shein.affiliateAccountId, '6177013015');
assert.equal(shein.referral?.code, '4CW5Y');
assert.equal(shein.referral?.verifiedAt, '2026-12-01');
const sheinOfferUrl = new URL(shein.offerUrl);
assert.equal(sheinOfferUrl.hostname, 'br.shein.com');
assert.equal(sheinOfferUrl.searchParams.get('koc_id'), '6177013015');
assert.equal(sheinOfferUrl.searchParams.get('search_words'), '4CW5Y');
assert.ok(getAllActiveCouponSlugs().includes('shein'), 'SHEIN ativa deve gerar página de cupom');
assert.ok(!getAllActiveCouponSlugs().includes('kopenhagen'), 'Kopenhagen pausada não deve gerar página');

// O tipo do código nos artigos: o 4CW5Y da SHEIN é de indicação e o CECILIA010 da YesStyle é de recompensa;
// qualquer outro código, ou um código de outra loja, é cupom comum e fica sem tipo.
const sheinStore = getCouponBySlug('shein');
const yesStyleStore = getCouponBySlug('yesstyle');
const damieStore = getCouponBySlug('damie');
assert.ok(yesStyleStore?.offerMode === 'discount-code' && damieStore?.offerMode === 'discount-code');
assert.equal(getStoreCodeKind(sheinStore, '4CW5Y'), 'referral');
assert.equal(getStoreCodeKind(sheinStore, '37S3442'), undefined, 'código de campanha da SHEIN não é o de indicação');
assert.equal(getStoreCodeKind(sheinStore, 'CECILIA010'), undefined, 'código de outra loja na SHEIN');
assert.equal(getStoreCodeKind(yesStyleStore, yesStyleStore.code), 'reward');
assert.equal(getStoreCodeKind(damieStore, damieStore.code), undefined, 'cupom comum não tem tipo');
assert.equal(getStoreCodeKind(damieStore, '4CW5Y'), undefined, 'código de indicação numa loja que não é a SHEIN');
assert.equal(getStoreCodeKind(undefined, '4CW5Y'), undefined, 'artigo sem loja');
assert.equal(getStoreCodeKind(sheinStore, undefined), undefined, 'artigo sem código');

const letsEatIt = COUPONS.find((coupon) => coupon.slug === 'letseatit');
assert.ok(letsEatIt && letsEatIt.offerMode === 'discount-code', "Let's Eat It deve existir como discount-code");
assert.equal(letsEatIt.code, 'MAUAD');
assert.equal(letsEatIt.discountNumber, 5);
// A comissão da parceria é atribuída pelos UTMs da Inbazz; perder um deles quebra o rastreio.
const letsEatItOfferUrl = new URL(letsEatIt.offerUrl);
assert.equal(letsEatItOfferUrl.hostname, 'letseatit.com.br');
assert.equal(letsEatItOfferUrl.searchParams.get('utm_source'), 'embaixador');
assert.equal(letsEatItOfferUrl.searchParams.get('utm_medium'), 'emcasacomcecilia');
assert.equal(letsEatItOfferUrl.searchParams.get('utm_campaign'), 'inbazz');
assert.equal(letsEatItOfferUrl.searchParams.get('utm_content'), 'organico');
assert.ok(getAllActiveCouponSlugs().includes('letseatit'), "Let's Eat It ativa deve gerar página de cupom");

const insider = COUPONS.find((coupon) => coupon.slug === 'insider');
assert.ok(insider && insider.offerMode === 'discount-code', 'Insider deve existir como discount-code');
assert.equal(insider.code, 'EMCASACOMCECILIA');
assert.equal(insider.discountNumber, 15);
assert.equal(insider.discount, '15% OFF');
// O que distingue o código nas buscas e nas respostas de IA: os 15% valem na primeira compra e nas seguintes (Bruno, 12/11/2026).
for (const [field, text] of [['longDescription', insider.longDescription], ['metaDescription', insider.metaDescription]] as const) {
  assert.match(text, /na primeira compra e nas seguintes/, `insider: ${field} deve dizer que os 15% valem na primeira compra e nas seguintes`);
}
// Link da Influ como veio: o parâmetro cupom= aplica o código no carrinho e os UTMs atribuem a comissão.
assert.equal(
  insider.offerUrl,
  'https://www.insiderstore.com.br/discount/EMCASACOMCECILIA?redirect=/collections/outlet/?utm_source=influmkt&utm_medium=3c994aaa&utm_campaign=EMCASACOMCECILIA&cupom=EMCASACOMCECILIA'
);
assert.equal(
  COUPONS.findIndex((coupon) => coupon.slug === 'insider'),
  COUPONS.findIndex((coupon) => coupon.slug === 'letseatit') + 1,
  "Insider vem logo depois da Let's Eat It"
);
assert.ok(getAllActiveCouponSlugs().includes('insider'), 'Insider ativa deve gerar página de cupom');

// Parceiros de 13/10/2026, a Max Titanium e a Cléa Store desde 14/10, a Belive desde 16/10, a Mais Mu desde 20/10, a Skelt desde 21/10, a Bagaggio
// desde 22/10, a Toda Up desde 26/10, a Simple Organic desde 03/11, a HolyFoods desde 05/11, a Petz desde 11/11, a Prohall desde 12/11, a La Ganexa desde 13/11 e a BAW Clothing e a L'Amazonie desde 16/11. Só a Probiótica, a Skelt, a Bagaggio, a Toda Up,
// a Simple Organic, a HolyFoods, a Petz e a Lejour mandaram link próprio, e ele vai como veio; as outras vão ao site oficial. O link da Toda Up também abre o site com o MAUAD aplicado, e o da Simple Organic, com o S-EMCASACOMCECILIA.
const newPartners = [
  { slug: 'probiotica', code: 'PRO10EMCASACOMCECILIA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.probiotica.com.br?utm_source=creators&utm_medium=PRO10EMCASACOMCECILIA&utm_campaign=probi' },
  { slug: 'dr-peanut', code: 'DREMCASACOMCECILIA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.drpeanut.com.br/' },
  { slug: 'black-skull', code: 'CECILIA10', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.blackskullusa.com.br/' },
  { slug: 'max-titanium', code: 'MAX10EMCASACOMCECILIA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.maxtitanium.com.br/' },
  { slug: 'clea-store', code: 'CSEMCASACOMCECILIA', discountNumber: 10, hubCategory: 'moda', offerUrl: 'https://www.cleastore.com.br/' },
  // Belive (16/10/2026): o mesmo MAUAD da Let's Eat It, com 10% em todo o site.
  { slug: 'belive', code: 'MAUAD', discountNumber: 10, hubCategory: 'alimentacao', offerUrl: 'https://belivebefree.com.br/' },
  { slug: 'mais-mu', code: 'MMEMCASACOMCECILIA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.lojamaismu.com.br/' },
  { slug: 'skelt', code: 'SKEMCASACOMCECILIA', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://www.skelt.com.br/?utm_source=creators&utm_medium=SKEMCASACOMCECILIA&utm_campaign=inbazz' },
  { slug: 'bagaggio', code: 'CECILIA10', discountNumber: 10, hubCategory: 'moda', offerUrl: 'https://www.bagaggio.com.br/?utm_source=creators&utm_medium=emcasacomcecilia&utm_campaign=inbazz' },
  { slug: 'toda-up', code: 'MAUAD', discountNumber: 10, hubCategory: 'moda', offerUrl: 'https://todaup.com/discount/MAUAD?redirect=/collections/squad-toda-up&utm_campaign=fluxoinfluenciadoras&utm_content=mensagem1&utm_medium=influs&utm_source=influs&utm_term=comissao' },
  { slug: 'simple-organic', code: 'S-EMCASACOMCECILIA', discountNumber: 5, hubCategory: 'beleza', offerUrl: 'https://simpleorganic.com.br//discount/S-EMCASACOMCECILIA' },
  { slug: 'holyfoods', code: 'EMCASA', discountNumber: 15, hubCategory: 'alimentacao', offerUrl: 'https://www.holyfoods.com.br/?utm_source=afiliados&utm_medium=emcasacomcecilia&utm_campaign=inbazz' },
  { slug: 'petz', code: 'EMCASA', discountNumber: 10, hubCategory: 'diversos', offerUrl: 'https://petz.com.br/parceiro/emcasa' },
  { slug: 'prohall', code: 'CECILIAMC', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://lojaprohall.com.br/' },
  { slug: 'la-ganexa', code: 'CECILIA', discountNumber: 10, hubCategory: 'alimentacao', offerUrl: 'https://lojalaganexa.com.br/' },
  { slug: 'baw', code: 'BAWEMCASACOMCECILIA', discountNumber: 10, hubCategory: 'moda', offerUrl: 'https://www.bawclothing.com.br/' },
  { slug: 'lamazonie', code: 'CECILIA', discountNumber: 12, hubCategory: 'beleza', offerUrl: 'https://www.lamazonie.com.br/' },
  { slug: 'rituaria', code: 'EMCASA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.rituaria.com.br/' },
  { slug: 'adaptogen', code: 'CECILIA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.adaptogen.com.br/?parceiro=CECILIA' },
  { slug: 'barbours', code: 'CECILIALINHARES', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://barbours.gogroup.com.br/emcasacomcecilia' },
  { slug: 'bold', code: 'CECILIA15', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://www.boldsnacks.com.br/discount/CECILIA15' },
  { slug: 'pinkcheeks', code: 'PNK-EMCASACOMCECILIA', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://pinkcheeks.com.br/' },
  { slug: 'gocase', code: 'CECILIAA', discountNumber: 12, hubCategory: 'diversos', offerUrl: 'https://gocase.gogroup.com.br/emcasacomcecilia' },
  { slug: 'colaedecora', code: 'EMCASACOMCECILIA', discountNumber: 10, hubCategory: 'casa', offerUrl: 'https://www.lojacolaedecora.com.br/' },
  { slug: 'denavita', code: 'EMCASA', discountNumber: 10, hubCategory: 'saude', offerUrl: 'https://denavita.gogroup.com.br/emcasacomcecilia' },
  { slug: 'biobio', code: 'EMCASABIOBIO', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://biobio.com.br/' },
  { slug: 'oceane', code: 'EMCASA', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://www.oceane.com.br/?utmi_pc=emcasa' },
  { slug: 'zz-mall', code: 'ZZCUPOM43177', discountNumber: 15, hubCategory: 'moda', offerUrl: 'https://zzmall.com.br/?influ=zzcecilia&utm_source=flipnet&utm_content=zzcecilia' },
  { slug: 'arm-fitness', code: 'EMCASARM', discountNumber: 5, hubCategory: 'moda', offerUrl: 'https://www.armfitness.com.br/' },
  { slug: 'cicatribem', code: 'EMCASACOMCECILIA', discountNumber: 10, hubCategory: 'beleza', offerUrl: 'https://cicatribem.com.br/?utm_source=inbazz&utm_medium=EMCASACOMCECILIA&utm_campaign=CAMPANHA' },
] as const;
for (const partner of newPartners) {
  const store = getCouponBySlug(partner.slug);
  assert.ok(store && store.offerMode === 'discount-code', `${partner.slug} deve existir como discount-code ativo`);
  assert.equal(store.code, partner.code);
  assert.equal(store.discountNumber, partner.discountNumber);
  assert.equal(store.hubCategory, partner.hubCategory);
  assert.equal(store.offerUrl, partner.offerUrl);
}
// O desconto da Probiótica, da Max Titanium e da Prohall é "até 10%": o destaque diz o "até", sem o aviso de percentual menor (Bruno, 25–26/11/2026).
// A Skelt saiu da lista em 03/12/2026: nos testes de sacola o código deu 10% em todos os itens, e a página diz "10% OFF".
for (const slug of ['probiotica', 'max-titanium', 'prohall']) {
  const note = getCouponBySlug(slug)?.monthlyHighlight?.note ?? '';
  assert.match(note, /^Até 10% OFF/, `${slug} sem o "até 10%" no destaque`);
  assert.doesNotMatch(note, /pode ser menor|7%|5%|2%/, `${slug} voltou com o aviso de percentual menor`);
}

// Links de afiliado das marcas no Mercado Livre (Bruno, 16/10/2026), cada um no FAQ "vale no Mercado Livre?"
// da loja e como veio: um caractere a menos e a comissão se perde.
const mercadoLivreLinks: Record<string, string> = {
  'clea-store': 'https://meli.la/1t3kn5d',
  'dr-peanut': 'https://meli.la/1wNsKJB',
  'black-skull': 'https://meli.la/1R7Zwan',
  'max-titanium': 'https://meli.la/2wysiEJ',
  damie: 'https://meli.la/25cdWK4',
  insider: 'https://meli.la/2TijWRi',
  'dolce-gusto': 'https://meli.la/1Dj5ZpJ',
  'nestle-nutre': 'https://meli.la/2zH895L',
  'i-wanna-sleep': 'https://meli.la/33vyTDP',
  probiotica: 'https://meli.la/1U1ttvv',
  letseatit: 'https://meli.la/1RHKLYr',
  belive: 'https://meli.la/2xDjP2k',
  'mais-mu': 'https://meli.la/24RjvdP',
  skelt: 'https://meli.la/2unTb7k',
  bagaggio: 'https://meli.la/2KeydkG',
  holyfoods: 'https://meli.la/2mjWEVp',
};
for (const coupon of COUPONS) {
  const linked = coupon.faqs.filter((faq) => faq.mercadoLivreUrl);
  const mlCoupons = coupon.faqs.filter((faq) => faq.link?.href === MERCADO_LIVRE_COUPONS_URL);
  const expected = mercadoLivreLinks[coupon.slug];
  if (!expected) {
    assert.equal(linked.length, 0, `${coupon.slug} não tem link do Mercado Livre`);
    assert.equal(mlCoupons.length, 0, `${coupon.slug}: sem link do Mercado Livre, sem a pergunta dos cupons do Mercado Livre`);
    continue;
  }
  assert.equal(linked.length, 1, `${coupon.slug}: um link do Mercado Livre, no FAQ do Mercado Livre`);
  assert.match(linked[0].question, /Mercado Livre\?$/, `${coupon.slug}: o link vai na pergunta do Mercado Livre`);
  assert.equal(linked[0].mercadoLivreUrl, expected, `${coupon.slug}: link do Mercado Livre diferente do enviado`);
  // Logo depois dela, a pergunta que leva aos cupons do Mercado Livre no Dicas & Ofertas.
  const next = coupon.faqs[coupon.faqs.indexOf(linked[0]) + 1];
  assert.deepEqual(mlCoupons, [next], `${coupon.slug}: a pergunta dos cupons do Mercado Livre vem logo depois da do Mercado Livre`);
  assert.equal(next.question, `Tem cupom da ${coupon.brand} para usar no Mercado Livre?`);
}
assert.equal(MERCADO_LIVRE_COUPONS_URL, 'https://dicas.emcasacomcecilia.com/cupons/mercado-livre/');

// Regra do Bruno (16/10/2026): todo cupom soma com as promoções vigentes da loja, e só a exceção confirmada
// aparece no texto, a Magazine Você da Magalu inclusive. A YesStyle (código de recompensa) segue regra própria, e a
// Kopenhagen está pausada. A Petz é a exceção confirmada (teste de 11/11/2026): o EMCASA não soma com promoção, e a
// sacola fica com o desconto maior em cada item.
const ownAccumulationRules = new Set(['yesstyle', 'kopenhagen', 'petz']);
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code' || ownAccumulationRules.has(coupon.slug)) continue;
  assert.match(coupon.combinable, /soma com (todas )?as promoções/i, `${coupon.slug}: combinable sem a soma com as promoções`);
  const vague = coupon.faqs.find((faq) => /pode variar conforme campanha|costumam não acumular/i.test(faq.answer));
  assert.equal(vague, undefined, `${coupon.slug}: FAQ ainda diz que a soma com promoções pode variar`);
}

// "Existe cupom <loja> de X%?": só percentual diferente do nosso, e a resposta diz o nosso código. O percentual que
// circula em sites de cupom não foi testado por nós; a resposta não cita código nem site de terceiros.
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code') continue;
  for (const faq of coupon.faqs) {
    if (!/^Existe cupom .+ de \d+%/.test(faq.question)) continue;
    const asked = [...faq.question.matchAll(/(\d+)%/g)].map((match) => Number(match[1]));
    assert.ok(asked.every((percent) => percent !== coupon.discountNumber), `${coupon.slug}: "${faq.question}" pergunta pelo percentual que já é o nosso`);
    assert.ok(faq.answer.includes(coupon.code), `${coupon.slug}: a resposta de "${faq.question}" não diz o nosso código`);
    assert.doesNotMatch(faq.answer, /https?:|\.com\b/, `${coupon.slug}: a resposta de "${faq.question}" cita um site`);
  }
}

const petzCoupon = getCouponBySlug('petz');
assert.match(petzCoupon?.combinable ?? '', /^Soma com os 5% do Retire na Loja/, 'petz: "Junta com outras promoções?" abre com a soma do Retire na Loja');
assert.match(petzCoupon?.combinable ?? '', /Não soma com promoções/, 'petz: combinable deve dizer que não soma com promoções');
// A soma com o Retire na Loja dá 14,5% (1 - 0,90 x 0,95), nunca "até 15%"; o percentual da loja segue 10%. Só o FAQ
// "Existe cupom Petz de 15%?" cita o "até 15%" que circula, entre aspas, para explicar a conta.
const petzShown = [petzCoupon?.metaTitle, petzCoupon?.metaDescription, petzCoupon?.longDescription, petzCoupon?.combinable, petzCoupon?.monthlyHighlight?.note].join(' ');
assert.ok(petzShown.includes('14,5%'), 'petz: a soma com a retirada (14,5%) sumiu do topo ou do snippet');
assert.match(petzCoupon?.longDescription ?? '', /Retire na Loja.*14,5%/, 'petz: o texto do topo, abaixo do 10%, deve dizer que soma com o Retire na Loja (14,5%)');
for (const banned of [/até 15\s?%/i, /maior cupom/i, /sem valor mínimo/i]) assert.doesNotMatch(petzShown, banned, `petz: ${banned} no texto`);
assert.equal(petzCoupon?.offerMode === 'discount-code' && petzCoupon.discountNumber, 10, 'petz: o percentual da loja segue 10%');

// A Lejour é só indicação: cadastro pelo link, sem código nem desconto.
const lejour = getCouponBySlug('lejour');
assert.ok(lejour && lejour.offerMode === 'affiliate-link', 'Lejour deve existir como affiliate-link');
assert.equal('code' in lejour, false);
assert.equal(lejour.referral, undefined);
assert.equal(lejour.hubCategory, 'casa');
assert.equal(
  lejour.offerUrl,
  'https://painel.lejour.com.br/onboarding/inicio?affiliate=emcasacomcecilia&source=the-coachers'
);

// Starlink (19/11/2026): indicação por link, sem código. Os R$ 200 não são desconto no pedido, e a página não cita
// preço de plano nem promoção da Starlink, que mudam sem aviso.
const starlink = getCouponBySlug('starlink');
assert.ok(starlink && starlink.offerMode === 'affiliate-link', 'Starlink deve existir como affiliate-link');
assert.equal('code' in starlink, false);
assert.equal(starlink.offerUrl, 'https://starlink.com/?referral=RC-DF-17132118-63432-88');
const starlinkShown = [starlink.longDescription, starlink.metaDescription, starlink.combinable, starlink.linkNote, ...(starlink.linkInstructions ?? []), ...starlink.faqs.flatMap((faq) => [faq.question, faq.answer])].join(' ');
assert.doesNotMatch(starlinkShown, /R\$ ?(?!200\b)\d/, 'starlink: valor em reais que não é o da indicação');
assert.doesNotMatch(starlinkShown, /\bcupom (Starlink|da Starlink) [A-Z0-9]/, 'starlink: a indicação não tem código');
assert.ok(starlink.metaDescription.length <= 155, 'starlink: metaDescription longa');

// Hostinger (29/10/2026): programa de agências do Bruno. O SONAR20 vale digitado no carrinho e também vai no
// link de indicação; o código antigo (SONARDEOFERTAS) não pode sobrar em lugar nenhum.
const hostinger = getCouponBySlug('hostinger');
assert.ok(hostinger && hostinger.offerMode === 'discount-code', 'Hostinger deve existir como loja de código');
assert.equal(hostinger.code, 'SONAR20');
assert.equal(hostinger.discountNumber, 20);
assert.equal(hostinger.referral, undefined);
assert.equal(hostinger.hubCategory, 'diversos');
assert.equal(hostinger.offerUrl, 'https://www.hostinger.com/br?REFERRALCODE=SONAR20');
assert.ok(!JSON.stringify(hostinger).includes('SONARDEOFERTAS'), 'Hostinger: o código antigo sobrou nos dados');

// "Cupom testado em" só vale com o teste registrado: toda loja com código precisa do testNote. A
// YesStyle fica de fora porque o código é de recompensa e a página dela é outra.
const untested = COUPONS.filter(
  (coupon) => coupon.status === 'ativo' && coupon.offerMode === 'discount-code' && !coupon.codeKind && !coupon.testNote?.trim()
).map((coupon) => coupon.slug);
assert.deepEqual(untested, [], `Lojas com código sem testNote: ${untested.join(', ')}`);

// O teste no carrinho tem data própria (testedAt), que só muda com teste real. O lastVerified, a conferência das
// condições, nunca é anterior a ele. Desde 12/11/2026 a rodada de testes é mensal e começa no dia 1: código sem teste
// há mais de 45 dias ficou de fora de uma rodada e avisa, sem parar o build. A data só avança com o teste feito.
const TEST_WARNING_DAYS = 45;
const todayInBrasilia = getBrasiliaDate();
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code') continue;
  if (!coupon.testNote) {
    assert.equal(coupon.testedAt, undefined, `${coupon.slug}: testedAt sem testNote`);
    continue;
  }
  assert.match(coupon.testedAt ?? '', /^\d{4}-\d{2}-\d{2}$/, `${coupon.slug}: testNote sem testedAt (AAAA-MM-DD)`);
  const testedAt = coupon.testedAt!;
  assert.ok(testedAt <= coupon.lastVerified, `${coupon.slug}: lastVerified (${coupon.lastVerified}) antes do teste (${testedAt})`);
  assert.ok(testedAt <= todayInBrasilia, `${coupon.slug}: teste no carrinho com data futura (${testedAt})`);
  const days = Math.round((Date.parse(todayInBrasilia) - Date.parse(testedAt)) / 86_400_000);
  if (coupon.status === 'ativo' && days > TEST_WARNING_DAYS) {
    console.warn(`⚠️ ${coupon.slug}: último teste no carrinho em ${testedAt}, há ${days} dias; refaça o teste e troque testedAt e testNote.`);
  }
}

// Depois do reteste, nenhum texto público da loja pode citar data ou mês anterior ao do último teste
// (Bruno, 25/11/2026): a página mostra só o teste vigente, e o histórico fica no dossiê da loja.
// Por ora só avisa; vira erro depois da limpeza da rodada de 01/12/2026.
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}
function findStaleTestDates(texts: string[], referenceDay: string): string[] {
  const reference = referenceDay.slice(0, 7);
  const year = referenceDay.slice(0, 4);
  const stale: string[] = [];
  for (const text of texts) {
    for (const match of text.matchAll(/(\d{2})\/(\d{2})\/(\d{4})/g)) {
      if (`${match[3]}-${match[2]}` < reference) stale.push(`${match[0]}: "${text.slice(Math.max(0, match.index - 40), match.index + 30)}"`);
    }
    for (const match of text.matchAll(/teste de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)/g)) {
      const month = String(MONTHS.indexOf(match[1]) + 1).padStart(2, '0');
      if (`${year}-${month}` < reference) stale.push(`${match[0]}: "${text.slice(Math.max(0, match.index - 40), match.index + 40)}"`);
    }
  }
  return stale;
}
assert.equal(findStaleTestDates(['No teste de 14/10/2026, valeu.', 'Em 02/12/2026, valeu.'], '2026-12-02').length, 1);
assert.equal(findStaleTestDates(['no teste de novembro deu 10%', 'no teste de dezembro deu 10%'], '2026-12-02').length, 1);
assert.deepEqual(findStaleTestDates(['Em 23/11/2026, valeu.'], '2026-11-23'), []);
for (const coupon of COUPONS) {
  if (coupon.status !== 'ativo') continue;
  const reference = (coupon.offerMode === 'discount-code' ? coupon.testedAt : undefined) ?? coupon.lastVerified;
  const stale = findStaleTestDates(collectStrings(coupon), reference);
  if (stale.length) {
    console.warn(`⚠️ ${coupon.slug}: ${stale.length} data(s) anteriores ao mês de ${reference} no texto da página:`);
    for (const item of stale) console.warn(`   ${item}`);
  }
}

// Hub /cupons: a DAMIE abre os Destaques por ser a maior receita, e a Dolce Gusto vem logo depois.
const hub = getCouponHubSections();
assert.deepEqual(
  hub.featured.map((coupon) => coupon.slug),
  ['damie', 'dolce-gusto'],
  'Destaques: DAMIE primeiro, Dolce Gusto em seguida'
);
const shelved = hub.categories.flatMap((category) => category.coupons.map((coupon) => coupon.slug));
assert.deepEqual(
  [...shelved].sort(),
  [...getAllActiveCouponSlugs()].sort(),
  'Todo cupom ativo aparece em exatamente uma prateleira do hub'
);
const shelfOf = (slug: string) =>
  hub.categories.find((category) => category.coupons.some((coupon) => coupon.slug === slug))?.id;
assert.equal(shelfOf('damie'), 'casa', 'Destaque continua também na prateleira dele');
assert.equal(shelfOf('shein'), 'moda', 'Oferta por link entra numa prateleira como os códigos');
// Prateleiras do hub (Bruno, 16/11/2026): Temu e AliExpress em Diversos; Bagaggio e Toda Up em destaque e a SHEIN reduzida
// no fim da Moda; Petz e Hostinger em destaque em Diversos; Saúde e suplementos e a Lejour com o cartão reduzido.
const shelfSlugs = (id: string) => hub.categories.find((category) => category.id === id)?.coupons.map((coupon) => coupon.slug) ?? [];
assert.equal(shelfOf('temu'), 'diversos', 'Temu na prateleira Diversos');
assert.equal(shelfOf('aliexpress'), 'diversos', 'AliExpress na prateleira Diversos');
assert.deepEqual(shelfSlugs('moda').slice(0, 2), ['bagaggio', 'toda-up'], 'Moda: Bagaggio e Toda Up abrem a prateleira');
assert.equal(shelfSlugs('moda').at(-1), 'shein', 'Moda: a SHEIN fecha a prateleira');
assert.deepEqual(shelfSlugs('diversos').slice(0, 2), ['petz', 'hostinger'], 'Diversos: Petz e Hostinger abrem a prateleira');
for (const [slug, card] of Object.entries({ bagaggio: 'destaque', 'toda-up': 'destaque', petz: 'destaque', hostinger: 'destaque', shein: 'reduzido', lejour: 'reduzido', temu: 'reduzido', aliexpress: 'reduzido' })) {
  assert.equal(getCouponBySlug(slug)?.hubCard, card, `${slug}: cartão ${card} no hub`);
}
for (const coupon of hub.categories.find((category) => category.id === 'saude')?.coupons ?? []) {
  assert.equal(coupon.hubCard, 'reduzido', `${coupon.slug}: Saúde e suplementos com o cartão reduzido`);
}
assert.ok(
  hub.categories.every((category) => category.coupons.length > 0),
  'Prateleira sem cupom ativo não aparece'
);

const source = COUPONS.find((coupon) => coupon.offerMode === 'discount-code');
assert.ok(source, 'É necessário ao menos um discount-code para montar o teste');

const {
  offerMode: _offerMode,
  code: _code,
  discountNumber: _discountNumber,
  codeFieldLabel: _codeFieldLabel,
  codeInstructions: _codeInstructions,
  history: _history,
  tiers: _tiers,
  ...base
} = source;

const affiliateLinkOffer: AffiliateLinkOffer = {
  ...base,
  offerMode: 'affiliate-link',
  slug: '__test-affiliate-link__',
  brand: 'Oferta por link de teste',
  discount: 'Benefício disponível pelo link',
  status: 'ativo',
  featured: false,
  hubCategory: 'diversos',
};

COUPONS.push(affiliateLinkOffer);

try {
  const withAffiliateLink = getCouponHubSections();
  const diversos = withAffiliateLink.categories.find((category) => category.id === 'diversos');
  assert.ok(
    diversos?.coupons.some((coupon) => coupon.slug === affiliateLinkOffer.slug),
    'Oferta por link nova entra na prateleira indicada'
  );
  assert.ok(
    !withAffiliateLink.featured.some((coupon) => coupon.slug === affiliateLinkOffer.slug),
    'Só entra nos Destaques quem tem featured'
  );
  assert.equal('code' in affiliateLinkOffer, false);
  assert.equal('discountNumber' in affiliateLinkOffer, false);
} finally {
  const testIndex = COUPONS.findIndex((coupon) => coupon.slug === affiliateLinkOffer.slug);
  if (testIndex !== -1) COUPONS.splice(testIndex, 1);
}

// Mês da oferta (docs/MANUTENCAO-MENSAL.md, "Antecipar o mês"): o calendário de Brasília, e do dia 20 em diante o
// mês seguinte. O título das lojas com metaTitleMonth ganha o mês no build; o dado não guarda mês fixo.
assert.deepEqual(getOfferMonth('2026-10-19'), { year: 2026, month: 10 });
assert.deepEqual(getOfferMonth('2026-10-20'), { year: 2026, month: 11 });
assert.deepEqual(getOfferMonth('2026-12-28'), { year: 2027, month: 1 });
assert.equal(getBrasiliaDate(Date.parse('2026-11-11T02:00:00Z')), '2026-11-10', 'Brasília é UTC-3');
assert.equal(getCouponMetaTitle({ metaTitle: 'Cupom X', metaTitleMonth: true }, Date.parse('2026-11-19T15:00:00Z')), 'Cupom X (nov/2026)');
assert.equal(getCouponMetaTitle({ metaTitle: 'Cupom X', metaTitleMonth: true }, Date.parse('2026-11-20T15:00:00Z')), 'Cupom X (dez/2026)');
assert.equal(getCouponMetaTitle({ metaTitle: 'Cupom X', metaTitleMonth: true }, Date.parse('2026-12-28T15:00:00Z')), 'Cupom X (jan/2027)');
assert.equal(getCouponMetaTitle({ metaTitle: 'Cupom X' }, Date.parse('2026-12-28T15:00:00Z')), 'Cupom X');
// O mês só entra quando o título inteiro cabe em 60 caracteres: com 49, " (dez/2026)" leva a 60; com 50, fica sem mês.
assert.equal(getCouponMetaTitle({ metaTitle: 'A'.repeat(49), metaTitleMonth: true }, Date.parse('2026-12-01T15:00:00Z')), `${'A'.repeat(49)} (dez/2026)`);
assert.equal(getCouponMetaTitle({ metaTitle: 'A'.repeat(50), metaTitleMonth: true }, Date.parse('2026-12-01T15:00:00Z')), 'A'.repeat(50));
for (const coupon of COUPONS) {
  assert.doesNotMatch(coupon.metaTitle, /\([a-z]{3}\/\d{4}\)$/, `${coupon.slug}: mês fixo no título; use metaTitleMonth`);
  // Nenhum título passa de 60 caracteres, e não há lista de exceções. O mês só entra quando cabe (getCouponMetaTitle).
  assert.ok(coupon.metaTitle.length <= META_TITLE_MAX_LENGTH, `${coupon.slug}: metaTitle com ${coupon.metaTitle.length} caracteres (máximo ${META_TITLE_MAX_LENGTH})`);
  // Loja de código único: "Cupom <Loja>: <CÓDIGO> <benefício>". O código vem logo depois dos dois-pontos e termina
  // até o caractere 42, para aparecer inteiro no resultado da busca (docs/MANUTENCAO-MENSAL.md).
  if (coupon.offerMode === 'discount-code' && !coupon.codeKind && !coupon.tiers?.length) {
    assert.ok(coupon.metaTitle.includes(`: ${coupon.code} `), `${coupon.slug}: o código não vem logo depois de "<Loja>: " no metaTitle`);
    assert.ok(
      coupon.metaTitle.indexOf(coupon.code) + coupon.code.length <= META_TITLE_CODE_END,
      `${coupon.slug}: o código termina depois do caractere ${META_TITLE_CODE_END} do metaTitle`,
    );
  }
  // A data do teste no carrinho fica em "Como testamos", não no snippet.
  assert.doesNotMatch(coupon.metaDescription, /testad[oa] em \d/i, `${coupon.slug}: data do teste na metaDescription`);
  assert.doesNotMatch(coupon.longDescription, /testad[oa] em \d/i, `${coupon.slug}: data do teste no texto do topo`);
}

// Códigos com prazo: horário de Brasília, prazos que não se cruzam, código diferente do de sempre e teste antes do
// prazo. O vencido não quebra o build (o navegador já o esconde), mas avisa para tirar o item.
const BRASILIA_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}-03:00$/;
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code' || !coupon.limitedCodes) continue;
  assert.ok(!coupon.tiers, `${coupon.slug}: loja com faixas não leva código com prazo`);
  const windows = [...coupon.limitedCodes].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  windows.forEach((item, index) => {
    const label = `${coupon.slug} ${item.code} (${item.startsAt})`;
    assert.match(item.code, /^[A-Z0-9]{4,30}$/, `${label}: código fora do formato`);
    assert.notEqual(item.code, coupon.code, `${label}: é o código de sempre da loja`);
    assert.match(item.startsAt, BRASILIA_TIME, `${label}: início sem -03:00`);
    assert.match(item.endsAt, BRASILIA_TIME, `${label}: fim sem -03:00`);
    assert.ok(Date.parse(item.startsAt) < Date.parse(item.endsAt), `${label}: o fim vem antes do início`);
    assert.match(item.testedAt, /^\d{4}-\d{2}-\d{2}$/, `${label}: testedAt fora do formato`);
    assert.ok(item.testedAt <= item.endsAt.slice(0, 10), `${label}: teste depois do prazo`);
    assert.ok(item.testNote && !item.testNote.endsWith('.'), `${label}: testNote vazio ou com ponto final`);
    const next = windows[index + 1];
    if (next) assert.ok(Date.parse(item.endsAt) < Date.parse(next.startsAt), `${label}: o prazo cruza o do ${next.code}`);
  });
  const ended = coupon.limitedCodes.length - getPendingLimitedCodes(coupon).length;
  if (ended > 0) console.warn(`⚠️ ${coupon.slug}: ${ended} código(s) com prazo vencido(s); tire de limitedCodes em couponsData.ts.`);
}
// O getPendingLimitedCodes num cupom montado aqui, com datas fixas: os dados reais perdem os itens que vencem.
const sampleBase = COUPONS.find((item) => item.offerMode === 'discount-code' && !item.tiers);
assert.ok(sampleBase && sampleBase.offerMode === 'discount-code', 'nenhuma loja de código sem faixas para o teste');
const sampleWindow = (code: string, startsAt: string, endsAt: string) => ({
  code,
  discount: '15% OFF',
  startsAt,
  endsAt,
  testedAt: '2026-01-01',
  testNote: 'deu 15% no carrinho',
});
const sample = {
  ...sampleBase,
  limitedCodes: [
    sampleWindow('PRAZOUM', '2026-01-05T00:00:00-03:00', '2026-01-08T23:59:59-03:00'),
    sampleWindow('PRAZODOIS', '2026-01-20T00:00:00-03:00', '2026-01-21T23:59:59-03:00'),
  ],
};
const pendingAt = (iso: string) => getPendingLimitedCodes(sample, Date.parse(iso)).map((item) => [item.code, item.inHtml]);
assert.deepEqual(pendingAt('2026-01-01T12:00:00-03:00'), [['PRAZOUM', false], ['PRAZODOIS', false]], 'antes do prazo: no payload, fora do HTML');
assert.deepEqual(pendingAt('2026-01-04T23:59:59-03:00'), [['PRAZOUM', false], ['PRAZODOIS', false]], 'o segundo antes do início ainda fica fora do HTML');
assert.deepEqual(pendingAt('2026-01-05T00:00:00-03:00'), [['PRAZOUM', true], ['PRAZODOIS', false]], 'o início exato já vai ao HTML');
assert.deepEqual(pendingAt('2026-01-06T12:00:00-03:00'), [['PRAZOUM', true], ['PRAZODOIS', false]], 'no 1º prazo: ele no HTML, o 2º só no payload');
assert.deepEqual(pendingAt('2026-01-08T23:59:59-03:00'), [['PRAZOUM', true], ['PRAZODOIS', false]], 'o último segundo do prazo ainda vale');
assert.deepEqual(pendingAt('2026-01-09T00:00:00-03:00'), [['PRAZODOIS', false]], 'o vencido sai do build');
assert.deepEqual(pendingAt('2026-01-20T08:00:00-03:00'), [['PRAZODOIS', true]]);
assert.deepEqual(pendingAt('2026-01-22T00:00:00-03:00'), []);
// Loja de link com prazos colados à força: o offerMode é que barra, não a falta do campo.
const linkWithWindows = { ...shein, limitedCodes: sample.limitedCodes } as AffiliateLinkOffer;
assert.deepEqual(getPendingLimitedCodes(linkWithWindows, Date.parse('2026-01-06T12:00:00-03:00')), [], 'loja de link não tem código com prazo');

// A abertura da página de loja responde "tem cupom <loja>?": começa por "O cupom <loja>" e, nas lojas em que o código vale
// para cliente novo e antigo, diz isso cedo (Bruno, 12/11/2026, a partir do teste da Insider no Perplexity).
const storeNameFirst = ['damie', 'dolce-gusto', 'nestle-nutre', 'i-wanna-sleep', 'letseatit', 'insider', 'probiotica', 'max-titanium', 'dr-peanut', 'black-skull', 'clea-store', 'belive', 'mais-mu', 'skelt', 'bagaggio', 'toda-up', 'simple-organic', 'holyfoods', 'petz', 'prohall', 'la-ganexa', 'baw', 'lamazonie', 'rituaria', 'adaptogen', 'barbours', 'bold', 'pinkcheeks', 'gocase', 'colaedecora', 'denavita', 'hostinger', 'biobio', 'oceane', 'zz-mall', 'arm-fitness', 'cicatribem'];
const newAndReturning = ['damie', 'dolce-gusto', 'nestle-nutre', 'i-wanna-sleep', 'skelt', 'toda-up', 'simple-organic', 'letseatit', 'insider', 'probiotica', 'max-titanium', 'dr-peanut', 'black-skull', 'clea-store', 'belive', 'mais-mu', 'bagaggio', 'holyfoods', 'petz', 'prohall', 'la-ganexa', 'baw', 'lamazonie', 'rituaria', 'adaptogen', 'barbours', 'bold', 'pinkcheeks', 'gocase', 'colaedecora', 'denavita', 'hostinger', 'biobio', 'oceane', 'zz-mall', 'arm-fitness', 'cicatribem'];
for (const slug of storeNameFirst) {
  const coupon = getCouponBySlug(slug);
  assert.ok(coupon?.longDescription.startsWith(`O cupom ${coupon.brand} `), `${slug}: a abertura começa por "O cupom ${coupon?.brand}"`);
}
for (const slug of newAndReturning) {
  const coupon = getCouponBySlug(slug);
  assert.match(coupon?.longDescription ?? '', /para quem já é cliente/, `${slug}: a abertura diz que o cupom vale para quem já é cliente`);
  assert.ok((coupon?.metaDescription.length ?? 0) <= 155, `${slug}: metaDescription com mais de 155 caracteres`);
}

// "O que acumula com o cupom": toda loja de código ativa e sem faixas tem a tabela, um benefício por linha, e a condição é
// uma frase só de fato: sem data, sem soma de descontos em sequência ("até X%"), sem contagem de usos e sem ponto final.
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code') continue;
  const rows = coupon.stacking ?? [];
  // A YesStyle tem página própria (YesStyleCouponPage), sem a tabela.
  if (coupon.status === 'ativo' && !coupon.tiers && coupon.slug !== 'yesstyle') assert.ok(rows.length > 0, `${coupon.slug}: loja de código sem "O que acumula com o cupom"`);
  // O cupom soma com o desconto do Pix por padrão (Bruno, 12/11/2026). A Hostinger e a Prohall não têm desconto no Pix
  // (Prohall: decisão do Bruno no #1768, 04/12/2026; o FAQ do Pix diz que não aparece desconto extra além do código).
  if (rows.length > 0 && !['hostinger', 'prohall'].includes(coupon.slug)) {
    assert.equal(rows.find((row) => row.benefit === 'pix')?.stacks, 'sim', `${coupon.slug}: "O que acumula" sem a linha do Pix`);
  }
  assert.equal(new Set(rows.map((row) => row.benefit)).size, rows.length, `${coupon.slug}: benefício repetido em "O que acumula"`);
  for (const row of rows) {
    const where = `${coupon.slug}: "O que acumula", ${row.benefit}`;
    assert.ok(row.condition.length >= 15 && row.condition.length <= 170, `${where}: condição fora do tamanho (15 a 170)`);
    assert.doesNotMatch(row.condition, /\.$/, `${where}: condição com ponto final`);
    assert.doesNotMatch(row.condition, /\d{1,2}\/\d{1,2}|20\d\d/, `${where}: condição com data`);
    assert.doesNotMatch(row.condition, /\baté \d+(,\d+)?%|\busos\b|\*\*|\]\(/i, `${where}: "até X%", contagem de usos ou markdown`);
  }
}
// Petz: a soma com o Retire na Loja é a primeira linha (Bruno, 12/11/2026), com o total e o mínimo.
const petzStacking = (() => {
  const petz = getCouponBySlug('petz');
  return petz?.offerMode === 'discount-code' ? (petz.stacking ?? []) : [];
})();
assert.equal(petzStacking[0]?.benefit, 'retirada', 'petz: "O que acumula" não abre pelo Retire na Loja');
assert.match(petzStacking[0]?.condition ?? '', /14,5% no total.*acima de R\$ 199/, 'petz: a linha do Retire na Loja sem o total ou sem o mínimo');

// Print do carrinho: a imagem está no mapa de entrega (CDN) ou em public/, e o alt descreve a imagem; com `article`, é
// uma imagem do corpo de um artigo da mesma loja, com o mesmo alt. Este teste roda no build da Hostinger, e o archive
// de produção não leva public/images: exigir só o arquivo local derruba o deploy.
for (const coupon of COUPONS) {
  const print = coupon.cartPrint;
  if (!print) continue;
  const where = `${coupon.slug}: print do carrinho`;
  assert.ok(print.src in mediaMap || existsSync(`public${print.src}`), `${where}: ${print.src} fora do mapa de entrega e de public/`);
  assert.ok(print.aspectRatio > 0.2 && print.aspectRatio < 5, `${where}: aspectRatio fora do esperado`);
  assert.ok(print.alt.trim().length >= 20, `${where}: alt curto demais`);
  // Loja de link não tem código no carrinho: o print dela leva legenda própria. Hoje é só a SHEIN, com o código de indicação.
  assert.equal(Boolean(print.caption), coupon.offerMode === 'affiliate-link', `${where}: legenda própria só em loja de link, e nela sempre`);
  if (!print.article) continue;
  const articlePath = `content/reviews/${print.article}.json`;
  assert.ok(existsSync(articlePath), `${where}: o artigo ${print.article} não existe`);
  const article = JSON.parse(readFileSync(articlePath, 'utf8')) as {
    affiliate?: string | string[];
    contentSections?: { image?: string | { src: string; alt?: string }; imageAlt?: string; images?: { src: string; alt?: string }[] }[];
  };
  assert.ok([article.affiliate].flat().includes(coupon.slug), `${where}: o artigo ${print.article} é de outra loja`);
  const images = (article.contentSections ?? []).flatMap((section) => [
    ...(typeof section.image === 'string' ? [{ src: section.image, alt: section.imageAlt }] : section.image ? [section.image] : []),
    ...(section.images ?? []),
  ]);
  const inArticle = images.find((image) => image.src === print.src);
  assert.ok(inArticle, `${where}: ${print.src} não está no corpo do artigo ${print.article}`);
  assert.equal(print.alt, inArticle.alt, `${where}: o alt é diferente do alt do artigo`);
}
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code') continue;
  for (const row of coupon.stacking ?? []) {
    assert.ok(!row.label || (row.label.length >= 3 && row.label.length <= 24), `${coupon.slug}: rótulo de "O que acumula" fora do tamanho`);
  }
}

// "Vantagens além do cupom": o `paymentPerks` só entra em loja com a tabela "O que acumula" (a seção repete o Pix e o
// frete dela), com frases curtas, sem ponto final, sem data, sem markdown e sem repetir o Pix, que vem do `stacking`.
for (const coupon of COUPONS) {
  if (coupon.offerMode !== 'discount-code' || !coupon.paymentPerks) continue;
  assert.ok(coupon.paymentPerks.length > 0 && coupon.paymentPerks.length <= 3, `${coupon.slug}: paymentPerks vazio ou com mais de 3 frases`);
  assert.ok((coupon.stacking ?? []).length > 0, `${coupon.slug}: paymentPerks sem a tabela "O que acumula"`);
  assert.equal(new Set(coupon.paymentPerks).size, coupon.paymentPerks.length, `${coupon.slug}: paymentPerks repetido`);
  for (const perk of coupon.paymentPerks) {
    assert.ok(perk.length >= 15 && perk.length <= 170, `${coupon.slug}: frase de paymentPerks fora do tamanho ("${perk}")`);
    assert.doesNotMatch(perk, /[.!]$/, `${coupon.slug}: frase de paymentPerks com ponto final`);
    assert.doesNotMatch(perk, /\d{1,2}\/\d{1,2}|\*\*|\]\(/, `${coupon.slug}: frase de paymentPerks com data ou markdown`);
    assert.doesNotMatch(perk, /desconto (do|no) Pix|% (OFF )?no Pix/i, `${coupon.slug}: o desconto do Pix vai no stacking, não no paymentPerks`);
  }
}

// Vídeos da página de loja: https, no domínio da rede declarada, com título e sem repetição.
for (const coupon of COUPONS) {
  const videos = coupon.videos ?? [];
  assert.equal(new Set(videos.map((video) => video.url)).size, videos.length, `${coupon.slug}: vídeo repetido`);
  for (const video of videos) {
    const url = new URL(video.url);
    const host = url.hostname.replace(/^(www|m|vm)\./, '');
    assert.equal(url.protocol, 'https:', `${coupon.slug}: vídeo sem https (${video.url})`);
    assert.ok(STORE_VIDEO_HOSTS[video.platform].includes(host), `${coupon.slug}: ${video.url} não é do ${video.platform}`);
    assert.ok(video.title.trim().length >= 10, `${coupon.slug}: vídeo sem título (${video.url})`);
  }
}

// O limite de usos do CECI por campanha é dado interno (Bruno, 12/11/2026): não sai nas páginas da Dolce Gusto nem da Nestlé Nutre.
for (const slug of ['dolce-gusto', 'nestle-nutre']) {
  const coupon = getCouponBySlug(slug);
  const shown = [coupon?.reusable, coupon?.longDescription, coupon?.metaDescription, coupon?.eligibleCategories, coupon?.combinable, coupon?.offerMode === 'discount-code' ? coupon.testNote : '', ...(coupon?.faqs ?? []).flatMap((faq) => [faq.question, faq.answer])].join(' ');
  assert.doesNotMatch(shown, /\b(3|três) (usos|vezes)\b/i, `${slug}: a página cita o limite de usos do CECI`);
}

// A pergunta "está funcionando hoje?" não repete a data do teste: ela envelhece a cada teste novo (a da Insider chamava
// 31/10 de último teste com o de 11/11 já registrado). A data fica só em "Como testamos o cupom", e nenhuma resposta manda
// olhar o topo da página, que desde o #874 mostra a validade.
for (const coupon of COUPONS) {
  if (coupon.status !== 'ativo') continue;
  for (const faq of coupon.faqs ?? []) {
    assert.doesNotMatch(faq.answer, /topo desta página/, `${coupon.slug}: "${faq.question}" manda olhar o topo da página, que não mostra mais a data do teste`);
    if (!/funcionando/i.test(faq.question) || coupon.offerMode !== 'discount-code' || !coupon.testNote || coupon.tiers) continue; // o Magalu (faixas) responde pela conferência no painel
    assert.doesNotMatch(faq.answer, /\d{1,2}\/\d{1,2}(\/\d{4})?/, `${coupon.slug}: "${faq.question}" cita data de teste; a data fica em "Como testamos o cupom"`);
    assert.ok(faq.answer.includes('"Como testamos o cupom"'), `${coupon.slug}: "${faq.question}" deve apontar para "Como testamos o cupom"`);
  }
}

// O leitor de lojas ativas do IndexNow (--since) precisa bater exatamente com getAllActiveCouponSlugs() do módulo real.
assert.deepEqual(
  [...parseActiveCouponSlugsFromSource(readFileSync('src/lib/couponsData.ts', 'utf8'))].sort(),
  [...getAllActiveCouponSlugs()].sort(),
  'submit-indexnow.mjs: parseActiveCouponSlugsFromSource divergiu de getAllActiveCouponSlugs()'
);

// Filtro do hub /cupons: ignora acentos e caixa, cruza nome/slug/categoria/código e devolve tudo com busca vazia.
{
  const sample = [
    { slug: 'barbours', categoryId: 'beleza', searchText: foldSearchText("Barbour's Beauty barbours Beleza body splash CECILIALINHARES") },
    { slug: 'shein', categoryId: 'moda', searchText: foldSearchText('SHEIN shein Moda 4CW5Y') },
    { slug: 'adaptogen', categoryId: 'saude', searchText: foldSearchText('Adaptogen Science adaptogen Saúde e suplementos whey CECILIA') },
  ];
  assert.deepEqual([...filterCouponHubStores(sample, '')], ['barbours', 'shein', 'adaptogen']);
  assert.deepEqual([...filterCouponHubStores(sample, '   ')], ['barbours', 'shein', 'adaptogen']);
  assert.deepEqual([...filterCouponHubStores(sample, 'SAUDE whey')], ['adaptogen']);
  assert.deepEqual([...filterCouponHubStores(sample, '4cw5y')], ['shein']);
  assert.deepEqual([...filterCouponHubStores(sample, 'barbour')], ['barbours']);
  assert.deepEqual([...filterCouponHubStores(sample, 'loja-inexistente')], []);
}

// resolveStoreRelatedContent: preserva curadoria manual, prioriza artigos exclusivos antes de comparativos, limita o
// fallback automático a 6 itens, gera o "Ver todos" em PT a partir de 3 artigos e isola cada idioma fora do PT.
{
  const makeReview = (overrides: Partial<Review> & { id: number; slug: string; publishedAtISO: string }): Review =>
    ({
      title: `Título ${overrides.slug}`,
      type: 'Guia',
      description: 'Descrição',
      publishedAt: overrides.publishedAtISO,
      category: 'cupons-como-usar',
      affiliate: 'loja-teste',
      ...overrides,
    }) as Review;

  const synthetic: Review[] = [
    makeReview({ id: 10, slug: 'comparativo-mais-novo', publishedAtISO: '2026-11-20', affiliate: ['outra', 'loja-teste'] }),
    makeReview({ id: 1, slug: 'exclusivo-1', publishedAtISO: '2026-11-10' }),
    makeReview({ id: 2, slug: 'exclusivo-2', publishedAtISO: '2026-11-12' }),
    makeReview({ id: 3, slug: 'exclusivo-3', publishedAtISO: '2026-11-14' }),
    makeReview({ id: 4, slug: 'exclusivo-4', publishedAtISO: '2026-11-15' }),
    makeReview({ id: 5, slug: 'exclusivo-5', publishedAtISO: '2026-11-16' }),
    makeReview({ id: 6, slug: 'rascunho', publishedAtISO: '2026-11-22', draft: true }),
    makeReview({ id: 7, slug: 'ingles-1', publishedAtISO: '2026-11-18', locale: 'en' }),
    makeReview({ id: 8, slug: 'ingles-2', publishedAtISO: '2026-11-19', locale: 'en' }),
    makeReview({ id: 9, slug: 'ingles-3', publishedAtISO: '2026-11-21', locale: 'en' }),
  ];

  const autoPt = resolveStoreRelatedContent({ slug: 'loja-teste' }, 'pt', synthetic);
  assert.equal(autoPt.items.length, MAX_AUTO_STORE_RELATED);
  assert.deepEqual(
    autoPt.items.map((item) => item.url),
    [
      '/reviews/exclusivo-5',
      '/reviews/exclusivo-4',
      '/reviews/exclusivo-3',
      '/reviews/exclusivo-2',
      '/reviews/exclusivo-1',
      '/reviews/comparativo-mais-novo',
    ],
    'artigos exclusivos da loja devem vir antes do comparativo de várias lojas'
  );
  assert.equal(autoPt.articleCount, 6);
  assert.equal(autoPt.articlesHref, '/reviews/loja/loja-teste');

  const manualItem = { title: 'Curado', url: '/reviews/curado', type: 'review' as const, publishedAt: '2026-10-01' };
  const curatedPt = resolveStoreRelatedContent({ slug: 'loja-teste', relatedContent: [manualItem] }, 'pt', synthetic);
  assert.deepEqual(curatedPt.items, [manualItem], 'relatedContent manual deve prevalecer sobre o fallback');

  // Item curado sem title: mostra o H1 atual do artigo em português da url; com title, o rótulo escrito.
  const untitled = { url: '/reviews/exclusivo-2', type: 'review' as const, publishedAt: '2026-11-12' };
  assert.deepEqual(
    resolveStoreRelatedContent({ slug: 'loja-teste', relatedContent: [untitled, manualItem] }, 'pt', synthetic).items,
    [{ ...untitled, title: 'Título exclusivo-2' }, manualItem],
    'item curado sem title deve ganhar o H1 do artigo'
  );
  for (const url of ['/reviews/nao-existe', '/reviews/rascunho', '/reviews/ingles-1', '/en/reviews/ingles-1', '/cupons/loja-teste']) {
    assert.throws(
      () =>
        resolveStoreRelatedContent(
          { slug: 'loja-teste', relatedContent: [{ url, type: 'review', publishedAt: '2026-11-01' }] },
          'pt',
          synthetic
        ),
      /relatedContent de "loja-teste"/,
      `item curado sem title e sem artigo publicado em português (${url}) deve parar o build`
    );
  }
  assert.equal(curatedPt.articlesHref, '/reviews/loja/loja-teste', 'loja curada com >= 3 artigos segue com link para /reviews/loja/<marca>');

  const twoOnly = resolveStoreRelatedContent({ slug: 'loja-teste' }, 'pt', synthetic.slice(1, 3));
  assert.equal(twoOnly.articleCount, 2);
  assert.equal(twoOnly.articlesHref, undefined, 'abaixo de 3 artigos não há subpágina /reviews/loja/<marca>');

  const autoEn = resolveStoreRelatedContent({ slug: 'loja-teste' }, 'en', synthetic);
  assert.deepEqual(
    autoEn.items.map((item) => item.url),
    ['/en/reviews/ingles-3', '/en/reviews/ingles-2', '/en/reviews/ingles-1'],
    'página em inglês só lista artigos do idioma'
  );
  assert.equal(autoEn.articlesHref, undefined, 'fora do PT não existe /reviews/loja/<marca>');
}

// O "Leia antes de comprar" curado de cada loja de verdade: todo item sem title resolve para um artigo publicado em
// português (senão o resolvedor lança, e o build para), e nenhum item sai sem título.
for (const coupon of COUPONS) {
  if (!coupon.relatedContent?.length) continue;
  for (const item of resolveStoreRelatedContent(coupon, 'pt').items) {
    assert.ok(item.title.trim(), `${coupon.slug}: item do "Leia antes de comprar" sem título (${item.url})`);
  }
}

console.log("✅ coupon offer modes: SHEIN, Let's Eat It, Insider, Probiótica, Max Titanium, Dr. Peanut, Black Skull, Lejour, Cléa Store, Belive, Mais Mu, Skelt, Bagaggio, Toda Up, Simple Organic, HolyFoods, Petz, Prohall, La Ganexa, BAW Clothing, L'Amazonie, Rituária, Adaptogen, Barbour's Beauty, BOLD Snacks, Pink Cheeks, Gocase, Cola e Decora, Denavita, Hostinger, Starlink, BioBio, Océane e prateleiras do hub conferidos.");
