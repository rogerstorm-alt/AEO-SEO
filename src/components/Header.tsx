import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/AI bystorm logoin blue.png';

interface HeaderProps {
  onRequestReview: () => void;
}

const NAV_LINKS = [
  { href: '#approaches', label: 'Four Goals' },
  { href: '#together', label: 'How They Connect' },
  { href: '#comparison', label: 'Comparison' },
  { href: '#self-check', label: 'Self-Check' },
];

export function Header({ onRequestReview }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F6F7F9]/92 backdrop-blur-md border-b border-slate-900/10'
          : 'bg-[#F6F7F9] border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#0D1117] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
        >
          <span className="block h-12 w-[72px] overflow-hidden rounded-md bg-black">
            <img src={logo} alt="AI by Storm" className="h-full w-full object-cover scale-[1.3]" />
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#0D1117] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestReview}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Request a Review
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0D1117] rounded-md hover:bg-slate-900/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-slate-900/10 px-6 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#0D1117]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 border-b border-slate-900/5 last:border-b-0 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestReview();
              }}
              className="mt-2 w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
            >
              Request a Review
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
