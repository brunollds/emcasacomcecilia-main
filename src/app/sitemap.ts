import type { MetadataRoute } from 'next';
import homeEventsConfig from '@/../content/home-events.json';
import { recipes, publishedReviews } from '@/lib/data';
import { getReviewCanonicalPathname } from '@/lib/content/review-i18n';
import { getActiveCoupons, getCouponBySlug, getCouponPageUpdatedAt } from '@/lib/couponsData';
import { getCouponHubEntries, getCouponHubUpdatedAt, getCouponHubPath } from '@/lib/couponHub';
import { TRANSLATED_LOCALES, getCouponStorePath, getTranslatedCouponRoutes } from '@/lib/couponTranslations';
import { getStoreArticlePageSlugs, getStoreArticlesPage, getStoreArticlesPath } from '@/lib/homeStores';
import { getEventHubPage, getEventHubPaths } from '@/lib/homeEvents';
import { getFaqPath } from '@/lib/faqPage';
import { LOCALE_HOME_LOCALES, getLocaleHomePath } from '@/lib/localeHome';
import { OTHERS_SHELF_PATH, getOthersShelfContent } from '@/lib/reviewsHub';
import { YESSTYLE_LOCALES } from '@/lib/i18n/clusters/yesstyle';
import { REVIEW_HUB_LOCALES, getReviewHubPath } from '@/lib/review-hubs';
import { getLatestYesStyleVerifiedAtISO } from '@/lib/yesstyleCoupons';
import { isoDurationToSeconds, videoPages } from '@/lib/video-pages';
import { resolveMediaUrl } from '@/lib/resolve-media.mjs';
import { isListedInPortuguese } from '@/lib/reviewVisibility.mjs';

const BASE_URL = 'https://emcasacomcecilia.com';

// A data mais nova dos artigos de uma página: a da atualização, ou a da publicação (AAAA-MM-DD).
function newestDate(articles: readonly { updatedAt?: string; publishedAtISO?: string }[]) {
  return articles
    .map((article) => article.updatedAt ?? article.publishedAtISO)
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1);
}

function maxIsoDate(...dates: (string | undefined)[]) {
  return dates.filter((date): date is string => Boolean(date)).sort().at(-1);
}

function newestTimestampDate(dates: readonly (string | undefined)[]) {
  return dates
    .filter((date): date is string => Boolean(date) && Number.isFinite(Date.parse(date)))
    .sort((a, b) => Date.parse(a) - Date.parse(b))
    .at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const ptListedReviews = publishedReviews.filter((review) => isListedInPortuguese(review));
  const latestPtReviewDate = newestDate(ptListedReviews);
  const latestPtCouponDate = maxIsoDate(...getActiveCoupons().map((coupon) => getCouponPageUpdatedAt(coupon.lastVerified)));
  const latestVideoDate = newestTimestampDate(videoPages.map((video) => video.uploadDate));

  // Só as rotas com fonte real de data levam lastModified (nunca inventar data em receitas ou páginas institucionais).
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, priority: 1.0, changeFrequency: 'daily', lastModified: maxIsoDate(latestPtReviewDate, latestPtCouponDate) },
    { url: `${BASE_URL}/receitas`, priority: 0.9, changeFrequency: 'daily' },
    { url: `${BASE_URL}/reviews`, priority: 0.8, changeFrequency: 'weekly', lastModified: latestPtReviewDate },
    { url: `${BASE_URL}/videos`, priority: 0.8, changeFrequency: 'weekly', lastModified: latestVideoDate },
    { url: `${BASE_URL}/cupons`, priority: 0.8, changeFrequency: 'weekly', lastModified: latestPtCouponDate },
    { url: `${BASE_URL}/sobre`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/contato`, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/faqs`, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/privacidade`, priority: 0.3, changeFrequency: 'yearly' },
  ];
  const recipeRoutes: MetadataRoute.Sitemap = recipes.map((recipe) => ({
    url: `${BASE_URL}/receitas/${recipe.slug}`,
    priority: recipe.isPopular ? 0.8 : 0.6,
    changeFrequency: 'monthly' as const,
  }));

  const reviewRoutes: MetadataRoute.Sitemap = publishedReviews
    .filter((review) => !review.hideFromListings)
    .map((review) => ({
      url: `${BASE_URL}${getReviewCanonicalPathname(review)}`,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
      lastModified: review.updatedAt ?? review.publishedAtISO,
    }));

  // Todos os artigos de cada loja (/reviews/loja/{slug}), só em português.
  const storeArticleRoutes: MetadataRoute.Sitemap = getStoreArticlePageSlugs(publishedReviews).map((slug) => ({
    url: `${BASE_URL}${getStoreArticlesPath(slug)}`,
    priority: 0.6,
    changeFrequency: 'weekly' as const,
    lastModified: newestDate(getStoreArticlesPage(publishedReviews, slug)?.articles ?? []),
  }));

  // Os artigos fora das lojas ativas (/reviews/outros), quando passam de 2.
  const othersContent = getOthersShelfContent(publishedReviews);
  const othersSlugs = new Set(othersContent?.articles.map((article) => article.slug));
  const othersRoutes: MetadataRoute.Sitemap = othersContent
    ? [
        {
          url: `${BASE_URL}${OTHERS_SHELF_PATH}`,
          priority: 0.6,
          changeFrequency: 'weekly' as const,
          lastModified: newestDate(publishedReviews.filter((review) => othersSlugs.has(review.slug))),
        },
      ]
    : [];

  // Página fixa de cada data comercial com edição em content/home-events.json (fora do menu), com a
  // data do artigo mais novo da edição que a página mostra.
  const eventHubRoutes: MetadataRoute.Sitemap = getEventHubPaths(homeEventsConfig, publishedReviews).map((path) => {
    const page = getEventHubPage(homeEventsConfig, publishedReviews, path.slice(1), new Date());
    const slugs = new Set(page?.cards.map((card) => card.slug));
    return {
      url: `${BASE_URL}${path}`,
      priority: 0.7,
      changeFrequency: 'weekly' as const,
      lastModified: newestDate(publishedReviews.filter((review) => slugs.has(review.slug))),
    };
  });

  const couponRoutes: MetadataRoute.Sitemap = getActiveCoupons().map((coupon) => ({
    url: `${BASE_URL}/cupons/${coupon.slug}`,
    priority: 0.75,
    changeFrequency: 'weekly' as const,
    lastModified: getCouponPageUpdatedAt(coupon.lastVerified),
  }));

  // A versão em PT de cada loja já está em couponRoutes.
  const translatedCouponRoutes: MetadataRoute.Sitemap = getTranslatedCouponRoutes().map(({ locale, slug }) => {
    const coupon = getCouponBySlug(slug);
    return {
      url: `${BASE_URL}${getCouponStorePath(slug, locale)}`,
      priority: 0.75,
      changeFrequency: 'weekly',
      lastModified: coupon && getCouponPageUpdatedAt(coupon.lastVerified),
    };
  });

  // O hub de cada idioma (/<locale>/coupons), com as lojas traduzidas e a YesStyle.
  const couponHubRoutes: MetadataRoute.Sitemap = TRANSLATED_LOCALES.map((locale) => ({
    url: `${BASE_URL}${getCouponHubPath(locale)}`,
    priority: 0.75,
    changeFrequency: 'weekly' as const,
    lastModified: getCouponHubUpdatedAt(getCouponHubEntries(locale)),
  }));

  // A página de perguntas de cada idioma (/<locale>/faq); a de português é /faqs, em staticRoutes.
  const faqRoutes: MetadataRoute.Sitemap = TRANSLATED_LOCALES.map((locale) => ({
    url: `${BASE_URL}${getFaqPath(locale)}`,
    priority: 0.5,
    changeFrequency: 'monthly' as const,
  }));

  const videoRoutes: MetadataRoute.Sitemap = videoPages.map((video) => ({
    url: video.canonicalUrl,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
    lastModified: video.uploadDate,
    videos: [
      {
        title: video.title,
        thumbnail_loc: new URL(resolveMediaUrl(video.thumbnailUrl), BASE_URL).toString(),
        description: video.description,
        ...(video.kind === 'youtube'
          ? { player_loc: video.embedUrl }
          : { content_loc: new URL(resolveMediaUrl(video.contentUrl), BASE_URL).toString() }),
        ...(isoDurationToSeconds(video.duration)
          ? { duration: isoDurationToSeconds(video.duration) }
          : {}),
        publication_date: video.uploadDate,
        family_friendly: 'yes' as const,
        uploader: {
          info: `${BASE_URL}/sobre`,
          content: 'Em Casa com Cecília',
        },
      },
    ],
  }));

  // [P1 Centralizado]: Data da verificação mais recente para os 8 hubs internacionais YesStyle
  const latestYesStyleDate = getCouponPageUpdatedAt(getLatestYesStyleVerifiedAtISO());

  // B2: Adicionar os 8 hubs internacionais YesStyle ao sitemap com lastModified = latestYesStyleDate
  const internationalYesStyleHubs: MetadataRoute.Sitemap = Object.values(YESSTYLE_LOCALES)
    .filter((config) => config.locale !== 'pt')
    .map((config) => ({
      url: `${BASE_URL}${config.hubPath}`,
      priority: 0.75,
      changeFrequency: 'weekly' as const,
      lastModified: latestYesStyleDate,
    }));

  const internationalReviewHubs: MetadataRoute.Sitemap = REVIEW_HUB_LOCALES.map((locale) => ({
    url: `${BASE_URL}${getReviewHubPath(locale)}`,
    priority: 0.7,
    changeFrequency: 'weekly' as const,
    lastModified: newestDate(publishedReviews.filter((review) => !review.hideFromListings && review.locale === locale)),
  }));

  // A home de cada idioma (/en, /ja…); a de português é a raiz, em staticRoutes.
  const localeHomes: MetadataRoute.Sitemap = LOCALE_HOME_LOCALES.map((locale) => ({
    url: `${BASE_URL}${getLocaleHomePath(locale)}`,
    priority: 0.8,
    changeFrequency: 'weekly' as const,
    lastModified: maxIsoDate(
      newestDate(publishedReviews.filter((review) => !review.hideFromListings && review.locale === locale)),
      getCouponHubUpdatedAt(getCouponHubEntries(locale))
    ),
  }));

  return [
    ...staticRoutes,
    ...localeHomes,
    ...recipeRoutes,
    ...reviewRoutes,
    ...storeArticleRoutes,
    ...othersRoutes,
    ...eventHubRoutes,
    ...videoRoutes,
    ...couponRoutes,
    ...translatedCouponRoutes,
    ...couponHubRoutes,
    ...faqRoutes,
    ...internationalYesStyleHubs,
    ...internationalReviewHubs,
  ];
}
