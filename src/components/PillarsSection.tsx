import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PILLARS, type PillarId } from '../data/pillars';
import { ResilientImage } from './ResilientImage';

interface PillarsSectionProps {
  highlightedPillar: PillarId | null;
  onExploreInSystem: (id: PillarId) => void;
}

export function PillarsSection({
  highlightedPillar,
  onExploreInSystem,
}: PillarsSectionProps) {
  const [expandedId, setExpandedId] = useState<PillarId | null>('seo');

  const toggleExpand = (id: PillarId) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="approaches"
      className="mx-auto max-w-[1200px] px-6 lg:px-8 py-20 lg:py-28 scroll-mt-16"
    >
      <div className="max-w-2xl mb-14 lg:mb-16">
        <p className="text-xs font-medium text-[#1D4ED8] mb-3 tracking-wide">
          Four distinct jobs
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1117] leading-[1.15]">
          Where each approach helps your business show up
        </h2>
        <p className="mt-4 text-base text-[#475569] leading-relaxed">
          Most businesses treat search as one checklist. In practice, buyers move across traditional search results, direct answers, AI summaries, and brand lookups—and each one rewards different work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {PILLARS.map((pillar) => {
          const isExpanded = expandedId === pillar.id;
          const isHighlighted = highlightedPillar === pillar.id;

          return (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={`group flex flex-col bg-[#FFFFFF] rounded-xl overflow-hidden border transition-colors duration-200 scroll-mt-24 ${
                isHighlighted
                  ? 'border-[#1D4ED8]'
                  : 'border-slate-900/10 hover:border-slate-900/20'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EDF3]">
                <ResilientImage
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fallbackLabel={pillar.fullName}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 lg:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#475569] mb-4">
                  <span className="font-mono tabular-nums font-medium text-[#1D4ED8]">
                    {pillar.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.whereItShows}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.shortGoal}</span>
                </div>

                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D1117]">
                    {pillar.acronym}
                  </h3>
                  <span className="text-xs text-[#64748B] text-right">
                    {pillar.fullName}
                  </span>
                </div>

                <p className="text-[15px] sm:text-base text-[#1E293B] leading-relaxed mb-6">
                  {pillar.description}
                </p>

                <div className="mt-auto pt-5 border-t border-slate-900/8 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(pillar.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D1117] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
                  >
                    <span>{isExpanded ? 'Hide practical example' : 'See practical example'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onExploreInSystem(pillar.id)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
                  >
                    <span>See in action</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-slate-900/8 space-y-2.5 text-sm text-[#334155]">
                    <p className="font-mono text-xs text-[#64748B]">
                      {pillar.examplePrompt}
                    </p>
                    <p className="leading-relaxed text-[#1E293B]">
                      {pillar.exampleArtifact}
                    </p>
                    <p className="text-xs text-[#475569]">
                      How it feeds the rest: {pillar.reinforcesText}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
