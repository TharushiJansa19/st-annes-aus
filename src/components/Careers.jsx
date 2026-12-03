import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Send, Users } from 'lucide-react'
import { Reveal, SectionTitle, ShineButton } from './ui'
import { business } from '../data'

const input = 'peer w-full rounded-xl border-2 border-slate-200 bg-white px-4 pb-2 pt-6 text-brand-dark outline-none transition focus:border-brand'
const label = 'pointer-events-none absolute left-4 top-1.5 text-xs font-medium text-brand/70'

const roles = ['Cleaners', 'Pressure washing operators', 'Floor care technicians', 'Team leaders']

export default function Careers() {
  // idle -> sending -> sent (saved by the server) | fallback (email app opened instead) | error
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      // careers.php (in /public) sends the details to info@ on Hostinger.
      const res = await fetch('./careers.php', { method: 'POST', body: new URLSearchParams(f) })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed')
      setStatus('sent')
    } catch {
      // Server script not available (for example while testing locally): open the visitor's email app instead.
      const body = `Full name: ${f.fullName}\nEmail: ${f.email}\nContact number: ${f.phone}`
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent('Expression of interest: ' + f.fullName)}&body=${encodeURIComponent(body)}`
      setStatus('fallback')
    }
  }

  return (
    <section id="careers" className="relative bg-white py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Careers" title="Join Our Team" />
        <div className="grid items-stretch gap-8 lg:grid-cols-5">
          <Reveal x={-50} y={0} className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark p-8 text-white md:p-10">
              <span className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sun/25 blur-2xl" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-brand-dark">
                <span className="h-2 w-2 animate-pulse rounded-full bg-leaf" /> Now open
              </span>
              <h3 className="relative mt-5 font-display text-3xl">Expression of Interest</h3>
              <p className="relative mt-3 text-white/80">
                We are always keen to hear from reliable, hard-working people. Register your interest and we will be in touch when a suitable opening comes up.
              </p>
              <ul className="relative mt-6 space-y-2.5 text-sm">
                {roles.map((r) => (
                  <li key={r} className="flex items-center gap-2"><CheckCircle2 size={18} className="text-sun" /> {r}</li>
                ))}
              </ul>
              <div className="relative mt-8 space-y-2 border-t border-white/15 pt-6 text-sm text-white/80">
                <p className="flex items-center gap-2"><MapPin size={16} className="text-sun" /> {business.areas}</p>
                <p className="flex items-center gap-2"><Users size={16} className="text-sun" /> Sub-contract and ad hoc work</p>
              </div>
            </div>
          </Reveal>

          <Reveal x={50} y={0} className="lg:col-span-3">
            <div className="h-full rounded-[2rem] border border-slate-200/70 bg-ice/50 p-6 md:p-10">
              <AnimatePresence mode="wait">
                {status === 'sent' || status === 'fallback' ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}>
                      {status === 'sent' ? <CheckCircle2 size={72} className="text-leaf" /> : <Mail size={72} className="text-brand" />}
                    </motion.div>
                    <h3 className="mt-4 font-display text-3xl text-brand-dark">{status === 'sent' ? 'Thank you!' : 'Almost there'}</h3>
                    <p className="mt-2 max-w-sm text-slate-600">
                      {status === 'sent'
                        ? 'We have received your expression of interest and will be in touch if a suitable opening comes up.'
                        : 'Your email app should have opened with your details. Press send to finish your expression of interest.'}
                    </p>
                    <button onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold text-brand underline">Submit another</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4">
                    <h3 className="font-display text-2xl text-brand-dark">Register your interest</h3>
                    <div className="relative">
                      <input id="careerName" name="fullName" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder=" " className={input} />
                      <label htmlFor="careerName" className={label}>Full name</label>
                    </div>
                    <div className="relative">
                      <input id="careerEmail" name="email" type="email" required maxLength={150} autoComplete="email" placeholder=" " className={input} />
                      <label htmlFor="careerEmail" className={label}>Email</label>
                    </div>
                    <div className="relative">
                      <input id="careerPhone" name="phone" type="tel" required pattern="[0-9+\(\)\- ]{6,20}" title="Enter a valid contact number" autoComplete="tel" placeholder=" " className={input} />
                      <label htmlFor="careerPhone" className={label}>Contact number</label>
                    </div>
                    {/* Honeypot: hidden from people, bots tend to fill it in */}
                    <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                    <ShineButton as="button" type="submit" disabled={status === 'sending'} className="bg-brand text-white shadow-lg disabled:opacity-70">
                      {status === 'sending' ? 'Sending…' : <>Submit Interest <Send size={18} /></>}
                    </ShineButton>
                    <p className="text-xs text-slate-500">We only use your details to contact you about opportunities with St Anne's Australia.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
