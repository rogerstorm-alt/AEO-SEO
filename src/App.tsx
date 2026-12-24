import { useState } from 'react';
import logo from './assets/images/AI bystorm logoin blue.png';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { PillarsSection } from './components/PillarsSection';
import { TogetherExplorer } from './components/TogetherExplorer';
import { ComparisonAndCheck } from './components/ComparisonAndCheck';
import { ContactSection } from './components/ContactSection';
import { ResilientImage } from './components/ResilientImage';
import { HERO_IMAGE, PILLARS, type PillarId } from './data/pillars';

export default function App() {
  const [activeExplorerPillar, setActiveExplorerPillar] = useState<PillarId>('seo');
  const [highlightedPillar, setHighlightedPillar] = useState<PillarId | null>(null);
  const [selectedGaps, setSelectedGaps] = useState<PillarId[]>([]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToPillar = (id: PillarId) => {
    setHighlightedPillar(id);
    scrollToId(`pillar-${id}`);
    window.setTimeout(() => setHighlightedPillar(null), 2200);
  };

  const handleExploreInSystem = (id: PillarId) => {
    setActiveExplorerPillar(id);
    scrollToId('together');
  };

  const handleToggleGap = (id: PillarId) => {
    setSelectedGaps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F7F9] text-[#0D1117] flex flex-col">
      <Header onRequestReview={() => scrollToId('contact')} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-6 lg:px-8 pt-10 lg:pt-14 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium text-[#1D4ED8] mb-5 tracking-wide">
                Search &amp; AI visibility briefing
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-semibold tracking-tight text-[#0D1117] leading-[1.1]">
                Ranking on Google, getting cited in an AI answer, and having ChatGPT describe your business accurately are different goals.
              </h1>

              <p className="mt-6 text-lg text-[#334155] leading-relaxed max-w-xl">
                Here’s where each approach helps—and how SEO, GEO, AEO, and LLMO reinforce one another so buyers find you, trust you, and reach out.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => scrollToId('together')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>See how they work together</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D1117] hover:text-[#1D4ED8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
                >
                  <span>Request a quick review</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#E5E9F0] border border-slate-900/10">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Translucent optical glass blocks refracting cobalt light across slate paper, symbolizing four connected search and AI visibility goals"
                  fallbackLabel="AI by Storm Visual"
                  priority
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1117]/80 via-[#0D1117]/35 to-transparent p-6 sm:p-7">
                  <p className="text-xs text-white/80 mb-1">One system, four lenses</p>
                  <p className="text-sm sm:text-[15px] font-medium text-white leading-snug max-w-sm">
                    Traditional search, direct answers, AI citations, and brand accuracy—working in alignment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-goal orientation strip below hero split */}
          <div className="mt-12 lg:mt-14 border-y border-slate-900/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-0">
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleJumpToPillar(pillar.id)}
                className={`group text-left py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-start justify-between gap-4 hover:bg-white/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] ${
                  idx > 0 ? 'lg:border-l lg:border-slate-900/10' : ''
                } ${idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-slate-900/10' : ''} ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-slate-900/10' : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono tabular-nums text-xs text-[#1D4ED8]">
                      {pillar.index}
                    </span>
                    <span className="font-display text-lg font-semibold text-[#0D1117]">
                      {pillar.acronym}
                    </span>
                  </div>
                  <p className="text-sm text-[#475569]">{pillar.shortGoal}</p>
                </div>
                <ArrowDownRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#1D4ED8] transition-colors shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </section>

        <PillarsSection
          highlightedPillar={highlightedPillar}
          onExploreInSystem={handleExploreInSystem}
        />

        <TogetherExplorer
          activePillar={activeExplorerPillar}
          onChangePillar={setActiveExplorerPillar}
        />

        <ComparisonAndCheck
          selectedGaps={selectedGaps}
          onToggleGap={handleToggleGap}
          onBringToContact={() => scrollToId('contact')}
        />

        <ContactSection
          selectedGaps={selectedGaps}
          onToggleGap={handleToggleGap}
        />
      </main>

      <footer className="border-t border-slate-900/10 bg-[#F6F7F9]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#475569]">
          <a
            href="#top"
            className="font-display text-base font-semibold text-[#0D1117] whitespace-nowrap"
          >
            <span className="block h-14 w-[84px] overflow-hidden rounded-md bg-black">
            <img src={logo} alt="AI by Storm" className="h-full w-full object-cover scale-[1.3]" />
          </span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <a href="#approaches" className="hover:text-[#0D1117] transition-colors whitespace-nowrap">
              Four Goals
            </a>
            <a href="#together" className="hover:text-[#0D1117] transition-colors whitespace-nowrap">
              How They Connect
            </a>
            <a href="#comparison" className="hover:text-[#0D1117] transition-colors whitespace-nowrap">
              Comparison
            </a>
            <a href="#contact" className="hover:text-[#0D1117] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#64748B] whitespace-nowrap">
            © 2026 AI by Storm · (941) 545-9772
          </p>
        </div>
      </footer>
    </div>
  );
}
