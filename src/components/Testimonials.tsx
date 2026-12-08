import { motion } from 'framer-motion';
import { Expand, Quote, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Testimonial } from '@/data/content';
import { Section, SectionHeading } from '@/components/ui';
import { EASE } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

export function Testimonials() {
  const { content: { testimonials: TESTIMONIALS } } = usePortfolioData();
  const [activeTestimonial, setActiveTestimonial] = useState<Testimonial | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeTestimonial) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveTestimonial(null);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus();
    };
  }, [activeTestimonial]);

  const openTestimonial = (testimonial: Testimonial, trigger: HTMLButtonElement) => {
    openerRef.current = trigger;
    setActiveTestimonial(testimonial);
  };

  return (
    <Section id="testimonials" tone="light" decorative>
      <SectionHeading
        eyebrow="Testimonials"
        title="Words from collaborators"
        description="Perspectives from academic colleagues, international partners, and institutional leaders."
      />

      <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
        Sample placeholder testimonials for layout only. Replace these with verified endorsements before publication.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((testimonial, index) => (
          <motion.button
            key={testimonial.id}
            type="button"
            onClick={(event) => openTestimonial(testimonial, event.currentTarget)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -5 }}
            className="group flex h-full min-h-[18rem] flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-shadow duration-300 hover:border-teal-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            aria-label={`Read full testimonial from ${testimonial.name}`}
          >
            <div className="flex items-start gap-3">
              <Quote className="mt-0.5 h-6 w-6 shrink-0 fill-teal-100 text-teal-700" aria-hidden="true" />
              <span className="min-w-0 flex-1 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-center text-[0.62rem] font-bold uppercase leading-snug tracking-[0.1em] text-teal-800">
                {testimonial.role}
              </span>
              <Expand className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-teal-700" aria-hidden="true" />
            </div>

            <p className="mt-5 line-clamp-4 flex-1 font-display text-base italic leading-relaxed text-slate-700">
              “{testimonial.quote}”
            </p>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
              <img
                src={testimonial.avatar}
                alt=""
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-full border border-teal-100 object-cover"
              />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-slate-900">{testimonial.name}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                  {testimonial.title}, {testimonial.organization}
                </span>
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {activeTestimonial && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveTestimonial(null);
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="testimonial-dialog-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative my-auto w-full max-w-2xl rounded-3xl border border-white/60 bg-white p-7 shadow-2xl outline-none sm:p-10"
          >
            <button
              type="button"
              onClick={() => setActiveTestimonial(null)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              aria-label="Close testimonial"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center text-center">
              <img
                src={activeTestimonial.avatar}
                alt=""
                className="h-20 w-20 rounded-full border-4 border-teal-50 object-cover shadow-sm"
              />
              <span className="mt-5 rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-teal-800">
                {activeTestimonial.role}
              </span>
              <Quote className="mt-6 h-8 w-8 fill-teal-100 text-teal-700" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-lg italic leading-relaxed text-slate-700 sm:text-xl">
                “{activeTestimonial.quote}”
              </blockquote>
              <h2 id="testimonial-dialog-title" className="mt-7 text-lg font-bold text-slate-950">
                {activeTestimonial.name}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {activeTestimonial.title}, {activeTestimonial.organization}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </Section>
  );
}
