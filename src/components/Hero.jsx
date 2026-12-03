import { motion } from 'framer-motion'
import { ShieldCheck, Leaf, ThumbsUp, ArrowRight } from 'lucide-react'
import { Bubbles, Sparkle, Triangle, ShineButton } from './ui'

const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: 0, transition: { delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

const sparkles = [['left-[15%] top-[28%]', 0], ['right-[18%] top-[55%]', 1], ['left-[45%] top-[20%]', 2], ['left-[8%] bottom-[30%]', 1.4]]

export default function Hero() {
  const lines = [['Your', 'Ad Hoc'], ['Trusted', 'Contractor.']]
  return (
    <section id="home" className="relative mx-2 mt-2 flex min-h-[calc(100vh-1rem)] items-center overflow-hidden rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top_right,#3b5bdb_0%,#0828b8_45%,#06155e_100%)] pb-20 pt-32 text-white sm:mx-3">
      <Bubbles />
      <Triangle className="absolute -left-10 top-32 w-48 animate-float opacity-70" color="#48a820" />
      <Triangle className="absolute right-[8%] top-40 w-32 animate-spin-slow opacity-60" color="#f8e828" />
      <Triangle className="absolute bottom-40 right-[30%] w-20 animate-float opacity-50" color="#ffffff" />
      {sparkles.map(([c, d], i) => <Sparkle key={i} className={c} delay={d} />)}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            ✨ Cleaning sub-contractors across South East Queensland
          </motion.span>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] md:text-7xl xl:text-8xl">
            {lines.map((l, li) => (
              <span key={li} className="block overflow-hidden pb-2">
                {l.map((w, i) => (
                  <motion.span key={w} custom={i + li * 2} variants={word} initial="hidden" animate="show" className={`mr-4 inline-block ${li === 1 ? 'text-sun' : ''}`}>{w}</motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-6 max-w-lg text-lg font-light text-white/85">
            Short on crew or need a specialist? St Anne's Australia steps in as your sub-contract cleaning partner, from pressure washing and floors to carpets and exit cleans, on time and to spec.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-8 flex flex-wrap gap-4">
            <ShineButton href="#book" className="bg-sun text-brand-dark shadow-lg animate-pulse-ring">Book Us <ArrowRight size={18} /></ShineButton>
            <a href="#services" className="inline-flex items-center rounded-full border-2 border-white/60 px-7 py-3.5 font-semibold transition hover:bg-white hover:text-brand">Our Services</a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {[[ShieldCheck, 'Fully Insured'], [Leaf, 'Eco-Friendly'], [ThumbsUp, 'Satisfaction Guaranteed']].map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-2"><Icon size={18} className="text-sun" />{t}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.6, duration: 1, type: 'spring' }} className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-white/20" />
          <div className="absolute inset-8 flex items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
            <div className="animate-float rounded-[2rem] bg-white p-6 shadow-2xl shadow-black/30">
              <img src="./logo.png" alt="" className="w-64" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
