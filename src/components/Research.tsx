import { motion } from 'framer-motion';
import { BookOpen, Mic2, FileText, Sparkles } from 'lucide-react';
import { CONFERENCES, PUBLICATIONS, RESEARCH_INTERESTS } from '@/data/content';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';

const STATUS_STYLES: Record<string, string> = {
  Published: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
  'In Progress': 'border-amber-500/30 bg-amber-500/15 text-amber-300',
  Upcoming: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
};

export function Research() {
  return (
    <Section id="research" tone="dark" decorative>
      <SectionHeading
        dark
        eyebrow="Research & Publications"
        title={
          <span className="text-white">
            Scholarship That Drives <span className="bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">Real-World Impact</span>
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400"
        >
          <Sparkles className="h-4 w-4" /> Research Interests
        </motion.h3>
        <StaggerGroup className="mt-5 flex flex-wrap gap-2.5" gap={0.05}>
          {RESEARCH_INTERESTS.map((interest) => (
            <StaggerItem key={interest} y={20}>
              <motion.span
                whileHover={{ y: -3, scale: 1.04, borderColor: 'rgba(52,211,153,0.6)', color: 'rgb(110 231 183)' }}
                className="inline-block cursor-default rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur transition-colors"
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400"
        >
          <FileText className="h-4 w-4" /> Selected Publications & Research
        </motion.h3>
        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-2" gap={0.1}>
          {PUBLICATIONS.map((pub) => (
            <StaggerItem key={pub.title}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors duration-300 hover:border-emerald-400/40"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">{pub.type}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[pub.status]}`}>{pub.status}</span>
                </div>
                <h4 className="relative mt-4 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-emerald-300">
                  {pub.title}
                </h4>
                <p className="relative mt-2 text-sm text-slate-400">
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
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400"
        >
          <Mic2 className="h-4 w-4" /> Conferences & Engagements
        </motion.h3>
        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-3" gap={0.12}>
          {CONFERENCES.map((conf) => (
            <StaggerItem key={conf.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 transition-colors duration-300 hover:border-emerald-400/40"
              >
                <BookOpen className="h-6 w-6 text-emerald-400" />
                <h4 className="mt-4 font-semibold text-white">{conf.title}</h4>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">{conf.role}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{conf.detail}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
