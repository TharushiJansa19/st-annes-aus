import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Droplets, SprayCan, Waves, Layers, Sofa, KeyRound, ParkingCircle, AppWindow, Brush, ArrowRight } from 'lucide-react'
import { SectionTitle, Reveal, Triangle } from './ui'
import { services } from '../data'

const icons = { pressure: Droplets, soft: SprayCan, carpet: Waves, strip: Layers, upholstery: Sofa, exit: KeyRound, carpark: ParkingCircle, window: AppWindow, floor: Brush }

const tone = {
  brand: { chip: 'bg-brand text-white', glow: 'hover:shadow-brand/30', bar: 'bg-brand' },
  leaf: { chip: 'bg-leaf text-white', glow: 'hover:shadow-leaf/30', bar: 'bg-leaf' },
  sun: { chip: 'bg-sun text-brand-dark', glow: 'hover:shadow-yellow-400/40', bar: 'bg-sun' },
}

function Card({ s, i }) {
  const Icon = icons[s.key]
  const t = tone[s.color]
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <Reveal delay={(i % 3) * 0.12}>
      <motion.div
        ref={ref} onMouseMove={onMove} onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className={`group relative h-full overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-8 transition-shadow duration-300 hover:shadow-2xl ${t.glow}`}
      >
        <span className={`absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:scale-[2.5] group-hover:opacity-30 ${t.bar}`} />
        <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.chip}`}>
          <Icon size={26} />
        </div>
        <h3 className="relative mt-7 font-display text-xl text-brand-dark">{s.title}</h3>
        <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
        <a href="#book" className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand opacity-70 transition group-hover:gap-3 group-hover:opacity-100">
          Book this service <ArrowRight size={16} />
        </a>
      </motion.div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ice/60 py-28">
      <Triangle className="absolute -left-16 bottom-10 w-60 animate-float opacity-20" color="#48a820" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="What We Do" title="Our Cleaning Services" />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <Card key={s.key} s={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}
