import { getReviewCanonicalPathname } from '@/lib/content/review-i18n';
import type { Coupon } from '@/lib/couponsData';
import { publishedReviews, type Review } from '@/lib/data';
import { getStoreArticlesPath, hasArticlesPage } from '@/lib/homeStores';
import type { Locale } from '@/lib/i18n/locales';
import { isValidReviewPublishedAtISO } from '@/lib/reviewDiscovery';
import { getSingleStoreSlug, reviewHasStore } from '@/lib/reviewStores';
import { compareReviewsNewestFirst, isListedInLocale, isListedInPortuguese } from '@/lib/reviewVisibility.mjs';

// Server-only: resolve a seção "Leia antes de comprar" (#leia-antes) das páginas /cupons/<loja> e /<locale>/coupons/<loja>.
// Preserva o relatedContent curado manualmente quando existe; sem ele, busca até 6 artigos publicados da loja no idioma da
// página (artigos exclusivos da loja antes dos comparativos de várias lojas, do mais novo para o mais antigo). Em PT, quando
// a loja tem subpágina (/reviews/loja/<marca>, a partir de 3 artigos), devolve também o endereço e o total para o "Ver todos".
// O item curado sem `title` ganha o H1 atual do artigo em português da `url`, como os relacionados dos artigos
// (resolveRelatedArticleLinks): assim o link acompanha quando o título do artigo muda.

export const MAX_AUTO_STORE_RELATED = 6;

type CuratedStoreRelatedItem = NonNullable<Coupon['relatedContent']>[number];

// O que a página recebe: o título sempre resolvido.
export type StoreRelatedItem = Omit<CuratedStoreRelatedItem, 'title'> & { title: string };

const PORTUGUESE_REVIEW_URL = /^\/reviews\/([a-z0-9-]+)$/;

function resolveCuratedItem(
  item: CuratedStoreRelatedItem,
  storeSlug: string,
  reviews: readonly Review[]
): StoreRelatedItem {
  if (item.title) return { ...item, title: item.title };
  const slug = PORTUGUESE_REVIEW_URL.exec(item.url)?.[1];
  const review = slug
    ? reviews.find(
        (candidate) => candidate.slug === slug && !candidate.draft && (!candidate.locale || candidate.locale === 'pt')
      )
    : undefined;
  // As páginas de loja saem no build (dynamicParams = false): o erro para o build, e o link sem título nunca vai ao ar.
  if (!review) {
    throw new Error(
      `relatedContent de "${storeSlug}": ${item.url} não é /reviews/<slug> de um artigo publicado em português. ` +
        'Corrija a url ou escreva o title do item em src/lib/couponsData.ts.'
    );
  }
  return { ...item, title: review.title };
}

export type ResolvedStoreRelatedContent = {
  items: StoreRelatedItem[];
  articleCount: number;
  articlesHref?: string;
};

export function resolveStoreRelatedContent(
  coupon: Pick<Coupon, 'slug' | 'relatedContent'>,
  locale: Locale,
  reviews: readonly Review[] = publishedReviews
): ResolvedStoreRelatedContent {
  const storeReviews = reviews
    .filter((review) => {
      if (!reviewHasStore(review, coupon.slug)) return false;
      if (!isValidReviewPublishedAtISO(review.publishedAtISO)) return false;
      return locale === 'pt' ? isListedInPortuguese(review) : isListedInLocale(review, locale);
    })
    .sort((left, right) => {
      const leftDedicated = getSingleStoreSlug(left) === coupon.slug ? 0 : 1;
      const rightDedicated = getSingleStoreSlug(right) === coupon.slug ? 0 : 1;
      return leftDedicated - rightDedicated || compareReviewsNewestFirst(left, right);
    });

  const manual = coupon.relatedContent;
  const items: StoreRelatedItem[] =
    manual && manual.length > 0
      ? manual.map((item) => resolveCuratedItem(item, coupon.slug, reviews))
      : storeReviews.slice(0, MAX_AUTO_STORE_RELATED).map((review) => ({
          title: review.title,
          url: getReviewCanonicalPathname(review),
          type: 'review' as const,
          publishedAt: review.publishedAtISO!,
        }));

  const articleCount = storeReviews.length;
  const articlesHref =
    locale === 'pt' && hasArticlesPage(articleCount) ? getStoreArticlesPath(coupon.slug) : undefined;

  return {
    items,
    articleCount,
    ...(articlesHref && { articlesHref }),
  };
}
