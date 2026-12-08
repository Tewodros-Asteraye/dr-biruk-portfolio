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
    <Section id="education" tone="white">
      <SectionHeading
        eyebrow="Academic Background"
        title="Academic Qualifications"
        description="A journey of scholarly achievement across two continents — two doctoral degrees, a doctoral candidacy in economics, two master's degrees, and a bachelor's degree in management."
      />

      <div className="relative mx-auto mt-16 max-w-3xl">
        <div ref={lineRef} className="absolute bottom-2 left-[1.4rem] top-2 sm:left-1/2">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-px origin-top bg-gradient-to-b from-emerald-500 via-emerald-300 to-transparent"
          />
        </div>

        <div className="space-y-10">
          {EDUCATION.map((edu, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={`${edu.degree}-${edu.institution}`} className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${isLeft ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'}`}>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className={`absolute left-4 top-6 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-emerald-600 text-white shadow-lg sm:left-auto ${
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
                  className={`group w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-emerald-300 hover:shadow-xl ${
                    isLeft ? 'sm:text-right' : ''
                  }`}
                >
                  <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    {edu.year}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <div className={`mt-4 flex items-center gap-3 ${isLeft ? 'sm:flex-row-reverse' : ''}`}>
                    {edu.logo ? (
                      <span className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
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
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 font-display font-bold text-emerald-800 shadow-sm"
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
