import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Building2, GraduationCap, Handshake, Users } from 'lucide-react';
import { useRef } from 'react';
import { VISITED_COUNTRIES } from '@/data/content';
import { Section, SectionHeading } from '@/components/ui';
import { WorldMap } from '@/components/WorldMap';
import { EASE } from '@/components/motion';

const EXPERIENCE_TYPES = [
  { icon: GraduationCap, title: 'International Research & Academic Engagement', text: 'Doctoral studies and scholarly collaboration across Africa and Europe.' },
  { icon: Building2, title: 'Professional & Business Activities', text: 'Business development, investment meetings, and trade engagement worldwide.' },
  { icon: Users, title: 'Conferences & Networking', text: 'Speaking, panels, and exchange at international forums and summits.' },
  { icon: Handshake, title: 'Global Institutional Collaboration', text: 'Building academic and development partnerships across continents.' },
];

const GALLERY = [
  { image: '/biruk-fieldwork-soil.png', alt: 'Dr. Biruk standing in a freshly cultivated field', caption: 'Agricultural fieldwork' },
  { image: '/biruk-crop-inspection.png', alt: 'Dr. Biruk inspecting crops in a field', caption: 'Crop inspection' },
  { image: '/biruk-paris.png', alt: 'Dr. Biruk visiting the Eiffel Tower in Paris', caption: 'International travel' },
  { image: '/biruk-capitol.png', alt: 'Dr. Biruk visiting the United States Capitol', caption: 'Global engagement' },
  { image: '/biruk-capitol-portrait.png', alt: 'Dr. Biruk in front of the United States Capitol', caption: 'Washington, D.C.' },
  { image: '/biruk-professional-event.png', alt: 'Dr. Biruk at a professional event', caption: 'Professional engagement' },
];

export function International() {
  const reducedMotion = useReducedMotion();
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mapWrapRef, offset: ['start end', 'end start'] });
  const mapRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2.5, 0, -2.5]);
  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);

  return (
    <Section id="international" tone="light" decorative>
      <SectionHeading
        eyebrow="International Experience"
        title="A Global Professional Journey"
        description="Travel across continents for academic research, professional work, conferences, business development, and institutional collaboration."
      />

      <motion.div
        ref={mapWrapRef}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease: EASE }}
        style={{ rotate: mapRotate, scale: mapScale }}
        className="mt-12 will-change-transform"
      >
        <WorldMap />
        <p className="mt-4 text-center text-sm text-slate-500">
          {VISITED_COUNTRIES.length} countries and growing — each marker represents academic, professional, or business engagement.
        </p>
      </motion.div>

      <div className="mt-12">
        <div className="mb-5 flex flex-col gap-2 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">Across Continents</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">Countries of Engagement</h3>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            Academic, professional, business, and event participation across the countries shown on the map.
          </p>
        </div>
        <div className="group overflow-hidden" role="region" aria-label="Countries of academic, professional, and business engagement">
          <motion.div
            className="flex w-max gap-3 py-2"
            animate={reducedMotion ? { x: 0 } : { x: ['0%', '-50%'] }}
            transition={reducedMotion ? undefined : { duration: 48, ease: 'linear', repeat: Infinity }}
          >
            {[...VISITED_COUNTRIES, ...VISITED_COUNTRIES].map((country, index) => (
              <article
                key={`${country.name}-${index}`}
                aria-hidden={index >= VISITED_COUNTRIES.length}
                className="w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={`/flags/${country.flagCode}.png`}
                    alt={`${country.name} flag`}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-[4.5rem] rounded border border-slate-200 bg-white object-contain shadow-sm"
                  />
                  <h4 className="font-semibold text-slate-900">{country.name}</h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{country.purpose}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EXPERIENCE_TYPES.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-emerald-300 hover:shadow-lg"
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
        ))}
      </div>

      <div className="mt-20">
        <div className="mb-8 text-center">
          <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">In the Field & Around the World</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            A few moments from agricultural work, professional activities, and international travel.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((photo, i) => (
            <motion.figure
              key={photo.image}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="px-4 py-3 text-sm font-medium text-slate-700">{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
