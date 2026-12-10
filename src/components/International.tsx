import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Building2, ChevronLeft, ChevronRight, GraduationCap, Handshake, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePortfolioData } from '@/context/usePortfolioData';
import { GALLERY_CATEGORIES, type GalleryFilter, type GalleryStory } from '@/data/gallery';
import { Section, SectionHeading } from '@/components/ui';
import { WorldMap } from '@/components/WorldMap';
import { EASE } from '@/components/motion';
import { CountryFlag } from '@/components/CountryFlag';

const EXPERIENCE_TYPES = [
  { icon: GraduationCap, title: 'International Research & Academic Engagement', text: 'Doctoral studies and scholarly collaboration across Africa and Europe.' },
  { icon: Building2, title: 'Professional & Business Activities', text: 'Business development, investment meetings, and trade engagement worldwide.' },
  { icon: Users, title: 'Conferences & Networking', text: 'Speaking, panels, and exchange at international forums and summits.' },
  { icon: Handshake, title: 'Global Institutional Collaboration', text: 'Building academic and development partnerships across continents.' },
];

export function International() {
  const { content: { countries: VISITED_COUNTRIES, gallery: GALLERY } } = usePortfolioData();
  const reducedMotion = useReducedMotion();
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<GalleryFilter>('All');
  const [activeStory, setActiveStory] = useState<GalleryStory | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mapWrapRef, offset: ['start end', 'end start'] });
  const mapRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2.5, 0, -2.5]);
  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);
  const visibleGallery = selectedGalleryCategory === 'All'
    ? GALLERY
    : GALLERY.filter((story) => story.category === selectedGalleryCategory);
  const countryRows = [VISITED_COUNTRIES.slice(0, 6), VISITED_COUNTRIES.slice(6)];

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
        <div className="space-y-2 overflow-hidden" role="region" aria-label="Countries of academic, professional, and business engagement">
          {countryRows.map((countries, rowIndex) => {
            const rowItems = reducedMotion ? countries : [...countries, ...countries];

            return (
              <div key={`country-row-${rowIndex}`} className="group overflow-hidden">
                <motion.div
                  className="flex w-max gap-4 py-1.5"
                  animate={reducedMotion ? { x: 0 } : { x: rowIndex === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
                  transition={reducedMotion ? undefined : { duration: rowIndex === 0 ? 48 : 54, ease: 'linear', repeat: Infinity }}
                >
                  {rowItems.map((country, index) => (
                    <article
                      key={`${country.name}-${index}`}
                      aria-hidden={index >= countries.length}
                      className="flex w-[19rem] shrink-0 items-center gap-4 rounded-2xl border border-emerald-100/90 bg-white/90 px-3.5 py-3 shadow-sm transition-colors hover:border-gold-300"
                    >
                      <CountryFlag
                        code={country.flagCode}
                        image={country.flagImage}
                        alt={`${country.name} flag`}
                        className="h-14 w-[5.25rem] rounded border border-slate-200/80 shadow-sm"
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
            className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-[0_12px_34px_rgba(6,61,56,0.065)] transition-all duration-300 hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10"
          >
            <motion.div
              whileHover={{ rotate: -8, scale: 1.1 }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-200/70 bg-gold-50 text-emerald-900 transition-colors duration-300 group-hover:border-emerald-800 group-hover:bg-emerald-800 group-hover:text-gold-200"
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
          <h3 className="font-display text-2xl font-bold text-[#101828] sm:text-3xl">In the Field & Around the World</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Explore moments from agriculture and fieldwork, academic events, and international professional engagement.
          </p>
        </div>
        <div className="mb-8 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter photo gallery">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedGalleryCategory === category}
              onClick={() => setSelectedGalleryCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 ${
                selectedGalleryCategory === category
                  ? 'border-gold-400/50 bg-emerald-900 text-white shadow-md shadow-emerald-900/20'
                  : 'border-emerald-200/80 bg-white text-slate-700 hover:border-gold-400 hover:text-emerald-900'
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
              className="group overflow-hidden rounded-3xl border border-emerald-100 bg-white text-left shadow-[0_12px_34px_rgba(6,61,56,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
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
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-emerald-950/65 px-2.5 py-2 backdrop-blur-sm" aria-label={`${story.photos.length} photos in this story`}>
                    {story.photos.map((photo, photoIndex) => (
                      <span
                        key={`${photo.image}-${photoIndex}`}
                        className={`h-1.5 rounded-full transition-all ${photoIndex === 0 ? 'w-4 bg-gold-300' : 'w-1.5 bg-white/55'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="px-5 py-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-emerald-800">{story.category}</p>
                <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-[#101828] transition-colors group-hover:text-emerald-800">{story.title}</h4>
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
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-gold-300/35 bg-white shadow-2xl"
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
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/40 bg-[#063D38]/80 text-white shadow-lg backdrop-blur transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/35 bg-[#063D38]/75 text-white backdrop-blur transition-all hover:scale-105 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/35 bg-[#063D38]/75 text-white backdrop-blur transition-all hover:scale-105 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-emerald-950/70 px-3 py-2 backdrop-blur" role="tablist" aria-label="Gallery photos">
                    {activeStory.photos.map((photo, index) => (
                      <button
                        key={`${photo.image}-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={activePhotoIndex === index}
                        aria-label={`View photo ${index + 1}`}
                        onClick={() => setActivePhotoIndex(index)}
                        className={`h-2 rounded-full transition-all ${activePhotoIndex === index ? 'w-5 bg-gold-300' : 'w-2 bg-white/55 hover:bg-white/80'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="border-t border-emerald-100 bg-white px-5 py-5 sm:px-7 sm:py-6">
              <span className="inline-block rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-emerald-900">
                {activeStory.category}
              </span>
              <h3 id="gallery-story-title" className="mt-2.5 font-display text-2xl font-semibold text-[#101828] sm:text-3xl">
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
