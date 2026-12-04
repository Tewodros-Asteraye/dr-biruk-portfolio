import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PARTNER_TYPES } from '@/data/content';
import { EASE, StaggerGroup, StaggerItem, WordReveal } from '@/components/motion';

const INSTITUTIONS = [
  { name: 'Wolaita Sodo University', field: 'Higher education', logo: '/partner-wsu.png', prominent: true },
  { name: 'World Bank', field: 'Development finance', logo: '/partner-worldbank.png' },
  { name: 'UN Environment Programme (UNEP)', field: 'Environmental programme', logo: '/partner-unep.jpg' },
  { name: 'United Nations Development Programme (UNDP)', field: 'International development', logo: '/partner-undp.png' },
  { name: 'Ethiopian Ministry of Planning and Development', field: 'National development', logo: '/partner-mopd.png' },
  { name: 'Ethiopian Ministry of Agriculture', field: 'Public service', logo: '/partner-moa.png' },
  { name: 'International Livestock Research Institute (ILRI)', field: 'Agricultural research', logo: '/partner-ilri.png' },
];

const INSTITUTION_ROWS = [INSTITUTIONS.slice(0, 4), INSTITUTIONS.slice(4)];

export function Partnerships() {
  const reducedMotion = useReducedMotion();
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="partnerships" className="relative overflow-hidden bg-white py-20 sm:py-24">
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
                scrollTo('contact');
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

        <div className="mt-20">
          <div className="mb-7 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">Institutional Experience</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Working Across Institutions
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Professional engagement across academia, public service, international development, and agricultural research.
            </p>
          </div>

          <div className="space-y-1 overflow-hidden border-y border-slate-200 py-3" role="region" aria-label="Institutions Dr. Biruk has worked with">
            {INSTITUTION_ROWS.map((institutions, rowIndex) => {
              const rowItems = reducedMotion ? institutions : [...institutions, ...institutions];

              return (
                <div key={`institution-row-${rowIndex}`} className="group overflow-hidden">
                  <motion.div
                    className="flex w-max items-center gap-5"
                    animate={reducedMotion ? { x: 0 } : { x: rowIndex === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
                    transition={reducedMotion ? undefined : { duration: rowIndex === 0 ? 36 : 42, ease: 'linear', repeat: Infinity }}
                  >
                    {rowItems.map((institution, index) => (
                      <div
                        key={`${institution.name}-${index}`}
                        aria-hidden={index >= institutions.length}
                        className="flex h-32 w-48 shrink-0 flex-col items-center justify-center px-4 text-center sm:w-56"
                      >
                        <img
                          src={institution.logo}
                          alt={`${institution.name} logo`}
                          loading="lazy"
                          decoding="async"
                          className={`w-full object-contain ${institution.prominent ? 'h-16 max-w-[10rem]' : 'h-14 max-w-[10rem]'}`}
                        />
                        <span className="mt-2 block text-[10px] font-semibold uppercase tracking-wider text-emerald-800">{institution.field}</span>
                        <span className="mt-1 block text-xs font-semibold leading-snug text-slate-900">{institution.name}</span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
