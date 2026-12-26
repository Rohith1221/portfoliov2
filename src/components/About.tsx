import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Briefcase, GraduationCap, Trophy } from 'lucide-react'
import { useRef } from 'react'
import { achievements, career, profile } from '../data'
import { Reveal, Section } from './ui'

function CareerTimeline() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })

  return (
    <ol ref={ref} className="relative ml-3 space-y-8 border-l border-white/10 pl-8">
      <motion.span
        aria-hidden="true"
        className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-violet-400 to-cyan-400"
        style={{ scaleY: scrollYProgress }}
      />
      {[...career].reverse().map((item, i) => {
        const Icon = item.kind === 'education' ? GraduationCap : Briefcase
        return (
          <Reveal as="li" key={item.title} delay={i * 0.1} className="relative">
              <span className="absolute -left-[3.05rem] top-0 grid size-9 place-items-center rounded-full bg-ink ring-1 ring-white/15">
                <Icon className="size-4 text-cyan-300" aria-hidden="true" />
              </span>
              <p className="text-xs font-medium uppercase tracking-wider text-violet-300">{item.period}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400">
                {item.org} · {item.place}
              </p>
          </Reveal>
        )
      })}
    </ol>
  )
}

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>Engineering for speed, scale &amp; reliability.</>}>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="glass rounded-3xl p-7 sm:p-9">
          <p className="text-lg leading-relaxed text-slate-200">{profile.summary}</p>
          <p className="mt-5 leading-relaxed text-slate-400">
            At Jio Platforms I work across real-time inventory, video streaming and internal platform services. Outside
            work I build developer tooling, like an AI gateway with PII guardrails and a multi-tenant logging pipeline.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/5">
              <p className="text-slate-400">Education</p>
              <p className="mt-1 font-medium text-white">B.Tech CSE, IIIT Kottayam</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/5">
              <p className="text-slate-400">Recognition</p>
              <p className="mt-1 font-medium text-white">A+ rating, two years running</p>
            </div>
          </div>
        </Reveal>
        <div>
          <h3 className="mb-6 font-display text-sm uppercase tracking-[0.2em] text-slate-400">Career timeline</h3>
          <CareerTimeline />
        </div>
      </div>

      <div className="mt-20">
        <Reveal>
          <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
            <Trophy className="size-5 text-amber-300" aria-hidden="true" /> Achievements
          </h3>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal
              as="li"
              key={a.text}
              delay={(i % 2) * 0.08}
              className="glass h-full rounded-2xl p-5 text-sm leading-relaxed text-slate-300 transition-colors hover:border-white/20"
            >
                {a.text}
                {a.link && (
                  <a
                    href={a.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-cyan-200"
                  >
                    {a.link.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
