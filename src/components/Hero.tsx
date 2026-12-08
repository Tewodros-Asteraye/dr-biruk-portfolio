import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Briefcase, GraduationCap, Globe2, Leaf } from 'lucide-react';
import { useRef } from 'react';
import { useCountUp } from '@/hooks/useReveal';
import { useMagnetic } from '@/hooks/usePointer';
import { EASE, WordReveal } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

const ROLES = [
  { icon: GraduationCap, label: 'Academic' },
  { icon: Globe2, label: 'Researcher' },
  { icon: Briefcase, label: 'Entrepreneur' },
  { icon: Leaf, label: 'Climate Advocate' },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export function Hero() {
  const { content: { profile } } = usePortfolioData();
  const PROFILE = profile;
  const finalName = PROFILE.name.startsWith(PROFILE.shortName)
    ? PROFILE.name.slice(PROFILE.shortName.length).trim()
    : '';
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.25);
  const cta2Ref = useMagnetic<HTMLAnchorElement>(0.25);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={sectionRef} id="home" className="relative flex min-h-screen items-center overflow-hidden bg-[#f7f7f5] text-slate-900">
      <motion.div className="pointer-events-none absolute inset-0" style={reduced ? undefined : { y: bgY, scale: bgScale }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_45%,rgba(45,212,191,0.11),transparent_42%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_64%,rgba(15,118,110,0.035)_64.1%,transparent_64.4%)]" />
      </motion.div>

      <div className="pointer-events-none absolute -left-36 -top-40 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-100/40 blur-3xl" aria-hidden="true" />

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32"
      >
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <motion.span {...entrance(0.55)} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-800">
              <span className="h-px w-8 bg-teal-700" />
              {PROFILE.location}
            </motion.span>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl">
              <WordReveal text={PROFILE.shortName} delay={0.7} />
              {finalName && (
                <span className="mt-1 block text-teal-800">
                  <WordReveal text={finalName} delay={1.05} />
                </span>
              )}
            </h1>

            <motion.p {...entrance(1.3)} className="mt-5 max-w-2xl font-display text-xl leading-snug text-slate-700 sm:text-2xl">
              {PROFILE.title}
            </motion.p>

            <motion.p {...entrance(1.3)} className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE.headline}
            </motion.p>

            <motion.div {...entrance(1.45)} className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {ROLES.map(({ icon: Icon, label }) => (
                <motion.span
                  key={label}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <Icon className="h-4 w-4 text-teal-700" />
                  {label}
                </motion.span>
              ))}
            </motion.div>

            <motion.div {...entrance(1.6)} className="mt-10 flex flex-wrap gap-4">
              <motion.a
                ref={ctaRef}
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('about');
                }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center overflow-hidden rounded-md bg-teal-800 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 will-change-transform"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Discover My Journey</span>
              </motion.a>
              <motion.a
                ref={cta2Ref}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center rounded-md border border-slate-300 bg-white/70 px-7 py-3.5 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-teal-700 hover:bg-white will-change-transform"
              >
                Explore Collaboration
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            {...entrance(1.05)}
            className="lg:col-span-2"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-900/10" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-500/25" />
              <div className="pointer-events-none absolute right-[11%] top-[12%] z-10 h-3 w-3 rounded-full bg-amber-500 shadow-[0_0_0_7px_rgba(245,158,11,0.12)]" />
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative mx-auto max-w-[25rem] overflow-hidden rounded-t-[48%] rounded-b-2xl border-[8px] border-white bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)]"
              >
                <motion.img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  initial={{ scale: 1.15, filter: 'blur(12px)' }}
                  animate={{ scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
                  className="aspect-[4/5] w-full object-cover object-[50%_25%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-5 pt-16">
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-teal-100">PhD Business Administration · PhD Climate Adaptation</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
                className="absolute -bottom-5 -left-4 animate-float-delayed sm:-left-8"
              >
                <div className="rounded-xl border border-slate-200 bg-white/95 px-5 py-4 shadow-lg backdrop-blur">
                  <p className="font-display text-2xl font-bold text-teal-800">{PROFILE.heroStats[1]?.value}</p>
                  <p className="text-xs text-slate-600">{PROFILE.heroStats[1]?.label}</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.95, duration: 0.8, ease: EASE }}
                className="absolute -right-3 -top-5 animate-float sm:-right-6"
              >
                <div className="rounded-xl border border-slate-200 bg-white/95 px-5 py-4 shadow-lg backdrop-blur">
                  <p className="font-display text-2xl font-bold text-teal-800">{PROFILE.heroStats[0]?.value}</p>
                  <p className="text-xs text-slate-600">PhD Degrees</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...entrance(2.1)}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-slate-300/80 pt-8 sm:grid-cols-4"
        >
          {profile.heroStats.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} active />
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-teal-700"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </motion.button>
    </section>
  );
}

function StatItem({ value, label, active }: { value: number; label: string; active: boolean }) {
  const count = useCountUp(value, active);
  return (
    <div className="text-center sm:text-left">
      <p className="font-display text-3xl font-semibold text-teal-800 sm:text-4xl">
        {count}
        {value >= 10 ? '+' : ''}
      </p>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm">{label}</p>
    </div>
  );
}
