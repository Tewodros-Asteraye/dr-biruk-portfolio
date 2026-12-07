import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Building2, ChevronLeft, ChevronRight, GraduationCap, Handshake, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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

type StoryPhoto = { image: string; alt: string };
type Story = { title: string; description: string; category: PhotoCategory; photos: StoryPhoto[] };

const GALLERY: Story[] = [
  {
    title: 'LIUTEBM Doctoral Milestone',
    description: 'Academic achievement and doctoral regalia marking Dr. Biruk’s engagement with higher education and business administration.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/biruk-liutebm-regalia.jpeg', alt: 'Dr. Biruk in doctoral academic regalia at LIUTEBM' },
      { image: '/gallery/biruk48.jpeg', alt: 'Dr. Biruk wearing academic regalia' },
    ],
  },
  {
    title: 'University Celebration',
    description: 'Celebrating academic community, scholarly achievement, and the shared journey of graduates and faculty.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/biruk25.jpeg', alt: 'Dr. Biruk with attendees at a university celebration' },
      { image: '/gallery/biruk20.jpeg', alt: 'Attendees in academic regalia at a ceremony' },
      { image: '/gallery/biruk8.jpeg', alt: 'Dr. Biruk with attendees at an academic gathering' },
    ],
  },
  {
    title: 'Professional & Academic Gatherings',
    description: 'Conversations and networking moments with colleagues across academic, professional, and institutional forums.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/biruk37.jpeg', alt: 'Dr. Biruk with colleagues at an event' },
      { image: '/gallery/biruk36.jpeg', alt: 'Dr. Biruk and colleagues at a gathering' },
      { image: '/gallery/biruk18.jpeg', alt: 'Participants at a professional meeting' },
      { image: '/gallery/biruk7.jpeg', alt: 'Attendees gathered at a professional event' },
    ],
  },
  {
    title: 'International Institutions in Belgium',
    description: 'Professional visits and institutional engagement in Brussels, Belgium.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-brussels.jpeg', alt: 'Dr. Biruk in Brussels' },
      { image: '/gallery/biruk-belgium-institution.jpeg', alt: 'Dr. Biruk outside an institutional building in Belgium' },
      { image: '/gallery/biruk27.jpeg', alt: 'Dr. Biruk visiting a European institutional building' },
      { image: '/gallery/biruk26.jpeg', alt: 'Dr. Biruk at an international institutional site' },
    ],
  },
  {
    title: 'Paris & European Engagement',
    description: 'International travel and professional exchange connecting academic and institutional interests across Europe.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-eiffel-tower.jpeg', alt: 'Dr. Biruk near the Eiffel Tower in Paris' },
      { image: '/biruk-paris.png', alt: 'Dr. Biruk visiting the Eiffel Tower in Paris' },
      { image: '/gallery/biruk-international-street.jpeg', alt: 'Dr. Biruk in an international city street' },
    ],
  },
  {
    title: 'United States Institutional Visit',
    description: 'Engagement in Washington, D.C., including visits connected to public policy and international professional exchange.',
    category: 'International & Professional',
    photos: [
      { image: '/biruk-capitol.png', alt: 'Dr. Biruk visiting the United States Capitol' },
      { image: '/biruk-capitol-portrait.png', alt: 'Dr. Biruk in front of the United States Capitol' },
    ],
  },
  {
    title: 'International Professional Forums',
    description: 'Participation in exhibitions, professional events, and international networking opportunities.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-international-event.jpeg', alt: 'Dr. Biruk at an international professional event' },
      { image: '/gallery/biruk46.jpeg', alt: 'Dr. Biruk at an agribusiness exhibition' },
      { image: '/biruk-professional-event.png', alt: 'Dr. Biruk at a professional event' },
      { image: '/gallery/biruk35.jpeg', alt: 'Dr. Biruk during an international visit' },
      { image: '/gallery/biruk24.jpeg', alt: 'Dr. Biruk on a visit to London' },
    ],
  },
  {
    title: 'Trade & Agribusiness Exhibition',
    description: 'Exploring trade, coffee, technology, and agribusiness partnerships through international exhibition engagement.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk23.jpeg', alt: 'Dr. Biruk at a coffee trade exhibition' },
      { image: '/gallery/biruk22.jpeg', alt: 'Attendees at an agribusiness trade exhibition' },
      { image: '/gallery/biruk21.jpeg', alt: 'Dr. Biruk at a business exhibition booth' },
    ],
  },
  {
    title: 'Poultry & Integrated Farming',
    description: 'Field visits documenting poultry enterprises and integrated agricultural production systems.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk49.jpeg', alt: 'Poultry-farm building' },
      { image: '/gallery/biruk47.jpeg', alt: 'Poultry production buildings' },
      { image: '/gallery/biruk29.jpeg', alt: 'Poultry production facility' },
    ],
  },
  {
    title: 'Rural Landscape & Environmental Visits',
    description: 'Field engagement across rural landscapes, water resources, environmental restoration, and community settings.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk45.jpeg', alt: 'Dr. Biruk on an environmental site visit' },
      { image: '/gallery/biruk44.jpeg', alt: 'Field team gathered outdoors' },
      { image: '/gallery/biruk43.jpeg', alt: 'Rural road and development site' },
      { image: '/gallery/biruk42.jpeg', alt: 'Team visiting a landscape restoration site' },
      { image: '/gallery/biruk31.jpeg', alt: 'Dr. Biruk at a rural site near water' },
    ],
  },
  {
    title: 'Crop Production & Field Assessment',
    description: 'Direct crop inspection, seed review, and field assessment supporting sustainable and productive agriculture.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk41.jpeg', alt: 'Dr. Biruk visiting an agricultural field' },
      { image: '/gallery/biruk40.jpeg', alt: 'Close view of seeds for agricultural work' },
      { image: '/gallery/biruk39.jpeg', alt: 'Field team standing among crops' },
      { image: '/gallery/biruk5.jpeg', alt: 'Dr. Biruk inspecting crops in a field' },
      { image: '/gallery/biruk-crop-inspection.png', alt: 'Dr. Biruk inspecting crops in a field' },
    ],
  },
  {
    title: 'Agricultural Mechanization & Land Development',
    description: 'Observing mechanized farming, land preparation, rural infrastructure, and practical farm development work.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk28.jpeg', alt: 'Agricultural land prepared for cultivation' },
      { image: '/gallery/biruk4.jpeg', alt: 'Agricultural land prepared for cultivation' },
      { image: '/gallery/biruk2.jpeg', alt: 'Dr. Biruk at a land preparation site' },
      { image: '/gallery/biruk1.jpeg', alt: 'Dr. Biruk with a team at an agricultural site' },
      { image: '/gallery/biruk.jpeg', alt: 'Dr. Biruk visiting a cultivated field' },
      { image: '/biruk-fieldwork-soil.png', alt: 'Dr. Biruk standing in a freshly cultivated field' },
    ],
  },
  {
    title: 'Community Fieldwork',
    description: 'Working alongside teams and communities to observe rural livelihoods and development opportunities.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk19.jpeg', alt: 'Community members gathered outdoors' },
      { image: '/gallery/biruk16.jpeg', alt: 'Rural road visited during fieldwork' },
      { image: '/gallery/biruk14.jpeg', alt: 'Dr. Biruk crossing a rural stream' },
      { image: '/gallery/biruk12.jpeg', alt: 'Dr. Biruk observing a river and surrounding landscape' },
      { image: '/gallery/biruk11.jpeg', alt: 'Green crops growing across a field' },
      { image: '/gallery/biruk10.jpeg', alt: 'Field team walking through a rural area' },
    ],
  },
];

export function International() {
  const reducedMotion = useReducedMotion();
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<GalleryCategory>('All');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mapWrapRef, offset: ['start end', 'end start'] });
  const mapRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2.5, 0, -2.5]);
  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);
  const visibleGallery = selectedGalleryCategory === 'All'
    ? GALLERY
    : GALLERY.filter((story) => story.category === selectedGalleryCategory);

  const closeStory = () => {
    setActiveStory(null);
    setActivePhotoIndex(0);
  };

  const showPreviousPhoto = () => {
    if (!activeStory) return;
    setActivePhotoIndex((index) => (index - 1 + activeStory.photos.length) % activeStory.photos.length);
  };

  const showNextPhoto = () => {
    if (!activeStory) return;
    setActivePhotoIndex((index) => (index + 1) % activeStory.photos.length);
  };

  useEffect(() => {
    if (!activeStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveStory(null);
        setActivePhotoIndex(0);
      }
      if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((index) => (index - 1 + activeStory.photos.length) % activeStory.photos.length);
      }
      if (event.key === 'ArrowRight') {
        setActivePhotoIndex((index) => (index + 1) % activeStory.photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStory]);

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
          {visibleGallery.map((story, i) => (
            <motion.button
              key={story.title}
              type="button"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
              onClick={() => {
                setActiveStory(story);
                setActivePhotoIndex(0);
              }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-shadow duration-300 hover:border-emerald-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={story.photos[0].image}
                  alt={story.photos[0].alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {story.photos.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/55 px-2.5 py-2 backdrop-blur-sm" aria-label={`${story.photos.length} photos in this story`}>
                    {story.photos.map((photo, photoIndex) => (
                      <span
                        key={`${photo.image}-${photoIndex}`}
                        className={`h-1.5 rounded-full transition-all ${photoIndex === 0 ? 'w-4 bg-white' : 'w-1.5 bg-white/55'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="px-4 py-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-emerald-700">{story.category}</p>
                <h4 className="mt-1.5 text-base font-semibold leading-snug text-slate-900">{story.title}</h4>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {activeStory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeStory();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-story-title"
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const distance = event.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(distance) < 50) return;
              if (distance > 0) showPreviousPhoto();
              else showNextPhoto();
            }}
          >
            <button
              type="button"
              onClick={closeStory}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white shadow-lg backdrop-blur transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative overflow-hidden bg-slate-950">
              <motion.img
                key={activeStory.photos[activePhotoIndex].image}
                initial={{ opacity: 0.3, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                src={activeStory.photos[activePhotoIndex].image}
                alt={activeStory.photos[activePhotoIndex].alt}
                className="aspect-[16/10] w-full object-contain"
              />

              {activeStory.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousPhoto}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/65 text-white backdrop-blur transition-all hover:scale-105 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/65 text-white backdrop-blur transition-all hover:scale-105 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-950/55 px-3 py-2 backdrop-blur" role="tablist" aria-label="Gallery photos">
                    {activeStory.photos.map((photo, index) => (
                      <button
                        key={`${photo.image}-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={activePhotoIndex === index}
                        aria-label={`View photo ${index + 1}`}
                        onClick={() => setActivePhotoIndex(index)}
                        className={`h-2 rounded-full transition-all ${activePhotoIndex === index ? 'w-5 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-emerald-700">{activeStory.category}</p>
              <h3 id="gallery-story-title" className="mt-2 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">
                {activeStory.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{activeStory.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </Section>
  );
}
