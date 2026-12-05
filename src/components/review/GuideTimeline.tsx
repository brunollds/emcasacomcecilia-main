'use client';

import { useEffect, useRef, useState } from 'react';
import { ReviewSectionContent } from './ReviewSectionContent';
import { SectionHeadingReveal } from '@/components/editorial';
import type { ContentSection, ReviewKind } from '@/lib/content';
import type { Locale } from '@/lib/i18n/locales';
import type { MultiStores } from '@/lib/reviewStores';

export interface GuideTimelineProps {
  steps: ContentSection[];
  sectionIds: Map<string, string>;
  reviewTitle: string;
  kind?: ReviewKind;
  reviewSlug?: string;
  coupon?: string;
  affiliate?: string;
  storeBrand?: string;
  multiStores?: MultiStores;
  emphasisAuthor?: string;
  locale?: Locale;
}

function getStepNumber(heading?: string, fallbackIndex: number = 0): string {
  if (!heading) return String(fallbackIndex + 1);
  const prefixMatch = heading.match(/^(?:Passo|Paso|Étape|Schritt|Step|ステップ|步驟|步骤)\s*(\d+)/i);
  if (prefixMatch?.[1]) return prefixMatch[1];
  
  const koreanMatch = heading.match(/^(\d+)\s*단계/i);
  if (koreanMatch?.[1]) return koreanMatch[1];

  const digitMatch = heading.match(/^(\d+)[\.\)]/);
  if (digitMatch?.[1]) return digitMatch[1];

  const anyDigit = heading.match(/(\d+)/);
  if (anyDigit?.[1]) return anyDigit[1];

  return String(fallbackIndex + 1);
}

function getStepTitle(heading?: string): string {
  if (!heading) return '';
  return heading
    .replace(/^(?:Passo|Paso|Étape|Schritt|Step|ステップ|步驟|步骤)\s*\d+[\s:\.\-—–]*/i, '')
    .replace(/^\d+\s*단계[\s:\.\-—–]*/i, '')
    .replace(/^\d+[\.\)]\s*/, '')
    .trim();
}

export function GuideTimeline({
  steps,
  sectionIds,
  reviewTitle,
  kind = 'guia',
  reviewSlug,
  coupon,
  affiliate,
  storeBrand,
  multiStores,
  emphasisAuthor,
  locale = 'pt',
}: GuideTimelineProps): React.ReactElement | null {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const intersectingMap = useRef<Record<number, boolean>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    // Checagem inicial na montagem para ver se já há algum passo na tela
    const initialCheck = () => {
      const viewportHeight = window.innerHeight;
      const visibleIndices = itemRefs.current
        .map((ref, index) => {
          if (!ref) return null;
          const rect = ref.getBoundingClientRect();
          const visibleHeight = Math.max(0, Math.min(viewportHeight, rect.bottom) - Math.max(0, rect.top));
          return { index, visibleHeight };
        })
        .filter((item): item is { index: number; visibleHeight: number } => item !== null)
        .sort((a, b) => b.visibleHeight - a.visibleHeight);

      if (visibleIndices[0] && visibleIndices[0].visibleHeight > 0) {
        setActiveIndex(visibleIndices[0].index);
      }
    };

    initialCheck();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = itemRefs.current.findIndex((ref) => ref === entry.target);
          if (index !== -1) {
            intersectingMap.current[index] = entry.isIntersecting;
          }
        });

        const activeIndices = Object.keys(intersectingMap.current)
          .map(Number)
          .filter((idx) => intersectingMap.current[idx])
          .sort((a, b) => {
            const rectA = itemRefs.current[a]?.getBoundingClientRect();
            const rectB = itemRefs.current[b]?.getBoundingClientRect();
            return (rectA?.top || 0) - (rectB?.top || 0);
          });

        if (activeIndices.length > 0) {
          setActiveIndex(activeIndices[0]);
        }
      },
      { rootMargin: '-20% 0px -40% 0px', threshold: 0 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    window.addEventListener('resize', initialCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', initialCheck);
    };
  }, [steps.length]);

  if (steps.length === 0) return null;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute start-5 top-0 bottom-0 w-0.5 bg-marinho/15 md:start-6"
      />

      <div className="space-y-10">
        {steps.map((step, index) => {
          const stepNumber = getStepNumber(step.heading, index);
          const stepTitle = getStepTitle(step.heading);
          const sectionId = step.heading ? sectionIds.get(step.heading) : undefined;
          const isActive = index === activeIndex;

          return (
            <section
              key={step.heading || `step-${index}`}
              ref={(el) => { itemRefs.current[index] = el; }}
              id={sectionId}
              className="relative scroll-mt-32 ps-14 transition-all duration-300 ease-in-out md:ps-16 lg:scroll-mt-28"
            >
              <div
                aria-hidden="true"
                className={`absolute start-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 font-condensada text-xl font-black font-stretch-extra-condensed transition-all duration-300 motion-reduce:transition-none md:h-12 md:w-12 md:text-2xl ${
                  isActive
                    ? 'border-marinho bg-amarelo-cupom text-marinho motion-safe:scale-110'
                    : 'border-marinho/30 bg-white text-marinho-suave'
                }`}
              >
                {stepNumber}
              </div>

              {stepTitle && (
                <SectionHeadingReveal as="h2" variant="d2" className="mb-5 pt-1 md:pt-2">
                  {stepTitle}
                </SectionHeadingReveal>
              )}

              <ReviewSectionContent
                section={step}
                reviewTitle={reviewTitle}
                kind={kind}
                reviewSlug={reviewSlug}
                coupon={coupon}
                affiliate={affiliate}
                storeBrand={storeBrand}
                multiStores={multiStores}
                emphasisAuthor={emphasisAuthor}
                locale={locale}
              />
            </section>
          );
        })}
      </div>
    </div>
  );
}
