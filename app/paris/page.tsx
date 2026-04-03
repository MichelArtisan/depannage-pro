import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { PHONE_URGENCE, PHONE_URGENCE_DISPLAY, PHONE_SOCIETE, PHONE_SOCIETE_DISPLAY } from '@/data/config'

export const metadata: Metadata = {
  title: 'Serrurier Plombier Électricien Paris — Intervention rapide 24h/24',
  description: 'Dépannage urgent à Paris. Serrurier, Plombier, Électricien disponibles 24h/24 dans tous les arrondissements de Paris.',
}

const arrondissements = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1
  const suffix = n === 1 ? 'er' : 'e'
  return { label: `Paris ${n}${suffix}`, slug: `paris-${n === 1 ? '1er' : `${n}e`}` }
})

const services = [
  { key: 'serrurier',   label: 'Serrurier',   emoji: '🔐', color: 'bg-blue-600 hover:bg-blue-700' },
  { key: 'plombier',    label: 'Plombier',    emoji: '🔧', color: 'bg-cyan-600 hover:bg-cyan-700' },
  { key: 'electricien', label: 'Électricien', emoji: '⚡', color: 'bg-amber-500 hover:bg-amber-600' },
]

function maskPhone(display: string) {
  const parts = display.split(' ')
  return { visible: parts.slice(0, 3).join(' '), hidden: '·· ··' }
}

export default function ParisPage() {
  const urgence = maskPhone(PHONE_URGENCE_DISPLAY)
  const societe = maskPhone(PHONE_SOCIETE_DISPLAY)

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* HERO PLEIN ÉCRAN — Photo aérienne Paris */}
      <section className="relative h-screen min-h-[600px] flex flex-col text-white overflow-hidden">
        <Image
          src="/paris-hero.jpg"
          alt="Vue aérienne de Paris"
          fill
          className="object-cover object-center"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />

        <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-5 gap-5">
          <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Techniciens disponibles dans tout Paris
          </div>

          <div className="space-y-2">
            <p className="text-white/80 text-lg font-medium uppercase tracking-widest">Paris — Tous arrondissements</p>
            <h1 className="text-5xl sm:text-7xl font-black uppercase leading-none drop-shadow-2xl">
              DÉPANNAGE<br />
              <span className="text-blue-300">PARIS</span>
            </h1>
            <p className="text-white/70 text-base max-w-md mx-auto pt-1">
              Serrurier · Plombier · Électricien — Intervention rapide 24h/24 7j/7
            </p>
          </div>

          <div className="flex flex-col w-full max-w-sm gap-3 mt-2">
            <a href={`tel:${PHONE_URGENCE}`}
              className="flex items-center gap-4 bg-red-600 active:bg-red-800 text-white font-bold py-4 px-5 rounded-2xl shadow-2xl text-left">
              <span className="text-3xl">📞</span>
              <div>
                <div className="text-xs font-normal opacity-80">Urgence — 24h/24 — 7j/7</div>
                <div className="text-xl tracking-widest">
                  {urgence.visible} <span className="opacity-40">{urgence.hidden}</span>
                </div>
              </div>
            </a>
            <a href={`tel:${PHONE_SOCIETE}`}
              className="flex items-center gap-4 bg-white/15 backdrop-blur-sm text-white font-bold py-4 px-5 rounded-2xl border border-white/30 text-left">
              <span className="text-3xl">🏢</span>
              <div>
                <div className="text-xs font-normal opacity-80">Notre société</div>
                <div className="text-xl tracking-widest">
                  {societe.visible} <span className="opacity-40">{societe.hidden}</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="relative z-10 flex justify-center pb-6 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* CHOISIR UN SERVICE */}
      <section className="py-10 px-4 bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Choisissez votre service</h2>
          <p className="text-gray-500 text-sm mb-6">Sélectionnez votre arrondissement ensuite</p>
          <div className="grid grid-cols-3 gap-3">
            {services.map(s => (
              <a key={s.key} href={`#${s.key}`}
                className={`${s.color} text-white font-bold py-5 rounded-2xl flex flex-col items-center gap-2 transition-colors`}>
                <span className="text-3xl">{s.emoji}</span>
                <span className="text-sm">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GRILLES PAR SERVICE */}
      {services.map(service => (
        <section key={service.key} id={service.key} className="py-10 px-4">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
              {service.emoji} {service.label} à Paris — Choisissez votre arrondissement
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {arrondissements.map(arr => (
                <Link key={arr.slug}
                  href={`/${service.key}/${arr.slug}`}
                  className="bg-white border border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-800 font-medium py-3 px-2 rounded-xl text-center text-sm transition-colors">
                  {arr.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA BAS */}
      <section className="bg-blue-900 text-white py-10 px-4 mt-auto">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <h3 className="text-xl font-bold">Besoin d&apos;un dépannage urgent à Paris ?</h3>
          <a href={`tel:${PHONE_URGENCE}`}
            className="inline-flex items-center gap-3 bg-red-600 text-white font-bold py-4 px-8 rounded-2xl text-xl shadow-lg">
            📞 {urgence.visible} <span className="opacity-50">{urgence.hidden}</span>
          </a>
        </div>
      </section>

      <footer className="text-center py-4 text-xs text-gray-400 bg-gray-100">
        © {new Date().getFullYear()} Dépannage Pro — Serrurier Plombier Électricien Paris
      </footer>
    </main>
  )
}
