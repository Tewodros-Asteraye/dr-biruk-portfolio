import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

export function Footer() {
  const { content: { profile: PROFILE } } = usePortfolioData();
  return (
    <footer className="relative overflow-hidden border-t border-teal-900/10 bg-[#bed9d6] pb-10 pt-14">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-700/40 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="mx-auto flex h-24 w-64 items-center justify-center rounded-2xl bg-white px-3 py-2 shadow-lg"
            >
              <img
                src="/biruk-brand-logo.png"
                alt={`${PROFILE.name} logo`}
                className="max-h-full w-full object-contain"
                loading="lazy"
              />
            </motion.div>
            <p className="mt-4 font-display text-lg font-bold text-slate-900">{PROFILE.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-teal-900">{PROFILE.title}</p>
          </motion.div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.id}
                type="button"
                whileHover={{ y: -2, color: 'rgb(110 231 183)' }}
                onClick={() => scrollToSection(link.id)}
                className="text-sm text-slate-700 transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>

          <a href={`mailto:${PROFILE.email}`} className="text-sm font-medium text-slate-800 transition-colors hover:text-teal-800">
            {PROFILE.email}
          </a>

          <div className="flex w-full flex-col items-center gap-4 border-t border-teal-900/15 pt-6 sm:flex-row sm:justify-between">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
                if (lenis) lenis.scrollTo(0, { duration: 1.6 });
                else window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-md border border-teal-900/20 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-900"
            >
              Back to Top <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('portfolio-admin-open'))}
              className="text-xs text-slate-600 transition-colors hover:text-teal-900"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
