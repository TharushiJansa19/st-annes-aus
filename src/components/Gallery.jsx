import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { SectionTitle } from './ui'
import { img } from '../images'

// Show the pictures in this order; anything missing here is appended at the end.
const order = [
  'green-floor-after', 'carpark-ride-on-scrubber', 'cool-room-wall-washing', 'floor-after-pink', 'pressure-washing-stairwell',
  'warehouse-floor-scrubber-wet', 'carpet-extraction-mat', 'strip-seal-red-floor-buffing', 'shade-sail-cleaning', 'timber-look-floor-after',
  'scissor-lift-wall-cleaning', 'floor-cleaning-wet-vac', 'floor-polishing-green-classroom', 'warehouse-floor-degrease', 'floor-stripping-red-foam',
  'carpet-cleaning-office', 'bathroom-floor-squeegee', 'scissor-lift-shed-roof', 'floor-machine-timber-floor', 'pressure-washing-walkway',
  'green-floor-sealing', 'cool-room-team-high-reach', 'floor-machine-closeup', 'warehouse-floor-scrubbing', 'floor-stripping-foam-closeup', 'scissor-lift-wall-washing',
]
const photos = [...new Set([...order, ...Object.keys(img)])].filter((k) => img[k]).map((k) => img[k])

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, step])

  return (
    <section id="gallery" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="Gallery" title="Results You Can See" />
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {photos.map((p, i) => (
            <motion.button
              key={p.src} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl bg-ice [break-inside:avoid]"
            >
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="h-auto w-full transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-brand-dark/0 opacity-0 transition duration-300 group-hover:bg-brand-dark/40 group-hover:opacity-100">
                <span className="rounded-full bg-sun p-3 text-brand-dark"><ZoomIn size={22} /></span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            role="dialog" aria-modal="true" aria-label="Photo viewer"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-dark/95 p-4 backdrop-blur"
          >
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/15 p-3 text-white hover:bg-sun hover:text-brand-dark"><X size={22} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-sun hover:text-brand-dark md:left-6"><ChevronLeft size={26} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-sun hover:text-brand-dark md:right-6"><ChevronRight size={26} /></button>
            <motion.figure
              key={open} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} className="max-h-full max-w-5xl"
            >
              <img src={photos[open].src} alt={photos[open].alt} className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl" />
              <figcaption className="mt-3 text-center text-sm text-white/80">{photos[open].alt} · {open + 1} / {photos.length}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
