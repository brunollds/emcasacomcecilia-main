import {
  GOOGLE_TITLE_MAX_PX,
  GOOGLE_TITLE_TARGET_PX,
  UNKNOWN_CHAR_PX,
  measureGoogleTitle,
} from '@/lib/googleTitleWidth';
import { getReviewDocumentTitle } from '@/lib/reviewDocumentTitle';

// O medidor de quem escreve o seoTitle (ou o title, quando não há seoTitle) de um artigo em pt, en, es, fr, de
// ou it: npm run title:width -- "Título 1" "Título 2". Mede o título sozinho, diz se o nome do site entra no
// <title> e se o build aceita.

const titles = process.argv.slice(2);
if (titles.length === 0) {
  console.error('Uso: npm run title:width -- "<título>" ["<título>" …]');
  process.exit(1);
}

for (const title of titles) {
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
