import { motion } from 'framer-motion';
import { BookOpen, Mic2, FileText, Sparkles } from 'lucide-react';
import { CONFERENCES, PUBLICATIONS, RESEARCH_INTERESTS } from '@/data/content';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';

const STATUS_STYLES: Record<string, string> = {
  Published: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'In Progress': 'border-amber-200 bg-amber-50 text-amber-800',
  Upcoming: 'border-sky-200 bg-sky-50 text-sky-800',
};

const PUBLICATION_CERTIFICATES = [
  {
    image: '/publication-climate-mitigation.jpeg',
    title: 'Determinants of Climate Change Mitigation Strategies',
    detail: 'Volume 44, Issue 2 · 2026',
  },
  {
    image: '/publication-climate-agriculture.jpeg',
    title: 'The Effect of Climate Change on Agricultural Production',
    detail: 'Volume 44, Issue 2 · 2026',
  },
  {
    image: '/publication-finance-growth.jpeg',
    title: 'The Impact of Access to Finance on SME Growth',
    detail: 'Volume 43, Issue 11 · 2025',
  },
  {
    image: '/publication-finance-smes.jpeg',
    title: 'Determinants of Access to Finance in SMEs',
    detail: 'Volume 43, Issue 6 · 2025',
  },
] as const;

export function Research() {
  return (
    <Section id="research" tone="light" decorative>
      <SectionHeading
        eyebrow="Research & Publications"
        title={
          <span>
            Scholarship That Drives <span className="text-emerald-800">Real-World Impact</span>
          </span>
        }
        description="Applied academic research across business, finance, climate, agriculture, and sustainable development."
      />

      <div className="mt-14">
        <motion.h3
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800"
        >
          <Sparkles className="h-4 w-4" /> Research Interests
        </motion.h3>
        <StaggerGroup className="mt-5 flex flex-wrap gap-2.5" gap={0.05}>
          {RESEARCH_INTERESTS.map((interest) => (
            <StaggerItem key={interest} y={20}>
              <motion.span
                whileHover={{ y: -3, scale: 1.02, borderColor: 'rgba(13,148,136,0.6)', color: 'rgb(15 118 110)' }}
                className="inline-block cursor-default rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition-colors"
              >
                {interest}
              </motion.span>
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800"
        >
          <FileText className="h-4 w-4" /> Selected Publications & Research
        </motion.h3>
        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-2" gap={0.1}>
          {PUBLICATIONS.map((pub) => (
            <StaggerItem key={pub.title}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-emerald-400 hover:shadow-md"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-100/70 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">{pub.type}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[pub.status]}`}>{pub.status}</span>
                </div>
                <h4 className="relative mt-4 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-emerald-800">
                  {pub.title}
                </h4>
                <p className="relative mt-2 text-sm text-slate-600">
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800"
        >
          <Sparkles className="h-4 w-4" /> Publication Certificates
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
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-lg"
              aria-label={`View publication certificate: ${certificate.title}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={certificate.image}
                  alt={`Publication certificate for ${certificate.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="px-5 py-4">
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800"
        >
          <Mic2 className="h-4 w-4" /> Conferences & Engagements
        </motion.h3>
        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-3" gap={0.12}>
          {CONFERENCES.map((conf) => (
            <StaggerItem key={conf.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-emerald-400 hover:shadow-md"
              >
                <BookOpen className="h-6 w-6 text-emerald-700" />
                <h4 className="mt-4 font-semibold text-slate-900">{conf.title}</h4>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-800">{conf.role}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{conf.detail}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
