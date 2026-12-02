import assert from 'node:assert/strict';

import {
  GOOGLE_TITLE_MAX_PX,
  GOOGLE_TITLE_TARGET_PX,
  UNKNOWN_CHAR_PX,
  measureGoogleTitle,
} from '@/lib/googleTitleWidth';
import { getTitleWidthPending, getTitleWidthProblems, type TitleWidthReview } from './review-title-width';

// A medida do título no resultado do Google (src/lib/googleTitleWidth.ts), que decide o nome do site no
// <title> dos artigos.

assert.equal(GOOGLE_TITLE_TARGET_PX, 590);
assert.equal(GOOGLE_TITLE_MAX_PX, 600);

assert.deepEqual(measureGoogleTitle(' - Em Casa com Cecília'), { px: 227, unknown: [] }, 'o nome do site mede 227 px');
assert.equal(measureGoogleTitle('Salgadinho proteico: qual escolher').px, 342);
assert.equal(measureGoogleTitle('Calcinha Insider: qual modelo escolher?').px, 392);

// O espaço inseparável vale um espaço comum.
assert.equal(measureGoogleTitle('Cupom EMCASA').px, measureGoogleTitle('Cupom EMCASA').px, 'espaço inseparável');

// Letra e acento combinante valem a letra acentuada.
assert.deepEqual(measureGoogleTitle('Café'), measureGoogleTitle('Café'), 'acento combinante');

// Caractere fora da tabela conta 1 em e volta em `unknown`; o emoji de um ponto de código conta uma vez.
assert.deepEqual(measureGoogleTitle('\u{1F600}'), { px: UNKNOWN_CHAR_PX, unknown: ['\u{1F600}'] }, 'emoji');
assert.deepEqual(measureGoogleTitle('ğğ'), { px: 2 * UNKNOWN_CHAR_PX, unknown: ['ğ'] }, 'letra fora da tabela');

assert.deepEqual(measureGoogleTitle(''), { px: 0, unknown: [] });

// A catraca do validate:content (scripts/review-title-width.ts), com artigos de mentira.
{
  const WIDE = 'W'.repeat(30); // 623 px
  const WIDE_EDITED = 'W'.repeat(31); // 644 px
  const FITS = 'Salgadinho proteico: qual escolher'; // 342 px
  assert.ok(measureGoogleTitle(WIDE).px > GOOGLE_TITLE_MAX_PX && measureGoogleTitle(WIDE_EDITED).px > GOOGLE_TITLE_MAX_PX);

  let nextId = 1;
  const article = (slug: string, title: string, extra: Partial<TitleWidthReview> = {}): TitleWidthReview => ({
    id: nextId++,
    slug,
    title,
    ...extra,
  });
  const problemsOf = (reviews: TitleWidthReview[], baseline: Record<string, string>) =>
    getTitleWidthProblems(reviews, baseline).map(({ slug, message }) => `${slug}: ${message}`);

  // Fora da lista: até 600 px passa; acima, erro com a largura, o máximo e o comando.
  assert.deepEqual(problemsOf([article('cabe', FITS)], {}), []);
  const [wide] = problemsOf([article('largo', WIDE)], {});
  assert.match(wide, /^largo: título de busca com 623 px no Google, máximo 600 .*npm run title:width/);
  // O seoTitle é o que conta; sem ele, o title.
  assert.deepEqual(problemsOf([article('seo-curto', WIDE, { seoTitle: FITS })], {}), []);
  assert.equal(problemsOf([article('seo-largo', FITS, { seoTitle: WIDE })], {}).length, 1);
  // Caractere fora da tabela aparece na mensagem.
  assert.match(problemsOf([article('turco', `${'W'.repeat(28)}ğ`)], {})[0], /fora da tabela, contados como 22 px cada: ğ/);

  // Na lista: o título registrado acima de 600 passa; o que cabe pede para tirar a entrada; o editado tem de caber.
  assert.deepEqual(problemsOf([article('pendente', WIDE)], { pendente: WIDE }), []);
  assert.match(problemsOf([article('consertado', FITS)], { consertado: WIDE })[0], /o título agora cabe \(342 px\): tire a entrada/);
  assert.match(problemsOf([article('editado', WIDE_EDITED)], { editado: WIDE })[0], /título editado com 644 px/);

  // Entrada de artigo que não existe, que é rascunho ou que não é de alfabeto latino.
  for (const [slug, reviews] of [
    ['sumiu', []],
    ['rascunho', [article('rascunho', WIDE, { draft: true })]],
    ['coreano', [article('coreano', WIDE, { locale: 'ko' })]],
  ] as const) {
    const problems = getTitleWidthProblems(reviews, { [slug]: WIDE });
    assert.equal(problems.length, 1, `${slug}: entrada que não vale`);
    assert.equal(problems[0].id, -1);
    assert.match(problems[0].message, /tire a entrada/);
  }
  // Rascunho e escrita não latina ficam fora da regra.
  assert.deepEqual(problemsOf([article('r', WIDE, { draft: true }), article('k', WIDE, { locale: 'ja' })], {}), []);

  // A lista do dia sai da mesma regra.
  assert.deepEqual(
    getTitleWidthPending([article('b', WIDE), article('a', WIDE_EDITED), article('c', FITS), article('d', WIDE, { locale: 'ar' })]),
    { a: WIDE_EDITED, b: WIDE }
  );
}

console.log('test-title-width: ok');
