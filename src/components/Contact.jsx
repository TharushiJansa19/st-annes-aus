import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { Reveal, SectionTitle } from './ui'
import { business } from '../data'

const cards = [
  [Phone, 'Call Us', business.phone, business.phoneHref],
  [Mail, 'Email Us', business.email, `mailto:${business.email}`],
  [MapPin, 'Service Area', business.areas, null],
]

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Get In Touch" title="Contact Us" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            {cards.map(([Icon, t, v, href], i) => {
              const Tag = href ? 'a' : 'div'
              return (
                <Reveal key={t} delay={i * 0.1}>
                  <motion.div whileHover={{ x: 8 }}>
                    <Tag {...(href ? { href } : {})} className="flex items-center gap-5 rounded-2xl border border-ice bg-ice/50 p-5 transition hover:bg-white hover:shadow-xl">
                      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white"><Icon size={24} /></span>
                      <div><p className="text-sm text-slate-500">{t}</p><p className="font-semibold text-brand-dark">{v}</p></div>
                    </Tag>
                  </motion.div>
                </Reveal>
              )
            })}
            <Reveal delay={0.3}>
              <div className="rounded-2xl bg-mint p-6">
                <p className="mb-3 flex items-center gap-2 font-semibold text-brand-dark"><Clock size={18} className="text-leaf" /> Opening Hours</p>
                {business.hours.map(([d, h]) => (
                  <p key={d} className="flex justify-between border-b border-white py-1.5 text-sm last:border-0"><span>{d}</span><span className="font-medium">{h}</span></p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal x={50} y={0}>
            {/* Replace the src with your real Google Maps embed link */}
            <iframe
              title="Service area map"
              loading="lazy"
              className="h-full min-h-[380px] w-full rounded-3xl border-0 shadow-2xl"
              src="https://www.openstreetmap.org/export/embed.html?bbox=150.95%2C-33.95%2C151.4%2C-33.75&layer=mapnik"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
