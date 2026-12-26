import { PenLine } from 'lucide-react'
import { blogStubs } from '../data'
import { Reveal, Section } from './ui'

export default function Blog() {
  return (
    <Section
      id="blog"
      eyebrow="Writing"
      title="Notes from the backend"
      intro="A few write-ups are in the works. They’ll land here soon."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {blogStubs.map((post, i) => (
          <Reveal as="li" key={post.title} delay={i * 0.08} className="glass group relative h-full overflow-hidden rounded-3xl p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/10 px-2.5 py-1 text-xs font-medium text-amber-200">
                <PenLine className="size-3.5" aria-hidden="true" /> Coming soon
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{post.blurb}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet-400 to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
              />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
