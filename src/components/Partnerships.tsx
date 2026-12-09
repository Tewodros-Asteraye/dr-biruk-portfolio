import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE, StaggerGroup, StaggerItem, WordReveal } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

export function Partnerships() {
  const { content: { partnerTypes: PARTNER_TYPES } } = usePortfolioData();
  return (
    <section id="partnerships" className="relative scroll-mt-[var(--site-header-height)] overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-emerald-50 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: EASE }}
            className="lg:col-span-2"
          >
            <span className="inline-block rounded-full border border-emerald-200 bg-emerald-100/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              Collaboration
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Let's Build <span className="text-emerald-700"><WordReveal text="Partnerships" /></span> That Matter
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Open to professional relationships that promote knowledge exchange, joint research, business partnerships, investment, innovation, and sustainable development in Ethiopia, Africa, and internationally.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-emerald-600"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-3" gap={0.07}>
            {PARTNER_TYPES.map((type) => (
              <StaggerItem key={type.title} y={28}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="h-full rounded-2xl border border-slate-200 bg-stone-50 p-5 transition-colors duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-md"
                >
                  <p className="font-semibold text-slate-900">{type.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{type.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

      </div>
    </section>
  );
}
