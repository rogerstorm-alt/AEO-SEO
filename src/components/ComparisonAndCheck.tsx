import { ArrowRight, Check } from 'lucide-react';
import { CHECK_QUESTIONS, PILLARS, type PillarId } from '../data/pillars';

interface ComparisonAndCheckProps {
  selectedGaps: PillarId[];
  onToggleGap: (id: PillarId) => void;
  onBringToContact: () => void;
}

export function ComparisonAndCheck({
  selectedGaps,
  onToggleGap,
  onBringToContact,
}: ComparisonAndCheckProps) {
  const activeRecommendations = CHECK_QUESTIONS.filter((q) =>
    selectedGaps.includes(q.id)
  );

  const recommendedOrder: PillarId[] = (['seo', 'llmo', 'aeo', 'geo'] as PillarId[]).filter(
    (id) => selectedGaps.includes(id)
  );

  const summaryHeading =
    recommendedOrder.length === 0
      ? 'Check any statement that sounds familiar.'
      : recommendedOrder.length === 1
      ? `Start with ${recommendedOrder[0].toUpperCase()} first.`
      : `Suggested starting order: ${recommendedOrder
          .map((id) => id.toUpperCase())
          .join(' → ')}.`;

  return (
    <section className="mx-auto max-w-[1200px] px-6 lg:px-8 py-20 lg:py-28">
      {/* Comparison Matrix */}
      <div id="comparison" className="scroll-mt-20 mb-20 lg:mb-24">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#1D4ED8] mb-3 tracking-wide">
            At a glance
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1117] leading-[1.15]">
            Different goals, one steady foundation
          </h2>
        </div>

        <div className="overflow-x-auto border-t border-slate-900/15">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900/15 text-xs font-medium text-[#475569]">
                <th className="py-4 pr-6 w-[16%]">Approach</th>
                <th className="py-4 px-4 w-[24%]">Primary goal</th>
                <th className="py-4 px-4 w-[30%]">Best content to build</th>
                <th className="py-4 pl-4 w-[30%]">First move</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/10 text-sm">
              {PILLARS.map((pillar) => (
                <tr
                  key={pillar.id}
                  className="hover:bg-white/70 transition-colors"
                >
                  <td className="py-5 pr-6 align-top">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono tabular-nums text-xs text-[#1D4ED8]">
                        {pillar.index}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#0D1117]">
                        {pillar.acronym}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-4 align-top text-[#0D1117] font-medium">
                    {pillar.shortGoal}
                  </td>
                  <td className="py-5 px-4 align-top text-[#334155] leading-relaxed">
                    {pillar.whatYouPublish}
                  </td>
                  <td className="py-5 pl-4 align-top text-[#334155] leading-relaxed">
                    {pillar.firstMove}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive 4-Question Readiness Check */}
      <div
        id="self-check"
        className="scroll-mt-20 pt-16 border-t border-slate-900/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1D4ED8] mb-3 tracking-wide">
              Quick self-check
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1117] leading-[1.15]">
              Where would you feel the biggest lift?
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Select the gaps you notice today. We will suggest a sensible starting order and carry your selections straight into the review request below.
            </p>

            <div className="mt-8 bg-[#FFFFFF] border border-slate-900/10 rounded-xl p-6">
              <p className="font-display text-xl font-semibold text-[#0D1117] mb-2">
                {summaryHeading}
              </p>
              {activeRecommendations.length === 0 ? (
                <p className="text-sm text-[#475569] leading-relaxed">
                  You do not need to tackle all four at once. Most teams see the fastest clarity by picking one or two priority gaps first.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                  {recommendedOrder.map((id) => {
                    const item = CHECK_QUESTIONS.find((q) => q.id === id)!;
                    return (
                      <li key={id} className="leading-relaxed">
                        <span className="font-mono text-xs font-medium text-[#1D4ED8] mr-2">
                          {id.toUpperCase()}
                        </span>
                        {item.actionHint}
                      </li>
                    );
                  })}
                </ul>
              )}

              <button
                type="button"
                onClick={onBringToContact}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
              >
                <span>
                  {selectedGaps.length > 0
                    ? 'Include these priorities in my review'
                    : 'Request a free visibility check'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-900/10 border-y border-slate-900/10">
            {CHECK_QUESTIONS.map((q) => {
              const checked = selectedGaps.includes(q.id);
              return (
                <label
                  key={q.id}
                  className="flex items-start gap-4 py-6 cursor-pointer group hover:bg-white/60 px-3 -mx-3 rounded-lg transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleGap(q.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : 'bg-white border-slate-900/25 group-hover:border-[#1D4ED8]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#475569] mb-1">
                      <span className="font-mono font-medium text-[#1D4ED8]">
                        {q.id.toUpperCase()}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.gapLabel}</span>
                    </div>
                    <p className="text-[15px] sm:text-base font-medium text-[#0D1117] leading-snug">
                      {q.prompt}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
