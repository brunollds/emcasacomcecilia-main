import type { Locale } from '@/lib/i18n/locales';

const BRAND_SUFFIX = ' - Em Casa com Cecília';
const SHORT_TITLE_MAX = 42;

// O sufixo da marca só cabe ao lado de um título curto em alfabeto latino. Em coreano, japonês, chinês e
// árabe, um título de 22 a 28 caracteres já ocupa quase toda a largura do resultado do Google, e o sufixo
// (22 caracteres latinos) empurrava o <title> para além do corte.
const LATIN_SCRIPT_LOCALES: ReadonlySet<Locale> = new Set(['pt', 'en', 'es', 'fr', 'de', 'it']);

export function getReviewDocumentTitle(seoTitle: string, locale: Locale): string {
  return seoTitle.length <= SHORT_TITLE_MAX && LATIN_SCRIPT_LOCALES.has(locale)
    ? `${seoTitle}${BRAND_SUFFIX}`
    : seoTitle;
}
