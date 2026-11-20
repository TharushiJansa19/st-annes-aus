import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionTitle, Reveal } from './ui'
import { reviews } from '../data'

function Stars() {
  return (
    <div className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.15 + i * 0.1, type: 'spring' }}>
          <Star size={22} className="fill-sun text-sun" />
        </motion.span>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = () => setI((v) => (v + 1) % reviews.length)
  const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 5500)
    return () => clearInterval(t)
  }, [paused])

  const r = reviews[i]
  return (
    <section id="reviews" className="bg-white py-28">
      <div className="mx-auto max-w-4xl px-5">
        <SectionTitle eyebrow="Testimonials" title="What Our Clients Say" />
        <Reveal>
          <div className="mb-8 flex items-center justify-center gap-3 text-sm text-slate-600">
            <span className="font-display text-3xl font-bold text-brand">5.0</span>
            <div><div className="flex">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={16} className="fill-sun text-sun" />)}</div>Based on 240+ reviews</div>
          </div>
          <div className="relative rounded-3xl bg-white p-8 shadow-2xl md:p-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <span className="absolute -top-8 left-8 font-display text-9xl leading-none text-sun">&ldquo;</span>
            <div className="min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.4 }}>
                  <Stars />
                  <p className="mt-5 text-lg leading-relaxed text-slate-700 md:text-xl">{r.text}</p>
                  <div className="mt-6 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-semibold text-white">{r.name[0]}</span>
                    <div>
                      <p className="font-semibold text-brand-dark">{r.name}</p>
                      <p className="text-sm text-slate-500">{r.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                {reviews.map((_, n) => (
                  <button key={n} onClick={() => setI(n)} aria-label={`Review ${n + 1}`} className={`h-2.5 rounded-full transition-all ${n === i ? 'w-8 bg-leaf' : 'w-2.5 bg-slate-300'}`} />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} aria-label="Previous review" className="rounded-full bg-ice p-2.5 text-brand transition hover:bg-brand hover:text-white"><ChevronLeft size={20} /></button>
                <button onClick={next} aria-label="Next review" className="rounded-full bg-ice p-2.5 text-brand transition hover:bg-brand hover:text-white"><ChevronRight size={20} /></button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
