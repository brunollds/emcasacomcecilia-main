import { GOOGLE_TITLE_TARGET_PX, measureGoogleTitle } from '@/lib/googleTitleWidth';
import { LOCALES, type Locale } from '@/lib/i18n/locales';

const BRAND_SUFFIX = ' - Em Casa com Cecília';

// O nome do site entra no <title> só quando o título com ele cabe em 590 px no resultado do Google
// (googleTitleWidth.ts). Até 02/12/2026 a regra era "até 42 caracteres", e 37 dos 44 títulos que levavam o
// nome passavam de 590 px por causa dele: o Google mostrava o título inteiro e tirava o nome.
// Em coreano, japonês, chinês e árabe o nome nunca entra: um título de 22 a 28 caracteres já ocupa quase
// toda a largura do resultado, e a tabela de larguras só tem letras latinas. A escrita vem de LOCALES.

// O título de busca do artigo, sem o nome do site: o seoTitle, ou o H1 quando não há seoTitle. É o que a página
// usa e o que a catraca de largura do validate:content mede (scripts/review-title-width.ts).
export function getReviewSeoTitle(review: { seoTitle?: string; title: string }): string {
  return review.seoTitle || review.title;
}

export function getReviewDocumentTitle(seoTitle: string, locale: Locale): string {
  if (LOCALES[locale].script !== 'latin') return seoTitle;
  const withBrand = `${seoTitle}${BRAND_SUFFIX}`;
  return measureGoogleTitle(withBrand).px <= GOOGLE_TITLE_TARGET_PX ? withBrand : seoTitle;
}
