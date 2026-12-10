import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { CONTACT_EMAIL, NAV_LINKS } from '@/data/content';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

export function Footer() {
  const { content: { profile: PROFILE } } = usePortfolioData();
  return (
    <footer className="relative overflow-hidden border-t border-emerald-200/70 bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-emerald-600/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 1.2px, transparent 1.5px)',
          backgroundSize: '11px 11px',
          maskImage: 'linear-gradient(90deg, transparent, black 80%, transparent)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pb-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center sm:gap-9">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="mx-auto flex h-24 w-64 items-center justify-center rounded-3xl border border-white bg-white/95 px-3 py-2 shadow-xl shadow-emerald-950/10"
            >
              <img
                src="/biruk-brand-logo.png"
                alt={`${PROFILE.name} logo`}
                className="max-h-full w-full object-contain"
                loading="lazy"
              />
            </motion.div>
            <p className="mt-5 font-display text-xl font-bold text-slate-950 sm:text-2xl">{PROFILE.name}</p>
            <p className="mt-2 max-w-3xl text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-emerald-900 sm:text-sm sm:tracking-[0.18em]">{PROFILE.title}</p>
          </motion.div>

          <nav aria-label="Footer navigation" className="flex max-w-5xl flex-wrap justify-center gap-x-2 gap-y-2 rounded-full border border-emerald-100 bg-white/70 px-3 py-3 shadow-sm sm:gap-x-3 sm:px-5">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.id}
                type="button"
                whileHover={{ y: -2, color: 'rgb(4 120 87)' }}
                onClick={() => scrollToSection(link.id)}
                className="rounded-full px-2 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-emerald-50 sm:px-2.5 sm:text-sm"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>

          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex max-w-full items-center gap-3 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700 sm:text-base">
            <span className="hidden h-px w-12 bg-emerald-300 sm:block" aria-hidden="true" />
            <span className="break-all">{CONTACT_EMAIL}</span>
            <span className="hidden h-px w-12 bg-emerald-300 sm:block" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 px-4 py-6 text-white shadow-[0_-10px_35px_rgba(6,78,59,0.12)] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-emerald-50/85 sm:text-sm">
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
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200/60 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-emerald-200 hover:bg-white/10 sm:text-sm"
          >
            <ArrowUp className="h-4 w-4" /> Back to Top
          </motion.button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('portfolio-admin-open'))}
            className="border-t border-emerald-100/25 pt-4 text-xs font-semibold text-emerald-50/90 transition-colors hover:text-white sm:border-l sm:border-t-0 sm:py-2 sm:pl-6"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
