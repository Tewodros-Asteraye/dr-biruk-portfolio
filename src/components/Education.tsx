import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

export function Education() {
  const { content: { education: EDUCATION } } = usePortfolioData();
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 0.85', 'end 0.6'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="education" tone="light" decorative className="bg-gradient-to-b from-[#FAFAF7] via-emerald-50/35 to-[#FAFAF7]">
      <SectionHeading
        eyebrow="Academic Background"
        title="Academic Qualifications"
        description="A journey of scholarly achievement across two continents — two doctoral degrees, a doctoral candidacy in economics, two master's degrees, and a bachelor's degree in management."
      />

      <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
        <div ref={lineRef} className="absolute bottom-2 left-[1.4rem] top-2 sm:left-1/2">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-[2px] origin-top bg-gradient-to-b from-emerald-700 via-gold-400 to-emerald-100"
          />
        </div>

        <div className="space-y-8 sm:space-y-12">
          {EDUCATION.map((edu, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={`${edu.degree}-${edu.institution}`} className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${isLeft ? 'sm:pr-14' : 'sm:ml-auto sm:pl-14'}`}>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className={`absolute left-4 top-7 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-emerald-900 text-gold-200 shadow-lg shadow-emerald-900/20 ring-1 ring-gold-400/60 sm:left-auto ${
                    isLeft ? 'sm:left-full' : 'sm:left-0'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 50, rotate: isLeft ? -1.5 : 1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                  whileHover={{ y: -6 }}
                  className={`group w-full rounded-3xl border border-emerald-100 bg-white/95 p-6 shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10 sm:p-7 ${
                    isLeft ? 'sm:text-right' : ''
                  }`}
                >
                  <span className="inline-block rounded-full border border-gold-200 bg-gold-50 px-3.5 py-1.5 text-xs font-bold text-emerald-900 transition-colors duration-300 group-hover:border-emerald-800 group-hover:bg-emerald-800 group-hover:text-white">
                    {edu.year}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-slate-950 sm:text-xl">
                    {edu.degree} in {edu.field}
                  </h3>
                  <div className={`mt-4 flex items-center gap-3 ${isLeft ? 'sm:flex-row-reverse' : ''}`}>
                    {edu.logo ? (
                      <span className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gold-200/60 bg-[#FAFAF7] p-1.5 shadow-sm">
                        <img
                          src={edu.logo}
                          alt={`${edu.institution} logo`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold-200 bg-gold-50 font-display font-bold text-emerald-900 shadow-sm"
                      >
                        <span className={edu.institutionMark.length > 4 ? 'text-[10px] tracking-tight' : 'text-lg'}>
                          {edu.institutionMark}
                        </span>
                      </span>
                    )}
                    <div className={`min-w-0 ${isLeft ? 'sm:text-right' : ''}`}>
                      <p className="font-semibold text-slate-900">{edu.institution}</p>
                      <p className={`mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-700 ${isLeft ? 'sm:justify-end' : ''}`}>
                        <img
                          src={`/flags/${edu.flagCode}.png`}
                          alt=""
                          loading="lazy"
                          className="h-5 w-[1.875rem] rounded-sm border border-slate-200 bg-white object-contain"
                        />
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.country}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{edu.description}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
