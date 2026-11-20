import { motion } from 'framer-motion'
import { ClipboardList, SprayCan, Smile } from 'lucide-react'
import { SectionTitle, Reveal } from './ui'
import { steps } from '../data'

const icons = [ClipboardList, SprayCan, Smile]

export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Simple Process" title="How It Works" />
        <div className="relative grid gap-12 md:grid-cols-3">
          <svg className="absolute left-[16%] top-10 hidden h-1 w-[68%] md:block" preserveAspectRatio="none" viewBox="0 0 100 1" aria-hidden="true">
            <motion.line x1="0" y1="0.5" x2="100" y2="0.5" stroke="#48a820" strokeWidth="1" strokeDasharray="3 2" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
          </svg>
          {steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={s.title} delay={i * 0.2} className="relative text-center">
                <motion.div whileHover={{ scale: 1.1, rotate: 6 }} className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-xl ring-8 ring-ice">
                  <Icon size={32} />
                  <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-sun text-sm font-bold text-brand-dark">{i + 1}</span>
                </motion.div>
                <h3 className="mt-6 font-display text-xl font-bold text-brand-dark">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-slate-600">{s.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
