import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, Globe2, GraduationCap, Handshake, Landmark, Leaf, Sprout, TrendingUp } from 'lucide-react';
import { EASE, StaggerGroup, StaggerItem, WordReveal } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

function partnerIcon(title: string) {
  if (/universit|academic/i.test(title)) return GraduationCap;
  if (/research|scientific/i.test(title)) return FlaskConical;
  if (/international|development org/i.test(title)) return Globe2;
  if (/climate|environment/i.test(title)) return Leaf;
  if (/investor|business/i.test(title)) return TrendingUp;
  if (/agricultur|technology/i.test(title)) return Sprout;
  if (/government|agenc/i.test(title)) return Landmark;
  return Handshake;
}

export function Partnerships() {
  const { content: { partnerTypes: PARTNER_TYPES } } = usePortfolioData();
  return (
    <section id="partnerships" className="relative scroll-mt-[var(--site-header-height)] overflow-hidden bg-gradient-to-br from-white via-white to-emerald-50/70 py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-emerald-100/60 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 top-0 h-96 w-96 rounded-full bg-gold-50/80 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: EASE }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/70 bg-gold-50/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-900">
              <Handshake className="h-3.5 w-3.5 text-gold-700" />
              Collaboration
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-[#101828] sm:text-4xl lg:text-5xl">
              Let's Build <span className="text-emerald-700"><WordReveal text="Partnerships" /></span> That Matter
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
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
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-gradient-to-r from-emerald-900 to-emerald-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2" gap={0.07}>
            {PARTNER_TYPES.map((type) => {
              const Icon = partnerIcon(type.title);
              return (
                <StaggerItem key={type.title} y={28}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group h-full rounded-2xl border border-emerald-100 bg-white/95 p-5 shadow-[0_8px_26px_rgba(6,61,56,0.05)] transition-all duration-300 hover:border-gold-300 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/10 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-emerald-900 transition-colors group-hover:border-emerald-800 group-hover:bg-emerald-800 group-hover:text-gold-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug text-[#101828]">{type.title}</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{type.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
