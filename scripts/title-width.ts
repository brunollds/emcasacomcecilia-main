import {
  GOOGLE_TITLE_MAX_PX,
  GOOGLE_TITLE_TARGET_PX,
  UNKNOWN_CHAR_PX,
  measureGoogleTitle,
} from '@/lib/googleTitleWidth';
import { publishedReviews } from '@/lib/data';
import { getReviewDocumentTitle } from '@/lib/reviewDocumentTitle';
import { getTitleWidthPending } from './review-title-width';

// O medidor de quem escreve o seoTitle (ou o title, quando não há seoTitle) de um artigo em pt, en, es, fr, de
// ou it: npm run title:width -- "Título 1" "Título 2". Mede o título sozinho, diz se o nome do site entra no
// <title> e se o build aceita.
// Com --pendentes, imprime a lista de pendentes do dia (os artigos publicados acima de 600 px), no formato de
// scripts/review-title-width-baseline.json. Ela vale da main em que o comando roda (rode o build-index antes).

const args = process.argv.slice(2);
if (args[0] === '--pendentes') {
  console.log(JSON.stringify(getTitleWidthPending(publishedReviews), null, 2));
  process.exit(0);
}
if (args.length === 0) {
  console.error('Uso: npm run title:width -- "<título>" ["<título>" …]   ou   npm run title:width -- --pendentes');
  process.exit(1);
}

for (const title of args) {
  const { px, unknown } = measureGoogleTitle(title);
  const withBrand = getReviewDocumentTitle(title, 'pt') !== title;
  const verdict =
    px <= GOOGLE_TITLE_TARGET_PX
      ? 'cabe'
      : px <= GOOGLE_TITLE_MAX_PX
        ? `passa da régua de ${GOOGLE_TITLE_TARGET_PX} px; o build aceita`
        : `acima de ${GOOGLE_TITLE_MAX_PX} px; o build barra`;
  const brand = withBrand ? 'com o nome do site' : 'sem o nome do site';
  console.log(`${String(px).padStart(4)} px | ${verdict} | ${brand} | ${title}`);
  if (unknown.length) {
    console.log(`       fora da tabela, contados como ${UNKNOWN_CHAR_PX} px cada: ${unknown.join(' ')}`);
  }
}
