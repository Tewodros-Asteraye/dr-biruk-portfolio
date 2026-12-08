import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, BookOpen, Globe2, Quote, Briefcase } from 'lucide-react';
import { useRef } from 'react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

const PILLARS = [
  { icon: Award, title: 'Academic Excellence', text: 'Two doctoral degrees spanning business administration and climate adaptation.' },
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
    <Section id="about" tone="light" decorative>
      <SectionHeading
        eyebrow="About"
        title={
          <>
            About <span className="text-emerald-700">Dr. Biruk Tesfaye Alemu</span>
          </>
        }
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-3xl bg-emerald-200/60 blur-2xl" aria-hidden="true" />
            <div ref={imgWrapRef} className="relative overflow-hidden rounded-3xl shadow-xl">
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
            className="mt-6 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
          >
            <Quote className="h-6 w-6 text-emerald-600" />
            <p className="mt-3 italic leading-relaxed text-slate-700">
              Knowledge, innovation, and entrepreneurship must work together to create meaningful economic and social impact.
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">{PROFILE.name}</p>
          </motion.div>
        </div>

        <div className="lg:col-span-3">
          <StaggerGroup className="space-y-5">
            {ABOUT.paragraphs.map((paragraph, i) => (
              <StaggerItem key={i}>
                <p className="text-lg leading-relaxed text-slate-600">{paragraph}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2" gap={0.09}>
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-emerald-300 hover:shadow-lg"
                >
                  <motion.div
                    whileHover={{ rotate: -8, scale: 1.1 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" gap={0.08}>
            {ABOUT.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-slate-950 p-5 text-center"
                >
                  <p className="font-display text-3xl font-bold text-emerald-400">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
