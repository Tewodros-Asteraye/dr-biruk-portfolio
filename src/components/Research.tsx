import { motion } from 'framer-motion';
import { BookOpen, Mic2, FileText, Sparkles } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

const STATUS_STYLES: Record<string, string> = {
  Published: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'In Progress': 'border-gold-200 bg-gold-50 text-gold-800',
  Upcoming: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
};

export function Research() {
  const { content: { conferences: CONFERENCES, publicationCertificates: PUBLICATION_CERTIFICATES, publications: PUBLICATIONS, researchInterests: RESEARCH_INTERESTS } } = usePortfolioData();
  return (
    <Section id="research" tone="white" decorative className="bg-gradient-to-b from-white via-emerald-50/35 to-white">
      <SectionHeading
        eyebrow="Research & Publications"
        title={
          <span>
            Scholarship That Drives <span className="text-emerald-800">Real-World Impact</span>
          </span>
        }
        description="Applied academic research across business, finance, climate, agriculture, and sustainable development."
      />

      <div className="mt-14 rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-[#FAFAF7] p-5 shadow-[0_18px_50px_rgba(6,61,56,0.06)] sm:p-7">
        <motion.h3
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900 sm:text-sm"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-200/70 bg-white text-emerald-800 shadow-sm">
            <Sparkles className="h-4 w-4 text-gold-600" />
          </span>
          Research Interests
        </motion.h3>
        <StaggerGroup className="mt-5 flex flex-wrap gap-2.5" gap={0.05}>
          {RESEARCH_INTERESTS.map((interest) => (
            <StaggerItem key={interest} y={20}>
              <span className="inline-block rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                {interest}
              </span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <div className="mt-16">
        <motion.h3
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900 sm:text-sm"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-emerald-900">
            <FileText className="h-4 w-4" />
          </span>
          Selected Publications & Research
        </motion.h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Published items are available now; in-progress and upcoming items are not yet published.
        </p>
        <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-2" gap={0.1}>
          {PUBLICATIONS.map((pub) => (
            <StaggerItem key={pub.title}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_10px_30px_rgba(6,61,56,0.06)] transition-all duration-300 before:absolute before:inset-x-6 before:top-0 before:h-0.5 before:bg-gradient-to-r before:from-gold-500 before:via-emerald-500 before:to-transparent hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900">{pub.type}</span>
                  <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${STATUS_STYLES[pub.status]}`}>{pub.status}</span>
                </div>
                <h4 className="mt-5 flex-1 font-display text-lg font-semibold leading-snug text-[#101828] transition-colors group-hover:text-emerald-800 sm:text-xl">
                  {pub.title}
                </h4>
                <p className="mt-4 border-t border-emerald-100 pt-3 text-sm leading-relaxed text-slate-600">
                  {pub.venue} · {pub.year}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <div className="mt-16">
        <motion.h3
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900 sm:text-sm"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-emerald-900">
            <Sparkles className="h-4 w-4" />
          </span>
          Publication Certificates
        </motion.h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {PUBLICATION_CERTIFICATES.map((certificate, i) => (
            <motion.a
              key={certificate.image}
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-[0_10px_30px_rgba(6,61,56,0.06)] transition-all hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10"
              aria-label={`View publication certificate: ${certificate.title}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-emerald-50/70 to-[#FAFAF7] p-3 sm:p-4">
                <img
                  src={certificate.image}
                  alt={`Publication certificate for ${certificate.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-lg object-contain drop-shadow-sm transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-emerald-50 px-5 py-4">
                <h4 className="font-semibold leading-snug text-slate-900 group-hover:text-emerald-800">{certificate.title}</h4>
                <p className="mt-1.5 text-sm text-slate-600">{certificate.detail}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <motion.h3
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-900 sm:text-sm"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-emerald-900">
            <Mic2 className="h-4 w-4" />
          </span>
          Conferences & Engagements
        </motion.h3>
        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-3" gap={0.12}>
          {CONFERENCES.map((conf) => (
            <StaggerItem key={conf.title}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="group flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_10px_30px_rgba(6,61,56,0.06)] transition-all duration-300 hover:border-gold-300 hover:shadow-xl hover:shadow-emerald-950/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex rounded-full border border-gold-200/80 bg-gold-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-900">
                    {conf.role}
                  </span>
                  <BookOpen className="h-4 w-4 shrink-0 text-gold-600 transition-colors group-hover:text-emerald-800" aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-[#101828]">{conf.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{conf.detail}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
