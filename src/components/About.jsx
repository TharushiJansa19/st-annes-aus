import { CheckCircle2, Sparkles, Users, Award } from 'lucide-react'
import { Reveal, SectionTitle, Counter, Triangle } from './ui'
import { stats } from '../data'
import { motion } from 'framer-motion'
import { img } from '../images'

const values = [
  [Sparkles, 'Attention to detail', 'We clean the corners other people skip.'],
  [Users, 'Friendly, trained crew', 'Background-checked staff you can trust in your space.'],
  [Award, 'Guaranteed results', 'Not happy? We come back and make it right, free.'],
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24">
      <Triangle className="absolute -right-16 top-10 w-64 animate-spin-slow opacity-10" color="#0828b8" />
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="About Us" title="A Contractor You Can Count On" />
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal x={-60} y={0}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-4 border-sun" />
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-mint" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <img src={img['floor-polishing-green-classroom'].src} alt={img['floor-polishing-green-classroom'].alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <motion.img
                src={img['carpark-ride-on-scrubber'].src} alt={img['carpark-ride-on-scrubber'].alt} loading="lazy"
                animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -right-4 z-10 w-2/5 rounded-2xl border-4 border-white object-cover shadow-2xl md:-right-8"
              />
              <span className="absolute -bottom-6 left-6 z-10 rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xl">Real jobs, real results</span>
            </div>
          </Reveal>

          <Reveal x={60} y={0}>
            <h3 className="font-display text-3xl font-bold text-brand-dark">Your ad hoc trusted contractor, ready when you need us.</h3>
            <p className="mt-5 leading-relaxed text-slate-600">
              St Anne's Australia is a cleaning sub-contracting business. Cleaning companies, property managers and builders call us when they need extra hands, specialist equipment or a fast turnaround, and we leave every space cleaner than we found it.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We use safe, eco-friendly products and professional-grade equipment, so you get lasting results without harming your surfaces, your family or the environment.
            </p>
            <ul className="mt-8 space-y-5">
              {values.map(([Icon, t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ice text-brand"><Icon size={22} /></span>
                  <div>
                    <p className="flex items-center gap-2 font-semibold text-brand-dark">{t} <CheckCircle2 size={16} className="text-leaf" /></p>
                    <p className="text-sm text-slate-500">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-3 gap-4 rounded-3xl bg-gradient-to-r from-brand-dark to-brand p-6 text-center text-white shadow-2xl md:gap-6 md:p-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <p className="font-display text-3xl font-bold text-sun md:text-5xl"><Counter to={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
