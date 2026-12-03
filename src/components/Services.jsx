import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Droplets, SprayCan, Waves, Layers, Sofa, KeyRound, ParkingCircle, AppWindow, Brush, ArrowRight } from 'lucide-react'
import { SectionTitle, Reveal, Triangle } from './ui'
import { services } from '../data'
import { img } from '../images'

// Photo for each service. Window cleaning has no photo yet, so it shows an icon panel instead.
const photos = {
  pressure: img['pressure-washing-walkway'],
  soft: img['shade-sail-cleaning'],
  carpet: img['carpet-cleaning-office'],
  strip: img['strip-seal-red-floor-buffing'],
  upholstery: img['carpet-extraction-mat'],
  exit: img['timber-look-floor-after'],
  carpark: img['carpark-ride-on-scrubber'],
  floor: img['warehouse-floor-scrubbing'],
}

const icons = { pressure: Droplets, soft: SprayCan, carpet: Waves, strip: Layers, upholstery: Sofa, exit: KeyRound, carpark: ParkingCircle, window: AppWindow, floor: Brush }

const tone = {
  brand: { chip: 'bg-brand text-white', glow: 'hover:shadow-brand/30', bar: 'bg-brand' },
  leaf: { chip: 'bg-leaf text-white', glow: 'hover:shadow-leaf/30', bar: 'bg-leaf' },
  sun: { chip: 'bg-sun text-brand-dark', glow: 'hover:shadow-yellow-400/40', bar: 'bg-sun' },
}

function Card({ s, i }) {
  const Icon = icons[s.key]
  const t = tone[s.color]
  const photo = photos[s.key]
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
        className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white transition-shadow duration-300 hover:shadow-2xl ${t.glow}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-light to-brand-dark">
          {photo ? (
            <img src={photo.src} alt={photo.alt} loading="lazy" width={photo.w} height={photo.h} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          ) : (
            <Icon className="absolute inset-0 m-auto text-white/30 transition-transform duration-700 group-hover:scale-125" size={96} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent" />
          <div className={`absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.chip}`}>
            <Icon size={24} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="font-display text-xl text-brand-dark">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
          <a href="#book" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand opacity-70 transition group-hover:gap-3 group-hover:opacity-100">
            Book this service <ArrowRight size={16} />
          </a>
        </div>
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
