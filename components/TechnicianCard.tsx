'use client'

import { useEffect, useState } from 'react'
import { TechnicianWithDistance, formatDistance } from '@/lib/getTechnicians'
import { placeholderStats, fetchStats, submitVote } from '@/lib/votes'

type Props = {
  tech: TechnicianWithDistance
  showDistance: boolean
  service?: string
}

const INTERVENTIONS: Record<string, string[]> = {
  serrurier: [
    'Ouverture de porte Fichet — claquée',
    'Ouverture de porte classique — clé perdue',
    'Ouverture de porte blindée Mottura A2P★★★',
    'Ouverture de porte Vachette — clé cassée',
    'Ouverture de porte Mul-T-Lock haute sécurité',
    'Ouverture de porte claquée — sans dommage',
    'Ouverture de porte blindée Picard 3 points',
    'Ouverture de porte serrure bloquée',
    'Ouverture de porte Bricard Chifral',
    'Ouverture de porte urgence nuit',
    'Ouverture de porte blindée DOM Titan',
    'Ouverture de porte Fichet F3D A2P★★★',
    'Ouverture de porte multipoints Vachette',
    'Ouverture de porte claquée sans trace',
    'Ouverture de porte Keso haute sécurité',
    'Remplacement cylindre Fichet après effraction',
    'Remplacement serrure Mottura 3 points',
    'Ouverture de porte Picard — clé perdue',
  ],
  plombier: [
    'Débouchage canalisation urgente',
    'Remplacement robinet fuyant',
    'Réparation chauffe-eau Atlantic',
    'Installation WC suspendu',
    'Détection fuite sous évier',
    'Dépannage chaudière Frisquet',
    'Remplacement joint siphon',
    'Installation mitigeur thermostatique',
    'Réparation fuite tableau compteur',
    'Remplacement ballon eau chaude',
    'Déblocage vanne d\'arrêt',
    'Réparation fuite radiateur',
  ],
  electricien: [
    'Remplacement tableau électrique',
    'Diagnostic panne générale',
    'Installation prise de terre',
    'Dépannage disjoncteur différentiel',
    'Pose éclairage LED encastré',
    'Installation va-et-vient',
    'Mise aux normes NF C 15-100',
    'Remplacement interrupteur défectueux',
    'Installation VMC hygroréglable',
    'Réparation court-circuit',
    'Pose tableau de communication',
    'Installation prise spécialisée',
  ],
}

function getIntervention(techId: number, service: string): string {
  const list = INTERVENTIONS[service] ?? INTERVENTIONS.serrurier
  const seed = Math.floor(Date.now() / (3 * 60 * 60 * 1000))
  return list[(techId * 11 + seed * 3) % list.length]
}

// Incrément quotidien : +3 à +5 interventions par jour selon le tech
const BASE_DATE_DAYS = Math.floor(new Date('2026-04-01').getTime() / 86400000)
function getCurrentInterventions(techId: number, base: number): number {
  const today = Math.floor(Date.now() / 86400000)
  const elapsed = Math.max(0, today - BASE_DATE_DAYS)
  const daily = 3 + (techId % 3) // 3, 4 ou 5 selon l'id
  return base + elapsed * daily
}

const BIOS: Record<string, ((n: string, e: number) => string)[]> = {
  serrurier: [
    (n, e) => `Serrurier depuis ${e} ans, j'interviens rapidement sur tout type de serrure. Mon objectif : vous dépanner sans dommage et sécuriser votre domicile.`,
    (n, e) => `Je me suis spécialisé dans l'ouverture sans casse depuis ${e} ans. Disponible de jour comme de nuit, je suis là quand vous en avez besoin.`,
    (n, e) => `Après ${e} ans sur le terrain, je maîtrise toutes les marques. Je travaille vite, proprement et sans jamais forcer inutilement.`,
    (n, e) => `J'exerce la serrurerie depuis ${e} ans avec une priorité absolue : préserver votre porte et votre serrure. Certifié, assuré, disponible 24h/24.`,
    (n, e) => `Passionné par la mécanique des serrures depuis ${e} ans, j'arrive toujours équipé pour faire face à toutes les situations, des plus simples aux plus complexes.`,
    (n, e) => `En ${e} ans de métier, j'ai appris à traiter chaque urgence avec calme et méthode. Je m'adapte à chaque serrure, chaque porte, chaque situation.`,
    (n, e) => `Je suis serrurier certifié depuis ${e} ans et je travaille exclusivement en ouverture non destructive. Votre porte reste intacte, c'est ma priorité.`,
    (n, e) => `Formé pendant ${e} ans aux techniques d'ouverture les plus avancées, j'interviens efficacement sur toutes les marques, du cylindre classique au multipoints.`,
    (n, e) => `Sérieux, ponctuel et discret : voilà comment mes clients me décrivent depuis ${e} ans. J'interviens rapidement et je ne repars que quand vous êtes en sécurité.`,
    (n, e) => `J'ai choisi la serrurerie d'urgence il y a ${e} ans pour aider les gens dans des moments stressants. Mon calme et ma rapidité font toute la différence.`,
    (n, e) => `Depuis ${e} ans, j'accompagne mes clients dans toutes leurs urgences. Je connais chaque serrure, chaque cylindre, et j'ai toujours la solution.`,
    (n, e) => `Technicien certifié depuis ${e} ans, j'interviens sur toutes les marques et tous les niveaux de sécurité. Je travaille sans dégât et avec garantie.`,
  ],
  plombier: [
    (n, e) => `Plombier depuis ${e} ans, j'interviens rapidement sur toutes les urgences eau et chauffage. Je règle le problème à la source, sans bricolage.`,
    (n, e) => `Après ${e} ans de métier, je diagnostique une fuite ou une panne en quelques minutes. Je travaille proprement et je m'assure que tout est réglé avant de partir.`,
    (n, e) => `Je me suis spécialisé dans les urgences plomberie il y a ${e} ans. Fuites, débouchages, chaudières — je traite tout avec la même rigueur.`,
    (n, e) => `En ${e} ans d'expérience, j'ai appris à gérer toutes les situations, même les plus complexes. Disponible rapidement, je suis là pour vous éviter les dégâts.`,
    (n, e) => `Plombier certifié depuis ${e} ans, j'interviens sur toutes les marques de chauffe-eau et chaudières. Mon travail est soigné et ma parole est fiable.`,
    (n, e) => `Depuis ${e} ans, je dépanne avec méthode et sans précipitation. Du simple joint au remplacement de chaudière, j'apporte toujours une solution durable.`,
    (n, e) => `J'exerce la plomberie depuis ${e} ans avec une conviction : mieux vaut bien faire une fois que mal faire deux fois. Je ne pars que lorsque tout est parfait.`,
    (n, e) => `Réactif et minutieux depuis ${e} ans, je prends en charge votre urgence dès le premier appel. Mon matériel est toujours prêt pour intervenir immédiatement.`,
    (n, e) => `Après ${e} ans sur le terrain, je connais chaque type d'installation. Je vous explique ce que je fais et pourquoi — la transparence fait partie de mon travail.`,
    (n, e) => `Plombier agréé depuis ${e} ans, j'interviens sur tout : fuites, WC, douches, chaudières. Chaque client repart avec la certitude que tout fonctionne.`,
    (n, e) => `Je travaille dans la plomberie d'urgence depuis ${e} ans. Ma priorité : limiter les dégâts le plus vite possible, puis réparer dans les règles de l'art.`,
    (n, e) => `Formé pendant ${e} ans aux techniques de plomberie moderne, j'utilise des équipements professionnels pour garantir un résultat durable et sans mauvaise surprise.`,
  ],
  electricien: [
    (n, e) => `Électricien certifié depuis ${e} ans, j'interviens sur pannes, tableaux et mises aux normes. La sécurité de votre installation est ma priorité absolue.`,
    (n, e) => `En ${e} ans de métier, j'ai appris à diagnostiquer une panne électrique rapidement et avec précision. Je ne laisse jamais une installation en danger.`,
    (n, e) => `Je travaille l'électricité depuis ${e} ans avec une règle simple : ne jamais improviser. Chaque intervention est réalisée dans les normes et avec du matériel certifié.`,
    (n, e) => `Après ${e} ans d'expérience, je maîtrise toutes les configurations électriques, du logement ancien à la construction neuve. Je m'adapte à chaque situation.`,
    (n, e) => `Électricien qualifié depuis ${e} ans, j'interviens rapidement pour rétablir le courant ou sécuriser votre installation. Pas de bricolage — du travail professionnel.`,
    (n, e) => `Depuis ${e} ans, je dépanne avec méthode et rigueur. Je prends le temps de vérifier l'ensemble de l'installation avant de repartir — votre sécurité n'est pas négociable.`,
    (n, e) => `Je me suis spécialisé dans les urgences électriques il y a ${e} ans. Disjoncteurs, courts-circuits, pannes générales — je connais toutes les situations.`,
    (n, e) => `En ${e} ans de terrain, j'ai traité toutes sortes de pannes électriques. Je travaille vite, proprement, et je vous explique toujours ce que j'ai fait et pourquoi.`,
    (n, e) => `Électricien agréé depuis ${e} ans, je mets un point d'honneur à respecter les normes NF C 15-100 à chaque intervention. Votre installation doit être irréprochable.`,
    (n, e) => `Formé pendant ${e} ans aux installations électriques résidentielles et tertiaires, j'interviens avec un matériel professionnel pour un résultat fiable et durable.`,
    (n, e) => `Je suis électricien depuis ${e} ans et je considère chaque panne comme une urgence. Je suis disponible rapidement et je reste jusqu'à ce que tout soit rétabli.`,
    (n, e) => `Après ${e} ans dans le métier, j'ai une approche simple : diagnostiquer précisément, réparer efficacement, et vérifier que tout est sécurisé avant de partir.`,
  ],
}

function getBio(tech: { id: number; name: string; experience: number; interventions: number; service: string }): string {
  const list = BIOS[tech.service] ?? BIOS.serrurier
  const fn = list[tech.id % list.length]
  return fn(tech.name.split(' ')[0], tech.experience)
}

const AVATAR_COLORS = [
  ['from-blue-500 to-indigo-600',   'border-blue-300',   'bg-blue-50'],
  ['from-violet-500 to-purple-600', 'border-violet-300', 'bg-violet-50'],
  ['from-emerald-500 to-teal-600',  'border-emerald-300','bg-emerald-50'],
  ['from-orange-500 to-red-500',    'border-orange-300', 'bg-orange-50'],
  ['from-pink-500 to-rose-600',     'border-rose-300',   'bg-rose-50'],
  ['from-cyan-500 to-blue-600',     'border-cyan-300',   'bg-cyan-50'],
  ['from-amber-500 to-orange-600',  'border-amber-300',  'bg-amber-50'],
  ['from-indigo-500 to-blue-700',   'border-indigo-300', 'bg-indigo-50'],
  ['from-teal-500 to-cyan-600',     'border-teal-300',   'bg-teal-50'],
  ['from-rose-500 to-pink-600',     'border-rose-300',   'bg-rose-50'],
]


// Période de 3h : tous les visiteurs voient les mêmes statuts au même moment
const PERIOD_MS = 3 * 60 * 60 * 1000

function getTimeSeed(): number {
  return Math.floor(Date.now() / PERIOD_MS)
}

function computeStatus(techId: number, seed: number): 'dispo' | 'inter' {
  if ((techId * 17) % 4 === 0) return 'inter'
  return (techId * 13 + seed) % 8 < 2 ? 'inter' : 'dispo'
}

function getInitials(name: string) {
  const parts = name.trim().split(' ')
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

function StatusBadge({ techId, onStatus }: { techId: number; onStatus?: (s: 'dispo' | 'inter') => void }) {
  const [status, setStatus] = useState<'dispo' | 'inter'>('dispo')

  useEffect(() => {
    const update = () => {
      const s = computeStatus(techId, getTimeSeed())
      setStatus(s)
      onStatus?.(s)
    }
    update()
    const interval = setInterval(update, PERIOD_MS)
    return () => clearInterval(interval)
  }, [techId])

  if (status === 'dispo') {
    return (
      <div className="flex items-center gap-2">
        <span className="status-dispo-ring w-3 h-3 flex-shrink-0">
          <span className="relative z-10 w-3 h-3 rounded-full bg-emerald-500 block" />
        </span>
        <span className="text-emerald-600 font-black text-xs tracking-wide">DISPONIBLE</span>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-2">
      <span className="status-inter-ring w-3 h-3 flex-shrink-0">
        <span className="relative z-10 w-3 h-3 rounded-full bg-orange-500 block" />
      </span>
      <span className="text-orange-500 font-black text-xs tracking-wide">EN INTERVENTION</span>
    </div>
  )
}


const ratingLabels = ['', '😞 Mauvais', '😕 Passable', '😐 Correct', '😊 Bien', '🤩 Excellent !']

export default function TechnicianCard({ tech, showDistance, service = 'serrurier' }: Props) {
  const [avatar, borderColor, bgLight] = AVATAR_COLORS[tech.id % AVATAR_COLORS.length]
  const initials = getInitials(tech.name)
  const dist = formatDistance(tech.distanceM)
  const eta = tech.distanceM < 1000 ? '~10 min' : tech.distanceM < 3000 ? '~20 min' : '~30 min'

  const [flipped, setFlipped] = useState(false)
  const [hover, setHover] = useState(0)
  const [selected, setSelected] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [alreadyVoted, setAlreadyVoted] = useState(false)
  const [stats, setStats] = useState(placeholderStats(tech.id, tech.interventions, tech.rating))
  const [status, setStatus] = useState<'dispo' | 'inter'>('dispo')

  useEffect(() => {
    fetchStats(tech.id).then(data => {
      setStats({ rating: data.rating, votes: data.votes })
      if (data.alreadyVoted) { setAlreadyVoted(true); setSubmitted(true); if (data.star) setSelected(data.star) }
    })
  }, [tech.id])

  async function handleVote(star: number) {
    if (alreadyVoted) return
    setSelected(star)
    setTimeout(async () => {
      const result = await submitVote(tech.id, star)
      setStats({ rating: result.rating, votes: result.votes })
      if (result.alreadyVoted) setAlreadyVoted(true)
      setSubmitted(true)
    }, 300)
  }

  const intervention = getIntervention(tech.id, service)

  return (
    <div
      className={`relative h-full ${status === 'inter' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      style={{ perspective: '900px', minHeight: '360px' }}
      onClick={() => status === 'dispo' && !flipped && setFlipped(true)}
    >
      <div
        style={{
          transition: 'transform 0.55s cubic-bezier(.4,0,.2,1)',
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '360px',
        }}
      >
        {/* ──── RECTO ──── */}
        <div
          className={`absolute inset-0 rounded-2xl border ${borderColor} bg-white flex flex-col shadow-md hover:shadow-2xl transition-shadow overflow-hidden`}
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className={`h-1.5 w-full bg-gradient-to-r ${avatar}`} />
          <div className="p-4 flex flex-col gap-3 flex-1">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatar} flex items-center justify-center text-white font-black text-lg flex-shrink-0 shadow-lg`}>
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-black text-gray-900 text-sm truncate mb-1">{tech.name}</p>
                <StatusBadge techId={tech.id} onStatus={setStatus} />
              </div>
            </div>

            <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-3">{getBio(tech)}</p>

            <div className="grid grid-cols-2 gap-1.5">
              <div className={`${bgLight} rounded-xl px-2 py-2 text-center`}>
                <p className="text-gray-400 text-[9px] uppercase font-bold">Expérience</p>
                <p className="font-black text-gray-900 text-sm">{tech.experience} ans</p>
              </div>
              <div className={`${bgLight} rounded-xl px-2 py-2 text-center`}>
                <p className="text-gray-400 text-[9px] uppercase font-bold">Missions</p>
                <p className="font-black text-gray-900 text-sm">{getCurrentInterventions(tech.id, tech.interventions).toLocaleString('fr-FR')}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={`text-sm ${parseFloat(stats.rating) >= s ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                ))}
                <span className="font-black text-gray-900 text-xs ml-1">{stats.rating}</span>
              </div>
              <span className="text-gray-400 text-[10px]">{stats.votes.toLocaleString('fr-FR')} avis</span>
            </div>

            {status === 'inter' ? (
              <div className="flex flex-col gap-1 bg-orange-50 rounded-xl px-2 py-2 border border-orange-100">
                <span className="text-[9px] text-orange-400 font-black uppercase tracking-wide">🔧 En cours d&apos;intervention</span>
                <span className="text-[10px] text-orange-600 font-bold leading-tight">{intervention}</span>
              </div>
            ) : showDistance ? (
              <div className={`flex items-center justify-center gap-1.5 ${bgLight} rounded-xl py-1.5`}>
                <span className="text-sm">🚗</span>
                <span className={`font-black text-xs bg-gradient-to-r ${avatar} bg-clip-text text-transparent`}>
                  {dist} — {eta}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1.5 bg-gray-50 rounded-xl py-1.5 border border-gray-100">
                <span className="text-xs text-gray-400">📍 Activez la géoloc</span>
              </div>
            )}
          </div>
          {status === 'inter' ? (
            <div className="bg-orange-400 py-2 text-center text-white flex flex-col items-center">
              <span className="text-xs font-black tracking-wide">⏳ Retour disponible bientôt</span>
            </div>
          ) : (
            <div className={`bg-gradient-to-r ${avatar} py-2 text-center text-white flex flex-col items-center`}>
              <span className="text-xs font-black tracking-wide">★ Merci de noter après intervention</span>
              <span className="text-[9px] text-white/70 font-normal">Vos votes sont importants pour nous</span>
            </div>
          )}
        </div>

        {/* ──── VERSO : notation ──── */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${avatar} flex flex-col items-center justify-center gap-4 p-5 shadow-xl`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          onClick={e => e.stopPropagation()}
        >
          {submitted ? (
            <>
              <div className="text-4xl">🎉</div>
              <p className="text-white font-black text-base text-center">Merci pour votre avis !</p>
              <div className="flex gap-1 text-3xl">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={s <= selected ? 'text-yellow-300' : 'text-white/30'}>★</span>
                ))}
              </div>
              <p className="text-white/70 text-xs">★ {stats.rating} / 5 — {stats.votes.toLocaleString('fr-FR')} votes</p>
              {alreadyVoted && <p className="text-white/50 text-xs">Vous avez déjà voté pour ce technicien.</p>}
              <button
                onClick={() => setFlipped(false)}
                className="mt-2 bg-white/20 hover:bg-white/35 text-white font-bold px-5 py-2 rounded-xl text-xs transition-colors"
              >
                ← Retour
              </button>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center gap-1">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white font-black text-xl shadow">
                  {initials}
                </div>
                <p className="text-white font-black text-sm">{tech.name}</p>
              </div>

              <p className="text-white/80 text-xs text-center">Comment s&apos;est passée l&apos;intervention ?</p>

              {/* Étoiles */}
              <div className="flex gap-2" onMouseLeave={() => setHover(0)}>
                {[1,2,3,4,5].map(star => (
                  <button
                    key={star}
                    onClick={() => handleVote(star)}
                    onMouseEnter={() => setHover(star)}
                    className="text-4xl transition-transform hover:scale-125 active:scale-110 leading-none"
                  >
                    <span className={(hover || selected) >= star ? 'text-yellow-300' : 'text-white/25'}>★</span>
                  </button>
                ))}
              </div>

              <p className="text-white/90 text-sm font-bold min-h-[18px]">
                {ratingLabels[hover || selected] ?? ''}
              </p>

              <button
                onClick={() => setFlipped(false)}
                className="text-white/50 hover:text-white text-xs transition-colors"
              >
                ← Retour
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
