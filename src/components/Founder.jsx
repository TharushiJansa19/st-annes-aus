import { Quote, Mail, Phone } from 'lucide-react'
import { Reveal, SectionTitle, Triangle } from './ui'
import { business } from '../data'

export default function Founder() {
  return (
    <section id="founder" className="relative mx-2 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-dark to-brand py-28 text-white sm:mx-3">
      <Triangle className="absolute -right-10 top-10 w-72 animate-spin-slow opacity-20" color="#f8e828" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionTitle light eyebrow="Meet the Founder" title="The Person Behind the Shine" />
        <div className="grid items-center gap-14 md:grid-cols-5">
          <Reveal x={-60} y={0} className="md:col-span-2">
            <div className="relative mx-auto w-72 max-w-full">
              <Triangle className="absolute -left-10 -top-10 w-40 animate-float" color="#f8e828" />
              <Triangle className="absolute -bottom-8 -right-8 w-32 animate-float" color="#48a820" style={{ animationDelay: '1.5s' }} />
              {/* Placeholder portrait – replace with ./founder.jpg */}
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[2rem] border-4 border-white/80 bg-gradient-to-b from-brand-light to-brand-dark shadow-2xl">
                <span className="font-display text-7xl font-bold text-sun">MA</span>
                <span className="absolute bottom-3 text-xs text-white/60">Photo placeholder</span>
              </div>
            </div>
          </Reveal>
          <Reveal x={60} y={0} className="md:col-span-3">
            <h3 className="font-display text-3xl font-bold">Michael Anderson</h3>
            <p className="mt-1 font-medium text-sun">Founder & Managing Director</p>
            <p className="mt-6 leading-relaxed text-white/85">
              Michael started St Anne's Australia after years in commercial property maintenance, where he saw how much a properly cleaned space changes the way people feel. He built the business on three things: honest quotes, trained people and finishing every job to a standard he'd be proud to put his name on.
            </p>
            <blockquote className="relative mt-8 rounded-2xl border-l-4 border-sun bg-white/10 p-6 backdrop-blur">
              <Quote className="absolute -top-4 left-4 rounded-full bg-sun p-1.5 text-brand-dark" size={30} />
              <p className="text-lg font-medium">&ldquo;If it isn't spotless, it isn't finished. That's the only rule we have.&rdquo;</p>
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm transition hover:bg-sun hover:text-brand-dark"><Mail size={16} /> Email Michael</a>
              <a href={business.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm transition hover:bg-sun hover:text-brand-dark"><Phone size={16} /> Call direct</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
