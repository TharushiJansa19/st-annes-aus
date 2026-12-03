import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { SectionTitle, Reveal } from './ui'
import { updates } from '../data'

const SECONDS = 5 // time each slide stays on screen
const formatDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })

const slide = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%' }),
}

const arrow = 'absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-3 text-brand shadow-lg transition hover:scale-110 hover:bg-sun hover:text-brand-dark'

export default function Updates() {
  const [[index, dir], setSlide] = useState([0, 1])
  const [hover, setHover] = useState(false)
  const reduceMotion = useReducedMotion()
  const [stopped, setStopped] = useState(false)
  const playing = !stopped && !hover && !reduceMotion
  const item = updates[index]

  const go = (step) => setSlide(([i]) => [(i + step + updates.length) % updates.length, step])
  const jump = (n) => setSlide(([i]) => [n, n > i ? 1 : -1])

  return (
    <section id="updates" className="bg-white py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Recent Jobs" title="Our Work in Action" />

        <Reveal>
          <div
            role="region" aria-roledescription="carousel" aria-label="Company updates"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
            onPointerLeave={() => setHover(false)}
            className="relative h-[480px] overflow-hidden rounded-[2.5rem] bg-brand-dark shadow-2xl shadow-brand/20 md:h-[520px]"
          >
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={item.id} custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
                onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1) }}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                <motion.img
                  src={item.image.src} alt={item.image.alt} draggable={false}
                  initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: SECONDS, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}
                  className="absolute inset-x-0 bottom-0 p-7 pb-10 text-white md:p-12"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-sun px-3 py-1 font-semibold text-brand-dark">{item.category}</span>
                    {item.date && <span className="flex items-center gap-1.5 text-white/80"><CalendarDays size={14} />{formatDate(item.date)}</span>}
                  </div>
                  <h3 className="mt-3 font-display text-3xl md:text-5xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-white/85">{item.text}</p>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <button onClick={() => go(-1)} aria-label="Previous update" className={`${arrow} left-3 md:left-5`}><ChevronLeft size={22} /></button>
            <button onClick={() => go(1)} aria-label="Next update" className={`${arrow} right-3 md:right-5`}><ChevronRight size={22} /></button>
            <button onClick={() => setStopped(!stopped)} aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'} className="absolute right-5 top-5 z-10 rounded-full bg-white/20 p-2.5 text-white backdrop-blur transition hover:bg-white hover:text-brand">
              {stopped ? <Play size={18} /> : <Pause size={18} />}
            </button>
          </div>

          {/* Progress bars: the active one fills up, then moves to the next slide */}
          <div className="mt-6 flex gap-2 sm:gap-3">
            {updates.map((u, n) => (
              <button key={u.id} onClick={() => jump(n)} aria-label={u.title} aria-current={n === index} className="group flex-1 text-left">
                <span className="block h-1.5 overflow-hidden rounded-full bg-slate-200">
                  {n < index && <span className="block h-full bg-brand/40" />}
                  {n === index && (
                    <span
                      key={index}
                      onAnimationEnd={() => go(1)}
                      className="block h-full origin-left bg-brand"
                      style={reduceMotion ? undefined : { animation: `fill ${SECONDS}s linear forwards`, animationPlayState: playing ? 'running' : 'paused' }}
                    />
                  )}
                </span>
                <span className={`mt-3 hidden text-sm font-semibold transition-colors md:block ${n === index ? 'text-brand-dark' : 'text-slate-400 group-hover:text-brand'}`}>{u.title}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
