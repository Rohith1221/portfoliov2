import { motion } from 'framer-motion'
import { Cloud, Code2, Database, Layers, Shield } from 'lucide-react'
import { skillGroups } from '../data'
import { Section } from './ui'

const icons = { code: Code2, layers: Layers, database: Database, cloud: Cloud, shield: Shield }
const accents = ['#a78bfa', '#22d3ee', '#34d399', '#f472b6', '#fbbf24']
const total = skillGroups.reduce((n, g) => n + g.items.length, 0)

function Ring({ share, color }: { share: number; color: string }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 64 64" className="size-16 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="6" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * (1 - share) }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The toolkit"
      intro="Each ring shows how much of the toolkit a category covers. Hover a card to light it up."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => {
          const Icon = icons[group.icon]
          const color = accents[gi % accents.length]
          return (
            <motion.article
              key={group.name}
              initial={{ opacity: 0, transform: 'translateY(30px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: gi * 0.08 }}
              className={`glass group relative overflow-hidden rounded-3xl p-6 transition-[translate] duration-300 hover:-translate-y-1.5 ${gi === 3 ? 'lg:col-span-2' : ''}`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: color }}
              />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <Icon className="size-5" style={{ color }} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{group.name}</h3>
                </div>
                <div className="relative grid place-items-center">
                  <Ring share={group.items.length / total} color={color} />
                  <span className="absolute text-sm font-semibold text-white">{group.items.length}</span>
                  <span className="sr-only">{`${group.items.length} skills`}</span>
                </div>
              </div>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, transform: 'scale(0.8)' }}
                    whileInView={{ opacity: 1, transform: 'scale(1)' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-slate-200 ring-1 ring-white/10 transition-[background-color,scale] hover:scale-[1.08] hover:bg-white/10"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}
