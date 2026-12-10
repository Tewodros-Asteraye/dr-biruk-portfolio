import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { useState } from 'react';
import { EASE } from '@/components/motion';
import { CountryFlag } from '@/components/CountryFlag';
import { usePortfolioData } from '@/context/usePortfolioData';

export function GlobalFootprint() {
  const { content: { countries, institutions: INSTITUTIONAL_EXPERIENCE } } = usePortfolioData();
  const reducedMotion = useReducedMotion();
  const [activeCountry, setActiveCountry] = useState('Ethiopia');
  const [marqueePaused, setMarqueePaused] = useState(false);
  const active = countries.find((country) => country.name === activeCountry) ?? countries[0];
  const institutionItems = reducedMotion
    ? INSTITUTIONAL_EXPERIENCE
    : [...INSTITUTIONAL_EXPERIENCE, ...INSTITUTIONAL_EXPERIENCE];

  return (
    <section id="global-footprint" className="relative scroll-mt-[var(--site-header-height)] overflow-hidden border-y border-emerald-200/70 bg-gradient-to-br from-[#E9F6F2] via-[#FAFAF7] to-white">
      <div className="pointer-events-none absolute -right-36 top-0 h-[34rem] w-[34rem] rounded-full bg-emerald-100/70 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">Global & Institutional Footprint</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              Working Across Institutions
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base lg:justify-self-end">
            Academic, public-sector, international development, and agricultural research engagement across leading organizations.
          </p>
        </div>

        <div
          className="group mt-8 overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 py-3 shadow-[0_12px_35px_rgba(15,23,42,0.06)]"
          role="region"
          aria-label="Institutional experience"
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
        >
          <motion.div
            className="flex w-max items-stretch"
            animate={reducedMotion || marqueePaused ? undefined : { x: ['0%', '-50%'] }}
            transition={reducedMotion || marqueePaused ? undefined : { duration: 44, ease: 'linear', repeat: Infinity }}
          >
            {institutionItems.map((institution, index) => (
              <article
                key={`${institution.name}-${index}`}
                aria-hidden={index >= INSTITUTIONAL_EXPERIENCE.length}
                className="mx-2 flex h-32 w-[15.5rem] shrink-0 items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 shadow-sm transition-all hover:border-gold-300 hover:shadow-md sm:w-[18rem]"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gold-200/60 bg-[#FAFAF7] p-2">
                  <img
                    src={institution.logo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`max-h-12 w-full object-contain ${institution.prominent ? 'scale-105' : ''}`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-emerald-800">{institution.category}</p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-slate-900">{institution.name}</h3>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.72fr_0.28fr]">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-800">Across Continents</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">Countries of Engagement</h2>
              </div>
              <p className="text-sm font-medium text-slate-500">{countries.length} featured countries</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4" role="list" aria-label="Countries of engagement">
              {countries.map((country) => {
                const isActive = activeCountry === country.name;
                return (
                  <button
                    key={country.name}
                    type="button"
                    role="listitem"
                    aria-pressed={isActive}
                    onClick={() => setActiveCountry(country.name)}
                    onMouseEnter={() => setActiveCountry(country.name)}
                    className={`group flex min-h-24 items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-emerald-900 bg-emerald-900 text-white shadow-lg shadow-emerald-900/20 ring-1 ring-gold-400/60'
                        : 'border-emerald-100 bg-white/95 text-slate-900 hover:-translate-y-1 hover:border-gold-400 hover:shadow-md'
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2`}
                  >
                    <CountryFlag
                      code={country.flagCode}
                      image={country.flagImage}
                      alt={`${country.name} flag`}
                      className="h-10 w-[3.75rem] rounded border border-slate-200/80 shadow-sm"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-tight">{country.name}</span>
                      <span className={`mt-1 block text-[0.65rem] leading-snug ${isActive ? 'text-gold-200' : 'text-slate-500'}`}>
                        Explore engagement
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {active && <motion.aside
            key={active.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative min-h-48 overflow-hidden rounded-3xl border border-gold-300/20 bg-gradient-to-br from-[#101828] via-emerald-950 to-[#063D38] p-6 text-white shadow-xl shadow-emerald-950/20 sm:p-7"
            aria-live="polite"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-400/15 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10">
                  <Globe2 className="h-5 w-5 text-gold-300" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-gold-300" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{active.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{active.purpose}</p>
            </div>
          </motion.aside>}
        </div>
      </div>
    </section>
  );
}
