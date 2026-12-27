import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import { experience } from '../data'
import { Reveal, Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve shipped">
      <ol className="relative space-y-12 before:absolute before:left-[1.1rem] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-cyan-400/40 before:to-transparent sm:before:left-[1.35rem]">
        {experience.map((job) => (
          <li key={job.org} className="relative pl-14 sm:pl-16">
            <motion.span
              initial={{ transform: 'scale(0)' }}
              whileInView={{ transform: 'scale(1)' }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="absolute left-0 top-0 grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30 sm:size-11"
            >
              <Briefcase className="size-4 text-white sm:size-5" aria-hidden="true" />
            </motion.span>
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {job.role} <span className="text-slate-400">· {job.company}</span>
                </h3>
                <p className="text-sm font-medium text-violet-300">{job.period}</p>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                {job.org} <span aria-hidden="true">·</span> <MapPin className="size-3.5" aria-hidden="true" /> {job.place}
              </p>
            </Reveal>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {job.tracks.map((t, i) => (
                <Reveal key={t.name} delay={(i % 2) * 0.08}>
                  <article className="glass h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-white">{t.name}</h4>
                      <span className="text-xs text-slate-400">{t.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {t.points.map((p) => (
                        <li key={p} className="relative pl-4 text-sm leading-relaxed text-slate-300 before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-cyan-400/70">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
