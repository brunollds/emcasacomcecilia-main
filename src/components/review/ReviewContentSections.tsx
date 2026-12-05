'use client';

import { Fragment, type ReactNode } from 'react';
import { EditorialReveal, SectionHeadingReveal, EditorialNotePill, MarginNoteRail, type EditorialNoteLabels } from '@/components/editorial';
import { ReviewSectionContent } from './ReviewSectionContent';
import { isLineAnchor } from '@/lib/pretext/lineAnchorCodec';
import type { ContentSection, ReviewKind, EditorialNoteData } from '@/lib/content';
import type { Locale } from '@/lib/i18n/locales';
import type { MultiStores } from '@/lib/reviewStores';

export interface ReviewContentSectionsProps {
  sections: ContentSection[];
  reviewTitle: string;
  sectionIds: Map<string, string>;
  filterHeadings?: string[];
  kind?: ReviewKind;
  notes?: EditorialNoteData[];
  reviewSlug?: string;
  coupon?: string;
  affiliate?: string;
  // A marca da loja (couponsData), para o "Ver na <loja>" das fotos de produto.
  storeBrand?: string;
  // O artigo de várias lojas: o `store` dos links, das fotos e do card de estilo.
  multiStores?: MultiStores;
  emphasisAuthor?: string;
  locale?: Locale;
  noteLabels: EditorialNoteLabels;
  // O que entra antes ou depois de uma seção, pelo id dela: os banners de campanha da loja.
  slots?: Record<string, { before?: ReactNode; after?: ReactNode }>;
  // O que divide a linha com o título da primeira seção, onde o texto começa: o "Ouvir" do artigo.
  headingAction?: ReactNode;
}

function getStepNumber(heading?: string): string | null {
  if (!heading) return null;
  const prefixMatch = heading.match(/^(?:Passo|Paso|Étape|Schritt|Step|ステップ|步驟|步骤)\s*(\d+)/i);
  if (prefixMatch?.[1]) return prefixMatch[1];
  const koreanMatch = heading.match(/^(\d+)\s*단계/i);
  if (koreanMatch?.[1]) return koreanMatch[1];
  const digitMatch = heading.match(/^(\d+)[\.\)]/);
  return digitMatch?.[1] || null;
}

function removeStepPrefix(heading: string): string {
  if (!heading) return '';
  return heading
    .replace(/^(?:Passo|Paso|Étape|Schritt|Step|ステップ|步驟|步骤)\s*\d+[\s:\.\-—–]*/i, '')
    .replace(/^\d+\s*단계[\s:\.\-—–]*/i, '')
    .replace(/^\d+[\.\)]\s*/, '')
    .trim();
}

export function ReviewContentSections({
  sections,
  reviewTitle,
  sectionIds,
  filterHeadings = [],
  kind = 'editorial',
  notes = [],
  reviewSlug,
  coupon,
  affiliate,
  storeBrand,
  multiStores,
  emphasisAuthor,
  locale = 'pt',
  noteLabels,
  slots = {},
  headingAction,
}: ReviewContentSectionsProps): React.ReactElement | null {
  const visibleSections = sections.filter((section) => !filterHeadings.includes(section.heading || ''));

  if (visibleSections.length === 0) {
    return headingAction ? <div className="flex justify-end">{headingAction}</div> : null;
  }

  return (
    <div className="space-y-10">
      {visibleSections.map((section, index) => {
        const sectionId = section.heading ? sectionIds.get(section.heading) : undefined;
        const stepNumber = getStepNumber(section.heading);
        const isFirst = index === 0;

        // Separate section-id anchored notes (pills) from line-anchored notes (margin rail)
        const sectionIdNotes = notes.filter((note) => note.anchor === sectionId);
        const lineAnchoredNotes = notes.filter((note) => note.anchor && isLineAnchor(note.anchor));
        const slot = sectionId ? slots[sectionId] : undefined;
        const action = isFirst ? headingAction : undefined;
        const headingText = stepNumber && section.heading ? removeStepPrefix(section.heading) : section.heading;

        return (
          <Fragment key={section.heading || `section-${index}`}>
            {slot?.before}
            <EditorialReveal
              as="section"
              id={sectionId}
              className="scroll-mt-32 lg:scroll-mt-28"
            >
              {section.heading && (
                <div className={stepNumber ? 'mb-5 flex items-start gap-4' : ''}>
                  {stepNumber && (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-marinho bg-amarelo-cupom font-condensada text-2xl font-black text-marinho font-stretch-extra-condensed">
                      {stepNumber}
                    </span>
                  )}
                  <div className={`${stepNumber ? 'flex-1' : ''}`}>
                    {action ? (
                      // O título encolhe para o botão caber ao lado; com o áudio tocando (dois botões), eles descem.
                      <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 ${stepNumber ? '' : 'mb-5'}`}>
                        <SectionHeadingReveal as="h2" variant="d2" className={`mb-0 min-w-0 flex-1 basis-[10ch] ${stepNumber ? 'pt-1' : ''}`}>
                          {headingText}
                        </SectionHeadingReveal>
                        {action}
                      </div>
                    ) : (
                      <SectionHeadingReveal as="h2" variant="d2" className={stepNumber ? 'mb-0 pt-1' : 'mb-5'}>
                        {headingText}
                      </SectionHeadingReveal>
                    )}
                    {sectionIdNotes.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {sectionIdNotes.map((note) => (
                          <EditorialNotePill key={note.id || note.label} note={note} labels={noteLabels} variant="d2" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {action && !section.heading ? <div className="mb-4 flex justify-end">{action}</div> : null}
              <MarginNoteRail notes={lineAnchoredNotes} sectionIndex={index} noteLabels={noteLabels} variant="d2">
                <ReviewSectionContent
                  section={section}
                  reviewTitle={reviewTitle}
                  isFirst={isFirst}
                  kind={kind}
                  reviewSlug={reviewSlug}
                  coupon={coupon}
                  affiliate={affiliate}
                  storeBrand={storeBrand}
                  multiStores={multiStores}
                  emphasisAuthor={emphasisAuthor}
                  locale={locale}
                />
              </MarginNoteRail>
            </EditorialReveal>
            {slot?.after}
          </Fragment>
        );
      })}
    </div>
  );
}
