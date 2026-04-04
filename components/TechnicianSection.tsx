'use client'

import { useEffect, useState } from 'react'
import { TechnicianWithDistance } from '@/lib/getTechnicians'
import TechnicianCard from './TechnicianCard'
import { getCoordsForZone } from '@/data/coordinates'
import dynamic from 'next/dynamic'

const MapInteractive = dynamic(() => import('./MapInteractive'), { ssr: false })

type Props = {
  technicians: TechnicianWithDistance[]
  label: string
  service: string
  zoneName: string
  zoneSlug: string
  emoji: string
  accent: string
  phoneUrgence: string
}


type GeoStatus = 'unknown' | 'granted' | 'denied'

export default function TechnicianSection({ technicians, label, service, zoneName, zoneSlug, emoji, accent, phoneUrgence }: Props) {
  const coords = getCoordsForZone(zoneSlug)
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('unknown')
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null)

  // Vérifie si la permission est déjà accordée au chargement
  useEffect(() => {
    if (!navigator.geolocation) { setGeoStatus('denied'); return }
    navigator.permissions?.query({ name: 'geolocation' }).then(result => {
      if (result.state === 'granted') {
        setGeoStatus('granted')
        navigator.geolocation.getCurrentPosition(pos => {
          setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        }, () => {})
      } else if (result.state === 'denied') setGeoStatus('denied')
      result.onchange = () => {
        if (result.state === 'granted') setGeoStatus('granted')
        else if (result.state === 'denied') setGeoStatus('denied')
      }
    }).catch(() => {})
  }, [])

  function requestGeo() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoStatus('granted')
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude })
      },
      () => setGeoStatus('denied')
    )
  }

  const showDistance = geoStatus === 'granted'

  // ── MODE CARTE (géoloc accordée) ──────────────────────────────────────────
  if (geoStatus === 'granted' && userPos) {
    return (
      <section className="py-10 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-4">

          {/* En-tête mode carte */}
          <div className="flex items-start justify-between mb-5 flex-wrap gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest">Localisation active</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">
                NOS {label.toUpperCase()}S AUTOUR DE VOUS
              </h2>
              <p className="text-white/60 text-sm mt-1">
                {technicians.length} techniciens localisés près de <span className="font-bold text-white">{zoneName}</span>
              </p>
            </div>
            <a href={`tel:${phoneUrgence}`}
              className="btn-appel flex items-center gap-2 text-white font-black py-3 px-5 rounded-2xl shadow-lg text-sm">
              <span className="phone-ring">📞</span> Appeler maintenant
            </a>
          </div>

          {/* Grande carte interactive */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl mb-6" style={{ height: 'clamp(260px, 45vw, 420px)' }}>
            <MapInteractive
              userPos={userPos}
              technicians={technicians}
              centerLat={coords.lat}
              centerLng={coords.lng}
            />
            {/* Légende */}
            <div className="absolute bottom-3 left-3 z-[1000] flex flex-col gap-1.5 bg-gray-900/90 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2.5 pointer-events-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />
                <span className="text-white text-[10px] font-bold">Votre position</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                <span className="text-white text-[10px] font-bold">Disponible · en déplacement 🚗</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white opacity-60" />
                <span className="text-white text-[10px] font-bold opacity-60">Disponible · à l&apos;arrêt</span>
              </div>
            </div>
          </div>

          {/* Fiches techniciens en scroll horizontal */}
          <p className="text-white/50 text-xs mb-3 italic">⭐ Cliquez sur un profil pour le voter — vos votes comptent énormément pour nous.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {technicians.map(tech => (
              <TechnicianCard key={tech.id} tech={tech} showDistance={showDistance} service={service} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  // ── MODE NORMAL (géoloc pas encore accordée / refusée) ────────────────────
  return (
    <section className="py-10 bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* En-tête */}
        <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black">
              NOS {label.toUpperCase()}S CERTIFIÉS DE CONFIANCE
            </h2>
            <p className="text-white/70 text-sm mt-1">
              12 techniciens autour de <span className="font-bold text-white">{zoneName}</span>
            </p>
          </div>
          <a href={`tel:${phoneUrgence}`}
            className="btn-appel flex items-center gap-2 text-white font-black py-3 px-5 rounded-2xl shadow-lg text-sm">
            <span className="phone-ring">📞</span> Appeler maintenant
          </a>
        </div>

        {/* Badge confiance */}
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-4 py-2.5">
            <span className="text-yellow-400 text-lg">★★★★★</span>
            <div>
              <p className="text-white font-black text-sm leading-tight">Techniciens certifiés & sélectionnés</p>
              <p className="text-white/60 text-xs">Nous ne travaillons qu&apos;avec des artisans notés 4★ minimum</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-4 py-2.5">
            <span className="text-emerald-400 text-xl">✓</span>
            <div>
              <p className="text-white font-black text-sm leading-tight">Identité vérifiée</p>
              <p className="text-white/60 text-xs">Kbis, assurance RC Pro contrôlés</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-4 py-2.5">
            <span className="text-blue-300 text-xl">🛡️</span>
            <div>
              <p className="text-white font-black text-sm leading-tight">Satisfait ou remboursé</p>
              <p className="text-white/60 text-xs">Garantie intervention 30 jours</p>
            </div>
          </div>
        </div>

        <p className="text-white/50 text-xs mb-4 italic">⭐ Cliquez sur un profil pour le voter — vos votes comptent énormément pour nous.</p>

        {/* Bannière géolocalisation si pas encore accordée */}
        {geoStatus !== 'granted' && (
          <button
            onClick={requestGeo}
            className="w-full mb-5 flex items-center gap-3 bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm rounded-2xl px-5 py-3.5 text-left transition-colors group"
          >
            <span className="text-2xl">📍</span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm">Activez la localisation</p>
              <p className="text-white/70 text-xs">
                {geoStatus === 'denied'
                  ? 'Localisation refusée — distances masquées'
                  : 'Pour voir la distance et le temps d\'arrivée de chaque technicien'}
              </p>
            </div>
            {geoStatus !== 'denied' && (
              <span className="bg-white text-gray-900 font-black text-xs px-3 py-1.5 rounded-xl flex-shrink-0 group-hover:bg-gray-100 transition-colors">
                Activer →
              </span>
            )}
          </button>
        )}

        {/* Grille techniciens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {technicians.map(tech => (
            <TechnicianCard key={tech.id} tech={tech} showDistance={showDistance} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
