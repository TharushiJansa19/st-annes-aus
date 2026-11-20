import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 40, x = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>
}

export function SectionTitle({ eyebrow, title, light = false }) {
  return (
    <Reveal className="mx-auto mb-16 max-w-2xl text-center">
      <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${light ? 'border-white/20 bg-white/10 text-white' : 'border-brand/10 bg-ice text-brand'}`}>
        <span className={`h-2 w-2 rounded-full ${light ? 'bg-sun' : 'bg-leaf'}`} />
        {eyebrow}
      </span>
      <h2 className={`mt-5 font-display text-4xl md:text-6xl ${light ? 'text-white' : 'text-brand-dark'}`}>{title}</h2>
    </Reveal>
  )
}

export function Triangle({ className = '', color = '#f8e828', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <polygon points="50,6 96,90 4,90" fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" />
    </svg>
  )
}

export function Bubbles({ count = 16 }) {
  const items = Array.from({ length: count }, (_, i) => ({
    left: (i * 37) % 100,
    size: 10 + ((i * 13) % 36),
    delay: -((i * 1.7) % 14),
    dur: 10 + ((i * 3) % 9),
  }))
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-[-60px] rounded-full border border-white/40 bg-white/10 animate-rise"
          style={{ left: `${b.left}%`, width: b.size, height: b.size, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }}
        />
      ))}
    </div>
  )
}

export function Sparkle({ className = '', delay = 0 }) {
  return (
    <svg viewBox="0 0 24 24" className={`absolute h-6 w-6 text-sun animate-twinkle ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <path fill="currentColor" d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" />
    </svg>
  )
}

export function ShineButton({ as: Tag = 'a', className = '', children, ...props }) {
  return (
    <Tag
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 active:scale-95 ${className}`}
      {...props}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/50 blur-md animate-shine" />
      <span className="relative flex items-center gap-2">{children}</span>
    </Tag>
  )
}
