import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import { Bubbles, Reveal, ShineButton } from './ui'
import { business, services } from '../data'

const field = 'peer w-full rounded-xl border-2 border-transparent bg-white/95 px-4 pb-2 pt-6 text-brand-dark outline-none transition focus:border-sun'
const label = 'pointer-events-none absolute left-4 top-1.5 text-xs font-medium text-brand/70'

function Confetti() {
  const colors = ['#f8e828', '#48a820', '#ffffff', '#3b5bdb']
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 30 }, (_, n) => (
        <motion.span key={n} className="absolute left-1/2 top-1/2 h-3 w-3 rounded-sm" style={{ background: colors[n % 4] }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: Math.cos(n * 12) * (120 + (n % 5) * 40), y: Math.sin(n * 12) * (100 + (n % 4) * 40) - 40, opacity: 0, rotate: n * 40, scale: 0.4 }}
          transition={{ duration: 1.4, ease: 'easeOut' }} />
      ))}
    </div>
  )
}

export default function Book() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nSuburb: ${f.suburb}\nService: ${f.service}\nPreferred date: ${f.date}\n\n${f.message}`
    // No backend on static hosting: opens the visitor's email app with the booking filled in.
    // See README for how to swap this for Formspree / EmailJS / PHP mail on Hostinger.
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent('Booking request: ' + f.service)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="book" className="relative mx-2 mb-2 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-brand to-brand-dark py-28 text-white sm:mx-3">
      <Bubbles count={10} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-5">
        <Reveal x={-50} y={0} className="lg:col-span-2">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sun">Book Us</span>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Need a <span className="text-sun">trusted</span> contractor?</h2>
          <p className="mt-5 text-white/80">Send us the job details for a free, no-obligation quote. We reply within one business day.</p>
          <ul className="mt-6 space-y-3 text-sm">
            {['Free quotes', 'Fully insured team', 'Same-week availability'].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 className="text-leaf" size={18} /> {t}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal x={50} y={0} className="lg:col-span-3">
          <div className="relative rounded-3xl bg-white/10 p-6 shadow-2xl backdrop-blur-md md:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="relative flex min-h-[380px] flex-col items-center justify-center text-center">
                  <Confetti />
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}><CheckCircle2 size={72} className="text-sun" /></motion.div>
                  <h3 className="mt-4 font-display text-3xl font-bold">Thank you!</h3>
                  <p className="mt-2 max-w-sm text-white/80">Your email app should have opened with your request. Send it and we'll be in touch shortly.</p>
                  <button onClick={() => setSent(false)} className="mt-6 text-sm underline">Send another request</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4 sm:grid-cols-2">
                  {[['name', 'Full name', 'text'], ['phone', 'Phone', 'tel'], ['email', 'Email', 'email'], ['suburb', 'Suburb', 'text']].map(([n, l, t]) => (
                    <div key={n} className="relative">
                      <input id={n} name={n} type={t} required={n !== 'suburb'} placeholder=" " className={field} />
                      <label htmlFor={n} className={label}>{l}</label>
                    </div>
                  ))}
                  <div className="relative">
                    <select id="service" name="service" required defaultValue="" className={field}>
                      <option value="" disabled>Select…</option>
                      {services.map((s) => <option key={s.key}>{s.title}</option>)}
                    </select>
                    <label htmlFor="service" className={label}>Service</label>
                  </div>
                  <div className="relative">
                    <input id="date" name="date" type="date" className={field} />
                    <label htmlFor="date" className={label}>Preferred date</label>
                  </div>
                  <div className="relative sm:col-span-2">
                    <textarea id="message" name="message" rows={4} placeholder=" " className={field} />
                    <label htmlFor="message" className={label}>Tell us about the job</label>
                  </div>
                  <ShineButton as="button" type="submit" className="bg-sun text-brand-dark shadow-lg sm:col-span-2">
                    Request Booking <Send size={18} />
                  </ShineButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
