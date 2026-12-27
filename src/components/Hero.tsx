import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Sparkles } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { heroStats, profile } from '../data'
import { GithubIcon, LinkedinIcon } from './ui'

const fadeUp = {
  hidden: { opacity: 0, transform: 'translateY(24px)' },
  show: (i: number) => ({ opacity: 1, transform: 'translateY(0px)', transition: { delay: 0.12 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
}

function MagneticButton({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 250, damping: 18 })
  const y = useSpring(my, { stiffness: 250, damping: 18 })
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left - r.width / 2) * 0.25)
    my.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  return (
    <motion.a
      href={href}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-shadow sm:text-base ${
        primary
          ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:shadow-cyan-500/40'
          : 'glass text-white hover:bg-white/10'
      }`}
    >
      {primary && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.a>
  )
}

function ProfileCard() {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(useTransform(ry, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 })
  const rotateY = useSpring(useTransform(rx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        rx.set((e.clientX - r.left) / r.width - 0.5)
        ry.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
      className="glass relative w-full max-w-md rounded-3xl p-6 font-mono text-[13px] leading-relaxed sm:text-sm"
    >
      <div className="mb-4 flex items-center gap-2" aria-hidden="true">
        <span className="size-3 rounded-full bg-rose-400/80" />
        <span className="size-3 rounded-full bg-amber-300/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-slate-400">rohith.json</span>
      </div>
      <pre className="whitespace-pre-wrap text-slate-300">
        <span className="text-slate-400">{'{'}</span>
        {'\n  '}
        <span className="text-violet-300">"role"</span>: <span className="text-emerald-300">"Backend Engineer"</span>,
        {'\n  '}
        <span className="text-violet-300">"at"</span>: <span className="text-emerald-300">"Jio Platforms"</span>,
        {'\n  '}
        <span className="text-violet-300">"focus"</span>: [
        {'\n    '}
        <span className="text-emerald-300">"high-performance APIs"</span>,{'\n    '}
        <span className="text-emerald-300">"real-time systems"</span>,{'\n    '}
        <span className="text-emerald-300">"distributed architectures"</span>
        {'\n  '}],{'\n  '}
        <span className="text-violet-300">"stack"</span>: [<span className="text-cyan-300">"Node.js"</span>,{' '}
        <span className="text-cyan-300">"Redis"</span>, <span className="text-cyan-300">"Docker"</span>,{' '}
        <span className="text-cyan-300">"Kubernetes"</span>, <span className="text-cyan-300">"ELK"</span>]
        {'\n'}
        <span className="text-slate-400">{'}'}</span>
        <motion.span
          aria-hidden="true"
          className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-cyan-300"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      </pre>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm"
          >
            <Sparkles className="size-3.5" aria-hidden="true" /> {profile.role} at {profile.company}
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-7xl"
          >
            Hi, I’m <span className="text-gradient">Margani Rohith</span>.
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mt-6 max-w-xl text-lg text-slate-300 sm:text-xl">
            I build backend systems that stay fast under load: high-performance APIs, real-time pipelines and an LLM
            gateway with caching and security guardrails.
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-400"
          >
            <MapPin className="size-4" aria-hidden="true" /> {profile.location}
          </motion.p>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects" primary>
              View my work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact">
              <Mail className="size-4" aria-hidden="true" /> Get in touch
            </MagneticButton>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full text-slate-300 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:text-white hover:ring-white/30"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-full text-slate-300 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:text-white hover:ring-white/30"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </motion.div>

          <motion.dl custom={5} variants={fadeUp} initial="hidden" animate="show" className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {heroStats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse border-l border-white/10 pl-4">
                <dt className="mt-1 text-xs text-slate-400 sm:text-sm">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="hidden justify-center lg:flex">
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}
