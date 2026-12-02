import assert from 'node:assert/strict';

import {
  GOOGLE_TITLE_MAX_PX,
  GOOGLE_TITLE_TARGET_PX,
  UNKNOWN_CHAR_PX,
  measureGoogleTitle,
} from '@/lib/googleTitleWidth';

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

console.log('test-title-width: ok');
