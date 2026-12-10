import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';
import { useActiveSection } from '@/hooks/useReveal';
import { useMagnetic } from '@/hooks/usePointer';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Header() {
  const { content: { profile } } = usePortfolioData();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const ctaRef = useMagnetic<HTMLButtonElement>(0.3);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.4 }}
      data-site-header
      className={`fixed inset-x-0 top-0 z-[60] border-b border-emerald-950/10 bg-[#FAFAF7]/92 backdrop-blur-2xl transition-all duration-500 ${
        solid ? 'shadow-[0_12px_36px_rgba(6,61,56,0.10)]' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <button type="button" onClick={() => go('home')} className="group flex items-center gap-3">
            <motion.span
              whileHover={{ rotate: 8, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border transition-colors duration-500 ${
                solid ? 'border-gold-400/70 bg-white shadow-md' : 'border-gold-300/60 bg-white/95 shadow-sm backdrop-blur'
              }`}
            >
              <img
                src="/dr-biruk-logo.png"
                alt={`${profile.name} logo`}
                className="h-full w-full object-cover"
              />
            </motion.span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold leading-tight text-[#101828]">
                {profile.name}
              </span>
              <span className="block text-xs font-medium leading-tight text-emerald-700">
                Academic · Researcher · Entrepreneur
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-0 xl:gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`relative whitespace-nowrap rounded-full px-1.5 py-2 text-[0.64rem] font-semibold transition-colors duration-300 after:absolute after:inset-x-2 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300 xl:px-2.5 xl:text-[0.7rem] ${
                  active === link.id ? 'bg-emerald-900/[0.06] text-emerald-900 after:scale-x-100' : 'text-slate-700 hover:bg-emerald-900/[0.04] hover:text-emerald-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              ref={ctaRef}
              type="button"
              onClick={() => go('contact')}
              className="hidden shrink-0 items-center whitespace-nowrap rounded-full border border-gold-400/50 bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(6,61,56,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg lg:inline-flex will-change-transform"
            >
              Work With Me
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-900/10 text-emerald-950 transition-colors hover:bg-emerald-50 lg:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden border-t border-emerald-900/10 bg-[#FAFAF7]/98 shadow-xl backdrop-blur-2xl lg:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-2">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: EASE }}
                  className={`block w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active === link.id ? 'bg-emerald-900 text-white shadow-sm' : 'text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                type="button"
                onClick={() => go('contact')}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * NAV_LINKS.length, duration: 0.4, ease: EASE }}
                className="mt-2 w-full rounded-xl border border-gold-400/50 bg-emerald-900 px-4 py-3 text-sm font-semibold text-white shadow-sm"
              >
                Work With Me
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
