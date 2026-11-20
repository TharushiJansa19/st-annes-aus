import { CheckCircle2, Sparkles, Users, Award } from 'lucide-react'
import { Reveal, SectionTitle, Counter, Triangle } from './ui'
import { stats } from '../data'
import BeforeAfter from './BeforeAfter'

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
        <SectionTitle eyebrow="About Us" title="Cleaning You Can Count On" />
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal x={-60} y={0}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-4 border-sun" />
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-mint" />
              <div className="relative">
                <BeforeAfter />
              </div>
              <span className="absolute -bottom-6 left-6 z-10 rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-xl">Drag to see the difference</span>
            </div>
          </Reveal>

          <Reveal x={60} y={0}>
            <h3 className="font-display text-3xl font-bold text-brand-dark">A local family business with big-business standards.</h3>
            <p className="mt-5 leading-relaxed text-slate-600">
              St Anne's Australia started with one pressure washer and a simple promise: leave every space cleaner than we found it. Today our team looks after homes, strata buildings, offices and car parks across the region.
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

        <div className="mt-24 grid grid-cols-2 gap-6 rounded-3xl bg-gradient-to-r from-brand-dark to-brand p-8 text-center text-white shadow-2xl md:grid-cols-4 md:p-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <p className="font-display text-4xl font-bold text-sun md:text-5xl"><Counter to={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
