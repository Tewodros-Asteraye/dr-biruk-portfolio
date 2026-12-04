import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Briefcase, GraduationCap, Globe2, Leaf } from 'lucide-react';
import { useRef } from 'react';
import { PROFILE } from '@/data/content';
import { useCountUp } from '@/hooks/useReveal';
import { useMagnetic } from '@/hooks/usePointer';
import { EASE, WordReveal } from '@/components/motion';

const ROLES = [
  { icon: GraduationCap, label: 'Academic' },
  { icon: Globe2, label: 'Researcher' },
  { icon: Briefcase, label: 'Entrepreneur' },
  { icon: Leaf, label: 'Climate Advocate' },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export function Hero() {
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
    <section ref={sectionRef} id="home" className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
      <motion.div className="absolute inset-0" style={reduced ? undefined : { y: bgY, scale: bgScale }}>
        <img
          src="https://images.pexels.com/photos/4320449/pexels-photo-4320449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/85 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.18),transparent_55%)]" />
      </motion.div>

      <div className="absolute -left-24 -top-24 h-96 w-96 animate-float rounded-full bg-emerald-600/20 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 h-80 w-80 animate-float-delayed rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <motion.span {...entrance(0.55)} className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Addis Ababa, Ethiopia
            </motion.span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              <WordReveal text="Dr. Biruk Tesfaye" delay={0.7} />
              <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent">
                <WordReveal text="Alemu" delay={1.05} />
              </span>
            </h1>

            <motion.p {...entrance(1.3)} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {PROFILE.headline}
            </motion.p>

            <motion.div {...entrance(1.45)} className="mt-8 flex flex-wrap gap-2.5">
              {ROLES.map(({ icon: Icon, label }) => (
                <motion.span
                  key={label}
                  whileHover={{ y: -3, borderColor: 'rgba(52,211,153,0.5)' }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur"
                >
                  <Icon className="h-4 w-4 text-emerald-400" />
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
                className="group relative inline-flex items-center overflow-hidden rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 will-change-transform"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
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
                className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors duration-200 hover:border-white/40 hover:bg-white/10 will-change-transform"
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
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-500/30 via-transparent to-teal-500/20 blur-2xl" />
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl"
              >
                <motion.img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  initial={{ scale: 1.15, filter: 'blur(12px)' }}
                  animate={{ scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 pt-16">
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-emerald-300">PhD Business Administration · PhD Climate Adaptation</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
                className="absolute -bottom-5 -left-4 animate-float-delayed sm:-left-8"
              >
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur">
                  <p className="font-display text-2xl font-bold text-emerald-400">6</p>
                  <p className="text-xs text-slate-400">Companies Led</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.95, duration: 0.8, ease: EASE }}
                className="absolute -right-3 -top-5 animate-float sm:-right-6"
              >
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur">
                  <p className="font-display text-2xl font-bold text-emerald-400">2</p>
                  <p className="text-xs text-slate-400">PhD Degrees</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...entrance(2.1)}
          className="mt-20 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4"
        >
          {[
            { value: 2, label: 'Doctoral Degrees' },
            { value: 6, label: 'Companies Led' },
            { value: 15, label: 'Countries Visited' },
            { value: 10, label: 'Research Areas' },
          ].map((stat) => (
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
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-emerald-400"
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
      <p className="font-display text-3xl font-bold text-emerald-400 sm:text-4xl">
        {count}
        {value >= 10 ? '+' : ''}
      </p>
      <p className="mt-1 text-xs text-slate-400 sm:text-sm">{label}</p>
    </div>
  );
}
