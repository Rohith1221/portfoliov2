import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { projectFilters, projects, type Project } from '../data'
import { GithubIcon, Section } from './ui'

type Filter = (typeof projectFilters)[number]

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    document.documentElement.classList.add('modal-open')
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.documentElement.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-[#05060a]/80"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/10 bg-[#0d0f1a] p-6 shadow-2xl will-change-transform sm:rounded-3xl sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full text-slate-300 ring-1 ring-white/10 transition hover:rotate-90 hover:text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <p className="text-xs font-medium uppercase tracking-wider text-cyan-300">
          {project.context} · {project.date}
        </p>
        <h3 id="project-modal-title" className="mt-2 pr-10 font-display text-3xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-slate-300">{project.tagline}</p>

        <h4 className="mt-8 font-display text-sm uppercase tracking-[0.2em] text-slate-400">Contributions</h4>
        <ul className="mt-4 space-y-3">
          {project.contributions.map((c, i) => (
            <motion.li
              key={c}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="flex gap-3 text-sm leading-relaxed text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
              {c}
            </motion.li>
          ))}
        </ul>

        <h4 className="mt-8 font-display text-sm uppercase tracking-[0.2em] text-slate-400">Tech stack</h4>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-violet-500/10 px-3 py-1 text-sm text-violet-200 ring-1 ring-violet-400/20">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-cyan-200"
            >
              {l.kind === 'github' ? <GithubIcon className="size-4" /> : <ExternalLink className="size-4" aria-hidden="true" />}
              {l.label}
            </a>
          ))}
          {project.links.length === 0 && (
            <p className="text-sm text-slate-400">Internal project at {project.context}, so there’s no public demo or code.</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}

// Memoised so opening or closing the modal doesn't re-render the cards and make every `layout` item re-measure.
const ProjectGrid = memo(function ProjectGrid({ visible, onSelect }: { visible: Project[]; onSelect: (p: Project) => void }) {
  return (
    <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {visible.map((p) => (
          <motion.li
            key={p.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              type="button"
              onClick={() => onSelect(p)}
              whileHover={{ y: -6 }}
              aria-haspopup="dialog"
              className="glass group flex h-full w-full flex-col rounded-3xl p-6 text-left transition-colors hover:border-white/25"
            >
              <div className="flex w-full items-start justify-between gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    p.tags.includes('Personal')
                      ? 'bg-emerald-400/10 text-emerald-300'
                      : 'bg-violet-400/10 text-violet-300'
                  }`}
                >
                  {p.context}
                </span>
                <ArrowUpRight
                  className="size-5 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
              <p className="mt-5 text-sm font-medium text-gradient">{p.highlight}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {p.stack.slice(0, 4).map((s) => (
                  <li key={s} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-300">
                    {s}
                  </li>
                ))}
                {p.stack.length > 4 && (
                  <li className="rounded-md px-1 py-0.5 text-xs text-slate-400">+{p.stack.length - 4}</li>
                )}
              </ul>
            </motion.button>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  )
})

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const visible = useMemo(() => projects.filter((p) => filter === 'All' || p.tags.includes(filter)), [filter])
  const close = useCallback(() => setSelected(null), [])

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="Personal builds and production systems. Filter by theme and open a card for the full story."
    >
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
              filter === f ? 'text-slate-900' : 'text-slate-300 ring-1 ring-white/10 hover:text-white hover:ring-white/25'
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-300 to-cyan-300"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`${visible.length} projects shown`}
      </p>

      <ProjectGrid visible={visible} onSelect={setSelected} />

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
