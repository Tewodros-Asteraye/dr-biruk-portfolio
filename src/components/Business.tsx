import { motion } from 'framer-motion';
import { ArrowUpRight, Crown, ExternalLink } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

export function Business() {
  const { content: { companies: COMPANIES } } = usePortfolioData();
  return (
    <Section id="business" tone="white">
      <SectionHeading
        eyebrow="Business Portfolio"
        title="Executive Leadership Across Six Ventures"
        description="Building companies that connect climate action, financial technology, and modern agriculture to sustainable economic growth."
      />

      <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" gap={0.09}>
        {COMPANIES.map((company) => (
          <StaggerItem key={company.name} y={50}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-[0_10px_30px_rgba(6,61,56,0.06)] transition-all duration-300 hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/12"
            >
              <div className="relative h-44 overflow-hidden">
                <motion.img
                  src={company.image}
                  alt={company.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#032C29]/85 via-slate-950/25 to-transparent" />
                {company.logo && (
                  <div className="absolute right-4 top-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-gold-200/80 bg-white/95 p-1.5 shadow-lg backdrop-blur">
                    <img src={company.logo} alt={`${company.name} logo`} className="h-full w-full object-contain" />
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full border border-gold-200/70 bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-900 backdrop-blur">
                  {company.sector}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white">
                  <Crown className="h-4 w-4 shrink-0 text-gold-300" />
                  <span className="text-sm font-semibold">{company.role}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold leading-snug text-[#101828]">{company.name}</h3>
                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${company.name} website`}
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 text-emerald-800 transition-colors duration-300 hover:border-gold-500 hover:bg-emerald-900 hover:text-gold-200"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">{company.description}</p>
                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 transition-colors hover:text-gold-700"
                  >
                    <ExternalLink className="h-4 w-4" /> Visit website
                  </a>
                )}
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-8 text-center text-sm text-slate-500"
      >
        Africa Climate Actions PLC now includes its official logo and website; remaining company assets are placeholders.
      </motion.p>
    </Section>
  );
}
