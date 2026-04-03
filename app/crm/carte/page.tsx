'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface VisitorPin {
  id: string
  lat: number
  lng: number
  geo_accuracy: number | null
  city: string
  country: string
  device: string
  browser: string
  click_count: number
  visit_count: number
  last_visit: string
}

function fmt(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
}

export default function CartePage() {
  const [visitors, setVisitors] = useState<VisitorPin[]>([])
  const [selected, setSelected] = useState<VisitorPin | null>(null)
  const [total, setTotal] = useState(0)
  const mapRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstance = useRef<any>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/crm/visitors')
      .then(r => {
        if (r.status === 401) { router.push('/crm'); return null }
        return r.json()
      })
      .then((data: (VisitorPin & { click_count: number })[]) => {
        if (!data) return
        setTotal(data.length)
        const withGeo = data.filter(v => v.lat != null && v.lng != null)
        setVisitors(withGeo)
      })
  }, [router])

  useEffect(() => {
    if (!mapRef.current || visitors.length === 0 || mapInstance.current) return

    // Leaflet chargé dynamiquement (SSR incompatible)
    import('leaflet').then(L => {
      // Fix icônes manquantes avec Leaflet + bundler
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      if (!mapRef.current) return
      const map = L.map(mapRef.current).setView([48.8566, 2.3522], 10)
      mapInstance.current = map

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
      }).addTo(map)

      visitors.forEach(v => {
        const accuracyText = v.geo_accuracy ? `±${Math.round(v.geo_accuracy)}m` : ''
        const marker = L.marker([v.lat, v.lng]).addTo(map)
        marker.bindPopup(`
          <div style="font-family:sans-serif;min-width:160px">
            <div style="font-weight:bold;font-size:14px">${v.city}, ${v.country}</div>
            <div style="color:#666;font-size:12px">${accuracyText}</div>
            <hr style="margin:6px 0"/>
            <div style="font-size:12px">📱 ${v.device} — ${v.browser}</div>
            <div style="font-size:12px">🖱️ ${v.click_count} clics — ${v.visit_count} visites</div>
            <div style="font-size:11px;color:#999;margin-top:4px">${fmt(v.last_visit)}</div>
          </div>
        `)
        marker.on('click', () => setSelected(v))
      })

      // Centrage automatique sur tous les points
      if (visitors.length > 0) {
        const bounds = L.latLngBounds(visitors.map(v => [v.lat, v.lng]))
        map.fitBounds(bounds, { padding: [40, 40] })
      }
    })

    return () => {
      mapInstance.current?.remove()
      mapInstance.current = null
    }
  }, [visitors])

  async function logout() {
    await fetch('/api/crm/logout', { method: 'POST' })
    router.push('/crm')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-6">
          <span className="font-bold text-lg">📊 CRM</span>
          <Link href="/crm/dashboard" className="text-gray-300 hover:text-white text-sm">Dashboard</Link>
          <Link href="/crm/visitors" className="text-gray-300 hover:text-white text-sm">Visiteurs</Link>
          <Link href="/crm/clicks" className="text-gray-300 hover:text-white text-sm">Clics</Link>
          <Link href="/crm/carte" className="text-blue-300 text-sm font-medium">🗺️ Carte</Link>
        </div>
        <button onClick={logout} className="text-gray-400 hover:text-white text-sm">Déconnexion</button>
      </nav>

      <div className="flex-1 flex flex-col">
        {/* Barre d'info */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-6 text-sm flex-shrink-0">
          <span className="text-gray-600">👥 <strong>{total}</strong> visiteurs au total</span>
          <span className="text-gray-600">📍 <strong>{visitors.length}</strong> avec position GPS</span>
          {visitors.length < total && (
            <span className="text-orange-500 text-xs">
              {total - visitors.length} visiteurs ont refusé ou le GPS n'était pas disponible
            </span>
          )}
        </div>

        <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 120px)' }}>
          {/* Carte */}
          <div className="flex-1 relative">
            {/* CSS Leaflet */}
            <link
              rel="stylesheet"
              href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
            />
            {visitors.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 flex-col gap-3">
                <div className="text-5xl">📍</div>
                <div className="text-lg font-medium">Aucun visiteur avec position GPS</div>
                <div className="text-sm">Les positions s'affichent quand les visiteurs autorisent la géolocalisation</div>
              </div>
            ) : (
              <div ref={mapRef} className="w-full h-full" />
            )}
          </div>

          {/* Panneau latéral */}
          <div className="w-72 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">📍 Positions GPS</h2>
              <p className="text-xs text-gray-400 mt-0.5">Cliquez sur un marqueur pour les détails</p>
            </div>

            {selected && (
              <div className="p-4 border-b border-blue-100 bg-blue-50">
                <div className="font-bold text-blue-900 text-sm">{selected.city}, {selected.country}</div>
                <div className="text-xs text-blue-600 mt-1">
                  {selected.lat.toFixed(5)}, {selected.lng.toFixed(5)}
                  {selected.geo_accuracy && ` ±${Math.round(selected.geo_accuracy)}m`}
                </div>
                <div className="text-xs text-gray-600 mt-2">📱 {selected.device} — {selected.browser}</div>
                <div className="text-xs text-gray-600">🖱️ {selected.click_count} clics · {selected.visit_count} visites</div>
                <div className="text-xs text-gray-400 mt-1">{fmt(selected.last_visit)}</div>
                <Link
                  href={`/crm/visitors/${selected.id}`}
                  className="text-blue-600 text-xs hover:underline mt-2 block"
                >
                  Voir le profil complet →
                </Link>
              </div>
            )}

            <div className="divide-y divide-gray-50">
              {visitors.map(v => (
                <div
                  key={v.id}
                  className={`p-3 cursor-pointer hover:bg-gray-50 transition-colors ${selected?.id === v.id ? 'bg-blue-50' : ''}`}
                  onClick={() => setSelected(v)}
                >
                  <div className="font-medium text-gray-800 text-sm">{v.city}</div>
                  <div className="text-xs text-gray-400">{v.country} · {v.device}</div>
                  <div className="text-xs text-gray-400">{v.click_count} clics · {fmt(v.last_visit)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
