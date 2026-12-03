import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ShineButton } from './ui'

const links = [
  ['Home', '#home'], ['Our Work', '#updates'], ['About', '#about'], ['Services', '#services'],
  ['Founder', '#founder'], ['Reviews', '#reviews'], ['Careers', '#careers'], ['Contact', '#contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([, h]) => { const el = document.querySelector(h); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <motion.header
      initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 pl-4 transition-all duration-300 ${scrolled || open ? 'border-brand/10 bg-white/85 shadow-xl shadow-brand/10 backdrop-blur-xl' : 'border-white/20 bg-white/10 backdrop-blur-md'}`}>
        <a href="#home" aria-label="St Anne's Australia home" className="rounded-full bg-white px-3 py-1">
          <img src="./logo.png" alt="St Anne's Australia" className="h-8 w-auto md:h-9" />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className={`relative rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                active === href
                  ? scrolled ? 'text-white' : 'text-brand-dark'
                  : scrolled ? 'text-brand-dark hover:bg-ice' : 'text-white hover:bg-white/20'
              }`}>
                {active === href && (
                  <motion.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full shadow-md ${scrolled ? 'bg-brand' : 'bg-sun'}`} />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ShineButton href="#book" className="hidden bg-sun text-brand-dark shadow-md animate-pulse-ring sm:inline-flex !py-2.5 text-sm">Book Us</ShineButton>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className={`rounded-lg p-2 lg:hidden ${scrolled || open ? 'text-brand' : 'text-white'}`}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-leaf via-sun to-brand-light" />
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white px-5 pb-5 shadow-xl lg:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-ice py-3 font-medium text-brand">{l}</a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-sun py-3 text-center font-semibold text-brand-dark">Book Us</a>
        </motion.div>
      )}
    </motion.header>
  )
}
