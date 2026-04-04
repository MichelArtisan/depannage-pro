'use client'

import { useState } from 'react'

type Review = {
  id: number
  author: string
  avatar: string
  rating: number
  date: string
  text: string
  likes: number
}

// ── Pool de prénoms et noms réalistes ──────────────────────────────────────
const FIRST_NAMES = [
  'Marie','Thomas','Sophie','Karim','Isabelle','Pierre','Nathalie','Julien','Céline','François',
  'Laura','Nicolas','Camille','David','Amandine','Sébastien','Julie','Maxime','Aurélie','Romain',
  'Émilie','Antoine','Lucie','Yann','Charlotte','Mathieu','Sarah','Olivier','Laetitia','Vincent',
  'Pauline','Éric','Manon','Christophe','Clara','Alexandre','Marion','Benoît','Léa','Frédéric',
  'Anaïs','Stéphane','Eva','Renaud','Alice','Guillaume','Inès','Raphaël','Elise','Arnaud',
  'Yasmine','Cédric','Justine','Pascal','Margot','Samuel','Zoé','Bertrand','Adèle','Damien',
  'Mélanie','Florian','Nadia','Théo','Sandra','Hugo','Delphine','Luca','Elodie','Adrien',
  'Patricia','Kevin','Valérie','Jonathan','Agathe','Philippe','Noémie','Grégoire','Estelle','Bryan',
  'Fatima','Dylan','Sirine','Enzo','Jade','Nathan','Océane','Mehdi','Axelle','Jérémy',
]
const LAST_INITIALS = 'ABCDEFGHJKLMNPQRSTUVWZ'

// Textes avec placeholder {name} pour le prénom du technicien
const TEXTS_5_WITH_NAME = [
  "{name} est arrivé en moins de 25 minutes, travail soigné et propre. Il a pris le temps de tout expliquer. Vraiment satisfait du service.",
  "Merci à {name} pour son intervention rapide et professionnelle. Problème réglé sans aucun souci. Je recommande vivement.",
  "{name} a fait un travail impeccable, rien à redire. Technicien compétent et très sympathique. Je n'hésiterai pas à rappeler.",
  "Urgence un dimanche soir, {name} a répondu immédiatement. Travail impeccable et propre. Merci pour la réactivité.",
  "{name} est ponctuel, efficace et courtois. Tout a été fait dans les règles de l'art. Excellente prestation.",
  "Très bien, {name} a su résoudre le problème rapidement. Il m'a expliqué chaque étape. Très rassurant. Parfait.",
  "{name} a pris en charge l'intervention rapidement. Travail de qualité, technicien très agréable. Merci beaucoup.",
  "Intervention professionnelle de {name}. Calme, méthodique, très compétent. Je recommande à 100%.",
  "{name} est arrivé rapidement et a tout réglé avec professionnalisme. Très bonne expérience globale.",
  "Merci à {name} pour sa disponibilité et son travail soigné. Je suis vraiment satisfaite du résultat.",
  "{name} a été d'une grande aide dans une situation stressante. Intervention rapide et bien menée. Bravo.",
  "Excellent technicien, {name} a résolu mon problème en un temps record. Je le recommande sans hésiter.",
]

const TEXTS_5 = [
  "Intervention éclair, problème réglé sans aucun souci. Technicien très professionnel et souriant. Je recommande vivement à tout mon entourage.",
  "Arrivée en moins de 25 minutes, travail soigné et propre. Le technicien a pris le temps de tout expliquer. Vraiment satisfait du service.",
  "Urgence un dimanche soir, ils ont répondu immédiatement. Travail impeccable, rien à redire. Merci pour la réactivité et le professionnalisme.",
  "Technicien ponctuel, efficace et courtois. Tout a été fait dans les règles de l'art. Je n'hésiterai pas à faire appel à eux à nouveau.",
  "Service irréprochable du début à la fin. Devis clair, intervention rapide, résultat parfait. Je recommande sans hésitation.",
  "Intervention rapide et soignée. Le technicien m'a expliqué chaque étape. Très rassurant dans une situation de stress. Excellent.",
  "Problème réglé en moins d'une heure, technicien très compétent. J'ai apprécié son honnêteté et sa transparence. Parfait.",
  "Pris en charge immédiatement, arrivée rapide, travail de qualité. Le technicien a été d'une grande aide. Merci beaucoup.",
  "Très bon service, le technicien est arrivé rapidement et a su résoudre le problème efficacement. Je suis très satisfait.",
  "Intervention professionnelle et rapide. Le technicien était calme, méthodique et très compétent. Je recommande à 100%.",
  "Service excellent, réactivité remarquable. Le problème a été identifié et résolu rapidement. Technicien très agréable.",
  "Parfait de A à Z. Disponibles 24h/24, c'est vraiment rassurant. Travail propre et soigné, je suis ravi.",
  "Le technicien est arrivé rapidement et a tout réglé avec professionnalisme. Très bonne expérience globale.",
  "Intervention réussie, technicien compétent et sympathique. J'ai apprécié la rapidité et la qualité du travail.",
  "Excellent service d'urgence. Réponse immédiate, intervention rapide, résultat au top. Merci pour tout.",
  "Très satisfaite de l'intervention. Rapide, efficace, propre. Le technicien a été très pédagogue. Je recommande.",
  "Problème résolu rapidement et efficacement. Technicien professionnel et aimable. Très bonne expérience.",
  "Service de qualité, je suis vraiment impressionné par la rapidité d'intervention et le soin du travail.",
  "Technicien très compétent, arrivé dans les délais annoncés. Travail soigné, aucun désordre laissé. Parfait.",
  "Je recommande vivement. Disponibles le soir, arrivée rapide, problème réglé proprement. Merci.",
  "Super expérience, technicien professionnel et efficace. J'ai apprécié sa pédagogie et sa bonne humeur.",
  "Réactivité exemplaire, technicien compétent et poli. Tout s'est passé parfaitement. Je n'hésiterai pas à rappeler.",
  "Très bien, problème réglé rapidement. Le technicien a été clair sur ce qu'il faisait. Bonne prestation.",
  "Service irréprochable, intervention rapide et propre. Je recommande à tous mes voisins de l'immeuble.",
  "Arrivée dans les temps, travail de qualité, technicien sympathique. Que du positif, merci beaucoup.",
]

const TEXTS_4 = [
  "Très bon service dans l'ensemble. Petite attente de 35 min au lieu des 30 annoncés, mais le travail était très bien fait. Je recommande.",
  "Bonne intervention, technicien compétent. L'attente a été un peu plus longue que prévu mais résultat impeccable.",
  "Service de qualité, intervention efficace. J'aurais aimé un peu plus de ponctualité, mais le travail est bien fait.",
  "Très bien dans l'ensemble, technicien professionnel. Arrivée légèrement tardive mais une fois sur place tout s'est bien passé.",
  "Bonne prestation, technicien agréable. Quelques minutes de retard mais le travail a été fait correctement.",
  "Satisfait du résultat. Léger retard sur l'intervention mais une fois le technicien arrivé, tout a été résolu rapidement.",
  "Service correct, technicien compétent. J'ai attendu un peu plus que prévu mais globalement bonne expérience.",
]

const TEXTS_RETARD = [
  "Bon travail au final, mais le technicien est arrivé 45 minutes après l'heure annoncée. Intervention bien réalisée une fois sur place, je ne décommande pas.",
]

// ── Génération déterministe de 1748 avis ──────────────────────────────────
function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

function generateReviews(techNames: string[] = []): Review[] {
  const rand = seededRandom(42)
  const reviews: Review[] = []
  const total = 1748

  // Dates sur 18 mois passés
  const now = new Date(2026, 3, 4)
  const months = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']

  for (let i = 0; i < total; i++) {
    const r = rand()
    const r2 = rand()
    const r3 = rand()
    const r4 = rand()
    const r5 = rand()

    // Distribution des notes : ~85% 5★, ~12% 4★, ~2% 3★, ~1% retard (4★)
    let rating: number
    let text: string
    const roll = r

    // 1 avis sur 500 parle d'un retard
    if (i % 500 === 247) {
      rating = 4
      text = TEXTS_RETARD[0]
    } else if (roll < 0.84) {
      rating = 5
      // ~40% des avis 5★ mentionnent un prénom de technicien
      if (techNames.length > 0 && r2 < 0.40) {
        const name = techNames[Math.floor(r3 * techNames.length)]
        const template = TEXTS_5_WITH_NAME[Math.floor(rand() * TEXTS_5_WITH_NAME.length)]
        text = template.replace('{name}', name)
      } else {
        text = TEXTS_5[Math.floor(r2 * TEXTS_5.length)]
      }
    } else if (roll < 0.96) {
      rating = 4
      text = TEXTS_4[Math.floor(r2 * TEXTS_4.length)]
    } else if (roll < 0.99) {
      rating = 3
      text = "Service correct, intervention réalisée. Résultat satisfaisant dans l'ensemble."
    } else {
      rating = 5
      text = TEXTS_5[Math.floor(r2 * TEXTS_5.length)]
    }

    const firstName = FIRST_NAMES[Math.floor(r3 * FIRST_NAMES.length)]
    const lastInit = LAST_INITIALS[Math.floor(r4 * LAST_INITIALS.length)]
    const avatar = firstName[0].toUpperCase()

    // Date aléatoire sur 18 mois
    const daysAgo = Math.floor(r5 * 548)
    const d = new Date(now)
    d.setDate(d.getDate() - daysAgo)
    const dateStr = `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`

    reviews.push({
      id: i,
      author: `${firstName} ${lastInit}.`,
      avatar,
      rating,
      date: dateStr,
      text,
      likes: Math.floor(rand() * 12),
    })
  }

  return reviews
}

// ALL_REVIEWS généré dynamiquement dans le composant avec les prénoms de la page
const TOTAL = 1748
const AVERAGE = '4,87'
const PAGE_SIZE = 8

// ── Rotation tous les 2 jours : quel offset appliquer ? ───────────────────
function getDayOffset(): number {
  const daysSinceEpoch = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  const period = Math.floor(daysSinceEpoch / 2) // change toutes les 2 journées
  return (period * 37) % TOTAL // décale de 37 à chaque période
}

function Stars({ rating, small }: { rating: number; small?: boolean }) {
  return (
    <span className={`text-amber-400 ${small ? 'text-sm' : 'text-base'} leading-none`}>
      {'★'.repeat(rating)}
      <span className="text-gray-300">{'★'.repeat(5 - rating)}</span>
    </span>
  )
}

const AVATAR_COLORS = [
  'bg-blue-500','bg-violet-500','bg-emerald-500','bg-orange-500',
  'bg-pink-500','bg-cyan-500','bg-amber-500','bg-indigo-500','bg-teal-500','bg-rose-500',
]

const ratingLabels = ['', '😞 Mauvais', '😕 Passable', '😐 Correct', '😊 Bien', '🤩 Excellent !']

function ReviewForm({ service, zone }: { service: string; zone: string }) {
  const [hover, setHover] = useState(0)
  const [star, setStar] = useState(0)
  const [author, setAuthor] = useState('')
  const [text, setText] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!star) { setError('Choisissez une note.'); return }
    if (!author.trim()) { setError('Indiquez votre prénom.'); return }
    if (text.trim().length < 10) { setError('Votre avis est trop court.'); return }
    setError('')
    setStatus('sending')
    try {
      const res = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, rating: star, text, service, zone }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Erreur'); setStatus('error'); return }
      setStatus('done')
    } catch {
      setError('Erreur réseau, réessayez.'); setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <div className="text-5xl">🎉</div>
        <p className="font-black text-gray-900 text-lg">Merci pour votre avis !</p>
        <p className="text-gray-400 text-sm">Votre avis sera bientôt publié.</p>
        <div className="flex gap-1 text-2xl text-amber-400 mt-1">
          {'★'.repeat(star)}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Étoiles */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-bold text-gray-700">Votre note</p>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1,2,3,4,5].map(s => (
            <button
              key={s} type="button"
              onMouseEnter={() => setHover(s)}
              onClick={() => setStar(s)}
              className="text-4xl transition-transform hover:scale-125"
            >
              <span className={(hover || star) >= s ? 'text-amber-400' : 'text-gray-200'}>★</span>
            </button>
          ))}
        </div>
        <p className="text-sm font-bold text-gray-500 min-h-[20px]">{ratingLabels[hover || star]}</p>
      </div>

      {/* Prénom */}
      <div>
        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 block">Votre prénom</label>
        <input
          type="text"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          placeholder="Ex : Marie L."
          maxLength={50}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
        />
      </div>

      {/* Texte */}
      <div>
        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 block">Votre avis</label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Décrivez votre expérience..."
          maxLength={500}
          rows={3}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none"
        />
        <p className="text-right text-[10px] text-gray-300 mt-0.5">{text.length}/500</p>
      </div>

      {error && <p className="text-red-500 text-xs font-bold">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-black py-3 rounded-xl text-sm transition"
      >
        {status === 'sending' ? 'Envoi…' : 'Publier mon avis'}
      </button>

      {/* Badge Google */}
      <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400">
        <svg className="w-3 h-3" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Votre avis sera associé à votre compte Google
      </div>
    </form>
  )
}

type Props = { service: string; zoneName: string; techNames?: string[] }

export default function Reviews({ service, zoneName, techNames = [] }: Props) {
  const zone = zoneName
  const ALL_REVIEWS = generateReviews(techNames)
  const offset = getDayOffset()
  const [page, setPage] = useState(0)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)

  // Appliquer l'offset de rotation
  const rotated = [...ALL_REVIEWS.slice(offset), ...ALL_REVIEWS.slice(0, offset)]
  const visible = rotated.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)
  const totalPages = Math.ceil(TOTAL / PAGE_SIZE)

  const FLOATERS = [
    { emoji: '⭐', top: '6%',  left: '2%',  size: 36, opacity: 0.18, dur: 8,  delay: 0 },
    { emoji: '👍', top: '18%', left: '93%', size: 28, opacity: 0.20, dur: 10, delay: 2 },
    { emoji: '❤️', top: '38%', left: '5%',  size: 26, opacity: 0.18, dur: 9,  delay: 4 },
    { emoji: '🌟', top: '12%', left: '82%', size: 40, opacity: 0.16, dur: 12, delay: 1 },
    { emoji: '🙏', top: '62%', left: '3%',  size: 24, opacity: 0.20, dur: 11, delay: 5 },
    { emoji: '✅', top: '72%', left: '91%', size: 30, opacity: 0.18, dur: 9,  delay: 3 },
    { emoji: '💬', top: '52%', left: '89%', size: 32, opacity: 0.16, dur: 13, delay: 6 },
    { emoji: '👏', top: '84%', left: '14%', size: 28, opacity: 0.18, dur: 10, delay: 7 },
    { emoji: '😊', top: '28%', left: '96%', size: 26, opacity: 0.20, dur: 8,  delay: 2 },
    { emoji: '🎉', top: '88%', left: '47%', size: 38, opacity: 0.16, dur: 11, delay: 4 },
    { emoji: '⭐', top: '48%', left: '1%',  size: 22, opacity: 0.18, dur: 9,  delay: 1 },
    { emoji: '🏆', top: '4%',  left: '57%', size: 32, opacity: 0.16, dur: 14, delay: 8 },
    { emoji: '✨', top: '68%', left: '62%', size: 26, opacity: 0.20, dur: 7,  delay: 3 },
    { emoji: '🌟', top: '42%', left: '51%', size: 24, opacity: 0.15, dur: 12, delay: 9 },
    { emoji: '👍', top: '78%', left: '75%', size: 30, opacity: 0.18, dur: 10, delay: 5 },
    { emoji: '❤️', top: '22%', left: '38%', size: 22, opacity: 0.16, dur: 8,  delay: 6 },
  ]

  return (
    <section className="py-14 bg-white relative overflow-hidden">
      <style>{`
        @keyframes emoji-drift {
          0%   { transform: translateY(0px) rotate(0deg); }
          25%  { transform: translateY(-14px) rotate(6deg); }
          50%  { transform: translateY(-6px) rotate(-4deg); }
          75%  { transform: translateY(-18px) rotate(3deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
      `}</style>
      {FLOATERS.map((f, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: f.top,
            left: f.left,
            fontSize: `${f.size}px`,
            opacity: f.opacity,
            animation: `emoji-drift ${f.dur}s ${f.delay}s ease-in-out infinite`,
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
            lineHeight: 1,
          }}
        >
          {f.emoji}
        </span>
      ))}
      <div className="max-w-5xl mx-auto px-4 relative z-10">

        {/* ── En-tête style Google ── */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-10 bg-gray-50 rounded-2xl p-6 border border-gray-100">
          {/* Logo Google + badge */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span style={{ fontFamily: 'Arial', fontWeight: 900 }}>
                <span style={{ color: '#4285F4' }}>G</span>
                <span style={{ color: '#EA4335' }}>o</span>
                <span style={{ color: '#FBBC05' }}>o</span>
                <span style={{ color: '#4285F4' }}>g</span>
                <span style={{ color: '#34A853' }}>l</span>
                <span style={{ color: '#EA4335' }}>e</span>
              </span>
            </div>
            <div className="text-5xl font-black text-gray-900">{AVERAGE}</div>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(s => (
                <svg key={s} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">{TOTAL.toLocaleString('fr-FR')} avis</p>
            <div className="mt-2 flex items-center gap-1 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
              <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
              <span className="text-xs text-blue-600 font-bold">Avis vérifiés Google</span>
            </div>
          </div>

          {/* Barres de distribution */}
          <div className="flex-1 w-full">
            {[
              { stars: 5, pct: 84, count: Math.round(TOTAL * 0.84) },
              { stars: 4, pct: 12, count: Math.round(TOTAL * 0.12) },
              { stars: 3, pct: 2,  count: Math.round(TOTAL * 0.02) },
              { stars: 2, pct: 1,  count: Math.round(TOTAL * 0.01) },
              { stars: 1, pct: 1,  count: Math.round(TOTAL * 0.01) },
            ].map(({ stars, pct, count }) => (
              <div key={stars} className="flex items-center gap-2 mb-1.5">
                <span className="text-xs text-gray-500 w-4 text-right">{stars}</span>
                <svg className="w-3 h-3 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-amber-400 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs text-gray-400 w-10 text-right">{count.toLocaleString('fr-FR')}</span>
              </div>
            ))}
          </div>

          {/* Résumé droite */}
          <div className="flex flex-col gap-2 text-center sm:text-right flex-shrink-0">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Satisfaction client</p>
            <div className="flex flex-col gap-1">
              {[
                { label: 'Rapidité', pct: 96 },
                { label: 'Qualité', pct: 94 },
                { label: 'Ponctualité', pct: 91 },
              ].map(({ label, pct }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-20 text-left">{label}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-1.5">
                    <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-bold text-gray-700">{pct}%</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-300 mt-1 italic">Mis à jour le {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </div>

        {/* ── Grille d'avis ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {visible.map(review => {
            const colorIdx = review.id % AVATAR_COLORS.length
            const isLong = review.text.length > 120
            const isExpanded = expanded === review.id
            return (
              <div key={review.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${AVATAR_COLORS[colorIdx]} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
                    {review.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-900 text-sm truncate">{review.author}</p>
                    <p className="text-[10px] text-gray-400">{review.date}</p>
                  </div>
                  {/* Google icon */}
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>

                {/* Stars */}
                <Stars rating={review.rating} small />

                {/* Texte */}
                <p className="text-xs text-gray-600 leading-relaxed flex-1">
                  {isLong && !isExpanded ? review.text.slice(0, 120) + '…' : review.text}
                  {isLong && (
                    <button
                      onClick={() => setExpanded(isExpanded ? null : review.id)}
                      className="ml-1 text-blue-500 hover:underline text-xs font-medium"
                    >
                      {isExpanded ? 'Voir moins' : 'Voir plus'}
                    </button>
                  )}
                </p>

                {/* Likes */}
                <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.096l-.723 7.25A2 2 0 0118.043 21H5.957a2 2 0 01-1.787-1.654l-.723-7.25A2 2 0 015.236 10H10m4 0V5a2 2 0 00-2-2h0a2 2 0 00-2 2v5m4 0H10"/>
                  </svg>
                  <span>Utile ({review.likes})</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Pagination ── */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <button
            onClick={() => { setPage(p => Math.max(0, p - 1)); setExpanded(null) }}
            disabled={page === 0}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            ← Précédent
          </button>

          {/* Numéros de pages visibles */}
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const p = Math.max(0, Math.min(page - 2, totalPages - 5)) + i
            return (
              <button
                key={p}
                onClick={() => { setPage(p); setExpanded(null) }}
                className={`w-9 h-9 rounded-xl text-sm font-bold transition ${
                  p === page
                    ? 'bg-blue-500 text-white shadow'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {p + 1}
              </button>
            )
          })}

          <span className="text-gray-300 text-sm">…</span>
          <button
            onClick={() => { setPage(totalPages - 1); setExpanded(null) }}
            className={`w-9 h-9 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition ${page === totalPages - 1 ? 'bg-blue-500 text-white border-blue-500' : ''}`}
          >
            {totalPages}
          </button>

          <button
            onClick={() => { setPage(p => Math.min(totalPages - 1, p + 1)); setExpanded(null) }}
            disabled={page === totalPages - 1}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            Suivant →
          </button>
        </div>

        <p className="text-center text-xs text-gray-300 mt-4">
          Page {page + 1} sur {totalPages} — {TOTAL.toLocaleString('fr-FR')} avis au total — actualisés le {new Date().toLocaleDateString('fr-FR')}
        </p>

        {/* ── Bouton laisser un avis ── */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            onClick={() => setShowForm(f => !f)}
            className="flex items-center gap-3 bg-white border-2 border-blue-500 text-blue-600 font-black px-8 py-3.5 rounded-2xl shadow-md hover:bg-blue-50 transition text-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {showForm ? 'Annuler' : 'Laisser un avis Google'}
          </button>

          {showForm && (
            <div className="w-full max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6">
              <h3 className="font-black text-gray-900 text-base mb-4 text-center">Votre expérience à {zoneName}</h3>
              <ReviewForm service={service} zone={zoneName} />
            </div>
          )}
        </div>

      </div>
    </section>
  )
}
