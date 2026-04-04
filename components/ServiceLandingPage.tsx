import Link from 'next/link'
import { zones } from '@/data/zones'
import { PHONE_URGENCE, PHONE_URGENCE_DISPLAY } from '@/data/config'

type Props = {
  service: string
  label: string
  emoji: string
  description: string
  gradient: string
  accent: string
  prestations: { icon: string; title: string; desc: string }[]
}

function maskPhone(display: string) {
  const parts = display.split(' ')
  return { visible: parts.slice(0, 3).join(' '), hidden: '·· ··' }
}

export default function ServiceLandingPage({ service, label, emoji, description, gradient, accent, prestations }: Props) {
  const phone = maskPhone(PHONE_URGENCE_DISPLAY)
  const paris = zones.filter(z => z.department === '75')
  const hauts = zones.filter(z => z.department === '92')

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">

      {/* ═══ HERO ═══ */}
      <section className={`relative py-24 px-4 flex flex-col items-center text-center overflow-hidden`} style={{ background: `linear-gradient(135deg, #0a0015 0%, #1e0a3c 30%, #0a0015 100%)` }}>
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20`} />
        <div className={`absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br ${gradient} opacity-15 blur-3xl`} />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponible 24h/24 — 7j/7
          </div>

          <div className="text-7xl">{emoji}</div>

          <h1 className="text-4xl sm:text-6xl font-black uppercase leading-none">
            {label} urgence<br />
            <span className={`bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>Paris & 92</span>
          </h1>

          <p className="text-white/60 text-base max-w-xl">{description}</p>

          <a href={`tel:${PHONE_URGENCE}`}
            className="btn-gyrophare flex items-center gap-4 text-white font-bold py-4 px-6 rounded-2xl">
            <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
            <div className="text-left">
              <div className="text-xs font-normal opacity-80 uppercase tracking-widest">Urgence 24h/24</div>
              <div className="text-xl font-black tracking-widest">{phone.visible} <span className="opacity-40">{phone.hidden}</span></div>
            </div>
            <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
          </a>

          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {['✅ Devis gratuit', '⚡ Sous 30 min', '🏅 Certifiés & assurés', '🔒 Sans engagement'].map(b => (
              <span key={b} className="bg-white/5 border border-white/10 text-white/60 text-xs font-bold px-3 py-1.5 rounded-full">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRESTATIONS RAPIDES ═══ */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-black text-center mb-8">Nos interventions <span className={`bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>{label.toLowerCase()}</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {prestations.map(p => (
              <div key={p.title} className={`rounded-2xl bg-gradient-to-br ${gradient} p-px`}>
                <div className="h-full rounded-2xl bg-gray-900/90 p-4 flex flex-col gap-2">
                  <span className="text-2xl">{p.icon}</span>
                  <p className="font-black text-sm text-white">{p.title}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ZONES PARIS 75 ═══ */}
      <section className="py-12 bg-gray-950">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-2">Paris <span className="text-white/40 font-normal text-lg">75</span></h2>
          <p className="text-white/40 text-sm mb-6">Tous les arrondissements couverts</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {paris.map(zone => (
              <Link key={zone.slug} href={`/${service}/${zone.slug}`}
                className={`group rounded-xl bg-white/5 hover:bg-gradient-to-br hover:${gradient} border border-white/5 hover:border-white/20 p-3 text-center transition-all duration-200 hover:-translate-y-1`}>
                <p className="font-bold text-sm text-white group-hover:text-white">{zone.shortName}</p>
                <p className="text-[10px] text-white/30 group-hover:text-white/60 mt-0.5">Intervention rapide →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ZONES 92 ═══ */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-2">Hauts-de-Seine <span className="text-white/40 font-normal text-lg">92</span></h2>
          <p className="text-white/40 text-sm mb-6">Toutes les communes couvertes</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {hauts.map(zone => (
              <Link key={zone.slug} href={`/${service}/${zone.slug}`}
                className={`group rounded-xl bg-white/5 hover:bg-gradient-to-br hover:${gradient} border border-white/5 hover:border-white/20 p-3 text-center transition-all duration-200 hover:-translate-y-1`}>
                <p className="font-bold text-sm text-white">{zone.shortName}</p>
                <p className="text-[10px] text-white/30 group-hover:text-white/60 mt-0.5">Intervention rapide →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="py-10 bg-gray-950 flex flex-col items-center gap-4 px-4">
        <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Un problème urgent ?</p>
        <a href={`tel:${PHONE_URGENCE}`}
          className="btn-appel flex items-center gap-3 text-white font-black px-8 py-4 rounded-2xl shadow-lg text-base">
          <span className="phone-ring">📞</span> Appeler maintenant — Devis gratuit
        </a>
      </section>

    </main>
  )
}
