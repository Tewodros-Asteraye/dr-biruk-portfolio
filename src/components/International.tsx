import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Building2, GraduationCap, Handshake, Users } from 'lucide-react';
import { useRef, useState } from 'react';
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

const COUNTRY_ROWS = [VISITED_COUNTRIES.slice(0, 6), VISITED_COUNTRIES.slice(6)];

const GALLERY_CATEGORIES = [
  'All',
  'Agriculture & Fieldwork',
  'Academic & Events',
  'International & Professional',
] as const;

type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
type PhotoCategory = Exclude<GalleryCategory, 'All'>;

const GALLERY: { image: string; alt: string; caption: string; category: PhotoCategory }[] = [
  { image: '/gallery/biruk49.jpeg', alt: 'Poultry-farm building', caption: 'Poultry enterprise visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk48.jpeg', alt: 'Dr. Biruk wearing academic regalia', caption: 'Academic milestone', category: 'Academic & Events' },
  { image: '/gallery/biruk47.jpeg', alt: 'Poultry production buildings', caption: 'Poultry production site', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk46.jpeg', alt: 'Dr. Biruk at an agribusiness exhibition', caption: 'Agribusiness exhibition', category: 'International & Professional' },
  { image: '/gallery/biruk45.jpeg', alt: 'Dr. Biruk on an environmental site visit', caption: 'Environmental field visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk44.jpeg', alt: 'Field team gathered outdoors', caption: 'Field team and community', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk43.jpeg', alt: 'Rural road and development site', caption: 'Rural development site', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk42.jpeg', alt: 'Team visiting a landscape restoration site', caption: 'Landscape restoration work', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk41.jpeg', alt: 'Dr. Biruk visiting an agricultural field', caption: 'Agricultural field assessment', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk40.jpeg', alt: 'Close view of seeds for agricultural work', caption: 'Seeds and crop production', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk39.jpeg', alt: 'Field team standing among crops', caption: 'Crop-field visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk37.jpeg', alt: 'Dr. Biruk with colleagues at an event', caption: 'Professional gathering', category: 'Academic & Events' },
  { image: '/gallery/biruk36.jpeg', alt: 'Dr. Biruk and colleagues at a gathering', caption: 'Colleague gathering', category: 'Academic & Events' },
  { image: '/gallery/biruk35.jpeg', alt: 'Dr. Biruk during an international visit', caption: 'International visit', category: 'International & Professional' },
  { image: '/gallery/biruk31.jpeg', alt: 'Dr. Biruk at a rural site near water', caption: 'Rural field visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk29.jpeg', alt: 'Poultry production facility', caption: 'Poultry production', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk28.jpeg', alt: 'Agricultural land prepared for cultivation', caption: 'Land preparation', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk27.jpeg', alt: 'Dr. Biruk visiting a European institutional building', caption: 'Institutional visit', category: 'International & Professional' },
  { image: '/gallery/biruk26.jpeg', alt: 'Dr. Biruk at an international institutional site', caption: 'International engagement', category: 'International & Professional' },
  { image: '/gallery/biruk25.jpeg', alt: 'Dr. Biruk with attendees at a university celebration', caption: 'University celebration', category: 'Academic & Events' },
  { image: '/gallery/biruk24.jpeg', alt: 'Dr. Biruk on a visit to London', caption: 'International visit', category: 'International & Professional' },
  { image: '/gallery/biruk23.jpeg', alt: 'Dr. Biruk at a coffee trade exhibition', caption: 'Coffee trade exhibition', category: 'International & Professional' },
  { image: '/gallery/biruk22.jpeg', alt: 'Attendees at an agribusiness trade exhibition', caption: 'Trade and agribusiness', category: 'International & Professional' },
  { image: '/gallery/biruk21.jpeg', alt: 'Dr. Biruk at a business exhibition booth', caption: 'Business showcase', category: 'International & Professional' },
  { image: '/gallery/biruk20.jpeg', alt: 'Attendees in academic regalia at a ceremony', caption: 'Academic event', category: 'Academic & Events' },
  { image: '/gallery/biruk19.jpeg', alt: 'Community members gathered outdoors', caption: 'Community engagement', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk18.jpeg', alt: 'Participants at a professional meeting', caption: 'Professional forum', category: 'Academic & Events' },
  { image: '/gallery/biruk16.jpeg', alt: 'Rural road visited during fieldwork', caption: 'Field project visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk14.jpeg', alt: 'Dr. Biruk crossing a rural stream', caption: 'Rural site visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk12.jpeg', alt: 'Dr. Biruk observing a river and surrounding landscape', caption: 'Field observation', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk11.jpeg', alt: 'Green crops growing across a field', caption: 'Crop production', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk10.jpeg', alt: 'Field team walking through a rural area', caption: 'Field team visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk8.jpeg', alt: 'Dr. Biruk with attendees at an academic gathering', caption: 'Academic gathering', category: 'Academic & Events' },
  { image: '/gallery/biruk7.jpeg', alt: 'Attendees gathered at a professional event', caption: 'Institutional gathering', category: 'Academic & Events' },
  { image: '/gallery/biruk5.jpeg', alt: 'Dr. Biruk inspecting crops in a field', caption: 'Crop inspection', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk4.jpeg', alt: 'Agricultural land prepared for cultivation', caption: 'Mechanized farming', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk2.jpeg', alt: 'Dr. Biruk at a land preparation site', caption: 'Land preparation', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk1.jpeg', alt: 'Dr. Biruk with a team at an agricultural site', caption: 'Agricultural site visit', category: 'Agriculture & Fieldwork' },
  { image: '/gallery/biruk.jpeg', alt: 'Dr. Biruk visiting a cultivated field', caption: 'Agricultural fieldwork', category: 'Agriculture & Fieldwork' },
  { image: '/biruk-fieldwork-soil.png', alt: 'Dr. Biruk standing in a freshly cultivated field', caption: 'Agricultural fieldwork', category: 'Agriculture & Fieldwork' },
  { image: '/biruk-crop-inspection.png', alt: 'Dr. Biruk inspecting crops in a field', caption: 'Crop inspection', category: 'Agriculture & Fieldwork' },
  { image: '/biruk-paris.png', alt: 'Dr. Biruk visiting the Eiffel Tower in Paris', caption: 'International travel', category: 'International & Professional' },
  { image: '/biruk-capitol.png', alt: 'Dr. Biruk visiting the United States Capitol', caption: 'Global engagement', category: 'International & Professional' },
  { image: '/biruk-capitol-portrait.png', alt: 'Dr. Biruk in front of the United States Capitol', caption: 'Washington, D.C.', category: 'International & Professional' },
  { image: '/biruk-professional-event.png', alt: 'Dr. Biruk at a professional event', caption: 'Professional engagement', category: 'International & Professional' },
];

export function International() {
  const reducedMotion = useReducedMotion();
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<GalleryCategory>('All');
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mapWrapRef, offset: ['start end', 'end start'] });
  const mapRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2.5, 0, -2.5]);
  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);
  const visibleGallery = selectedGalleryCategory === 'All'
    ? GALLERY
    : GALLERY.filter((photo) => photo.category === selectedGalleryCategory);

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
        <div className="space-y-1 overflow-hidden" role="region" aria-label="Countries of academic, professional, and business engagement">
          {COUNTRY_ROWS.map((countries, rowIndex) => {
            const rowItems = reducedMotion ? countries : [...countries, ...countries];

            return (
              <div key={`country-row-${rowIndex}`} className="group overflow-hidden">
                <motion.div
                  className="flex w-max gap-5 py-1"
                  animate={reducedMotion ? { x: 0 } : { x: rowIndex === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
                  transition={reducedMotion ? undefined : { duration: rowIndex === 0 ? 48 : 54, ease: 'linear', repeat: Infinity }}
                >
                  {rowItems.map((country, index) => (
                    <article
                      key={`${country.name}-${index}`}
                      aria-hidden={index >= countries.length}
                      className="flex w-[19rem] shrink-0 items-center gap-4 px-3 py-3"
                    >
                      <img
                        src={`/flags/${country.flagCode}.png`}
                        alt={`${country.name} flag`}
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-[5.25rem] shrink-0 rounded border border-slate-200 bg-white object-contain shadow-sm"
                      />
                      <div>
                        <h4 className="font-semibold text-slate-900">{country.name}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{country.purpose}</p>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </div>
            );
          })}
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
            Explore moments from agriculture and fieldwork, academic events, and international professional engagement.
          </p>
        </div>
        <div className="mb-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photo gallery">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedGalleryCategory === category}
              onClick={() => setSelectedGalleryCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                selectedGalleryCategory === category
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGallery.map((photo, i) => (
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
              <figcaption className="px-4 py-3">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-emerald-700">{photo.category}</p>
                <p className="mt-1 text-sm font-medium text-slate-700">{photo.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
