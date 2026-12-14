import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, BookOpen, Globe2, Quote, Briefcase, FlaskConical } from 'lucide-react';
import { useRef } from 'react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

const PILLARS = [
  { icon: Award, title: 'Academic Excellence', text: 'Two doctoral degrees spanning business administration and climate adaptation.' },
  { icon: FlaskConical, title: 'Scientific Research & Innovation', text: ' Driving scientific discovery and innovation for sustainable development.' },
  { icon: BookOpen, title: 'Research & Knowledge', text: 'Applied research connecting scholarship with real development challenges.' },
  { icon: Briefcase, title: 'Entrepreneurship', text: 'Founder and CEO across climate, fintech, and agribusiness ventures.' },
  { icon: Globe2, title: 'Global Engagement', text: 'International exposure across research, business, and institutional networks.' },
];

export function About() {
  const { content: { profile } } = usePortfolioData();
  const { about: ABOUT } = profile;
  const PROFILE = profile;
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgWrapRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <Section id="about" tone="white" decorative className="bg-gradient-to-br from-white via-[#FAFAF7] to-emerald-50/40">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            About <span className="text-emerald-700">Dr. Biruk Tesfaye Alemu</span>
          </>
        }
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="mx-auto w-full max-w-lg lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative px-2 pb-3"
          >
            <div className="absolute -inset-1 rotate-[-3deg] rounded-[2.5rem] bg-gradient-to-br from-gold-400/80 via-emerald-200/70 to-emerald-800/40 shadow-xl shadow-emerald-900/10" aria-hidden="true" />
            <div className="absolute -inset-4 rounded-[2.5rem] bg-emerald-200/40 blur-2xl" aria-hidden="true" />
            <div ref={imgWrapRef} className="relative overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-2xl shadow-emerald-950/15">
              <motion.img
                src={PROFILE.aboutPhoto ?? PROFILE.photo}
                alt={PROFILE.name}
                style={{ y: imgY, scale: imgScale }}
                className="aspect-[4/5] w-full object-cover will-change-transform"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="relative z-10 mx-3 -mt-8 rounded-3xl border border-emerald-100/80 bg-white/95 p-6 shadow-xl shadow-emerald-950/10 backdrop-blur sm:mx-6"
          >
            <Quote className="h-7 w-7 fill-gold-100 text-gold-700" />
            <p className="mt-3 font-display text-base italic leading-relaxed text-slate-700 sm:text-lg">
              Knowledge, innovation, and entrepreneurship must work together to create meaningful economic and social impact.
            </p>
            <p className="mt-3 text-sm font-semibold text-emerald-900">{PROFILE.name}</p>
          </motion.div>
        </div>

        <div>
          <StaggerGroup className="space-y-5">
            {ABOUT.paragraphs.map((paragraph, i) => (
              <StaggerItem key={i}>
                <p className="text-base leading-8 text-slate-600 sm:text-lg">{paragraph}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2" gap={0.09}>
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group h-full rounded-2xl border border-emerald-100/90 border-l-2 border-l-gold-500/80 bg-white/95 p-5 shadow-[0_8px_26px_rgba(6,61,56,0.05)] transition-all duration-300 hover:border-gold-300 hover:bg-white hover:shadow-lg hover:shadow-emerald-950/10 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-200/70 bg-gold-50 text-emerald-900 transition-colors duration-300 group-hover:border-emerald-800 group-hover:bg-emerald-800 group-hover:text-gold-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-semibold text-[#101828]">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-2 rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 p-3 shadow-xl shadow-emerald-950/20 sm:grid-cols-4 sm:gap-0 sm:p-4" gap={0.08}>
            {ABOUT.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-2xl px-2 py-4 text-center transition-colors hover:bg-white/5 sm:px-3"
                >
                  <p className="font-display text-3xl font-bold text-gold-300">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-xs text-emerald-50/80">{stat.label}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
