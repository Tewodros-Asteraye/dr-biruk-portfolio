import { useState } from 'react';
import { Globe2, MapPin } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { usePortfolioData } from '@/context/usePortfolioData';

const LNG_MIN = -130;
const LNG_MAX = 150;
const LAT_MIN = -40;
const LAT_MAX = 60;

function project(lat: number, lng: number) {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 100;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 100;
  return { x, y };
}

const GRATICULE: { path: string }[] = [];
for (let lng = LNG_MIN; lng <= LNG_MAX; lng += 20) {
  const a = project(LAT_MAX, lng);
  const b = project(LAT_MIN, lng);
  GRATICULE.push({ path: `M ${a.x} ${a.y} L ${b.x} ${b.y}` });
}
for (let lat = LAT_MIN; lat <= LAT_MAX; lat += 20) {
  const a = project(lat, LNG_MIN);
  const b = project(lat, LNG_MAX);
  GRATICULE.push({ path: `M ${a.x} ${a.y} L ${b.x} ${b.y}` });
}

export function WorldMap() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1);
  const { content: { countries: VISITED_COUNTRIES } } = usePortfolioData();
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const active = VISITED_COUNTRIES.find((c) => c.name === activeCountry) ?? null;

  return (
    <div ref={ref} className="relative">
      <div
        className={`relative rounded-3xl border border-gold-400/25 bg-gradient-to-br from-[#063D38] via-[#042f2c] to-[#032C29] overflow-hidden shadow-[0_24px_70px_rgba(6,61,56,0.22)] transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="absolute inset-0 opacity-[0.10]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            {GRATICULE.map((g, i) => (
              <path key={i} d={g.path} stroke="currentColor" strokeWidth="0.15" fill="none" className="text-emerald-300" />
            ))}
          </svg>
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(200,164,93,0.12),transparent_55%)]" />

        <div className="relative aspect-[4/3] sm:aspect-[16/9]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            {visible &&
              VISITED_COUNTRIES.map((country, i) => {
                if (i === 0) return null;
                const from = project(VISITED_COUNTRIES[0].lat, VISITED_COUNTRIES[0].lng);
                const to = project(country.lat, country.lng);
                return (
                  <path
                    key={country.name}
                    d={`M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - 6} ${to.x} ${to.y}`}
                    fill="none"
                    stroke="rgb(200, 164, 93)"
                    strokeWidth="0.2"
                    strokeDasharray="1.5 1.5"
                    opacity="0.5"
                    style={{ animation: `pulseLine 3s ease-in-out ${i * 0.2}s infinite` }}
                  />
                );
              })}
          </svg>

          {VISITED_COUNTRIES.map((country, i) => {
            const { x, y } = project(country.lat, country.lng);
            const isActive = activeCountry === country.name;
            return (
              <button
                key={country.name}
                type="button"
                onClick={() => setActiveCountry(isActive ? null : country.name)}
                onMouseEnter={() => setActiveCountry(country.name)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  opacity: visible ? 1 : 0,
                  transform: `translate(-50%, -50%) scale(${visible ? 1 : 0})`,
                  transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.4 + i * 0.1}s`,
                }}
                aria-label={country.name}
              >
                <span className="relative flex items-center justify-center">
                  {isActive && (
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-gold-400/30 animate-ping" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-4 w-4 bg-gold-300 shadow-[0_0_20px_rgba(200,164,93,0.9)]'
                        : 'h-3 w-3 bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)] group-hover:bg-gold-300'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative px-6 pb-6 sm:px-8 sm:pb-8 min-h-[7rem] flex items-end">
          {active ? (
            <div className="animate-fade-in-up" key={active.name}>
              <div className="flex items-center gap-2 text-gold-300 text-sm font-semibold">
                <MapPin className="h-4 w-4" />
                {active.name}
              </div>
              <p className="mt-1 text-emerald-50/85 leading-relaxed">{active.purpose}</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-emerald-100/75 text-sm">
              <Globe2 className="h-4 w-4 text-gold-300" />
              Select a marker to explore each country engagement
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {VISITED_COUNTRIES.map((country) => (
          <button
            key={country.name}
            type="button"
            onClick={() => setActiveCountry(country.name)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium border transition-all duration-200 ${
              activeCountry === country.name
                ? 'bg-emerald-900 border-gold-400/60 text-white shadow-md shadow-emerald-950/20'
                : 'bg-white border-emerald-200/80 text-slate-700 hover:border-gold-400 hover:text-emerald-900'
            }`}
          >
            {country.name}
          </button>
        ))}
      </div>
    </div>
  );
}
