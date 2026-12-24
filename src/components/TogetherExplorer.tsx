import { useEffect, useState } from 'react';
import { ArrowRight, Play, Pause, Check, AlertCircle } from 'lucide-react';
import { BUYER_SCENARIOS, PILLARS, type PillarId } from '../data/pillars';

const FLOW_ORDER: PillarId[] = ['seo', 'aeo', 'geo', 'llmo'];

const FLOW_ROLES: Record<PillarId, string> = {
  seo: 'Gets you found',
  aeo: 'Answers fast',
  geo: 'Earns citations',
  llmo: 'Keeps facts true',
};

interface TogetherExplorerProps {
  activePillar: PillarId;
  onChangePillar: (id: PillarId) => void;
}

export function TogetherExplorer({
  activePillar,
  onChangePillar,
}: TogetherExplorerProps) {
  const [scenarioId, setScenarioId] = useState(BUYER_SCENARIOS[0].id);
  const [mode, setMode] = useState<'with' | 'without'>('with');
  const [isPlaying, setIsPlaying] = useState(false);

  const activeScenario =
    BUYER_SCENARIOS.find((s) => s.id === scenarioId) ?? BUYER_SCENARIOS[0];
  const preview = activeScenario.stages[activePillar];
  const activeMeta = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      const idx = FLOW_ORDER.indexOf(activePillar);
      const next = FLOW_ORDER[(idx + 1) % FLOW_ORDER.length];
      onChangePillar(next);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, activePillar, onChangePillar]);

  const handleSelectPillar = (id: PillarId) => {
    setIsPlaying(false);
    onChangePillar(id);
  };

  return (
    <section
      id="together"
      className="bg-[#0D1117] text-[#F8FAFC] py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#93C5FD] mb-3 tracking-wide">
              The full picture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.12]">
              See how they work together.
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
              Each layer supports the next. Pick a real buyer moment below and step through what happens when every goal is aligned—versus when even one piece is missing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Buyer scenario"
              className="inline-flex items-center p-1 rounded-lg bg-[#151B24] border border-white/10"
            >
              {BUYER_SCENARIOS.map((scenario) => {
                const selected = scenario.id === scenarioId;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setIsPlaying(false);
                      setScenarioId(scenario.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                      selected
                        ? 'bg-white text-[#0D1117]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-sm text-[#94A3B8] mb-8 max-w-3xl">
          Scenario: {activeScenario.summary}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive 4-stage connected chain */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#151B24] rounded-xl border border-white/10 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-white/10">
                <span className="text-xs font-medium text-[#CBD5E1]">
                  Buyer visibility chain
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] rounded-sm"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play journey</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col">
                {FLOW_ORDER.map((id, idx) => {
                  const pillar = PILLARS.find((p) => p.id === id)!;
                  const active = id === activePillar;
                  const stepNumber = String(idx + 1).padStart(2, '0');

                  return (
                    <div key={id} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => handleSelectPillar(id)}
                        className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                          active
                            ? 'bg-[#1D4ED8]/20 border-[#60A5FA] text-white'
                            : 'bg-transparent border-white/8 text-[#CBD5E1] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span
                            className={`font-mono tabular-nums text-xs ${
                              active ? 'text-[#93C5FD]' : 'text-[#64748B]'
                            }`}
                          >
                            {stepNumber}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2.5 flex-wrap">
                              <span className="font-display text-lg font-semibold tracking-tight">
                                {pillar.acronym}
                              </span>
                              <span
                                className={`text-xs ${
                                  active ? 'text-[#DBEAFE]' : 'text-[#94A3B8]'
                                }`}
                              >
                                {FLOW_ROLES[id]}
                              </span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            active
                              ? 'text-[#93C5FD] translate-x-0.5'
                              : 'text-[#64748B]'
                          }`}
                        />
                      </button>

                      {idx < FLOW_ORDER.length - 1 && (
                        <div className="pl-7 h-5 flex items-center" aria-hidden="true">
                          <svg width="2" height="20" viewBox="0 0 2 20" fill="none">
                            <line
                              x1="1"
                              y1="0"
                              x2="1"
                              y2="20"
                              stroke={active ? '#60A5FA' : 'rgba(255,255,255,0.18)'}
                              strokeWidth="1.5"
                              className={active ? 'flow-dash' : undefined}
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subtle feedback loop note */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <svg
                viewBox="0 0 360 28"
                className="w-full h-7 mb-2"
                aria-hidden="true"
                fill="none"
              >
                <path
                  d="M8 14 H348"
                  stroke="rgba(147,197,253,0.45)"
                  strokeWidth="1.25"
                  className="flow-dash"
                />
                <circle cx="8" cy="14" r="3" fill="#60A5FA" />
                <circle cx="122" cy="14" r="2.5" fill="#93C5FD" />
                <circle cx="236" cy="14" r="2.5" fill="#93C5FD" />
                <circle cx="348" cy="14" r="3" fill="#60A5FA" />
              </svg>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Consistent facts reinforce every step: strong SEO feeds citations, direct answers reduce friction, and LLMO protects your reputation across the web.
              </p>
            </div>
          </div>

          {/* Right: Live Buyer Preview */}
          <div className="lg:col-span-7 flex flex-col bg-[#151B24] rounded-xl border border-white/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                <span className="font-mono text-[#93C5FD]">{activeMeta.acronym}</span>
                <span aria-hidden="true">·</span>
                <span>{preview.surface}</span>
              </div>

              <div
                role="tablist"
                aria-label="Comparison view"
                className="inline-flex items-center p-1 rounded-lg bg-[#0D1117] border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'without'}
                  onClick={() => setMode('without')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                    mode === 'without'
                      ? 'bg-white/14 text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  Without {activeMeta.acronym}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'with'}
                  onClick={() => setMode('with')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                    mode === 'with'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  With {activeMeta.acronym}
                </button>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-[#94A3B8] mb-1.5">What the buyer types</p>
              <p className="font-mono text-sm text-[#F1F5F9] bg-[#0D1117] border border-white/10 rounded-lg px-4 py-3">
                “{preview.query}”
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-between bg-[#0D1117] border border-white/10 rounded-xl p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium mb-4">
                  {mode === 'with' ? (
                    <>
                      <Check className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                      <span className="text-[#93C5FD]">Aligned experience</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                      <span className="text-[#FDE68A]">Missed opportunity</span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-2xl font-semibold text-white tracking-tight mb-3">
                  {mode === 'with' ? preview.withTitle : preview.withoutTitle}
                </h3>

                <p className="text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed">
                  {mode === 'with' ? preview.withBody : preview.withoutBody}
                </p>

                {mode === 'with' && preview.withCitation && (
                  <p className="mt-4 font-mono text-xs text-[#93C5FD]">
                    {preview.withCitation}
                  </p>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#E2E8F0]">
                  {mode === 'with' ? preview.withNote : preview.withoutNote}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const idx = FLOW_ORDER.indexOf(activePillar);
                    const next = FLOW_ORDER[(idx + 1) % FLOW_ORDER.length];
                    handleSelectPillar(next);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] rounded-sm"
                >
                  <span>
                    Next: {PILLARS.find((p) => p.id === FLOW_ORDER[(FLOW_ORDER.indexOf(activePillar) + 1) % FLOW_ORDER.length])?.acronym}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
