import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { CONTACT_EMAIL, NAV_LINKS } from '@/data/content';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

export function Footer() {
  const { content: { profile: PROFILE } } = usePortfolioData();
  return (
    <footer className="relative overflow-hidden border-t border-gold-500/30 bg-gradient-to-br from-[#063D38] via-[#063D38] to-[#032C29] text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(200, 164, 93, 0.38) 1px, transparent 1.4px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(90deg, transparent, black 65%, transparent)',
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
              className="mx-auto flex h-24 w-64 items-center justify-center rounded-3xl border border-gold-300/50 bg-white px-3 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.2)]"
            >
              <img
                src="/biruk-brand-logo.png"
                alt={`${PROFILE.name} logo`}
                className="max-h-full w-full object-contain"
                loading="lazy"
              />
            </motion.div>
            <p className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">{PROFILE.name}</p>
            <p className="mt-2 max-w-3xl text-xs font-medium uppercase leading-relaxed tracking-[0.14em] text-emerald-100 sm:text-sm sm:tracking-[0.18em]">{PROFILE.title}</p>
          </motion.div>

          <nav aria-label="Footer navigation" className="flex max-w-5xl flex-wrap justify-center gap-x-2 gap-y-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-3 shadow-sm backdrop-blur sm:gap-x-3 sm:px-5">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.id}
                type="button"
                whileHover={{ y: -2, color: '#D9C489' }}
                onClick={() => scrollToSection(link.id)}
                className="rounded-full px-2 py-1 text-xs font-semibold text-emerald-50 transition-colors hover:bg-white/10 sm:px-2.5 sm:text-sm"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>

          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex max-w-full items-center gap-3 text-sm font-semibold text-gold-300 transition-colors hover:text-gold-200 sm:text-base">
            <span className="hidden h-px w-12 bg-gold-500/60 sm:block" aria-hidden="true" />
            <span className="break-all">{CONTACT_EMAIL}</span>
            <span className="hidden h-px w-12 bg-gold-500/60 sm:block" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/10 px-4 py-6 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-emerald-100/80 sm:text-sm">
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
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-gold-300 hover:bg-white/10 sm:text-sm"
          >
            <ArrowUp className="h-4 w-4" /> Back to Top
          </motion.button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('portfolio-admin-open'))}
            className="border-t border-white/15 pt-4 text-xs font-semibold text-emerald-100/90 transition-colors hover:text-gold-200 sm:border-l sm:border-t-0 sm:py-2 sm:pl-6"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
