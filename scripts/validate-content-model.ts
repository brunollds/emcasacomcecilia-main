// Validação da compatibilidade do modelo canônico com toda a base atual.
// Executa normalizeRecipe() e normalizeReview() em todos os registros de
// src/lib/data.ts e reporta inconsistências.

import { publishedReviews, recipes, reviews } from '@/lib/data';
import {
  isListedInPortuguese,
  isReviewCategory,
  isValidReviewPublishedAtISO,
} from '@/lib/reviewDiscovery';
import { resolveRelatedArticleLinks } from '@/lib/review-template-props';
import { isIso8601DateTime } from '@/lib/video-schema';
import {
  formatQuantity,
  getReviewCanonicalPathname,
  inferReviewKind,
  resolveReviewLocale,
  isValidTranslationKey,
  detectDuplicateReviewPathnames,
  groupReviewsByTranslationKey,
  detectDuplicateTranslationLocalePairs,
  normalizeRecipe,
  normalizeReview,
  resolveTotalMinutes,
  structuredIngredientToText,
  type ComparisonTableFilter,
  type ContentSectionChecklist,
  type ContentSectionMetrics,
  type ContentSectionSimulator,
  type ContentSectionStyling,
  type ReviewKind,
} from '@/lib/content';
import { COUPONS } from '@/lib/couponsData';
import { isFaqHeading, parseFaqBullet } from '@/lib/faq';
import {
  BODY_DATES_REASONS,
  checkReviewProse,
  checkSnippet,
  findDates,
  getProseProblems,
  getSnippetProblems,
  isBodyDatesReason,
  isSnippetChecked,
  isSnippetProblem,
  MAX_DESCRIPTION_LENGTH,
  SNIPPET_EXCEPTION_SLUGS,
  type ProseBaselineEntry,
} from './review-prose-checks';
import proseBaselineJson from './review-prose-baseline.json';
import snippetBaselineJson from './review-snippet-baseline.json';
import { getTitleWidthProblems } from './review-title-width';
import titleWidthBaselineJson from './review-title-width-baseline.json';
import { findDuplicateKeys } from './json-duplicate-keys';
import { affiliateProblems, staleCodeWarnings, storeFieldProblems } from './multi-store-checks';
import { getRequiredStylingProblems } from './styling-required';
import stylingRequiredJson from './styling-required.json';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

interface ValidationError {
  type: 'recipe' | 'review';
  id: number;
  slug: string;
  message: string;
}

interface ValidationWarning {
  type: 'recipe' | 'review' | 'autoria';
  id: number;
  slug: string;
  message: string;
}

const errors: ValidationError[] = [];
const warnings: ValidationWarning[] = [];
const recipeIds = new Set<number>();
const recipeSlugs = new Set<string>();
const reviewIds = new Set<number>();

function reportError(error: ValidationError): void {
  errors.push(error);
}

function reportWarning(warning: ValidationWarning): void {
  warnings.push(warning);
}

// Itálico de markdown (*texto*), aberto depois de espaço, parêntese ou aspas. Não pega o **negrito** nem o
// asterisco colado na palavra das citações de loja ("NESPRESSO®* ORIGINAL", "Garantia Vitalícia *confira").
const MARKDOWN_ITALIC = /(^|[\s("“])\*(?![\s*])[^*]*[^\s*]\*(?![*\p{L}\p{N}])/u;
// Os campos do card de estilo escritos como texto, como o rascunho do Job 2 os traz.
const STYLING_AS_TEXT = /^(piece|howTo|occasion|pairsWith|variants):/;

// O card de estilo (ArticleStyling): o modelo, de 1 a 3 peças, cada uma com algum dos três campos, de 1 a 4 itens
// no "combina com", links https e amostras de cor em hex. O markdown cru o plainTextBody já barra.
function getStylingProblems(styling: ContentSectionStyling): string[] {
  const problems: string[] = [];
  const isHttps = (url: string) => /^https:\/\/[^\s]+$/.test(url);
  if (styling.layout !== undefined && styling.layout !== 'tabs' && styling.layout !== 'tags') {
    problems.push(`layout "${styling.layout}" (use "tabs" ou "tags")`);
  }
  const items = Array.isArray(styling.items) ? styling.items : [];
  if (items.length < 1 || items.length > 3) problems.push(`${items.length} peças (de 1 a 3)`);
  const pieces = new Set<string>();
  for (const item of items) {
    const name = item.piece?.trim();
    if (!name) problems.push('peça sem nome (piece)');
    else if (pieces.has(name)) problems.push(`peça repetida: ${name}`);
    else pieces.add(name);
    if (item.url && !isHttps(item.url)) problems.push(`${name}: link da peça sem https`);
    const pairs = item.pairsWith ?? [];
    if (!item.howTo?.trim() && !item.occasion?.trim() && pairs.length === 0 && !item.variants?.length) {
      problems.push(`${name}: sem como usar, ocasião nem combina com`);
    }
    if (pairs.length > 4) problems.push(`${name}: ${pairs.length} itens no combina com (até 4)`);
    for (const pair of pairs) {
      if (!pair.label?.trim()) problems.push(`${name}: item do combina com sem label`);
      if (pair.url && !isHttps(pair.url)) problems.push(`${name}: link de ${pair.label} sem https`);
      if (pair.note && !pair.url) problems.push(`${name}: nota em ${pair.label}, que não é da loja (sem url)`);
    }
    for (const variant of item.variants ?? []) {
      if (!variant.color?.trim() || !variant.pairsWith?.length) problems.push(`${name}: variação sem cor ou sem combina com`);
      if (variant.swatch && !/^#[0-9a-f]{6}$/i.test(variant.swatch)) problems.push(`${name}: amostra "${variant.swatch}" fora de #rrggbb`);
    }
  }
  return problems;
}

// O quadro "Leve se / Passe se" (ArticleDecision): só fora do review de produto, que tem os prós e contras; de 1 a 3
// frases em cada lista, sem markdown (a página mostra o texto cru) e sem preço.
function getDecisionProblems(decision: unknown, kind: ReviewKind): string[] {
  if (kind === 'produto') return ['no review de produto (use pros e cons)'];
  const lists = (decision ?? {}) as Record<string, unknown>;
  const extra = Object.keys(lists).filter((key) => key !== 'takeIf' && key !== 'skipIf');
  const problems = extra.length > 0 ? [`campo fora do formato: ${extra.join(', ')} (use takeIf e skipIf)`] : [];
  for (const key of ['takeIf', 'skipIf'] as const) {
    const items = lists[key];
    if (!Array.isArray(items) || items.length < 1 || items.length > 3) {
      problems.push(`${key} com ${Array.isArray(items) ? items.length : 0} itens (de 1 a 3)`);
      continue;
    }
    for (const item of items) {
      if (typeof item !== 'string' || !item.trim()) problems.push(`${key}: item vazio`);
      else if (/\]\(|\*\*/.test(item)) problems.push(`${key}: markdown em "${item}"`);
      else if (item.includes('R$')) problems.push(`${key}: preço em "${item}"`);
    }
  }
  return problems;
}

{
  const report = (message: string) => reportError({ type: 'review', id: -1, slug: '__decision__', message });
  const ok = { takeIf: ['Viaja só com bagagem de mão.'], skipIf: ['Despacha mala grande.'] };
  const expectProblems = (decision: unknown, kind: ReviewKind, expected: number, label: string) => {
    const problems = getDecisionProblems(decision, kind);
    if (problems.length !== expected) report(`${label}: ${problems.length} problemas (${problems.join('; ')}), esperado ${expected}`);
  };
  expectProblems(ok, 'guia', 0, 'quadro certo');
  expectProblems(ok, 'produto', 1, 'review de produto');
  expectProblems({ takeIf: [], skipIf: ['a', 'b', 'c', 'd'] }, 'guia', 2, 'listas vazia e longa');
  expectProblems({ ...ok, skipIf: ['Custa R$ 299,90.'] }, 'guia', 1, 'preço');
  expectProblems({ ...ok, takeIf: ['Leia o [guia](/reviews/x).'] }, 'guia', 1, 'markdown');
  expectProblems({ leveSe: ['a'], ...ok }, 'guia', 1, 'campo fora do formato');
}

// Os 4 blocos interativos do caderno (metrics, comparisonTable.filters, checklist, simulator).
function getMetricsProblems(metrics: ContentSectionMetrics): string[] {
  const problems: string[] = [];
  const items = Array.isArray(metrics?.items) ? metrics.items : [];
  if (items.length < 2 || items.length > 6) problems.push(`${items.length} indicadores (de 2 a 6)`);
  const labels = new Set<string>();
  for (const item of items) {
    const label = item?.label?.trim();
    const value = item?.value?.trim();
    if (!label) problems.push('indicador sem label');
    else if (labels.has(label)) problems.push(`indicador repetido: ${label}`);
    else labels.add(label);
    if (!value) problems.push(`${label || 'indicador'}: sem value`);
    for (const raw of [item?.label, item?.value, item?.unit, item?.note]) {
      if (raw && /\]\(|\*\*/.test(raw)) problems.push(`${label || 'indicador'}: markdown cru em "${raw}"`);
    }
  }
  if (metrics?.summary !== undefined) {
    if (!metrics.summary.text?.trim()) problems.push('summary sem texto');
    if (metrics.summary.badge !== undefined && (!metrics.summary.badge.trim() || /\]\(|\*\*/.test(metrics.summary.badge))) {
      problems.push('summary.badge vazio ou com markdown');
    }
  }
  return problems;
}

function getComparisonTableFilterProblems(filters: ComparisonTableFilter[], rowCount: number): string[] {
  const problems: string[] = [];
  if (!Array.isArray(filters) || filters.length < 2 || filters.length > 6) {
    return [`${Array.isArray(filters) ? filters.length : 0} filtros (de 2 a 6)`];
  }
  const labels = new Set<string>();
  for (const filter of filters) {
    const label = filter?.label?.trim();
    if (!label) problems.push('filtro sem label');
    else if (labels.has(label)) problems.push(`filtro repetido: ${label}`);
    else labels.add(label);
    if (label && /\]\(|\*\*/.test(label)) problems.push(`filtro "${label}" com markdown`);
    if (!Array.isArray(filter?.rows) || filter.rows.length === 0) {
      problems.push(`filtro "${label || '?'}" sem linhas`);
      continue;
    }
    const seen = new Set<number>();
    for (const idx of filter.rows) {
      if (!Number.isInteger(idx) || idx < 0 || idx >= rowCount) {
        problems.push(`filtro "${label}": índice de linha inválido (${idx}, tabela tem ${rowCount} linhas)`);
      } else if (seen.has(idx)) {
        problems.push(`filtro "${label}": linha ${idx} repetida`);
      } else {
        seen.add(idx);
      }
    }
  }
  return problems;
}

function getChecklistProblems(checklist: ContentSectionChecklist): string[] {
  const problems: string[] = [];
  if (checklist?.title !== undefined && (!checklist.title.trim() || /\]\(|\*\*/.test(checklist.title))) {
    problems.push('checklist.title vazio ou com markdown');
  }
  const items = Array.isArray(checklist?.items) ? checklist.items : [];
  if (items.length < 2 || items.length > 8) problems.push(`${items.length} itens no checklist (de 2 a 8)`);
  for (const item of items) {
    if (typeof item !== 'string' || !item.trim()) problems.push('item vazio no checklist');
  }
  return problems;
}

function getSimulatorProblems(simulator: ContentSectionSimulator): string[] {
  const problems: string[] = [];
  if (simulator?.title !== undefined && (!simulator.title.trim() || /\]\(|\*\*/.test(simulator.title))) {
    problems.push('simulator.title vazio ou com markdown');
  }
  const scenarios = Array.isArray(simulator?.scenarios) ? simulator.scenarios : [];
  if (scenarios.length < 2 || scenarios.length > 4) problems.push(`${scenarios.length} cenários no simulador (de 2 a 4)`);
  const labels = new Set<string>();
  for (const sc of scenarios) {
    const label = sc?.label?.trim();
    if (!label) problems.push('cenário sem label');
    else if (labels.has(label)) problems.push(`cenário repetido: ${label}`);
    else labels.add(label);
    if (label && /\]\(|\*\*/.test(label)) problems.push(`cenário "${label}" com markdown no label`);
    if (!sc?.totalValue?.trim()) problems.push(`cenário "${label || '?'}": sem totalValue`);
    if (sc?.totalLabel !== undefined && (!sc.totalLabel.trim() || /\]\(|\*\*/.test(sc.totalLabel))) {
      problems.push(`cenário "${label || '?'}": totalLabel vazio ou com markdown`);
    }
    const lines = Array.isArray(sc?.lines) ? sc.lines : [];
    if (lines.length < 1 || lines.length > 6) problems.push(`cenário "${label || '?'}": ${lines.length} linhas (de 1 a 6)`);
    const lineLabels = new Set<string>();
    for (const line of lines) {
      const lineLabel = line?.label?.trim();
      if (!lineLabel || !line?.value?.trim()) problems.push(`cenário "${label || '?'}": linha sem label ou value`);
      else if (lineLabels.has(lineLabel)) problems.push(`cenário "${label || '?'}": linha repetida: ${lineLabel}`);
      else lineLabels.add(lineLabel);
      if (line?.value && /\]\(|\*\*/.test(line.value)) problems.push(`cenário "${label || '?'}": markdown em value "${line.value}"`);
    }
  }
  return problems;
}

{
  const report = (message: string) => reportError({ type: 'review', id: -1, slug: '__notebook_blocks__', message });
  if (getMetricsProblems({ items: [{ label: 'Nota', value: '8,4', unit: '/10' }, { label: 'Solução', value: '89%' }], summary: { badge: 'Ótima', text: '120 avaliações.' } }).length !== 0) {
    report('metrics válido acusado como inválido');
  }
  if (getMetricsProblems({ items: [{ label: 'Só um', value: '10' }] }).length === 0) {
    report('metrics com 1 item passou');
  }
  if (getComparisonTableFilterProblems([{ label: 'Sem açúcar', rows: [0, 2] }, { label: 'Com whey', rows: [1] }], 3).length !== 0) {
    report('comparisonTable.filters válido acusado como inválido');
  }
  if (getComparisonTableFilterProblems([{ label: 'Fora', rows: [3] }, { label: 'Ok', rows: [0] }], 3).length === 0) {
    report('comparisonTable.filters com índice fora da tabela passou');
  }
  if (getChecklistProblems({ items: ['Abra o site.', 'Cole o código **MAUAD**.'] }).length !== 0) {
    report('checklist válido acusado como inválido');
  }
  if (getChecklistProblems({ items: ['Só um item'] }).length === 0) {
    report('checklist com 1 item passou');
  }
  if (
    getSimulatorProblems({
      scenarios: [
        { label: 'No Pix', lines: [{ label: 'Produto', value: 'R$ 100,00' }], totalValue: 'R$ 81,00' },
        { label: 'No cartão', lines: [{ label: 'Produto', value: 'R$ 100,00' }], totalValue: 'R$ 90,00' },
      ],
    }).length !== 0
  ) {
    report('simulator válido acusado como inválido');
  }
  if (getSimulatorProblems({ scenarios: [{ label: 'Único', lines: [{ label: 'Item', value: 'R$ 10' }], totalValue: 'R$ 10' }] }).length === 0) {
    report('simulator com 1 cenário passou');
  }
  if (
    getSimulatorProblems({
      scenarios: [
        { label: 'No Pix', lines: [{ label: 'Produto', value: 'R$ 100' }, { label: 'Produto', value: '-R$ 10' }], totalValue: 'R$ 90' },
        { label: 'No cartão', lines: [{ label: 'Produto', value: 'R$ 100' }], totalValue: 'R$ 100' },
      ],
    }).length === 0
  ) {
    report('simulator com linha repetida no mesmo cenário passou');
  }
}

// Os relacionados da sidebar e da gaveta do celular saem do resolveRelatedArticleLinks, com o título atual do artigo de
// destino, então o item é só { "slug" }: o title guardado no JSON ficava velho quando o destino mudava de título. Slug
// solto, sem objeto, vira um link para /reviews/undefined, só com a seta, e slug que não é artigo publicado no idioma do
// artigo dá 404 ou leva a outro idioma. Até 11/2026 os 4 artigos da Belive traziam só os slugs, e o do sofá DAMIE, dois
// slugs que não existem.
type RelatedArticleSource = { slug: string; locale?: string; relatedArticles?: unknown };
type RelatedArticleTarget = { slug: string; locale?: string; title: string };

function getRelatedItemProblem(item: unknown): string | undefined {
  if (typeof item !== 'object' || item === null || Array.isArray(item)) return 'fora do formato { "slug" }';
  const { slug, ...rest } = item as Record<string, unknown>;
  if (typeof slug !== 'string' || slug.trim() === '') return 'sem slug';
  const extra = Object.keys(rest);
  if (extra.includes('title')) return 'com title: tire o campo, a caixa mostra o título atual do artigo de destino';
  if (extra.length > 0) return `com campo fora do formato { "slug" }: ${extra.join(', ')}`;
  return undefined;
}

function getRelatedArticleProblems(review: RelatedArticleSource, corpus: RelatedArticleTarget[]): string[] {
  const related = review.relatedArticles;
  if (related === undefined) return [];
  if (!Array.isArray(related)) return ['relatedArticles não é uma lista'];
  const locale = resolveReviewLocale(review.locale);
  const sameLocalePaths = new Set(
    corpus.filter((item) => resolveReviewLocale(item.locale) === locale).map((item) => getReviewCanonicalPathname(item))
  );
  const problems: string[] = [];
  related.forEach((item, index) => {
    const problem = getRelatedItemProblem(item);
    if (problem) {
      problems.push(`item ${index + 1} de relatedArticles ${problem}: ${JSON.stringify(item)}`);
      return;
    }
    const { slug } = item as { slug: string };
    try {
      const [{ href }] = resolveRelatedArticleLinks({ slug: review.slug, locale: review.locale, relatedArticles: [{ slug }] }, corpus);
      if (!sameLocalePaths.has(href)) {
        problems.push(`relatedArticles com "${slug}", que leva a ${href}: não é artigo publicado em ${locale}`);
      }
    } catch (error) {
      problems.push(error instanceof Error ? error.message : String(error));
    }
  });
  return problems;
}

{
  const report = (message: string) => reportError({ type: 'review', id: -1, slug: '__related_articles__', message });
  const corpus: RelatedArticleTarget[] = [
    { slug: 'guia', title: 'Guia' },
    { slug: 'guide', locale: 'en', title: 'Guide' },
    { slug: 'shared', locale: 'en', title: 'Shared' },
    { slug: 'shared', locale: 'es', title: 'Compartido' },
    { slug: 'ambiguous', locale: 'es', title: 'Ambiguo' },
    { slug: 'ambiguous', locale: 'fr', title: 'Ambigu' },
  ];
  const expectProblems = (review: RelatedArticleSource, expected: number, label: string) => {
    const problems = getRelatedArticleProblems(review, corpus);
    if (problems.length !== expected) report(`${label}: ${problems.length} problemas (${problems.join('; ')}), esperado ${expected}`);
  };
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: 'guia' }] }, 0, 'item certo');
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: 'guia', title: 'Guia' }] }, 1, 'com title');
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: 'guia', category: 'cupons-como-usar' }] }, 1, 'com outro campo');
  expectProblems({ slug: 'origem', relatedArticles: ['guia'] }, 1, 'só o slug, sem objeto');
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: ' ' }] }, 1, 'slug vazio');
  expectProblems({ slug: 'origem', relatedArticles: { slug: 'guia' } }, 1, 'objeto em vez de lista');
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: 'nao-existe' }] }, 1, 'slug que não existe');
  expectProblems({ slug: 'origem', relatedArticles: [{ slug: 'guide' }] }, 1, 'artigo só em outro idioma');
  expectProblems({ slug: 'origin', locale: 'en', relatedArticles: [{ slug: 'shared' }] }, 0, 'slug em dois idiomas, um deles o do artigo');
  expectProblems({ slug: 'ursprung', locale: 'de', relatedArticles: [{ slug: 'ambiguous' }] }, 1, 'slug ambíguo');
}

// Chave repetida no mesmo objeto: o JSON.parse guarda só a última, e a primeira nunca vai ao ar.
{
  const fixtures: Array<[string, string[]]> = [
    ['{"a":1,"b":{"c":[1,{"d":"x"}]}}', []],
    ['{"a":1,"a":2}', ['a']],
    ['{"contentSections":[{"heading":"h"},{"paragraphs":["x"],"paragraphs":["y"]}]}', ['contentSections[1].paragraphs']],
    ['{"a":{"k":"\\"}","k":1},"b":{"k":2}}', ['a.k']],
  ];
  for (const [text, expected] of fixtures) {
    const found = findDuplicateKeys(text);
    if (found.join('|') !== expected.join('|')) {
      reportError({ type: 'review', id: -1, slug: '__duplicate_keys__', message: `${text}: ${found.join(', ') || 'nada'}, esperado ${expected.join(', ') || 'nada'}` });
    }
  }

  for (const [dir, type] of [['content/reviews', 'review'], ['content/receitas', 'recipe']] as const) {
    for (const file of readdirSync(dir).filter((name) => name.endsWith('.json'))) {
      const text = readFileSync(join(dir, file), 'utf8').replace(/^\uFEFF/, '');
      for (const path of findDuplicateKeys(text)) {
        reportError({ type, id: -1, slug: file.replace(/\.json$/, ''), message: `chave repetida no JSON: ${path} (só a última vai ao ar)` });
      }
    }
  }
}

if (
  formatQuantity(1.5) !== '1½' ||
  formatQuantity(1 / 3) !== '⅓' ||
  formatQuantity(1 / 16) !== '1/16'
) {
  reportError({
    type: 'recipe',
    id: -1,
    slug: '__serializers__',
    message: 'formatQuantity não preserva frações suportadas',
  });
}

const recipeWithPassiveTime = recipes.find(
  (recipe) => recipe.slug === 'pao-naan-indiano-caseiro'
);

if (
  !recipeWithPassiveTime ||
  resolveTotalMinutes(recipeWithPassiveTime) !== 85
) {
  reportError({
    type: 'recipe',
    id: -1,
    slug: '__serializers__',
    message: 'resolveTotalMinutes descartou tempo passivo da receita',
  });
}

if (
  structuredIngredientToText({
    qty: 0,
    unit: 'a gosto',
    name: 'sal',
  }) !== 'sal a gosto'
) {
  reportError({
    type: 'recipe',
    id: -1,
    slug: '__serializers__',
    message: 'ingrediente sem quantidade foi serializado incorretamente',
  });
}

// ---------------------------------------------------------------------------
// Validar receitas
// ---------------------------------------------------------------------------

for (const recipe of recipes) {
  if (!recipe.id || typeof recipe.id !== 'number') {
    reportError({ type: 'recipe', id: recipe.id ?? -1, slug: recipe.slug, message: 'id ausente ou não numérico' });
  }

  if (!recipe.slug) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'slug ausente' });
  }

  if (recipeIds.has(recipe.id)) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'id duplicado' });
  }
  recipeIds.add(recipe.id);

  if (recipeSlugs.has(recipe.slug)) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'slug duplicado' });
  }
  recipeSlugs.add(recipe.slug);

  if (!recipe.title) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'title ausente' });
  }

  if (!recipe.description) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'description ausente' });
  }

  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'ingredients ausente ou vazio' });
  } else {
    for (const section of recipe.ingredients) {
      if (!section.section || !Array.isArray(section.items)) {
        reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'ingredientSection malformado' });
      }
    }
  }

  if (!Array.isArray(recipe.instructions) || recipe.instructions.length === 0) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'instructions ausente ou vazio' });
  }

  if (recipe.subCategory && !Array.isArray(recipe.subCategory)) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'subCategory deve ser array' });
  }

  if (recipe.cuisine && !Array.isArray(recipe.cuisine)) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'cuisine deve ser array' });
  }

  if (
    recipe.rating &&
    (
      !Number.isFinite(recipe.rating.average) ||
      recipe.rating.average < 1 ||
      recipe.rating.average > 5 ||
      !Number.isInteger(recipe.rating.count) ||
      recipe.rating.count < 1
    )
  ) {
    reportError({
      type: 'recipe',
      id: recipe.id,
      slug: recipe.slug,
      message: 'rating deve ter average entre 1 e 5 e count inteiro positivo',
    });
  }

  if (
    recipe.videoUploadDate &&
    !isIso8601DateTime(recipe.videoUploadDate)
  ) {
    reportError({
      type: 'recipe',
      id: recipe.id,
      slug: recipe.slug,
      message: 'videoUploadDate precisa de data, hora e fuso (2026-07-23T12:00:00-03:00): só a data, o Google Vídeos acusa',
    });
  }

  // Warnings não bloqueantes
  if (!recipe.publishedAt) {
    reportWarning({
      type: 'recipe',
      id: recipe.id,
      slug: recipe.slug,
      message: 'receita sem publishedAt (impede datePublished no schema)',
    });
  }

  if (!recipe.imageAlt) {
    reportWarning({
      type: 'recipe',
      id: recipe.id,
      slug: recipe.slug,
      message: 'receita sem imageAlt (acessibilidade e SEO)',
    });
  }

  try {
    const viewModel = normalizeRecipe(recipe);
    if (!viewModel.displayInstructions || viewModel.displayInstructions.length === 0) {
      reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: 'normalizeRecipe não gerou displayInstructions' });
    }
    const expectedIngredientCount = recipe.ingredients.reduce(
      (count, section) => count + section.items.length,
      0
    );
    if (viewModel.schemaIngredients.length !== expectedIngredientCount) {
      reportError({
        type: 'recipe',
        id: recipe.id,
        slug: recipe.slug,
        message: 'normalizeRecipe perdeu ingredientes na serialização para schema',
      });
    }
    if (viewModel.schemaInstructions.length !== recipe.instructions.length) {
      reportError({
        type: 'recipe',
        id: recipe.id,
        slug: recipe.slug,
        message: 'normalizeRecipe perdeu passos na serialização para schema',
      });
    }
  } catch (err) {
    reportError({ type: 'recipe', id: recipe.id, slug: recipe.slug, message: `normalizeRecipe falhou: ${err instanceof Error ? err.message : String(err)}` });
  }
}

// ---------------------------------------------------------------------------
// Validar reviews
// ---------------------------------------------------------------------------

for (const review of reviews) {
  if (!review.id || typeof review.id !== 'number') {
    reportError({ type: 'review', id: review.id ?? -1, slug: review.slug, message: 'id ausente ou não numérico' });
  }

  if (!review.slug) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'slug ausente' });
  }

  if (reviewIds.has(review.id)) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'id duplicado' });
  }
  reviewIds.add(review.id);

  if (!review.title) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'title ausente' });
  }

  if (!review.description) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'description ausente' });
  }

  if (!review.type) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'type ausente' });
  }

  try {
    resolveReviewLocale(review.locale);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: `locale inválido: ${message}`,
    });
  }

  if (review.translationKey !== undefined && !isValidTranslationKey(review.translationKey)) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: `translationKey malformada: "${review.translationKey}"`,
    });
  }

  const listedInPortuguese = isListedInPortuguese(review);

  if (review.category !== undefined && !isReviewCategory(review.category)) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: `category inválida: "${review.category}"`,
    });
  }

  // O affiliate liga o artigo à loja (dock, sidebar, gaveta e vitrine da home). Até 10/2026, dois
  // artigos usavam "nestle-nutre" com a loja cadastrada como "nutren", e a gaveta perdia a oferta. As regras da
  // lista (artigo de várias lojas) ficam em multi-store-checks.ts.
  for (const message of [...affiliateProblems(review, COUPONS), ...storeFieldProblems(review)]) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message });
  }
  for (const message of staleCodeWarnings(review, COUPONS)) {
    reportWarning({ type: 'review', id: review.id, slug: review.slug, message });
  }

  if (listedInPortuguese && review.category === undefined) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: 'artigo listado em português sem category válida',
    });
  }

  if (
    listedInPortuguese &&
    !isValidReviewPublishedAtISO(review.publishedAtISO)
  ) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: 'artigo listado em português sem publishedAtISO válida',
    });
  }

  if (review.contentSections !== undefined && !Array.isArray(review.contentSections)) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'contentSections, quando presente, deve ser array' });
  }

  if (!Array.isArray(review.pros)) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'pros deve ser array' });
  }

  if (!Array.isArray(review.cons)) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'cons deve ser array' });
  }

  // Warnings não bloqueantes
  if (!review.publishedAtISO && !listedInPortuguese) {
    reportWarning({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: 'review sem publishedAtISO (impede datePublished ISO no schema)',
    });
  }

  // Sem número, o JSON-LD não tem reviewRating nem Product e o artigo sai como Article, não como Review.
  const rating: unknown = review.rating;
  if (rating !== undefined && rating !== null && typeof rating !== 'number') {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'rating deve ser número' });
  }

  const kind = inferReviewKind(review);
  if (kind === 'produto') {
    if (typeof rating !== 'number' && typeof review.verdict?.stars !== 'number') {
      reportError({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'review de produto sem nota: precisa de rating ou verdict.stars em número, ou o schema sai como Article',
      });
    }
    if (!review.verdict || typeof review.verdict.stars !== 'number') {
      reportWarning({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'review de produto sem verdict.stars',
      });
    }
    if (!review.productSpec || review.productSpec.length === 0) {
      reportWarning({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'review de produto sem productSpec',
      });
    }
    if (!review.cta || !review.cta.url || !review.cta.label) {
      reportWarning({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'review de produto sem cta completo',
      });
    }
  }

  if (review.decision !== undefined) {
    for (const problem of getDecisionProblems(review.decision, kind)) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: `quadro de decisão: ${problem}` });
    }
  }

  try {
    const viewModel = normalizeReview(review);
    if (!viewModel.kind) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: 'normalizeReview não gerou kind' });
    }
    const expectedTextParts = (review.contentSections || []).flatMap((section) => [
      section.heading,
      ...(section.paragraphs || []),
      ...(section.bullets || []),
      section.emphasis,
    ]).filter(Boolean);
    if (expectedTextParts.length > 0 && !viewModel.plainTextBody) {
      reportError({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'normalizeReview perdeu o texto de contentSections',
      });
    }
    // O áudio e o tempo de leitura usam o texto que a página mostra. Sobra marcação quando o tokenizador
    // não a reconhece ou quando ela está no título ou no aviso, que a página também mostra crus.
    if (/\]\(|\*\*/.test(viewModel.plainTextBody)) {
      reportError({
        type: 'review',
        id: review.id,
        slug: review.slug,
        message: 'plainTextBody com markdown cru ("](" ou "**"): o áudio leria a marcação, e a página também a mostra',
      });
    }
    // A página mostra o cabeçalho da tabela cru, sem ler o markdown (as células leem).
    for (const section of review.contentSections || []) {
      if ((section.comparisonTable?.headers || []).some((header) => /\]\(|\*\*/.test(header))) {
        reportError({
          type: 'review',
          id: review.id,
          slug: review.slug,
          message: `cabeçalho de tabela com markdown ("](" ou "**") em "${section.heading}": a página o mostra cru`,
        });
      }
      // O link de produto da foto (ReviewInlineImage) vai para a loja, então só https.
      const sectionImages = [...(typeof section.image === 'object' && section.image ? [section.image] : []), ...(section.images ?? [])];
      for (const image of sectionImages) {
        if (image.href !== undefined && !/^https:\/\/[^\s]+$/.test(image.href)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `foto com link fora de https em "${section.heading}": ${image.href}` });
        }
      }
      if (section.styling) {
        for (const problem of getStylingProblems(section.styling)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `card de estilo em "${section.heading}": ${problem}` });
        }
      }
      if (section.metrics) {
        for (const problem of getMetricsProblems(section.metrics)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `metrics em "${section.heading}": ${problem}` });
        }
      }
      if (section.comparisonTable?.filters !== undefined) {
        for (const problem of getComparisonTableFilterProblems(section.comparisonTable.filters, section.comparisonTable.rows.length)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `filtros de tabela em "${section.heading}": ${problem}` });
        }
      }
      if (section.checklist) {
        for (const problem of getChecklistProblems(section.checklist)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `checklist em "${section.heading}": ${problem}` });
        }
      }
      if (section.simulator) {
        for (const problem of getSimulatorProblems(section.simulator)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `simulator em "${section.heading}": ${problem}` });
        }
      }
      // A página não lê itálico de markdown e mostra o asterisco: a legenda da tabela vai em
      // comparisonTable.caption. O card de estilo vai no campo styling, nunca em bullets "piece: …".
      const sectionTexts = [
        ...(section.paragraphs || []),
        ...(section.postParagraphs || []),
        ...(section.bullets || []),
        section.emphasis,
        section.comparisonTable?.caption,
        section.metrics?.summary?.text,
        ...(section.checklist?.items || []),
        ...(section.simulator?.scenarios || []).flatMap((sc) => [sc.note, ...sc.lines.map((line) => line.label)]),
      ].filter((text): text is string => typeof text === 'string');
      for (const text of sectionTexts) {
        if (MARKDOWN_ITALIC.test(text)) {
          reportError({ type: 'review', id: review.id, slug: review.slug, message: `itálico de markdown em "${section.heading}", que a página mostra com o asterisco: ${text.slice(0, 80)}` });
        }
      }
      if ((section.bullets || []).some((bullet) => STYLING_AS_TEXT.test(bullet))) {
        reportError({ type: 'review', id: review.id, slug: review.slug, message: `card de estilo em bullets em "${section.heading}": use o campo styling` });
      }
    }
    // O FAQ corta a pergunta no primeiro "?": "**Pergunta?** resposta" vira a pergunta "**Pergunta?" e a
    // resposta "** resposta", e os asteriscos aparecem no acordeão e no FAQPage.
    for (const section of review.contentSections || []) {
      if (!isFaqHeading(section.heading)) continue;
      for (const bullet of section.bullets || []) {
        const item = parseFaqBullet(bullet);
        if (item && (item.question.includes('**') || item.answer.startsWith('**'))) {
          reportError({
            type: 'review',
            id: review.id,
            slug: review.slug,
            message: `FAQ com a pergunta em negrito (escreva "Pergunta? resposta", sem **): ${bullet.slice(0, 60)}`,
          });
        }
      }
    }
  } catch (err) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: `normalizeReview falhou: ${err instanceof Error ? err.message : String(err)}` });
  }
}

// ---------------------------------------------------------------------------
// Validar regras de internacionalização genéricas (locale + translationKey)
// ---------------------------------------------------------------------------

const reviewsWithTranslations = reviews.filter(
  (review) => review.translationKey !== undefined
);
const reviewGroups = groupReviewsByTranslationKey(reviewsWithTranslations);
const duplicateTranslationLocales = detectDuplicateTranslationLocalePairs(reviewGroups);

for (const duplicate of detectDuplicateReviewPathnames(reviews)) {
  reportError({
    type: 'review',
    id: -1,
    slug: duplicate.slugs.join(', '),
    message: `pathname canônico duplicado: ${duplicate.pathname}`,
  });
}

for (const duplicate of duplicateTranslationLocales) {
  reportError({
    type: 'review',
    id: -1,
    slug: duplicate.translationKey,
    message: `translationKey duplicada no locale "${duplicate.locale}": ${duplicate.slugs.join(', ')}`,
  });
}

// Relacionados de todo artigo no ar. O rascunho não tem página: a regra vale quando ele sai do draft.
for (const review of publishedReviews) {
  for (const problem of getRelatedArticleProblems(review, publishedReviews)) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: problem });
  }
}

// ---------------------------------------------------------------------------
// Validação dos pilotos
// ---------------------------------------------------------------------------

const PILOT_RECIPE_SLUG = 'pao-naan-indiano-caseiro';
const PILOT_REVIEW_SLUG = 'poltronas-reclinaveis-damie-vale-o-investimento';

const pilotRecipe = recipes.find((recipe) => recipe.slug === PILOT_RECIPE_SLUG);
const pilotReview = reviews.find((review) => review.slug === PILOT_REVIEW_SLUG);

if (!pilotRecipe) {
  reportError({ type: 'recipe', id: -1, slug: PILOT_RECIPE_SLUG, message: 'receita piloto não encontrada' });
} else {
  if (!pilotRecipe.structuredIngredients || pilotRecipe.structuredIngredients.length === 0) {
    reportError({ type: 'recipe', id: pilotRecipe.id, slug: pilotRecipe.slug, message: 'receita piloto não possui structuredIngredients' });
  }
  if (!pilotRecipe.instructionGroups || pilotRecipe.instructionGroups.length === 0) {
    reportError({ type: 'recipe', id: pilotRecipe.id, slug: pilotRecipe.slug, message: 'receita piloto não possui instructionGroups' });
  }
  if (!pilotRecipe.publishedAt) {
    reportError({ type: 'recipe', id: pilotRecipe.id, slug: pilotRecipe.slug, message: 'receita piloto não possui publishedAt' });
  }
}

if (!pilotReview) {
  reportError({ type: 'review', id: -1, slug: PILOT_REVIEW_SLUG, message: 'review piloto não encontrado' });
} else {
  if (!pilotReview.verdict || typeof pilotReview.verdict.stars !== 'number') {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui verdict.stars' });
  }
  if (!Array.isArray(pilotReview.pros) || pilotReview.pros.length === 0) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui pros' });
  }
  if (!Array.isArray(pilotReview.cons) || pilotReview.cons.length === 0) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui cons' });
  }
  if (!pilotReview.productSpec || pilotReview.productSpec.length === 0) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui productSpec' });
  }
  if (!pilotReview.cta || !pilotReview.cta.url || !pilotReview.cta.label) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui cta completo' });
  }
  if (!pilotReview.publishedAtISO) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui publishedAtISO' });
  }
  if (!pilotReview.image) {
    reportError({ type: 'review', id: pilotReview.id, slug: pilotReview.slug, message: 'review piloto não possui image' });
  }
}

// Artigo com link em markdown: no texto puro fica o texto do link, sem o endereço.
const MARKDOWN_LINK_REVIEW_SLUG = 'dolce-gusto-genio-s-basic-vs-plus-vs-touch';
const MARKDOWN_LINK_TEXT = 'Adaptador NEO Start';
const MARKDOWN_LINK_HREF = '/reviews/adaptador-neo-start-o-que-e';
const markdownLinkReview = reviews.find((review) => review.slug === MARKDOWN_LINK_REVIEW_SLUG);

if (!markdownLinkReview) {
  reportError({ type: 'review', id: -1, slug: MARKDOWN_LINK_REVIEW_SLUG, message: 'review com link em markdown não encontrado' });
} else {
  const report = (message: string) =>
    reportError({ type: 'review', id: markdownLinkReview.id, slug: markdownLinkReview.slug, message });
  const sourceTexts = (markdownLinkReview.contentSections || []).flatMap((section) => [
    ...(section.paragraphs || []),
    ...(section.bullets || []),
  ]);
  const { plainTextBody } = normalizeReview(markdownLinkReview);
  if (!sourceTexts.some((text) => text.includes(`[${MARKDOWN_LINK_TEXT}](${MARKDOWN_LINK_HREF})`))) {
    report(`o artigo não tem mais o link [${MARKDOWN_LINK_TEXT}](${MARKDOWN_LINK_HREF}): troque o artigo deste teste por outro com link em markdown`);
  }
  if (!plainTextBody.includes(MARKDOWN_LINK_TEXT)) {
    report(`plainTextBody sem o texto do link "${MARKDOWN_LINK_TEXT}"`);
  }
  if (plainTextBody.includes(MARKDOWN_LINK_HREF)) {
    report(`plainTextBody com o endereço do link (${MARKDOWN_LINK_HREF})`);
  }
}

// Texto sem cara de prontuário, nos artigos em português: resposta rápida sem "R$", até 2 datas no corpo (8 com
// bodyDatesReason), nenhuma data em título, legenda ou FAQ e nenhuma seção "Nota de transparência". Os artigos
// de antes da regra ficam em scripts/review-prose-baseline.json, que só encolhe.
const proseBaseline: Record<string, ProseBaselineEntry> = proseBaselineJson;
const portugueseSlugs = new Set<string>();
for (const review of reviews) {
  if (review.locale && review.locale !== 'pt') {
    if (review.bodyDatesReason !== undefined) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: 'bodyDatesReason só vale nos artigos em português' });
    }
    continue;
  }
  portugueseSlugs.add(review.slug);
  const reason = review.bodyDatesReason;
  if (reason !== undefined && !isBodyDatesReason(reason)) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: `bodyDatesReason "${reason}" fora da lista (${BODY_DATES_REASONS.join(', ')})`,
    });
    continue;
  }
  for (const problem of getProseProblems(checkReviewProse(review), reason, proseBaseline[review.slug])) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: problem });
  }
}
for (const slug of Object.keys(proseBaseline)) {
  if (!portugueseSlugs.has(slug)) {
    reportError({ type: 'review', id: -1, slug, message: 'scripts/review-prose-baseline.json cita um artigo em português que não existe' });
  }
}

// Card de estilo obrigatório nos capítulos de scripts/styling-required.json; os outros artigos seguem sem exigência.
for (const { slug, message } of getRequiredStylingProblems(reviews, stylingRequiredJson)) {
  reportError({ type: 'review', id: -1, slug, message });
}

// Snippet com o código nos artigos em português com coupon: código e % no começo, até 155 caracteres, sem data,
// sem R$ e sem abrir com "Cupom <loja>". Os artigos de antes da regra ficam em scripts/review-snippet-baseline.json,
// que só encolhe; as exceções, com o motivo, em review-prose-checks.ts.
const snippetBaseline: Record<string, string[]> = snippetBaselineJson;
const snippetChecked = new Set<string>();
for (const review of reviews) {
  if (!isSnippetChecked(review)) continue;
  snippetChecked.add(review.slug);
  for (const problem of getSnippetProblems(checkSnippet(review), snippetBaseline[review.slug])) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: problem });
  }
}
for (const [slug, problems] of Object.entries(snippetBaseline)) {
  if (!snippetChecked.has(slug)) {
    reportError({
      type: 'review',
      id: -1,
      slug,
      message: 'scripts/review-snippet-baseline.json cita um artigo fora da regra do snippet (não existe, não é PT, sem coupon ou exceção)',
    });
  }
  const unknown = problems.filter((problem) => !isSnippetProblem(problem));
  if (problems.length === 0 || unknown.length > 0) {
    reportError({
      type: 'review',
      id: -1,
      slug,
      message: `scripts/review-snippet-baseline.json com entrada vazia ou problema desconhecido: ${unknown.join(', ')}`,
    });
  }
}
for (const slug of Object.keys(SNIPPET_EXCEPTION_SLUGS)) {
  if (!portugueseSlugs.has(slug)) {
    reportError({ type: 'review', id: -1, slug, message: 'SNIPPET_EXCEPTION_SLUGS cita um artigo em português que não existe' });
  }
}

// Título de busca até 600 px no Google, nos artigos publicados em alfabeto latino (scripts/review-title-width.ts). Os que
// já passavam disso em 02/12/2026 ficam em scripts/review-title-width-baseline.json, que só encolhe.
for (const { id, slug, message } of getTitleWidthProblems(publishedReviews, titleWidthBaselineJson)) {
  reportError({ type: 'review', id, slug, message });
}

// Subtítulo curto em todo idioma, rascunho inclusive.
for (const review of reviews) {
  const length = [...review.description].length;
  if (length > MAX_DESCRIPTION_LENGTH) {
    reportError({
      type: 'review',
      id: review.id,
      slug: review.slug,
      message: `subtítulo (description) com ${length} caracteres, máximo ${MAX_DESCRIPTION_LENGTH}: uma ou duas frases, não o sumário`,
    });
  }
}

// Prova das regras de texto com artigos de mentira: o que fura sem estar na lista, a lista que tolera e a que
// precisa encolher.
{
  const report = (message: string) => reportError({ type: 'review', id: -1, slug: '__review_prose__', message });
  const expectDates = (text: string, expected: number) => {
    const found = findDates(text);
    if (found.length !== expected) report(`findDates("${text}") achou ${found.length} (${found.join(', ')}), esperado ${expected}`);
  };
  expectDates('26/10/2026, 5 de outubro de 2026, 1º de novembro, outubro de 2026 e 25/11', 5);
  expectDates('1/2 xícara, 24/7, nota 8,4/10 e 3,5/10', 0);

  const prontuario = checkReviewProse({
    contentSections: [
      { heading: 'Resposta rápida', paragraphs: ['Sai por R$ 99 em 26/10/2026.'] },
      { heading: 'Preços', paragraphs: ['Lido em 27/10, 28/10 e 29/10.'], imageCaption: 'Foto de 30/10' },
      { heading: 'Nota de transparência', paragraphs: ['Texto.'] },
      { heading: 'Perguntas frequentes', bullets: ['Vale? Sim, testado em 31/10.'] },
    ],
  });
  const expected = { transparencySection: true, bodyDates: 4, datesOutsideBody: 2 };
  if (JSON.stringify(prontuario) !== JSON.stringify(expected)) {
    report(`checkReviewProse: ${JSON.stringify(prontuario)}, esperado ${JSON.stringify(expected)}`);
  }
  if (getProseProblems(prontuario, undefined).length !== 3) report('artigo fora da lista furando as 3 regras não deu 3 problemas');
  if (getProseProblems(prontuario, undefined, expected).length !== 0) report('a lista de pendentes não tolerou o que registra');
  if (getProseProblems(prontuario, 'campanha', { ...expected, bodyDates: undefined }).length !== 0) {
    report('bodyDatesReason não liberou 4 datas no corpo');
  }
  if (getProseProblems({ ...prontuario, bodyDates: 5 }, undefined, expected).length !== 1) {
    report('mais datas que a lista registra não foi barrado');
  }
  if (!getProseProblems({ ...prontuario, transparencySection: false }, undefined, expected).some((p) => p.includes('tire "transparencySection"'))) {
    report('a lista não pediu para encolher depois que o artigo melhorou');
  }

  // Snippet: um artigo que fura cada regra dá um problema por regra.
  const expectSnippet = (label: string, review: Parameters<typeof checkSnippet>[0], expected: string[]) => {
    const found = checkSnippet(review);
    if (JSON.stringify(found) !== JSON.stringify(expected)) {
      report(`checkSnippet (${label}): ${JSON.stringify(found)}, esperado ${JSON.stringify(expected)}`);
    }
  };
  const base = { slug: 'snippet-de-mentira', coupon: 'LOJA10', affiliate: 'loja' };
  expectSnippet('dentro da regra', { ...base, metaDescription: 'O cupom LOJA10 dá 10% OFF em todo o site. Veja como aplicar, válido em novembro de 2026.' }, []);
  expectSnippet('sem metaDescription', base, ['missing']);
  expectSnippet('sem o código', { ...base, metaDescription: 'Desconto de 10% em todo o site.' }, ['noCode']);
  expectSnippet('código tarde', { ...base, metaDescription: `10% OFF ${'em todo o site '.repeat(7)}com LOJA10.` }, ['codeLate']);
  expectSnippet('sem o %', { ...base, metaDescription: 'Com o LOJA10, desconto em todo o site.' }, ['noPercent']);
  expectSnippet('longo', { ...base, metaDescription: `Com o LOJA10, até 10% OFF.${' Veja como aplicar.'.repeat(8)}` }, ['tooLong']);
  expectSnippet('data', { ...base, metaDescription: 'Com o LOJA10, 10% OFF a partir de 05/11.' }, ['date']);
  expectSnippet('preço', { ...base, metaDescription: 'Com o LOJA10, 10% OFF e o kit sai por R$ 99.' }, ['price']);
  expectSnippet(
    'preço da promoção em artigo de campanha',
    { ...base, bodyDatesReason: 'campanha', metaDescription: 'Com o LOJA10, 10% OFF e o kit sai por R$ 99.' },
    []
  );
  expectSnippet('valor de regra da loja', { ...base, metaDescription: 'Com o LOJA10, 10% OFF acima de R$ 99 e frete grátis a partir de R$ 199,90.' }, []);
  expectSnippet('preço ao lado do valor de regra', { ...base, metaDescription: 'Com o LOJA10, 10% OFF acima de R$ 99: o kit sai por R$ 120.' }, ['price']);
  expectSnippet('R$ 100 da Dolce Gusto', { ...base, affiliate: 'dolce-gusto', metaDescription: 'Com o LOJA10, 10% OFF a partir de R$ 100.' }, []);
  expectSnippet('abre com Cupom', { ...base, metaDescription: 'Cupom Loja LOJA10: 10% OFF em todo o site.' }, ['opensWithCoupon']);
  expectSnippet(
    'YesStyle',
    { ...base, affiliate: 'yesstyle', coupon: 'CECILIA010', metaDescription: 'Use o cupom CECILIA010 e ganhe até 5%.' },
    ['rewardCalledCoupon']
  );
  expectSnippet(
    'SHEIN',
    { ...base, affiliate: 'shein', coupon: '4CW5Y', metaDescription: 'Pesquise 4CW5Y no app da SHEIN Brasil e ganhe 10%.' },
    ['sheinPercent', 'sheinBrasil']
  );
  if (isSnippetChecked({ ...base, affiliate: 'magalu' })) report('a Magalu entrou na regra do snippet');
  if (isSnippetChecked({ ...base, locale: 'en' })) report('artigo fora do PT entrou na regra do snippet');
  if (isSnippetChecked({ ...base, slug: 'dominio-hostinger-comprar-transferir-ou-fora' })) report('exceção por slug entrou na regra do snippet');
  if (getSnippetProblems(['codeLate', 'noPercent']).length !== 2) report('snippet fora da lista furando 2 regras não deu 2 problemas');
  if (getSnippetProblems(['codeLate', 'noPercent'], ['codeLate', 'noPercent']).length !== 0) report('a lista do snippet não tolerou o que registra');
  if (getSnippetProblems(['codeLate', 'date'], ['codeLate']).length !== 1) report('problema novo no snippet não foi barrado');
  if (!getSnippetProblems(['codeLate'], ['codeLate', 'noPercent']).some((p) => p.includes('tire "noPercent"'))) {
    report('a lista do snippet não pediu para encolher depois que o artigo melhorou');
  }
  if (!getSnippetProblems([], ['codeLate']).some((p) => p.includes('tire a entrada'))) report('a lista do snippet não pediu para tirar a entrada');
}

// ---------------------------------------------------------------------------
// Validação YesStyle i18n & Cupons Factuais (Projeto A - A6)
// ---------------------------------------------------------------------------

import {
  YESSTYLE_LOCALES,
  getYesStyleLocaleFromSlugOrPath,
  findYesStyleLocaleFromSlugOrPath,
  isYesStyleArticle,
  type YesStyleArticleKey,
} from '@/lib/i18n/clusters/yesstyle';
import { LOCALE_KEYS } from '@/lib/i18n/locales';
import { YESSTYLE_COUPONS_FACTUAL } from '@/lib/yesstyleCoupons';
import { yesStyleToday } from './content/validate-yesstyle-coupons.mjs';

// 1. Validação do registro de locales e unicidade de rotas
const registeredPathsAndSlugs = new Set<string>();

for (const key of LOCALE_KEYS) {
  const config = YESSTYLE_LOCALES[key];
  if (!config) {
    reportError({ type: 'review', id: -1, slug: '__yesstyle_cluster__', message: `Locale "${key}" ausente no registro central YESSTYLE_LOCALES` });
  } else {
    const itemsToCheck = [
      config.hubPath,
      ...config.articles.flatMap((article) => [article.slug, article.path]),
    ];
    for (const item of itemsToCheck) {
      if (registeredPathsAndSlugs.has(item)) {
        reportError({ type: 'review', id: -1, slug: '__yesstyle_cluster__', message: `Rota/slug duplicada no registro central YESSTYLE_LOCALES: "${item}"` });
      }
      registeredPathsAndSlugs.add(item);
    }
  }
}

// 2. Validação da integridade dos cupons factuais
export function isValidISODateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() + 1 === m &&
    date.getUTCDate() === d
  );
}

const nowTimestamp = new Date().getTime();

for (const coupon of YESSTYLE_COUPONS_FACTUAL) {
  if (coupon.status === 'active') {
    if (!coupon.officialSourceUrl) {
      reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" sem officialSourceUrl` });
    }
    if (!coupon.affiliateUrl) {
      reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" sem affiliateUrl` });
    }
    if (!coupon.verifiedAt || !isValidISODateString(coupon.verifiedAt)) {
      reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" com verifiedAt ausente, malformada ou calendário impossível: "${coupon.verifiedAt}"` });
    }
    if (coupon.type === 'coupon' && !coupon.expiresAt && !coupon.recheckBy) {
      reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom promocional ativo "${coupon.code}" deve possuir expiresAt ou recheckBy` });
    }
    if (coupon.expiresAt) {
      if (!isValidISODateString(coupon.expiresAt)) {
        reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" com expiresAt malformada ou calendário impossível: "${coupon.expiresAt}"` });
      } else {
        if (coupon.expiresAt < yesStyleToday()) {
          reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" expirou em ${coupon.expiresAt}` });
        }
      }
    }
    if (coupon.recheckBy) {
      if (!isValidISODateString(coupon.recheckBy)) {
        reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" com recheckBy malformada ou calendário impossível: "${coupon.recheckBy}"` });
      } else {
        const recheckDate = new Date(`${coupon.recheckBy}T23:59:59.999Z`).getTime();
        if (recheckDate < nowTimestamp) {
          reportError({ type: 'review', id: -1, slug: '__yesstyle_coupons__', message: `Cupom ativo "${coupon.code}" excedeu o prazo limite de rechecagem editorial (${coupon.recheckBy}). Re-verifique a oferta ou altere o status para expired.` });
        }
      }
    }
  }
}

// 3. Validação de paridade e isolamento dos artigos em cada tipo do cluster
// (genérico: descobre os tipos de artigo diretamente do registro central,
// em vez de assumir um número fixo de "slots" — o mesmo padrão que permitiu
// o onboarding da Shein sem quebrar o cluster da YesStyle deve valer aqui.)
const articleKeysInRegistry = new Set<string>();
for (const config of Object.values(YESSTYLE_LOCALES)) {
  for (const article of config.articles) {
    articleKeysInRegistry.add(article.key);
  }
}

const localesFoundByKey = new Map<string, Set<string>>();
for (const key of articleKeysInRegistry) {
  localesFoundByKey.set(key, new Set());
}

for (const review of reviews) {
  const matchedKeys = [...articleKeysInRegistry].filter((key) =>
    isYesStyleArticle(review.slug, key as YesStyleArticleKey)
  );

  if (matchedKeys.length === 0) continue;

  if (!review.locale) {
    reportError({ type: 'review', id: review.id, slug: review.slug, message: 'Artigo YesStyle sem campo "locale" explícito no JSON' });
  } else {
    const expectedLocale = findYesStyleLocaleFromSlugOrPath(review.slug);
    if (review.locale !== expectedLocale) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: `Campo "locale" ("${review.locale}") não coincide com o registro central ("${expectedLocale}")` });
    }
    if (review.locale !== 'pt' && review.hideFromPortugueseListings !== true) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: `Artigo internacional YesStyle (${review.locale}) deve conter "hideFromPortugueseListings: true"` });
    }
  }

  for (const key of matchedKeys) {
    const foundSet = localesFoundByKey.get(key)!;
    if (foundSet.has(review.locale || '')) {
      reportError({ type: 'review', id: review.id, slug: review.slug, message: `Locale "${review.locale}" duplicado no cluster de tipo "${key}"` });
    }
    if (review.locale) foundSet.add(review.locale);
  }
}

for (const [key, foundSet] of localesFoundByKey) {
  if (foundSet.size !== LOCALE_KEYS.length) {
    reportError({ type: 'review', id: -1, slug: '__yesstyle_cluster__', message: `Cluster de tipo "${key}" possui ${foundSet.size} de ${LOCALE_KEYS.length} idiomas` });
  }
}

// 4. Validação do resolvedor estrito fail-loud
try {
  getYesStyleLocaleFromSlugOrPath('invalid-test-slug-999');
  reportError({ type: 'review', id: -1, slug: '__yesstyle_cluster__', message: 'getYesStyleLocaleFromSlugOrPath não falhou com erro explícito para rota inválida' });
} catch (e) {
  // Comportamento esperado
}

// 5. Execução automatizada da prova de mutação factual completa
import { runYesStyleMutationTest } from './test-yesstyle-mutation';
const mutationResult = runYesStyleMutationTest();
if (!mutationResult.success) {
  for (const err of mutationResult.errors) {
    reportError({ type: 'review', id: -1, slug: '__yesstyle_mutation_test__', message: err });
  }
}

// ---------------------------------------------------------------------------
// Resumo
// ---------------------------------------------------------------------------

const isVerbose = process.argv.includes('--verbose');

function countWarningsByPrefix(prefix: string): number {
  return warnings.filter((warning) => warning.message.startsWith(prefix)).length;
}

function printWarningSummary(): void {
  const categories = [
    { label: 'receitas sem publishedAt', prefix: 'receita sem publishedAt' },
    { label: 'receitas sem imageAlt', prefix: 'receita sem imageAlt' },
    { label: 'reviews sem publishedAtISO', prefix: 'review sem publishedAtISO' },
    { label: 'reviews produto sem verdict.stars', prefix: 'review de produto sem verdict.stars' },
    { label: 'reviews produto sem productSpec', prefix: 'review de produto sem productSpec' },
    { label: 'reviews produto sem cta completo', prefix: 'review de produto sem cta completo' },
  ];

  console.warn(`⚠️  ${warnings.length} aviso(s) encontrado(s):`);
  for (const category of categories) {
    const count = countWarningsByPrefix(category.prefix);
    if (count > 0) {
      console.warn(`  - ${category.label}: ${count}`);
    }
  }
}

function printWarningDetails(): void {
  for (const warning of warnings) {
    console.warn(`  [${warning.type.toUpperCase()}] id=${warning.id} slug="${warning.slug}" — ${warning.message}`);
  }
}

console.log(`Validados ${recipes.length} receitas e ${reviews.length} reviews.`);

if (warnings.length > 0) {
  printWarningSummary();
  if (isVerbose) {
    console.warn('  Detalhes:');
    printWarningDetails();
  } else {
    console.warn('  Use --verbose para listar todos os warnings.');
  }
}

if (errors.length === 0) {
  console.log('✅ Nenhuma inconsistência encontrada.');
  process.exit(0);
} else {
  console.error(`❌ ${errors.length} erro(s) encontrado(s):`);
  for (const error of errors) {
    console.error(`  [${error.type.toUpperCase()}] id=${error.id} slug="${error.slug}" — ${error.message}`);
  }
  process.exit(1);
}
