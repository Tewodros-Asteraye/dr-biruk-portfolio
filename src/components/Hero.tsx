import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Briefcase, Building2, FlaskConical, GraduationCap, Globe2, Leaf, UsersRound } from 'lucide-react';
import { useRef } from 'react';
import { useCountUp, useReveal } from '@/hooks/useReveal';
import { useMagnetic } from '@/hooks/usePointer';
import { EASE, WordReveal } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

const ROLES = [
  { icon: GraduationCap, label: 'Academic' },
  { icon: Globe2, label: 'Researcher' },
  { icon: Briefcase, label: 'Entrepreneur' },
  { icon: Leaf, label: 'Climate Advocate' },
];

export function Hero() {
  const { content: { profile } } = usePortfolioData();
  const PROFILE = profile;
  const { ref: statsRef, visible: statsVisible } = useReveal<HTMLDivElement>();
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
    <section ref={sectionRef} id="home" className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/70 text-slate-900">
      <motion.div className="pointer-events-none absolute inset-0" style={reduced ? undefined : { y: bgY, scale: bgScale }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_42%,rgba(16,185,129,0.16),transparent_42%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_6%_16%,rgba(153,246,228,0.22),transparent_30%)]" />
      </motion.div>

      <div
        className="pointer-events-none absolute right-[4%] top-[15%] hidden h-[25rem] w-[42%] opacity-40 lg:block"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(16, 185, 129, 0.28) 1.4px, transparent 1.7px)',
          backgroundSize: '10px 10px',
          maskImage: 'radial-gradient(ellipse, black 5%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-36 -top-40 h-96 w-96 rounded-full bg-emerald-100/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-100/60 blur-3xl" aria-hidden="true" />
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full text-emerald-700/10 sm:h-40" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 94c205 88 356 44 546 14 216-34 334 35 538 18 153-13 240-67 356-96v130H0z" />
        <path fill="currentColor" opacity=".45" d="M0 130c247 13 360-60 581-38 192 19 334 78 532 33 126-28 227-64 327-56v91H0z" />
      </svg>

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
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

            <motion.p {...entrance(1.3)} className="mt-5 max-w-2xl font-display text-xl leading-snug text-slate-800 sm:text-2xl">
              {PROFILE.title}
            </motion.p>

            <motion.p {...entrance(1.3)} className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE.headline}
            </motion.p>

            <motion.div {...entrance(1.45)} className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {ROLES.map(({ icon: Icon, label }) => (
                <motion.span
                  key={label}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                    <Icon className="h-4 w-4" />
                  </span>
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
                  scrollToSection('about');
                }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center overflow-hidden rounded-full bg-gradient-to-r from-emerald-700 to-teal-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-900/20 will-change-transform"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative inline-flex items-center gap-2">Discover My Journey <ArrowDown className="h-4 w-4 -rotate-90" /></span>
              </motion.a>
              <motion.a
                ref={cta2Ref}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center rounded-full border border-emerald-700/50 bg-white/80 px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-white hover:shadow-md will-change-transform"
              >
                Explore Collaboration
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            {...entrance(1.05)}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm px-2 pb-4 sm:px-5 lg:max-w-none lg:px-7">
              <div className="pointer-events-none absolute -inset-x-5 inset-y-3 rounded-[3rem] bg-gradient-to-br from-emerald-500/40 via-teal-300/20 to-emerald-800/30 blur-xl" />
              <div className="pointer-events-none absolute -inset-x-1 inset-y-2 rotate-[-4deg] rounded-[2.5rem_7rem_3rem_7rem] border-[5px] border-emerald-600/80" />
              <div className="pointer-events-none absolute -right-1 top-[12%] z-10 h-3 w-3 rounded-full bg-emerald-600 shadow-[0_0_0_7px_rgba(16,185,129,0.15)]" />
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative mx-auto max-w-[27rem] overflow-hidden rounded-[2.5rem_7rem_3rem_7rem] border-[7px] border-white bg-white shadow-[0_30px_75px_rgba(6,78,59,0.2)]"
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
                <div className="rounded-2xl border border-emerald-100 bg-white/95 px-5 py-4 shadow-xl shadow-emerald-950/10 backdrop-blur">
                  <p className="font-display text-2xl font-bold text-emerald-800">{PROFILE.heroStats[1]?.value}</p>
                  <p className="text-xs text-slate-600">{PROFILE.heroStats[1]?.label}</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.95, duration: 0.8, ease: EASE }}
                className="absolute -right-3 -top-5 animate-float sm:-right-6"
              >
                <div className="rounded-2xl border border-emerald-100 bg-white/95 px-5 py-4 shadow-xl shadow-emerald-950/10 backdrop-blur">
                  <p className="font-display text-2xl font-bold text-emerald-800">{PROFILE.heroStats[0]?.value}</p>
                  <p className="text-xs text-slate-600">PhD Degrees</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          ref={statsRef}
          {...entrance(2.1)}
          className="mt-14 grid grid-cols-2 gap-3 rounded-3xl border border-white/80 bg-white/90 p-3 shadow-[0_18px_50px_rgba(6,78,59,0.12)] backdrop-blur-md sm:grid-cols-4 sm:gap-0 sm:p-4"
        >
          {profile.heroStats.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} active={statsVisible} reduced={Boolean(reduced)} />
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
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

function StatItem({ value, label, active, reduced }: { value: number; label: string; active: boolean; reduced: boolean }) {
  const count = useCountUp(value, active && !reduced, 2000);
  const displayedCount = reduced && active ? value : count;
  const Icon = label.includes('Doctoral')
    ? GraduationCap
    : label.includes('Companies')
      ? Building2
      : label.includes('Countries')
        ? UsersRound
        : FlaskConical;
  return (
    <div className="flex items-center justify-center gap-3 rounded-2xl px-2 py-3 text-center sm:justify-start sm:px-4 sm:py-2 sm:text-left">
      <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 sm:flex">
        <Icon className="h-7 w-7" />
      </span>
      <div>
        <p className="font-display text-3xl font-semibold leading-none text-slate-900 sm:text-4xl">
          {displayedCount}
          {value >= 10 ? '+' : ''}
        </p>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">{label}</p>
      </div>
    </div>
  );
}
