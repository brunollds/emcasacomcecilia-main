import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { imageConfigDefault, type ImageConfigComplete, type RemotePattern } from 'next/dist/shared/lib/image-config';
import { ImageConfigContext } from 'next/dist/shared/lib/image-config-context.shared-runtime';

import sitemap from '@/app/sitemap';

import { EventHubView } from '@/components/sections/EventHubView';
import { EVENT_THEME_CLASSES, EventCard, HomeEvent } from '@/components/sections/HomeEvent';
import { COUPONS, getActiveCoupons, type Coupon } from '@/lib/couponsData';
import { publishedReviews } from '@/lib/data';
import {
  formatEventDay,
  formatIsoDay,
  getCountdownLabel,
  getEventHubPage,
  getEventHubPaths,
  getOpenLocaleHomeEvent,
  parseHomeEvents,
  resolveActiveHomeEvent,
} from '@/lib/homeEvents';
import { getHomeStoreTabs, getStoreMark, type StoreReview } from '@/lib/homeStores';
import { IMAGE_REMOTE_PATTERNS } from '@/lib/imageHosts.mjs';
import { getListedPortugueseReviews } from '@/lib/reviewDiscovery';
import { SITE_SOCIAL_IMAGE, absoluteMediaUrl } from '@/lib/pageSeo';
import { resolveMediaUrl } from '@/lib/resolve-media.mjs';

// A loja real, sem o hideFromPortugueseHome: o fixture liga o campo só onde testa a loja fora da home.
function store(slug: string): Coupon {
  const found = COUPONS.find((coupon) => coupon.slug === slug);
  assert.ok(found, `loja ${slug} existe em couponsData.ts`);
  const { hideFromPortugueseHome: _hidden, ...rest } = found;
  return rest;
}

type ReviewFixture = StoreReview & { locale?: string };

function review(id: number, slug: string, affiliate?: string, overrides: Partial<ReviewFixture> = {}): ReviewFixture {
  return {
    id,
    slug,
    title: `Título ${slug}`,
    type: 'Guia de Black Friday',
    description: `Descrição ${slug}`,
    publishedAt: '2026-10-20',
    publishedAtISO: '2026-10-20',
    category: 'guias-praticos-utilidade',
    image: `/images/reviews/teste/${slug}.webp`,
    imageAlt: `Imagem ${slug}`,
    affiliate,
    ...overrides,
  };
}

const reviews: ReviewFixture[] = [
  review(1, 'bf-damie', 'damie', { imageFit: 'contain' }),
  review(2, 'bf-magalu', 'magalu', { imagePosition: 'top' }),
  review(3, 'bf-sem-loja', undefined, { image: undefined }),
  review(4, 'bf-kopenhagen', 'kopenhagen', { rating: 5 }),
  review(5, 'bf-dolce', 'dolce-gusto'),
  review(6, 'natal-damie', 'damie'),
  review(7, 'rascunho', 'damie', { draft: true }),
  review(8, 'em-ingles', 'damie', { locale: 'en' }),
  review(9, 'escondido', 'damie', { hideFromPortugueseListings: true }),
];

// A Kopenhagen está pausada: fica fora das lojas ativas, como na vitrine.
const stores = ['damie', 'magalu', 'dolce-gusto'].map(store);

function event(overrides: Record<string, unknown> = {}) {
  return {
    id: 'black-friday-2026',
    hub: 'black-friday',
    title: 'Black Friday',
    titleOf: 'da Black Friday',
    theme: 'noite',
    dayAt: '2026-11-27T00:00:00-03:00',
    startsAt: '2026-11-01T00:00:00-03:00',
    endsAt: '2026-12-01T00:00:00-03:00',
    description: 'O que vale acompanhar nas lojas parceiras.',
    articleSlugs: ['bf-damie', 'bf-magalu', 'bf-sem-loja', 'bf-kopenhagen', 'bf-dolce'],
    ...overrides,
  };
}

function without(key: string) {
  return Object.fromEntries(Object.entries(event()).filter(([name]) => name !== key));
}

const natal = event({
  id: 'natal-2026',
  hub: 'natal',
  title: 'Natal',
  titleOf: 'do Natal',
  theme: 'laranja',
  dayAt: '2026-12-25T00:00:00-03:00',
  startsAt: '2026-12-01T00:00:00-03:00',
  endsAt: '2026-12-26T00:00:00-03:00',
  description: 'Presentes e a mesa da ceia.',
  articleSlugs: ['natal-damie'],
});
const config = { events: [event(), natal] };
const at = (iso: string) => new Date(iso);

// O arquivo de verdade passa na validação contra as reviews publicadas.
const realConfig = JSON.parse(readFileSync(resolve(process.cwd(), 'content', 'home-events.json'), 'utf8')) as unknown;
parseHomeEvents(realConfig, publishedReviews);

// Validação: cada erro para o build com uma mensagem que diz o que corrigir.
const BF_WINDOW_OVERLAP = { id: 'cyber', dayAt: '2026-11-30T00:00:00-03:00', startsAt: '2026-11-29T00:00:00-03:00', endsAt: '2026-12-02T00:00:00-03:00' };
const AFTER_BF = { startsAt: '2026-12-01T00:00:00-03:00', endsAt: '2026-12-05T00:00:00-03:00', dayAt: '2026-12-02T00:00:00-03:00' };
const invalid: Array<[string, unknown, RegExp]> = [
  ['sem events', {}, /events precisa ser uma lista/],
  ['chave a mais na raiz', { events: [], extra: 1 }, /chaves não permitidas \(extra\)/],
  ['chave a mais na data', { events: [event({ cor: 'azul' })] }, /chaves não permitidas \(cor\)/],
  ['chave faltando', { events: [without('description')] }, /chaves faltando \(description\)/],
  ['id fora do formato', { events: [event({ id: 'Black Friday 2026' })] }, /id inválido/],
  ['hub fora do formato', { events: [event({ hub: 'Black Friday' })] }, /hub inválido/],
  ['título vazio', { events: [event({ title: ' ' })] }, /title vazio/],
  ['titleOf sem a preposição', { events: [event({ titleOf: 'Black Friday' })] }, /titleOf deve ser "da Black Friday" ou "do Black Friday"/],
  ['tema fora dos três', { events: [event({ theme: 'branco' })] }, /theme deve ser noite, laranja, amarelo/],
  ['descrição vazia', { events: [event({ description: ' ' })] }, /description vazia/],
  ['sem artigo', { events: [event({ articleSlugs: [] })] }, /pelo menos 1 artigo/],
  ['artigo repetido', { events: [event({ articleSlugs: ['bf-damie', 'bf-damie'] })] }, /articleSlugs repetido/],
  ['data sem fuso', { events: [event({ dayAt: '2026-11-27T00:00:00' })] }, /dayAt: data ISO 8601 com fuso explícito/],
  ['dia que não existe', { events: [event({ endsAt: '2026-11-31T00:00:00-03:00' })] }, /endsAt: data inexistente/],
  ['fim antes do começo', { events: [event({ startsAt: '2026-12-01T00:00:00-03:00', endsAt: '2026-11-01T00:00:00-03:00' })] }, /startsAt precisa vir antes de endsAt/],
  ['dia fora da janela', { events: [event({ dayAt: '2026-12-02T00:00:00-03:00' })] }, /dayAt fora da janela/],
  ['id repetido', { events: [event(), event(AFTER_BF)] }, /id repetido: black-friday-2026/],
  ['janelas sobrepostas', { events: [event(), event(BF_WINDOW_OVERLAP)] }, /janelas sobrepostas: black-friday-2026 e cyber/],
  ['artigo que não existe', { events: [event({ articleSlugs: ['nao-existe'] })] }, /artigo não encontrado ou fora da vitrine em português \(nao-existe\)/],
  ['rascunho', { events: [event({ articleSlugs: ['rascunho'] })] }, /\(rascunho\)/],
  ['versão em inglês', { events: [event({ articleSlugs: ['em-ingles'] })] }, /\(em-ingles\)/],
  ['fora da vitrine em português', { events: [event({ articleSlugs: ['escondido'] })] }, /\(escondido\)/],
];
for (const [name, value, message] of invalid) {
  assert.throws(() => parseHomeEvents(value, reviews), message, name);
}

// A faixa própria dos idiomas (localeEvents): as mesmas regras de janela e de guias, sem título, página nem reta final.
// Pode correr junto com uma data do PT, mas não com outra faixa dos idiomas, e o id não se repete entre os dois.
function localeEvent(overrides: Record<string, unknown> = {}) {
  return {
    id: 'year-end-2026',
    theme: 'amarelo',
    dayAt: '2026-12-31T00:00:00-03:00',
    startsAt: '2026-12-01T00:00:00-03:00',
    endsAt: '2027-01-02T00:00:00-03:00',
    articleSlugs: ['bf-damie', 'bf-dolce'],
    ...overrides,
  };
}
const NATAL_WINDOW = { id: 'natal-2026', startsAt: '2026-12-01T00:00:00-03:00', dayAt: '2026-12-25T00:00:00-03:00', endsAt: '2026-12-26T00:00:00-03:00' };
const withLocale = (...localeEvents: unknown[]) => ({ events: [event(NATAL_WINDOW)], localeEvents });
const invalidLocale: Array<[string, unknown, RegExp]> = [
  ['localeEvents fora de lista', { events: [], localeEvents: {} }, /localeEvents precisa ser uma lista/],
  ['chave da data do PT na faixa', withLocale(localeEvent({ hub: 'fim-de-ano' })), /localeEvents\[0\]: chaves não permitidas \(hub\)/],
  ['faixa sem dayAt', withLocale({ ...localeEvent(), dayAt: undefined }), /localeEvents\[0\]: chaves faltando|dayAt/],
  ['tema da faixa', withLocale(localeEvent({ theme: 'branco' })), /localeEvents\[0\]\.theme/],
  ['dia fora da faixa', withLocale(localeEvent({ dayAt: '2027-01-02T00:00:00-03:00' })), /localeEvents\[0\]: dayAt fora da janela/],
  ['faixas sobrepostas', withLocale(localeEvent(), localeEvent({ id: 'outra-faixa' })), /janelas sobrepostas: (year-end-2026|outra-faixa)/],
  ['id da faixa igual ao de uma data', withLocale(localeEvent({ id: 'natal-2026' })), /id repetido: natal-2026/],
  ['guia da faixa fora da vitrine', withLocale(localeEvent({ articleSlugs: ['escondido'] })), /year-end-2026: artigo não encontrado .*\(escondido\)/],
];
for (const [name, value, message] of invalidLocale) {
  assert.throws(() => parseHomeEvents(value, reviews), message, name);
}
assert.equal(parseHomeEvents(withLocale(localeEvent()), reviews).length, 1, 'a faixa corre junto com o Natal do PT');
assert.equal(getOpenLocaleHomeEvent(withLocale(localeEvent()), reviews, at('2026-11-30T23:59:59-03:00')), null, 'faixa antes de abrir');
assert.equal(getOpenLocaleHomeEvent(withLocale(localeEvent()), reviews, at('2026-12-01T00:00:00-03:00'))?.id, 'year-end-2026');
assert.equal(getOpenLocaleHomeEvent(withLocale(localeEvent()), reviews, at('2027-01-01T23:59:59-03:00'))?.id, 'year-end-2026');
assert.equal(getOpenLocaleHomeEvent(withLocale(localeEvent()), reviews, at('2027-01-02T00:00:00-03:00')), null, 'faixa fecha às 00h de 02/01');
// A faixa não muda a home em português nem as páginas de data.
assert.equal(resolveActiveHomeEvent(withLocale(localeEvent()), reviews, at('2026-12-10T12:00:00-03:00'), stores)?.id, 'natal-2026');
assert.deepEqual(getEventHubPaths(withLocale(localeEvent()), reviews), ['/black-friday']);
assert.equal(parseHomeEvents({ events: [without('hub')] }, reviews)[0].hub, undefined, 'hub pode faltar');
assert.equal(parseHomeEvents(config, reviews).length, 2, 'Natal começa no instante em que a Black Friday acaba');
assert.throws(
  () => parseHomeEvents({ events: [event({ dayAt: '2026-12-01T00:00:00-03:00' })] }, reviews),
  /dayAt fora da janela/,
  'dayAt no instante de endsAt'
);
assert.equal(
  parseHomeEvents({ events: [event({ title: 'Black Friday ' })] }, reviews)[0].title,
  'Black Friday',
  'título aparado, e o titleOf conferido contra ele'
);

// Janela [startsAt, endsAt).
assert.equal(resolveActiveHomeEvent(config, reviews, at('2026-10-31T23:59:59-03:00'), stores), null, 'antes do esquenta');
assert.equal(resolveActiveHomeEvent(config, reviews, at('2026-11-01T00:00:00-03:00'), stores)?.id, 'black-friday-2026');
assert.equal(resolveActiveHomeEvent(config, reviews, at('2026-11-30T23:59:59-03:00'), stores)?.id, 'black-friday-2026');
assert.equal(resolveActiveHomeEvent(config, reviews, at('2026-12-01T00:00:00-03:00'), stores)?.id, 'natal-2026');
assert.equal(resolveActiveHomeEvent(config, reviews, at('2026-12-26T00:00:00-03:00'), stores), null, 'depois do Natal');
assert.equal(resolveActiveHomeEvent({ events: [] }, reviews, at('2026-11-10T12:00:00-03:00'), stores), null);

// Dia e contagem pelo calendário de São Paulo.
assert.equal(formatEventDay('2026-11-27T00:00:00-03:00'), 'Sexta, 27 de novembro');
assert.equal(formatEventDay('2026-11-27T00:00:00-03:00', true), 'Sexta, 27 de novembro de 2026');
assert.equal(formatEventDay('2026-11-11T00:00:00-03:00'), 'Quarta, 11 de novembro');
assert.equal(formatEventDay('2026-03-01T00:00:00-03:00'), 'Domingo, 1º de março');
const BF_DAY = '2026-11-27T00:00:00-03:00';
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-07T10:00:00-03:00')), 'faltam 20 dias');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-25T23:59:00-03:00')), 'faltam 2 dias');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-26T08:00:00-03:00')), 'é amanhã');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-26T23:30:00-03:00')), 'é amanhã', 'já é dia 27 em UTC, ainda 26 em São Paulo');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-27T00:00:00-03:00')), 'é hoje');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-27T23:59:59-03:00')), 'é hoje');
assert.equal(getCountdownLabel(BF_DAY, at('2026-11-28T00:00:00-03:00')), 'últimos dias');

// O dia da data (dateTime) sai do calendário de São Paulo, como o rótulo: dayAt em UTC não muda de dia.
assert.equal(formatIsoDay('2026-11-27T02:00:00Z'), '2026-11-26');
assert.equal(formatEventDay('2026-11-27T02:00:00Z'), 'Quinta, 26 de novembro');

// Home: até 4 cards, na ordem do arquivo, sem código; "Ver o código" só para loja ativa com código.
const active = resolveActiveHomeEvent(config, reviews, at('2026-11-07T10:00:00-03:00'), stores);
assert.ok(active);
assert.equal(active.title, 'Black Friday');
assert.equal(active.theme, 'noite');
assert.equal(active.countdownLabel, 'faltam 20 dias');
assert.deepEqual(active.hubLink, { href: '/black-friday', label: 'Ver tudo da Black Friday' });
assert.deepEqual(active.cards.map(({ slug }) => slug), ['bf-damie', 'bf-magalu', 'bf-sem-loja', 'bf-kopenhagen']);
const [damie, magalu, semLoja, kopenhagen] = active.cards;
assert.equal(damie.href, '/reviews/bf-damie');
assert.equal(damie.title, 'Título bf-damie');
assert.equal(damie.type, 'Guia de Black Friday');
assert.equal(damie.image, resolveMediaUrl('/images/reviews/teste/bf-damie.webp'));
assert.equal(damie.store, 'DAMIE');
// A capa segue o JSON do artigo (src/lib/cardImage.ts): imageFit explícito vale, e o imagePosition vem junto.
assert.equal(damie.imageFit, 'contain');
assert.equal(damie.imagePosition, undefined);
assert.equal(magalu.imageFit, 'cover');
assert.equal(magalu.imagePosition, 'top');
assert.equal(kopenhagen.imageFit, 'contain', 'foto de produto com nota e sem imageFit fica inteira');
assert.equal(kopenhagen.imagePosition, undefined);
assert.deepEqual(damie.codeLink, { href: '/#loja-damie', label: 'Ver o código da DAMIE' });
assert.deepEqual(magalu.codeLink, { href: '/#loja-magalu', label: 'Ver o código do Magalu' });
assert.equal(semLoja.image, undefined);
assert.equal(semLoja.store, undefined);
assert.equal(semLoja.codeLink, undefined);
assert.equal(kopenhagen.store, undefined, 'loja pausada não tem faixa');
assert.equal(kopenhagen.codeLink, undefined, 'loja pausada não tem aba na vitrine');
for (const card of active.cards) assert.ok(!('code' in card), 'card sem código');

// Loja ativa sem código (a SHEIN sem o código de indicação): o card traz a loja, mas não o "Ver o código".
const sheinSemCodigo = { ...store('shein'), referral: undefined } as Coupon;
const sheinConfig = { events: [event({ articleSlugs: ['bf-shein'] })] };
const sheinReviews = [...reviews, review(10, 'bf-shein', 'shein')];
const sheinEvent = resolveActiveHomeEvent(sheinConfig, sheinReviews, at('2026-11-07T10:00:00-03:00'), [sheinSemCodigo]);
assert.ok(sheinEvent);
assert.equal(sheinEvent.cards.length, 1);
assert.equal(sheinEvent.cards[0].store, 'SHEIN', 'a loja ativa aparece no card');
assert.equal(sheinEvent.cards[0].codeLink, undefined, 'sem código, sem "Ver o código"');

// Controle: com o código de indicação de volta, o mesmo card ganha o "Ver o código".
const sheinComCodigo = resolveActiveHomeEvent(sheinConfig, sheinReviews, at('2026-11-07T10:00:00-03:00'), [store('shein')]);
assert.deepEqual(sheinComCodigo?.cards[0].codeLink, { href: '/#loja-shein', label: 'Ver o código da SHEIN' });

// Loja com código e fora da vitrine da home (hideFromPortugueseHome): a home não tem a aba dela, e o "Ver o código"
// leva à página da loja em /cupons. As outras lojas da data seguem com a aba.
const hiddenStores = stores.map((item): Coupon => (item.slug === 'magalu' ? { ...item, hideFromPortugueseHome: true } : item));
const hiddenEvent = resolveActiveHomeEvent(config, reviews, at('2026-11-07T10:00:00-03:00'), hiddenStores);
assert.ok(hiddenEvent);
const [damieWithHidden, hiddenMagalu] = hiddenEvent.cards;
assert.equal(hiddenMagalu.href, '/reviews/bf-magalu');
assert.equal(hiddenMagalu.store, 'Magalu', 'a loja escondida segue no cartão');
assert.deepEqual(
  hiddenMagalu.codeLink,
  { href: '/cupons/magalu', label: 'Ver o código do Magalu' },
  'loja fora da vitrine: o "Ver o código" leva à página da loja'
);
assert.deepEqual(damieWithHidden.codeLink, damie.codeLink, 'as outras lojas seguem com a aba da vitrine');
const hiddenBandHtml = renderToStaticMarkup(createElement(HomeEvent, { event: hiddenEvent }));
assert.ok(hiddenBandHtml.includes('href="/cupons/magalu"') && !hiddenBandHtml.includes('href="/#loja-magalu"'));
assert.ok(hiddenBandHtml.includes('href="/#loja-damie"'));

// A faixa renderizada: o HTML que a home serve durante a campanha.
const bandHtml = renderToStaticMarkup(createElement(HomeEvent, { event: active }));
const bandText = bandHtml.replace(/<[^>]+>/g, ' ');
assert.match(bandHtml, /<h2 id="titulo-data-comercial"[^>]*>Black Friday<\/h2>/);
assert.ok(bandText.includes('faltam 20 dias'));
// O topo da faixa é só o título e a contagem: a descrição e o dia ficam na página da data.
assert.ok(!bandHtml.includes('<time') && !bandText.includes('O que vale acompanhar'), 'a faixa da home sem a descrição nem o dia');
assert.equal(bandHtml.match(/<p\b/g)?.length, 1, 'o único parágrafo da faixa é a contagem');
assert.equal(bandHtml.match(/href="\/reviews\//g)?.length, 4, 'um link por card');
assert.ok(bandHtml.includes('href="/#loja-damie"') && bandHtml.includes('href="/#loja-magalu"'));
assert.equal(bandHtml.match(/href="\/#loja-/g)?.length, 2, 'loja pausada e card sem loja ficam sem "Ver o código"');
assert.ok(bandText.includes('Ver o código da DAMIE') && bandText.includes('Ver o código do Magalu'));
assert.match(bandHtml, /href="\/black-friday"[^>]*>Ver tudo da Black Friday</);
assert.ok(!bandHtml.includes('<code') && !/cupom|copiar/i.test(bandText), 'a faixa não mostra código nem fala em cupom');
assert.equal(
  bandHtml.match(/focus-visible:outline-amarelo-cupom/g)?.length,
  active.cards.length + 1,
  'no tema noite, o link de cada card e o "Ver tudo" têm o anel amarelo'
);

// A capa do card: inteira sobre fundo branco no contain, cortada e com o recorte do imagePosition no cover.
const imageOf = (html: string, slug: string) => {
  const tag = Array.from(html.matchAll(/<img\b[^>]*>/g), ([image]) => image).find((candidate) => candidate.includes(slug));
  assert.ok(tag, `sem a foto de ${slug}`);
  return tag;
};
assert.match(imageOf(bandHtml, 'bf-damie'), /class="[^"]*\bbg-white object-contain p-3\b/, 'contain: inteira sobre fundo branco');
assert.doesNotMatch(imageOf(bandHtml, 'bf-damie'), /object-position/, 'o contain não leva recorte');
assert.match(imageOf(bandHtml, 'bf-magalu'), /class="[^"]*\bobject-cover\b/, 'sem imageFit nem nota, a capa cobre');
assert.match(imageOf(bandHtml, 'bf-magalu'), /style="[^"]*object-position:50% 10%/, 'o imagePosition recorta o cover');
assert.match(imageOf(bandHtml, 'bf-kopenhagen'), /class="[^"]*\bbg-white object-contain p-3\b/, 'nota sem imageFit: inteira');
assert.doesNotMatch(imageOf(bandHtml, 'bf-kopenhagen'), /object-position/, 'a nota sem imageFit não leva recorte');

// Os temas claros: a banda e a pílula do tema; o anel amarelo é só do fundo escuro, nos outros é marinho.
for (const themeName of ['laranja', 'amarelo'] as const) {
  const theme = EVENT_THEME_CLASSES[themeName];
  const themedHtml = renderToStaticMarkup(createElement(HomeEvent, { event: { ...active, theme: themeName } }));
  assert.ok(themedHtml.includes(theme.band), `${themeName}: banda do tema`);
  assert.ok(!theme.band.includes('text-white'), `${themeName}: nunca branco sobre laranja ou amarelo`);
  assert.ok(themedHtml.includes(theme.pill), `${themeName}: pílula do tema`);
  assert.ok(!themedHtml.includes('outline-amarelo-cupom'), `${themeName}: sem anel amarelo no fundo claro`);
  assert.equal(
    themedHtml.match(/focus-visible:outline-marinho/g)?.length,
    active.cards.length + 1 + 2,
    `${themeName}: anel marinho nos 4 cards, no "Ver tudo" e nos 2 "Ver o código"`
  );
}
assert.equal(new Set(Object.values(EVENT_THEME_CLASSES).map(({ band }) => band)).size, 3, 'cada tema tem a própria banda');

// Na página da data (fundo creme), o card usa o anel marinho.
const hubCardHtml = renderToStaticMarkup(createElement(EventCard, { card: damie, placement: 'event_hub' }));
assert.ok(hubCardHtml.includes('href="/reviews/bf-damie"') && hubCardHtml.includes('href="/#loja-damie"'));
assert.ok(!hubCardHtml.includes('outline-amarelo-cupom'), 'anel marinho no fundo claro');

const christmas = resolveActiveHomeEvent(config, reviews, at('2026-12-10T12:00:00-03:00'), stores);
assert.equal(christmas?.theme, 'laranja');
assert.equal(christmas?.countdownLabel, 'faltam 15 dias');
assert.deepEqual(christmas?.hubLink, { href: '/natal', label: 'Ver tudo do Natal' });
assert.equal(
  resolveActiveHomeEvent({ events: [without('hub')] }, reviews, at('2026-11-07T10:00:00-03:00'), stores)?.hubLink,
  undefined,
  'sem hub, sem "Ver tudo"'
);

// Página da data: a edição mais recente que já abriu, com todos os artigos.
const edition2025 = event({
  id: 'black-friday-2025',
  dayAt: '2025-11-28T00:00:00-03:00',
  startsAt: '2025-11-01T00:00:00-03:00',
  endsAt: '2025-12-02T00:00:00-03:00',
  description: 'Edição de 2025.',
  articleSlugs: ['bf-dolce'],
});
const hubConfig = { events: [edition2025, event(), natal] };

const before2026 = getEventHubPage(hubConfig, reviews, 'black-friday', at('2026-10-15T12:00:00-03:00'), stores);
assert.equal(before2026?.description, 'Edição de 2025.', 'antes da janela de 2026, a de 2025');
assert.equal(before2026?.dayLabel, 'Sexta, 28 de novembro de 2025');
assert.equal(before2026?.countdownLabel, undefined, 'edição encerrada não tem contagem');

const during = getEventHubPage(hubConfig, reviews, 'black-friday', at('2026-11-07T10:00:00-03:00'), stores);
assert.equal(during?.path, '/black-friday');
assert.equal(during?.title, 'Black Friday');
assert.equal(during?.titleOf, 'da Black Friday');
assert.equal(during?.theme, 'noite');
assert.equal(during?.metaTitle, 'Black Friday: guias das lojas parceiras - Em Casa com Cecília');
assert.equal(during?.dayDate, '2026-11-27');
assert.equal(during?.countdownLabel, 'faltam 20 dias');
assert.deepEqual(
  during?.cards.map(({ slug }) => slug),
  ['bf-damie', 'bf-magalu', 'bf-sem-loja', 'bf-kopenhagen', 'bf-dolce'],
  'a página mostra todos os artigos'
);

// A capa de compartilhamento é a do artigo mais novo pela ordem do site (data e depois id), não a do
// primeiro card. Com as datas iguais do fixture, ganha o id maior, que é o último card.
const coverOf = (slug: string) => ({ url: absoluteMediaUrl(`/images/reviews/teste/${slug}.webp`), alt: `Título ${slug}` });
const socialImageOf = (list: ReviewFixture[], overrides: Record<string, unknown> = {}) =>
  getEventHubPage({ events: [event(overrides)] }, list, 'black-friday', at('2026-11-07T10:00:00-03:00'), stores)?.socialImage;
const newestOn = (slug: string, publishedAtISO: string) =>
  reviews.map((item) => (item.slug === slug ? { ...item, publishedAt: publishedAtISO, publishedAtISO } : item));
assert.deepEqual(during?.socialImage, coverOf('bf-dolce'), 'datas iguais: o id maior, e não o primeiro card');
assert.deepEqual(
  socialImageOf(newestOn('bf-magalu', '2026-10-25')),
  coverOf('bf-magalu'),
  'o mais novo por data, mesmo no 2º card e com id menor que o do último'
);
assert.deepEqual(
  socialImageOf(newestOn('bf-sem-loja', '2026-10-30')),
  coverOf('bf-dolce'),
  'o mais novo sem capa não conta: vale o mais novo que tem capa'
);
assert.deepEqual(socialImageOf(reviews, { articleSlugs: ['bf-sem-loja'] }), SITE_SOCIAL_IMAGE, 'sem capa em nenhum card, o logo do site');

// A página renderizada: o EventHubView recebe a edição pronta, sem ler o JSON nem a data de hoje.
assert.ok(during);
const hubHtml = renderToStaticMarkup(createElement(EventHubView, { page: during }));
const hubText = hubHtml.replace(/<[^>]+>/g, ' ');
assert.match(hubHtml, /<h1[^>]*>Black Friday<\/h1>/);
assert.match(hubHtml, /<time datetime="2026-11-27">Sexta, 27 de novembro de 2026<\/time>/i);
assert.ok(hubText.includes('faltam 20 dias'));
assert.ok(hubHtml.includes(EVENT_THEME_CLASSES.noite.pill), 'a contagem vai na pílula do tema');
assert.match(hubHtml, /<h2 id="titulo-guias-da-data" class="sr-only">Guias da Black Friday<\/h2>/);
assert.equal(hubHtml.match(/<li\b/g)?.length, 5, 'um item por card');
assert.match(imageOf(hubHtml, 'bf-damie'), /class="[^"]*\bbg-white object-contain p-3\b/, 'a página da data usa a mesma regra da capa');
assert.match(imageOf(hubHtml, 'bf-magalu'), /style="[^"]*object-position:50% 10%/, 'a página da data recorta pelo imagePosition');
// Na página entram os 5 artigos: além da DAMIE e do Magalu, o da Dolce Gusto (a loja ativa com código no 5º card).
for (const slug of ['damie', 'magalu', 'dolce-gusto']) assert.ok(hubHtml.includes(`href="/#loja-${slug}"`), `"Ver o código" de ${slug}`);
assert.equal(hubHtml.match(/href="\/#loja-/g)?.length, 3, 'loja pausada e card sem loja ficam sem "Ver o código"');
assert.match(hubHtml, /href="\/reviews"[^>]*>Ver todos os guias e análises/);
assert.ok(hubHtml.match(/<section[^>]*>/)?.[0].includes(EVENT_THEME_CLASSES.noite.band), 'a banda do tema noite abre a página');
assert.ok(!hubHtml.includes('<code') && !/cupom|copiar/i.test(hubText), 'a página não mostra código nem fala em cupom');

assert.ok(before2026);
const closedHtml = renderToStaticMarkup(createElement(EventHubView, { page: before2026 }));
assert.ok(closedHtml.includes('Sexta, 28 de novembro de 2025'));
assert.ok(!/faltam/.test(closedHtml) && !closedHtml.includes(EVENT_THEME_CLASSES.noite.pill), 'edição encerrada sem pílula de contagem');

const afterCampaign = getEventHubPage(hubConfig, reviews, 'black-friday', at('2027-03-01T12:00:00-03:00'), stores);
assert.equal(afterCampaign?.dayLabel, 'Sexta, 27 de novembro de 2026', 'fora da campanha, a última edição');
assert.equal(afterCampaign?.countdownLabel, undefined);

const upcoming = getEventHubPage({ events: [event()] }, reviews, 'black-friday', at('2026-10-15T12:00:00-03:00'), stores);
assert.equal(upcoming?.countdownLabel, 'faltam 43 dias', 'antes da primeira edição abrir, a próxima');
assert.equal(getEventHubPage(hubConfig, reviews, 'dia-das-maes', at('2026-11-07T10:00:00-03:00'), stores), null);

assert.deepEqual(getEventHubPaths(hubConfig, reviews), ['/black-friday', '/natal']);
assert.deepEqual(getEventHubPaths({ events: [without('hub')] }, reviews), []);

// Cada data do arquivo tem a sua rota, e toda rota de data declara o próprio hub.
const appDir = resolve(process.cwd(), 'src', 'app', '(pt)');
const hubRoutes = readdirSync(appDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(resolve(appDir, entry.name, 'page.tsx')))
  .filter((entry) => readFileSync(resolve(appDir, entry.name, 'page.tsx'), 'utf8').includes('<EventHubPage'))
  .map((entry) => entry.name);
assert.ok(hubRoutes.includes('black-friday'), 'a rota /black-friday existe');
for (const name of hubRoutes) {
  const source = readFileSync(resolve(appDir, name, 'page.tsx'), 'utf8');
  assert.ok(source.includes(`const HUB = '${name}';`), `/${name} declara o hub dela`);
  assert.ok(source.includes('<EventHubPage hub={HUB} />'), `/${name} passa o próprio hub à página`);
  assert.ok(source.includes('getEventHubMetadata(HUB)'), `/${name} usa o próprio hub nos metadados`);
  assert.ok(source.includes('export const revalidate = 300;'), `/${name} se renova a cada 5 minutos`);
}
const realHubPaths = getEventHubPaths(realConfig, publishedReviews);
for (const path of realHubPaths) {
  assert.ok(hubRoutes.includes(path.slice(1)), `${path} precisa de src/app/(pt)${path}/page.tsx`);
}

// O sitemap traz a página de cada data com edição, e nenhuma rota de data sem edição.
const sitemapPaths = new Set(sitemap().map(({ url }) => new URL(url).pathname));
for (const name of hubRoutes) {
  assert.equal(sitemapPaths.has(`/${name}`), realHubPaths.includes(`/${name}`), `/${name} no sitemap só com edição`);
}

// As bolinhas da reta final são next/image de hosts do CDN.
const imageConfig: ImageConfigComplete = { ...imageConfigDefault, remotePatterns: IMAGE_REMOTE_PATTERNS as RemotePattern[] };
const renderWithImages = (element: ReturnType<typeof createElement>) =>
  renderToStaticMarkup(createElement(ImageConfigContext.Provider, { value: imageConfig }, element));

// Reta final (boost): até boost.endsAt, todos os guias em cards compactos; depois, os 4 cards de sempre.
const finalReviews = [...reviews, review(11, 'bf-damie-poltrona', 'damie')];
const BOOST_LABELS = { 'bf-damie': 'Guia geral', 'bf-damie-poltrona': 'Poltrona do papai', 'bf-sem-loja': 'Presentes', 'bf-kopenhagen': 'Chocolates' };
const boosted = (boost: Record<string, unknown> = {}) =>
  event({
    articleSlugs: ['bf-damie', 'bf-magalu', 'bf-sem-loja', 'bf-kopenhagen', 'bf-dolce', 'bf-damie-poltrona'],
    boost: { endsAt: '2026-11-29T00:00:00-03:00', labels: BOOST_LABELS, ...boost },
  });
const invalidBoost: Array<[string, unknown, RegExp]> = [
  ['boost não é objeto', event({ boost: [] }), /boost: objeto inválido/],
  ['chave a mais no boost', boosted({ endAt: 'x' }), /boost: chaves não permitidas \(endAt\)/],
  ['boost sem fuso', boosted({ endsAt: '2026-11-29T00:00:00' }), /boost\.endsAt: data ISO 8601 com fuso explícito/],
  ['boost depois da data', boosted({ endsAt: '2026-12-02T00:00:00-03:00' }), /boost\.endsAt fora da janela da data/],
  ['boost antes da data', boosted({ endsAt: '2026-10-31T00:00:00-03:00' }), /boost\.endsAt fora da janela da data/],
  ['rótulo de artigo fora da lista', boosted({ labels: { 'natal-damie': 'Natal' } }), /natal-damie não está em articleSlugs/],
  ['rótulo vazio', boosted({ labels: { ...BOOST_LABELS, 'bf-dolce': ' ' } }), /labels\.bf-dolce vazio/],
  ['rótulos nulos', boosted({ labels: null }), /boost\.labels inválido/],
];
for (const [name, value, message] of invalidBoost) {
  assert.throws(() => parseHomeEvents({ events: [value] }, finalReviews), message, name);
}
assert.equal(
  parseHomeEvents({ events: [boosted({ endsAt: '2026-12-01T00:00:00-03:00' })] }, finalReviews).length,
  1,
  'o boost pode ir até o fim da data'
);
for (const slug of ['bf-damie', 'bf-damie-poltrona', 'bf-sem-loja', 'bf-kopenhagen']) {
  const labels = Object.fromEntries(Object.entries(BOOST_LABELS).filter(([key]) => key !== slug));
  assert.throws(
    () => resolveActiveHomeEvent({ events: [boosted({ labels })] }, finalReviews, at('2026-11-20T12:00:00-03:00'), stores),
    new RegExp(`${slug} precisa de rótulo`),
    `${slug}: loja com dois guias, sem loja ou loja pausada pede rótulo`
  );
}

assert.throws(
  () =>
    resolveActiveHomeEvent(
      { events: [boosted({ labels: { ...BOOST_LABELS, 'bf-damie-poltrona': 'Guia geral' } })] },
      finalReviews,
      at('2026-11-20T12:00:00-03:00'),
      stores
    ),
  /bf-damie-poltrona repete a loja e o rótulo/,
  'dois guias da mesma loja com o mesmo rótulo'
);
assert.equal(
  resolveActiveHomeEvent(
    { events: [boosted({ labels: { ...BOOST_LABELS, 'bf-damie': '  Guia geral ' } })] },
    finalReviews,
    at('2026-11-20T12:00:00-03:00'),
    stores
  )?.guides?.[0].label,
  'Guia geral',
  'o rótulo sai sem os espaços das pontas'
);

const finalStretch = resolveActiveHomeEvent({ events: [boosted()] }, finalReviews, at('2026-11-20T12:00:00-03:00'), stores);
assert.ok(finalStretch?.guides, 'antes do boost.endsAt, a reta final');
assert.equal(finalStretch.titleOf, 'da Black Friday');
assert.deepEqual(
  finalStretch.guides.map(({ slug }) => slug),
  ['bf-damie', 'bf-damie-poltrona', 'bf-dolce', 'bf-magalu', 'bf-sem-loja', 'bf-kopenhagen'],
  'todos os guias, na ordem das bolinhas da vitrine: os da mesma loja juntos, na ordem do arquivo, e os sem loja ativa no fim'
);
assert.deepEqual(
  finalStretch.carousel,
  { tabSlugs: ['damie', 'dolce-gusto', 'magalu'], previousLabel: 'Ver guias anteriores', nextLabel: 'Ver próximos guias' },
  'o carrossel lê a aba aberta pelas lojas da vitrine, na ordem das bolinhas'
);
assert.deepEqual(
  resolveActiveHomeEvent({ events: [boosted()] }, finalReviews, at('2026-11-20T12:00:00-03:00'), hiddenStores)?.guides?.map(
    ({ slug, tab }) => [slug, tab]
  ),
  [
    ['bf-damie', 'damie'],
    ['bf-damie-poltrona', 'damie'],
    ['bf-dolce', 'dolce-gusto'],
    ['bf-magalu', undefined],
    ['bf-sem-loja', undefined],
    ['bf-kopenhagen', undefined],
  ],
  'loja fora da vitrine: o guia vai para o fim e fica sem aba'
);
const guideOf = (slug: string) => finalStretch.guides?.find((guide) => guide.slug === slug);
const damieStore = stores.find(({ slug }) => slug === 'damie');
assert.ok(damieStore);
assert.deepEqual(guideOf('bf-damie'), {
  slug: 'bf-damie',
  href: '/reviews/bf-damie',
  title: 'Título bf-damie',
  name: 'DAMIE',
  mark: getStoreMark(damieStore),
  discount: damieStore.discount,
  label: 'Guia geral',
  cover: { image: resolveMediaUrl('/images/reviews/teste/bf-damie.webp'), imageFit: 'contain', imagePosition: undefined },
  tab: 'damie',
});
assert.equal(guideOf('bf-damie-poltrona')?.label, 'Poltrona do papai', 'o segundo guia da loja se distingue pelo rótulo');
for (const guide of finalStretch.guides) {
  const shop = stores.find(({ brand }) => brand === guide.name);
  if (shop) assert.equal(guide.discount, shop.discount, `${guide.slug}: o desconto da página da loja`);
}
assert.equal(guideOf('bf-magalu')?.label, undefined, 'loja com um guia só: sem rótulo');
assert.deepEqual(guideOf('bf-sem-loja'), {
  slug: 'bf-sem-loja',
  href: '/reviews/bf-sem-loja',
  title: 'Título bf-sem-loja',
  name: 'Presentes',
  cover: { image: undefined, imageFit: 'cover', imagePosition: undefined },
});
assert.equal(guideOf('bf-magalu')?.cover?.imagePosition, 'top', 'a capa segue a regra dos cartões');
assert.equal(guideOf('bf-kopenhagen')?.mark, undefined, 'loja pausada: a casa no lugar da bolinha');
assert.equal(guideOf('bf-kopenhagen')?.name, 'Chocolates');
assert.equal(
  resolveActiveHomeEvent({ events: [boosted()] }, finalReviews, at('2026-11-28T23:59:59-03:00'), stores)?.guides?.length,
  6,
  'o último segundo ainda é reta final'
);
const afterBoost = resolveActiveHomeEvent({ events: [boosted()] }, finalReviews, at('2026-11-29T00:00:00-03:00'), stores);
assert.equal(afterBoost?.guides, undefined, 'no boost.endsAt, a home volta aos cards de sempre');
assert.equal(afterBoost?.cards.length, 4);

// O HTML da reta final na home em português: o carrossel, com um link por guia, a capa, o rótulo da loja e o título;
// sem código. No servidor, só a loja que a vitrine abre (a primeira bolinha) sai marcada.
const finalHtml = renderWithImages(createElement(HomeEvent, { event: finalStretch }));
const finalText = finalHtml.replace(/<[^>]+>/g, ' ');
assert.equal(finalHtml.match(/href="\/reviews\//g)?.length, 6, 'um link por guia');
assert.ok(!finalHtml.includes('href="/#loja-'), 'sem "Ver o código" nos cards compactos');
assert.ok(!finalHtml.includes('revela'), 'sem a revelação na rolagem nos cards compactos');
assert.ok(!/<h3/.test(finalHtml), 'sem título dentro dos cards');
assert.equal(finalHtml.match(/<li data-tab="damie"/g)?.length, 2, 'os guias da loja levam a aba dela');
assert.equal(finalHtml.match(/<li class=/g)?.length, 2, 'guia sem loja ativa: sem aba');
assert.equal(finalHtml.match(/shadow-\[0_0_0_4px_var\(--color-amarelo-cupom\)\]/g)?.length, 2, 'a loja que a vitrine abre sai marcada');
assert.ok(finalText.includes(`DAMIE · Guia geral · ${damieStore.discount}`), 'o rótulo: loja, guia e desconto');
assert.ok(finalText.includes('Título bf-damie-poltrona'), 'o título do artigo no card');
assert.equal(finalHtml.match(/<img /g)?.length, 5, 'a capa de cada guia que tem capa');
assert.equal(finalHtml.match(/<p\b/g)?.length, 1, 'na reta final, o único parágrafo da faixa é a contagem: sem descrição nem aviso de temporada');
assert.ok(!finalHtml.includes('<code') && !/cupom|copiar/i.test(finalText), 'a reta final não mostra código nem fala em cupom');
// As setas só entram no navegador, quando há o que rolar; nenhum guia fica escondido.
assert.ok(!finalHtml.includes('<button') && !finalHtml.includes('/guias:hidden'), 'sem botão no HTML do servidor');
assert.ok(!finalHtml.includes('guias-data-comercial'), 'sem a grade compacta');
assert.match(finalHtml, /href="\/black-friday"[^>]*>Ver todos os 6 guias</);
assert.ok(!/loading="eager"/.test(finalHtml), 'as capas carregam sob demanda');

// Sem o carrossel (as homes dos outros idiomas montam os guias sem ele): a grade compacta de sempre.
const gridHtml = renderWithImages(createElement(HomeEvent, { event: { ...finalStretch, carousel: undefined } }));
assert.match(gridHtml, /<ul id="guias-data-comercial"/);
assert.equal(gridHtml.match(/<span class="sr-only">, guia da Black Friday<\/span>/g)?.length, 6, 'o trecho para leitor de tela');
assert.ok(!gridHtml.includes('bf-damie.webp'), 'a grade compacta não mostra capa');

// O arquivo de verdade: na reta final, os guias na ordem das bolinhas, as lojas fora da vitrine no fim e todo rótulo que falta.
const realFinal = resolveActiveHomeEvent(realConfig, publishedReviews, at('2026-11-25T12:00:00-03:00'), getActiveCoupons());
assert.ok(realFinal?.guides, 'a Black Friday de 2026 está na reta final em 25/11');
assert.ok(realFinal.carousel, 'a home em português mostra a reta final no carrossel');
const realTabs = getHomeStoreTabs(publishedReviews).map(({ slug }) => slug);
assert.deepEqual(realFinal.carousel.tabSlugs, realTabs, 'as lojas do carrossel são as bolinhas da vitrine, na mesma ordem');
const guideTabs = realFinal.guides.map(({ tab }) => (tab ? realTabs.indexOf(tab) : realTabs.length));
assert.ok(
  guideTabs.every((rank, index) => rank >= 0 && (index === 0 || rank >= guideTabs[index - 1])),
  'os guias seguem a ordem das bolinhas'
);
assert.deepEqual(
  realFinal.guides.filter(({ tab }) => !tab).map(({ name }) => name).sort(),
  ['Lejour', 'Magalu'],
  'sem bolinha na vitrine, só as lojas fora dela'
);
const guideKeys = realFinal.guides.map(({ name, label }) => `${name}|${label ?? ''}`);
assert.equal(new Set(guideKeys).size, guideKeys.length, 'nenhum card repete loja e rótulo');
const realHtml = renderWithImages(createElement(HomeEvent, { event: realFinal }));
assert.equal(realHtml.match(/href="\/reviews\//g)?.length, realFinal.guides.length, 'um link por guia, todos no HTML');
assert.ok(realHtml.includes(`>Ver todos os ${realFinal.guides.length} guias<`));
// Guia de Black Friday publicado em PT e fora da lista: só um aviso, para lembrar de pô-lo na home. O brinde da Skelt
// saiu de propósito (a promoção acabou).
const OUT_OF_HOME = new Set(['brindes-skelt-black-friday-cupom']);
const listed = new Set(realFinal.guides.map(({ slug }) => slug));
const mentionsBlackFriday = (text: string) => /black ?friday/i.test(text.replace(/-/g, ' '));
const unlisted = getListedPortugueseReviews(publishedReviews)
  .filter((item) => item.type === 'Guia de Black Friday' || mentionsBlackFriday(item.slug) || mentionsBlackFriday(item.title))
  .map(({ slug }) => slug)
  .filter((slug) => !listed.has(slug) && !OUT_OF_HOME.has(slug));
if (unlisted.length > 0) {
  console.warn(`⚠️  Guias de Black Friday fora de content/home-events.json (articleSlugs): ${unlisted.join(', ')}`);
}
// Em 01/12 a Black Friday sai da home e entra o Natal; em 26/12, o Réveillon, até 01/01. Sem boost, os dois mostram os
// 4 primeiros guias com capa, sem a reta final, e o "Ver tudo" leva à página da data.
const realAt = (iso: string) => resolveActiveHomeEvent(realConfig, publishedReviews, at(iso), getActiveCoupons());
for (const [iso, id, hub] of [
  ['2026-12-01T00:00:00-03:00', 'natal-2026', '/natal'],
  ['2026-12-25T23:59:59-03:00', 'natal-2026', '/natal'],
  ['2026-12-26T00:00:00-03:00', 'reveillon-2027', '/reveillon'],
  ['2027-01-01T23:59:59-03:00', 'reveillon-2027', '/reveillon'],
] as const) {
  const active = realAt(iso);
  assert.equal(active?.id, id, `${iso.slice(0, 10)}: ${id} na home`);
  assert.equal(active.cards.length, 4, `${id}: 4 guias com capa na home`);
  assert.equal(active.guides, undefined, `${id}: sem reta final`);
  assert.equal(active.hubLink?.href, hub, `${id}: "Ver tudo" leva a ${hub}`);
}
assert.equal(realAt('2027-01-02T00:00:00-03:00'), null, 'em 02/01 o Réveillon sai da home');
assert.deepEqual(realHubPaths, ['/black-friday', '/natal', '/reveillon'], 'as três páginas de data no sitemap');

console.log(
  `✅ homeEvents: validação (${invalid.length + invalidLocale.length + invalidBoost.length} casos), janela, contagem, home (dados e HTML), faixa dos idiomas, reta final, página da data e a capa dela, rotas e sitemap passaram.`
);

