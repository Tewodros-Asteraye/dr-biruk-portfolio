import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE, useInViewOnce } from '@/components/motion';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
};

export function SectionHeading({ eyebrow, title, description, align = 'center', dark = false }: SectionHeadingProps) {
  const { ref, visible } = useInViewOnce(0.2);
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
      className={`max-w-3xl ${alignment}`}
    >
      <motion.span
        variants={{ hidden: { opacity: 0, y: 18, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } } }}
        className={`inline-block rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : 'border-emerald-200 bg-emerald-100/70 text-emerald-700'
        }`}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }}
        className={`mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }}
          className={`mt-5 text-lg leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

const TONES = {
  white: 'bg-white',
  light: 'bg-stone-50',
  dark: 'bg-slate-950 text-white',
};

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'white' | 'dark';
  decorative?: boolean;
};

export function Section({ id, children, className = '', tone = 'white', decorative = false }: SectionProps) {
  return (
    <section id={id} className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${TONES[tone]} ${className}`}>
      {decorative && tone !== 'dark' && (
        <div
          className="pointer-events-none absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-emerald-100/50 blur-3xl"
          aria-hidden="true"
        />
      )}
      {decorative && tone === 'dark' && (
        <div
          className="pointer-events-none absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full bg-emerald-900/40 blur-3xl"
          aria-hidden="true"
        />
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
