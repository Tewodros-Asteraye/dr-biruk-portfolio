import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '@/data/content';
import { Section, SectionHeading } from '@/components/ui';
import { EASE, StaggerGroup, StaggerItem } from '@/components/motion';

const ACHIEVEMENTS = [
  'Climate change adaptation and resilience projects',
  'Biogas and renewable energy development',
  'Sustainable agriculture and integrated farming',
  'Agricultural mechanization and poultry development',
  'Honey and beeswax processing',
  'Financial technology and business innovation',
  'Green economy and circular bioeconomy initiatives',
  'Academic, research, and development partnerships',
];

export function Projects() {
  return (
    <Section id="projects" tone="light" decorative>
      <SectionHeading
        eyebrow="Projects & Achievements"
        title="Practical Initiatives, Measurable Impact"
        description="Ongoing work across climate, energy, agriculture, and finance — turning research into development outcomes."
      />

      <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2" gap={0.12}>
        {PROJECTS.map((project, i) => (
          <StaggerItem key={project.title} y={60}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              className={`group relative overflow-hidden rounded-3xl shadow-sm transition-shadow duration-300 hover:shadow-2xl ${
                i % 2 === 1 ? 'sm:translate-y-8' : ''
              }`}
            >
              <motion.img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.8, ease: EASE }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 backdrop-blur">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>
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
        className="mt-20 overflow-hidden rounded-3xl bg-slate-950 p-8 sm:p-10"
      >
        <h3 className="text-lg font-bold text-white">Areas of Contribution</h3>
        <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2" gap={0.06}>
          {ACHIEVEMENTS.map((item) => (
            <StaggerItem key={item} y={18}>
              <motion.div whileHover={{ x: 4 }} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span className="text-sm text-slate-300">{item}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </motion.div>
    </Section>
  );
}
