import { ArrowUp } from 'lucide-react'
import { business, services } from '../data'

export default function Footer() {
  return (
    <footer className="relative bg-brand-dark pt-16 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-2"><img src="./logo.png" alt="St Anne's Australia" className="h-12" /></div>
          <p className="mt-4 max-w-xs text-sm">Professional cleaning for homes, businesses and car parks. Spotless spaces, every time.</p>
        </div>
        <div>
          <p className="mb-4 font-display text-lg font-semibold text-sun">Quick Links</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {[['About', '#about'], ['Services', '#services'], ['Founder', '#founder'], ['Reviews', '#reviews'], ['Book Us', '#book'], ['Contact', '#contact']].map(([l, h]) => (
              <li key={h}><a href={h} className="transition hover:text-sun">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 font-display text-lg font-semibold text-sun">Services</p>
          <ul className="space-y-1.5 text-sm">{services.slice(0, 5).map((s) => <li key={s.key}>{s.title}</li>)}<li>…and more</li></ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} {business.name}. All rights reserved. · {business.abn}
      </div>
      <a href="#home" aria-label="Back to top" className="absolute right-5 top-5 rounded-full bg-sun p-3 text-brand-dark shadow-lg transition hover:-translate-y-1"><ArrowUp size={20} /></a>
    </footer>
  )
}
