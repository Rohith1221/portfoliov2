import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { AlertCircle, Check, CircleCheck, Clock, Loader2, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon, Reveal, Section } from './ui'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'blocked'

const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/d6c626871dfb1a2eeca84b6bc4212017'

// Client-side limits are best-effort (a bot can skip them); FormSubmit also filters spam server-side.
const MIN_FILL_MS = 3000
const COOLDOWN_MS = 60_000
const DAILY_LIMIT = 3
const DAY_MS = 24 * 60 * 60 * 1000
const SENT_KEY = 'contact:sent-at'
const MAX_LEN: Record<keyof Fields, number> = { name: 80, email: 254, message: 2000 }
const MAX_LINKS = 2
const SPAM_WORDS = [
  'viagra',
  'cialis',
  'casino',
  'porn',
  'escort',
  'lottery',
  'forex',
  'crypto investment',
  'binary options',
  'payday loan',
  'seo services',
  'backlinks',
  'guest post',
  'web traffic',
  'make money fast',
  'work from home',
  'click here',
].join(', ')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /(?:https?:\/\/|www\.)\S+/gi
const HAS_URL_RE = /(?:https?:\/\/|www\.)\S/i

function validate(f: Fields): Errors {
  const e: Errors = {}
  const name = f.name.trim()
  const email = f.email.trim()
  const message = f.message.trim()
  if (name.length < 2) e.name = 'Please enter your name.'
  else if (name.length > MAX_LEN.name) e.name = `Please keep your name under ${MAX_LEN.name} characters.`
  else if (HAS_URL_RE.test(name)) e.name = 'Please enter your name without links.'
  if (!EMAIL_RE.test(email) || email.length > MAX_LEN.email) e.email = 'Please enter a valid email address.'
  const links = message.match(URL_RE) ?? []
  const textLength = message.replace(URL_RE, '').replace(/\s+/g, '').length
  if (message.length < 10) e.message = 'Message should be at least 10 characters.'
  else if (message.length > MAX_LEN.message) e.message = `Please keep your message under ${MAX_LEN.message.toLocaleString('en')} characters.`
  else if (links.length > MAX_LINKS) e.message = `Please include at most ${MAX_LINKS} links.`
  else if (links.length && textLength < message.replace(/\s+/g, '').length / 2)
    e.message = 'Please add a few words about the links you’re sharing.'
  return e
}

function sentTimes(now: number): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(SENT_KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter((t): t is number => typeof t === 'number' && now - t < DAY_MS) : []
  } catch {
    return []
  }
}

function rateLimitNotice(now: number): string | null {
  const sent = sentTimes(now)
  const wait = sent.length ? COOLDOWN_MS - (now - Math.max(...sent)) : 0
  if (wait > 0) return `Thanks, your last message is on its way! Please wait ${Math.ceil(wait / 1000)} seconds before sending another.`
  if (sent.length >= DAILY_LIMIT) return `You’ve sent ${DAILY_LIMIT} messages today, which is the daily limit. Please try again tomorrow or reach me on LinkedIn.`
  return null
}

function recordSent(now: number) {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify([...sentTimes(now), now]))
  } catch {
    // Storage can be unavailable (private mode); the cooldown is best-effort.
  }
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
  const [notice, setNotice] = useState('')
  const [honey, setHoney] = useState('')
  const shownAt = useRef(0)
  const shake = useAnimationControls()

  useEffect(() => {
    shownAt.current = Date.now()
  }, [])

  const set = (k: keyof Fields) => (v: string) => {
    const next = { ...fields, [k]: v }
    setFields(next)
    if (touched) setErrors(validate(next))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const block = (message: string) => {
    setNotice(message)
    setStatus('blocked')
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const now = Date.now()
    const limited = rateLimitNotice(now)
    if (limited) return block(limited)
    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      shake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } })
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    if (now - shownAt.current < MIN_FILL_MS) {
      return block('That was quick! Please take a moment to look over your message, then send it again.')
    }
    if (honey) {
      setStatus('sent')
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
          _blacklist: SPAM_WORDS,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
      if (!res.ok || String(data.success) === 'false') throw new Error('Send failed')
      recordSent(Date.now())
      setStatus('sent')
      setFields({ name: '', email: '', message: '' })
      setTouched(false)
    } catch {
      setStatus('error')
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
            <p className="text-sm text-slate-400">Elsewhere</p>
            <p className="mt-2 text-slate-300">
              The form is the quickest way to reach me. You can also connect on LinkedIn or browse my code on GitHub.
            </p>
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
                    Something went wrong sending your message. Please try again in a moment, or message me on{' '}
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-white underline underline-offset-2"
                    >
                      LinkedIn
                    </a>
                    .
                  </p>
                </motion.div>
              )}
              {status === 'blocked' && (
                <motion.div
                  key="blocked"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-start gap-3 rounded-2xl bg-amber-400/10 p-4 text-sm text-amber-100 ring-1 ring-amber-400/30"
                >
                  <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>{notice}</p>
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
                    : status === 'blocked'
                      ? notice
                      : ''}
            </p>
          </motion.form>
        </Reveal>
      </div>
    </Section>
  )
}
