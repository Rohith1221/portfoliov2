import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { AlertCircle, Check, CircleCheck, Copy, Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon, Reveal, Section } from './ui'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${profile.email}`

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
  const [status, setStatus] = useState<Status>('idle')
  const [honey, setHoney] = useState('')
  const [copied, setCopied] = useState(false)
  const shake = useAnimationControls()

  const set = (k: keyof Fields) => (v: string) => {
    const next = { ...fields, [k]: v }
    setFields(next)
    if (touched) setErrors(validate(next))
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      shake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } })
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          _subject: `Portfolio message from ${fields.name.trim()}`,
          _replyto: fields.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
      if (!res.ok || String(data.success) === 'false') throw new Error('Send failed')
      setStatus('sent')
      setFields({ name: '', email: '', message: '' })
      setTouched(false)
    } catch {
      setStatus('error')
    }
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
      intro="Have a role, a project or a hard backend problem in mind? Send a note here and it lands straight in my inbox."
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
            noValidate
            onSubmit={onSubmit}
            animate={shake}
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
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                aria-busy={status === 'sending'}
                whileHover={status === 'sending' ? undefined : { scale: 1.03 }}
                whileTap={status === 'sending' ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-500/25 disabled:cursor-wait disabled:opacity-80"
              >
                {status === 'sending' ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : status === 'sent' ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Send className="size-4" aria-hidden="true" />
                )}
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send message'}
              </motion.button>
            </div>
            <AnimatePresence mode="wait">
              {status === 'sent' && (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-start gap-3 rounded-2xl bg-emerald-400/10 p-4 text-sm text-emerald-200 ring-1 ring-emerald-400/30"
                >
                  <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>Thanks! Your message is on its way. I’ll get back to you soon.</p>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-start gap-3 rounded-2xl bg-rose-400/10 p-4 text-sm text-rose-200 ring-1 ring-rose-400/30"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>
                    Something went wrong sending your message. Please try again, or email me at{' '}
                    <a href={`mailto:${profile.email}`} className="break-all font-medium text-white underline underline-offset-2">
                      {profile.email}
                    </a>
                    .
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="sr-only" aria-live="polite">
              {status === 'sending'
                ? 'Sending your message.'
                : status === 'sent'
                  ? 'Your message was sent.'
                  : status === 'error'
                    ? 'Your message could not be sent.'
                    : ''}
            </p>
          </motion.form>
        </Reveal>
      </div>
    </Section>
  )
}
