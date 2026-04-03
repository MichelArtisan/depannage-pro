'use client'

import { useState, useCallback } from 'react'
import { getCoordsForZone, type ZoneCoords } from '@/data/coordinates'

type Props = {
  zoneSlug: string
  zoneName: string
}

type GeoState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'granted'; lat: number; lng: number }
  | { status: 'denied' }
  | { status: 'unavailable' }

function buildOsmEmbedUrl(lat: number, lng: number, zoom: number): string {
  // Calcule une bounding box autour du point (delta approximatif selon le zoom)
  const delta = 0.015 * Math.pow(2, 14 - zoom)
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`
  const marker = `${lat},${lng}`
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`
}

export default function MapSection({ zoneSlug, zoneName }: Props) {
  const defaultCoords = getCoordsForZone(zoneSlug)
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' })

  const requestGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setGeo({ status: 'unavailable' })
      return
    }
    setGeo({ status: 'loading' })
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({
          status: 'granted',
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        })
      },
      () => {
        setGeo({ status: 'denied' })
      },
      { timeout: 10_000, enableHighAccuracy: false }
    )
  }, [])

  // Coordonnées à afficher sur la carte
  const displayCoords: ZoneCoords =
    geo.status === 'granted'
      ? { lat: geo.lat, lng: geo.lng, zoom: 14, label: 'Votre position' }
      : defaultCoords

  const embedUrl = buildOsmEmbedUrl(
    displayCoords.lat,
    displayCoords.lng,
    displayCoords.zoom
  )

  const googleMapsUrl = `https://www.google.com/maps/search/serrurier+plombier+${encodeURIComponent(zoneName)}/@${displayCoords.lat},${displayCoords.lng},14z`

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Techniciens près de vous
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Zone d'intervention : {zoneName} et ses environs
        </p>

        {/* Bouton géolocalisation */}
        <div className="flex flex-col items-center gap-3 mb-5">
          {geo.status === 'idle' && (
            <button
              onClick={requestGeolocation}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-6 py-3 rounded-2xl shadow-md transition-colors"
            >
              <span className="text-lg">📍</span>
              Voir les techniciens près de moi
            </button>
          )}

          {geo.status === 'loading' && (
            <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Localisation en cours…
            </div>
          )}

          {geo.status === 'granted' && (
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 font-medium px-4 py-2 rounded-full text-sm">
              <span>✅</span> Position détectée — carte centrée sur vous
            </div>
          )}

          {(geo.status === 'denied' || geo.status === 'unavailable') && (
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 font-medium px-4 py-2 rounded-full text-sm">
              <span>⚠️</span>
              {geo.status === 'denied'
                ? 'Géolocalisation refusée — carte centrée sur la zone'
                : 'Géolocalisation non disponible — carte centrée sur la zone'}
            </div>
          )}
        </div>

        {/* Carte OSM via iframe */}
        <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[16/9] sm:aspect-[21/9]">
          <iframe
            src={embedUrl}
            className="w-full h-full"
            loading="lazy"
            title={`Carte des techniciens à ${zoneName}`}
            sandbox="allow-scripts allow-same-origin"
          />
          {/* Overlay lien Google Maps */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-blue-700 font-medium text-xs px-3 py-1.5 rounded-full shadow border border-blue-100 hover:bg-blue-50 transition-colors"
          >
            Ouvrir dans Google Maps ↗
          </a>
        </div>

        <p className="text-xs text-gray-400 text-center mt-3">
          Carte © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap</a> contributors
        </p>
      </div>
    </section>
  )
}
