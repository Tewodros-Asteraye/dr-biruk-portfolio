import { motion, useScroll, useTransform } from 'framer-motion';
import { Building2, GraduationCap, Handshake, Plane, Users } from 'lucide-react';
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

export function International() {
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
    </Section>
  );
}
