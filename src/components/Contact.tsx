import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon, Reveal, Section } from './ui'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

function Field({
  id,
  label,
  error,
  multiline,
  value,
  onChange,
  type = 'text',
  autoComplete,
}: {
  id: keyof Fields
  label: string
  error?: string
  multiline?: boolean
  value: string
  onChange: (v: string) => void
  type?: string
  autoComplete?: string
}) {
  const cls = `peer w-full rounded-2xl bg-white/5 px-4 pb-3 pt-6 text-white outline-none ring-1 transition placeholder:text-transparent focus:bg-white/[0.07] ${
    error ? 'ring-rose-400/70' : 'ring-white/10 focus:ring-cyan-400/60'
  }`
  const common = {
    id,
    name: id,
    value,
    placeholder: label,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  }
  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea {...common} rows={5} className={`${cls} resize-none`} />
        ) : (
          <input {...common} type={type} autoComplete={autoComplete} className={cls} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300"
        >
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 pl-1 text-sm text-rose-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [shake, setShake] = useState(0)

  const set = (k: keyof Fields) => (v: string) => {
    const next = { ...fields, [k]: v }
    setFields(next)
    if (touched) setErrors(validate(next))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setShake((s) => s + 1)
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    const subject = encodeURIComponent(`Hello from ${fields.name.trim()}`)
    const body = encodeURIComponent(`${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let’s build something <span className="text-gradient">fast</span>.
        </>
      }
      intro="Have a role, a project or a hard backend problem in mind? Send a note and your email app will open with it ready to go."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <div className="glass rounded-3xl p-6">
            <p className="text-sm text-slate-400">Email</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="break-all font-medium text-white hover:text-cyan-200">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className="grid size-10 shrink-0 place-items-center rounded-full text-slate-300 ring-1 ring-white/10 transition hover:text-white hover:ring-white/30"
              >
                {copied ? <Check className="size-4 text-emerald-300" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass group flex items-center gap-3 rounded-3xl p-5 text-white transition hover:-translate-y-1 hover:border-white/20"
            >
              <LinkedinIcon className="size-5 text-[#7cb8ff]" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="glass group flex items-center gap-3 rounded-3xl p-5 text-white transition hover:-translate-y-1 hover:border-white/20"
            >
              <GithubIcon className="size-5" /> GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.form
            key={shake}
            noValidate
            onSubmit={onSubmit}
            animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
            transition={{ duration: 0.4 }}
            className="glass space-y-4 rounded-3xl p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Your name" autoComplete="name" value={fields.name} onChange={set('name')} error={errors.name} />
              <Field
                id="email"
                label="Your email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={set('email')}
                error={errors.email}
              />
            </div>
            <Field id="message" label="Message" multiline value={fields.message} onChange={set('message')} error={errors.message} />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-500">No tracking, no backend: it opens your mail app.</p>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-500/25"
              >
                {sent ? <Mail className="size-4" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                {sent ? 'Opened in your mail app' : 'Send message'}
              </motion.button>
            </div>
            <p className="sr-only" aria-live="polite">
              {sent ? 'Your email app was opened with the message.' : ''}
            </p>
          </motion.form>
        </Reveal>
      </div>
    </Section>
  )
}
