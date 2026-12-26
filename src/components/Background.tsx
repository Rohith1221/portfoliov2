import { motion, useReducedMotion } from 'framer-motion'

export default function Background() {
  const reduce = useReducedMotion()
  const drift = (dx: number, dy: number, duration: number) =>
    reduce
      ? {}
      : {
          animate: { x: [0, dx, 0], y: [0, dy, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
        }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-40 -top-40 size-[36rem] rounded-full bg-violet-600/25 blur-[120px]"
        {...drift(80, 60, 22)}
      />
      <motion.div
        className="absolute -right-40 top-1/3 size-[32rem] rounded-full bg-cyan-500/15 blur-[120px]"
        {...drift(-70, 50, 26)}
      />
      <motion.div
        className="absolute bottom-[-12rem] left-1/4 size-[30rem] rounded-full bg-emerald-500/10 blur-[120px]"
        {...drift(50, -40, 30)}
      />
      <div className="grain absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(7,8,13,0.6))]" />
    </div>
  )
}
