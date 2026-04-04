'use client'

import { useEffect, useState } from 'react'
import { Technician } from '@/data/technicians'
import { placeholderStats, fetchStats, submitVote } from '@/lib/votes'

const AVATAR_COLORS = [
  'from-blue-500 to-indigo-600',
  'from-violet-500 to-purple-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-red-500',
  'from-pink-500 to-rose-600',
  'from-cyan-500 to-blue-600',
  'from-amber-500 to-orange-600',
  'from-indigo-500 to-blue-700',
  'from-teal-500 to-cyan-600',
  'from-rose-500 to-pink-600',
]

function getInitials(name: string) {
  const parts = name.trim().split(' ')
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

const labels = ['', 'Très mauvais 😞', 'Mauvais 😕', 'Correct 😐', 'Bien 😊', 'Excellent ! 🤩']

export default function RatingCard({ tech }: { tech: Technician }) {
  const avatar = AVATAR_COLORS[tech.id % AVATAR_COLORS.length]
  const initials = getInitials(tech.name)

  const [hover, setHover] = useState(0)
  const [selected, setSelected] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [alreadyVoted, setAlreadyVoted] = useState(false)
  const [stats, setStats] = useState(placeholderStats(tech.id, tech.interventions, tech.rating))

  useEffect(() => {
    fetchStats(tech.id).then(data => {
      setStats({ rating: data.rating, votes: data.votes })
      if (data.alreadyVoted) { setAlreadyVoted(true); setSubmitted(true); if (data.star) setSelected(data.star) }
    })
  }, [tech.id])

  const newRating = stats.rating
  const newVotes = stats.votes

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col gap-4">

      {/* Identité */}
      <div className="bg-white rounded-3xl shadow-xl p-6 flex items-center gap-4">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatar} flex items-center justify-center text-white font-black text-2xl shadow-lg flex-shrink-0`}>
          {initials}
        </div>
        <div>
          <h1 className="text-xl font-black text-gray-900">{tech.name}</h1>
          <p className="text-sm text-gray-500 capitalize">{tech.service}</p>
          <p className="text-xs text-gray-400 mt-0.5">{tech.specialty}</p>
        </div>
      </div>

      {/* Note actuelle */}
      <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center gap-3">
        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Note actuelle</p>
        <div className="flex items-end gap-2">
          <span className="text-6xl font-black text-gray-900">{newRating}</span>
          <span className="text-xl text-gray-400 mb-2">/ 5</span>
        </div>
        {/* Étoiles display */}
        <div className="flex gap-1">
          {[1,2,3,4,5].map(s => (
            <span key={s} className={`text-2xl ${parseFloat(newRating) >= s ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
          ))}
        </div>
        <p className="text-sm text-gray-400">
          Basé sur <span className="font-black text-gray-700">{newVotes}</span> vote{newVotes > 1 ? 's' : ''}
        </p>
      </div>

      {/* Zone de vote */}
      <div className={`bg-gradient-to-br ${avatar} rounded-3xl shadow-xl p-7 flex flex-col items-center gap-5`}>
        {submitted ? (
          <div className="flex flex-col items-center gap-4 text-white text-center">
            <div className="text-5xl">🎉</div>
            <p className="text-xl font-black">Merci pour votre vote !</p>
            <div className="flex gap-1 text-3xl">
              {[1,2,3,4,5].map(s => (
                <span key={s} className={s <= selected ? 'text-yellow-300' : 'text-white/30'}>★</span>
              ))}
            </div>
            <p className="text-white/70 text-sm">★ {newRating} / 5 — {newVotes.toLocaleString('fr-FR')} votes</p>
            {alreadyVoted && <p className="text-white/50 text-xs">Vous avez déjà voté pour ce technicien.</p>}
            <button
              onClick={() => window.history.back()}
              className="mt-2 bg-white/20 hover:bg-white/30 text-white font-bold px-6 py-3 rounded-2xl text-sm transition-colors"
            >
              ← Retour
            </button>
          </div>
        ) : (
          <>
            <p className="text-white font-black text-base text-center">Notez l&apos;intervention</p>

            <div className="flex gap-2" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setSelected(star)}
                  onMouseEnter={() => setHover(star)}
                  className="text-5xl transition-transform hover:scale-125 active:scale-110 leading-none"
                >
                  <span className={(hover || selected) >= star ? 'text-yellow-300' : 'text-white/25'}>★</span>
                </button>
              ))}
            </div>

            <p className="text-white/90 text-sm font-bold min-h-[20px]">
              {labels[hover || selected]}
            </p>

            <button
              onClick={async () => { if (selected > 0 && !alreadyVoted) { const r = await submitVote(tech.id, selected); setStats({ rating: r.rating, votes: r.votes }); if (r.alreadyVoted) setAlreadyVoted(true); setSubmitted(true) } }}
              disabled={selected === 0}
              className={`w-full py-4 rounded-2xl font-black text-base transition-all ${
                selected > 0
                  ? 'bg-white text-gray-900 shadow-xl hover:bg-gray-100 active:scale-95'
                  : 'bg-white/20 text-white/40 cursor-not-allowed'
              }`}
            >
              {selected === 0 ? 'Cliquez sur une étoile ↑' : 'Envoyer mon vote →'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
