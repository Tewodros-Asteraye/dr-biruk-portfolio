import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '@/data/content';
import { EASE } from '@/components/motion';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 pb-10 pt-14">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent"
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
            <motion.span
              whileHover={{ rotate: 8, scale: 1.06 }}
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 font-display text-xl font-bold text-white"
            >
              B
            </motion.span>
            <p className="mt-4 font-display text-lg font-bold text-white">{PROFILE.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-emerald-400">{PROFILE.title}</p>
          </motion.div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.id}
                type="button"
                whileHover={{ y: -2, color: 'rgb(110 231 183)' }}
                onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm text-slate-400 transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>

          <a href={`mailto:${PROFILE.email}`} className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400">
            {PROFILE.email}
          </a>

          <div className="flex w-full flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
            <p className="text-xs text-slate-500">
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
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
            >
              Back to Top <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
