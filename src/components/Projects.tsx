import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';
import { usePortfolioData } from '@/context/usePortfolioData';

export function Projects() {
  const { content: { projects: PROJECTS, contributions: ACHIEVEMENTS } } = usePortfolioData();
  return (
    <Section id="projects" tone="white" decorative className="bg-gradient-to-b from-white via-emerald-50/35 to-white">
      <SectionHeading
        eyebrow="Projects & Achievements"
        title="Practical Initiatives, Measurable Impact"
        description="Ongoing work across climate, energy, agriculture, and finance — turning research into development outcomes."
      />

      <StaggerGroup className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6" gap={0.12}>
        {PROJECTS.map((project) => (
          <StaggerItem key={project.title} y={60}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              className="group relative isolate overflow-hidden rounded-3xl border border-emerald-100 bg-slate-950 shadow-[0_16px_45px_rgba(15,23,42,0.12)] transition-all duration-300 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-950/15"
            >
              <motion.img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.8, ease: EASE }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-emerald-200/30 bg-emerald-950/50 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.description}</p>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative mt-16 overflow-hidden rounded-3xl border border-emerald-800/40 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950 p-6 shadow-2xl shadow-emerald-950/15 sm:mt-20 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true" />
        <h3 className="relative font-display text-xl font-semibold text-white sm:text-2xl">Areas of Contribution</h3>
        <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2" gap={0.06}>
          {ACHIEVEMENTS.map((item) => (
            <StaggerItem key={item} y={18}>
              <motion.div whileHover={{ x: 4 }} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <span className="text-sm leading-relaxed text-slate-200">{item}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </motion.div>
    </Section>
  );
}
