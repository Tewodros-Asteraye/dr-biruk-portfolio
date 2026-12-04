import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '@/data/content';
import { useActiveSection } from '@/hooks/useReveal';
import { useMagnetic } from '@/hooks/usePointer';
import { EASE } from '@/components/motion';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Header() {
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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.4 }}
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
        solid ? 'bg-white/85 shadow-lg shadow-slate-900/[0.06] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <button type="button" onClick={() => go('home')} className="group flex items-center gap-3">
            <motion.span
              whileHover={{ rotate: 8, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border transition-colors duration-500 ${
                solid ? 'border-emerald-100 bg-white shadow-sm' : 'border-white/20 bg-white/95 backdrop-blur'
              }`}
            >
              <img
                src="/dr-biruk-logo.png"
                alt="Dr. Biruk Tesfaye Alemu logo"
                className="h-full w-full object-cover"
              />
            </motion.span>
            <span className="hidden text-left sm:block">
              <span
                className={`block text-sm font-semibold leading-tight transition-colors duration-500 ${
                  solid ? 'text-slate-900' : 'text-white'
                }`}
              >
                Dr. Biruk Tesfaye Alemu
              </span>
              <span
                className={`block text-xs leading-tight transition-colors duration-500 ${
                  solid ? 'text-emerald-700' : 'text-emerald-300'
                }`}
              >
                Academic · Researcher · Entrepreneur
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 rounded-full border p-1 lg:flex" style={{ borderColor: solid ? 'rgb(226 232 240)' : 'rgba(255,255,255,0.12)', background: solid ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  solid
                    ? active === link.id ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    : active === link.id ? 'text-slate-950' : 'text-white/80 hover:text-white'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: solid ? 'rgb(5 150 105)' : 'rgb(52 211 153)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              ref={ctaRef}
              type="button"
              onClick={() => go('contact')}
              className="hidden inline-flex items-center rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg lg:inline-flex will-change-transform"
            >
              Work With Me
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors lg:hidden ${
                solid ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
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
            className="overflow-hidden border-t border-slate-100 bg-white/95 backdrop-blur-xl lg:hidden"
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
                    active === link.id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'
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
                className="mt-2 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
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
