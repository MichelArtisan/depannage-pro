'use client'

import { useState } from 'react'

type Props = {
  icon: string
  title: string
  description: string
  color: string
  details: string[]
  badge: string
  animClass: string
}

export default function PrestationCard({ icon, title, description, color, details, badge, animClass }: Props) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="relative cursor-pointer"
      style={{ perspective: '900px', minHeight: '320px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div
        style={{
          transition: 'transform 0.55s cubic-bezier(.4,0,.2,1)',
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '320px',
        }}
      >
        {/* ──── RECTO ──── */}
        <div
          className={`absolute inset-0 group overflow-hidden rounded-2xl bg-gradient-to-br ${color} p-px shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="relative h-full rounded-2xl bg-gray-900/80 backdrop-blur-sm p-6 flex flex-col gap-4">
            <div className={`absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br ${color} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-3xl shadow-lg flex-shrink-0`}>
              <span className={animClass}>{icon}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-white text-base mb-2">{title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{description}</p>
            </div>
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${color} text-white shadow-sm`}>
                {badge}
              </span>
              <span className="text-white/30 text-xs">Cliquez ›</span>
            </div>
          </div>
        </div>

        {/* ──── VERSO ──── */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} p-6 flex flex-col gap-4 shadow-2xl`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          onClick={e => { e.stopPropagation(); setFlipped(false) }}
        >
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">
              {icon}
            </div>
            <h3 className="font-black text-white text-base leading-tight">{title}</h3>
          </div>

          <ul className="flex-1 overflow-y-auto scrollbar-hide flex flex-col gap-2 pr-1">
            {details.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/90 leading-snug">
                <span className="text-white/60 mt-0.5 flex-shrink-0">✦</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setFlipped(false)}
            className="self-start text-white/50 hover:text-white text-xs transition-colors mt-1 flex-shrink-0"
          >
            ← Retour
          </button>
        </div>
      </div>
    </div>
  )
}
