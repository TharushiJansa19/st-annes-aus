import { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

// Illustrated placeholder: a tiled surface, dirty on the left (before) and clean on the right (after).
// Swap the two layers for real before/after photos when available.
const tiles = {
  backgroundImage:
    'linear-gradient(#ffffff55 2px, transparent 2px), linear-gradient(90deg, #ffffff55 2px, transparent 2px)',
  backgroundSize: '64px 64px',
}

export default function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const box = useRef(null)

  const move = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  return (
    <div
      ref={box}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-3xl shadow-2xl"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX) }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
    >
      {/* After (clean) */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-200 via-white to-emerald-100" style={tiles}>
        <span className="absolute right-4 top-4 rounded-full bg-leaf px-3 py-1 text-xs font-semibold text-white">AFTER</span>
        <span className="absolute bottom-[18%] right-[22%] text-5xl animate-twinkle">✨</span>
        <span className="absolute left-[60%] top-[28%] text-3xl animate-twinkle" style={{ animationDelay: '1s' }}>✨</span>
      </div>
      {/* Before (dirty) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <div className="absolute inset-0 bg-gradient-to-br from-stone-500 via-stone-600 to-amber-900" style={{ ...tiles, backgroundBlendMode: 'multiply' }} />
        {[[18, 25, 70], [55, 60, 90], [30, 70, 50], [75, 20, 60], [45, 40, 40], [85, 75, 80]].map(([l, t, s], i) => (
          <span key={i} className="absolute rounded-full bg-stone-900/35 blur-xl" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s }} />
        ))}
        <span className="absolute left-4 top-4 rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold text-white">BEFORE</span>
      </div>
      {/* Handle */}
      <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-lg" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-brand-dark shadow-xl animate-pulse-ring">
          <MoveHorizontal size={22} />
        </span>
      </div>
    </div>
  )
}
