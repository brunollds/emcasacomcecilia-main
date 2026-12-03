import { resolveReviewLocale } from '../src/lib/content/review-i18n';
import { GOOGLE_TITLE_MAX_PX, UNKNOWN_CHAR_PX, measureGoogleTitle } from '../src/lib/googleTitleWidth';
import { LOCALES } from '../src/lib/i18n/locales';
import { getReviewSeoTitle } from '../src/lib/reviewDocumentTitle';

// Catraca da largura do título de busca, no validate:content. Vale para artigo publicado em alfabeto latino (a mesma
// condição do nome do site no <title>) e mede o título sozinho, sem o nome: com a regra do nome, o <title> final passa
// de 600 px exatamente quando o título sozinho passa. Os artigos que já passavam disso em 02/12/2026 ficam em
// scripts/review-title-width-baseline.json, com o título registrado, e a lista só encolhe. Guarda o texto, e não a
// largura: uma mudança na tabela de larguras não mexe nas entradas, e o título que não mudou continua passando.

export interface TitleWidthReview {
  id: number;
  slug: string;
  title: string;
  seoTitle?: string;
  locale?: string;
  draft?: boolean;
}

export type TitleWidthBaseline = Record<string, string>;

export interface TitleWidthProblem {
  /** O id do artigo, ou -1 para erro da própria lista. */
  id: number;
  slug: string;
  message: string;
}

const BASELINE_FILE = 'scripts/review-title-width-baseline.json';
const MEASURE = 'meça com npm run title:width -- "<título>"';

function isChecked(review: TitleWidthReview): boolean {
  return !review.draft && LOCALES[resolveReviewLocale(review.locale)].script === 'latin';
}

function widthOf(title: string): { px: number; unknownNote: string } {
  const { px, unknown } = measureGoogleTitle(title);
  const unknownNote = unknown.length
    ? `; fora da tabela, contados como ${UNKNOWN_CHAR_PX} px cada: ${unknown.join(' ')}`
    : '';
  return { px, unknownNote };
}

/** Os pendentes do dia: todo artigo publicado, em alfabeto latino, com o título de busca acima de 600 px. */
export function getTitleWidthPending(reviews: readonly TitleWidthReview[]): TitleWidthBaseline {
  const pending: TitleWidthBaseline = {};
  for (const review of [...reviews].sort((a, b) => a.slug.localeCompare(b.slug))) {
    if (!isChecked(review)) continue;
    const title = getReviewSeoTitle(review);
    if (measureGoogleTitle(title).px > GOOGLE_TITLE_MAX_PX) pending[review.slug] = title;
  }
  return pending;
}

export function getTitleWidthProblems(
  reviews: readonly TitleWidthReview[],
  baseline: TitleWidthBaseline
): TitleWidthProblem[] {
  const problems: TitleWidthProblem[] = [];
  const checked = new Set<string>();
  for (const review of reviews) {
    if (!isChecked(review)) continue;
    checked.add(review.slug);
    const title = getReviewSeoTitle(review);
    const { px, unknownNote } = widthOf(title);
    const registered = baseline[review.slug];
    const report = (message: string) => problems.push({ id: review.id, slug: review.slug, message });

    if (registered === undefined) {
      if (px > GOOGLE_TITLE_MAX_PX) {
        report(
          `título de busca com ${px} px no Google, máximo ${GOOGLE_TITLE_MAX_PX} (mire 590; ${MEASURE})${unknownNote}: "${title}"`
        );
      }
    } else if (px <= GOOGLE_TITLE_MAX_PX) {
      report(`o título agora cabe (${px} px): tire a entrada de ${BASELINE_FILE}`);
    } else if (title !== registered) {
      report(
        `título editado com ${px} px, máximo ${GOOGLE_TITLE_MAX_PX}: título que muda tem de caber (mire 590; ${MEASURE})${unknownNote}. ` +
          `Na lista de pendentes: "${registered}"; agora: "${title}"`
      );
    }
  }
  for (const slug of Object.keys(baseline)) {
    if (!checked.has(slug)) {
      problems.push({
        id: -1,
        slug,
        message: `${BASELINE_FILE} cita um artigo que não está publicado em alfabeto latino (não existe, é rascunho ou é de outra escrita): tire a entrada`,
      });
    }
  }
  return problems;
}
