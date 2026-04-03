'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import CrmNav from '@/components/CrmNav'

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
    fetch('/api/crm/visitors').then(r => {
      if (r.status === 401) { router.push('/crm'); return null }
      return r.json()
    }).then((data: (VisitorPin & { click_count: number })[]) => {
      if (!data) return
      setTotal(data.length)
      setVisitors(data.filter(v => v.lat != null && v.lng != null))
    })
  }, [router])

  useEffect(() => {
    if (!mapRef.current || visitors.length === 0 || mapInstance.current) return
    import('leaflet').then(L => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })
      if (!mapRef.current) return
      const map = L.map(mapRef.current).setView([48.8566, 2.3522], 11)
      mapInstance.current = map
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap © CARTO',
        maxZoom: 19,
      }).addTo(map)

      visitors.forEach(v => {
        const marker = L.circleMarker([v.lat, v.lng], {
          radius: 10,
          fillColor: '#6366f1',
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.9,
        }).addTo(map)
        marker.bindPopup(`
          <div style="font-family:system-ui;min-width:160px;background:#1a1a2e;color:#fff;border-radius:8px;padding:4px">
            <div style="font-weight:700;font-size:14px">${v.city}, ${v.country}</div>
            ${v.geo_accuracy ? `<div style="color:#a5b4fc;font-size:11px">±${Math.round(v.geo_accuracy)}m</div>` : ''}
            <hr style="margin:8px 0;border-color:rgba(255,255,255,0.1)"/>
            <div style="font-size:12px;color:#c4b5fd">📱 ${v.device} · ${v.browser}</div>
            <div style="font-size:12px;color:#c4b5fd">⚡ ${v.click_count} clics · ${v.visit_count} visites</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:4px">${fmt(v.last_visit)}</div>
          </div>
        `)
        marker.on('click', () => setSelected(v))
      })

      if (visitors.length > 1) {
        const bounds = L.latLngBounds(visitors.map(v => [v.lat, v.lng]))
        map.fitBounds(bounds, { padding: [40, 40] })
      }
    })
    return () => { mapInstance.current?.remove(); mapInstance.current = null }
  }, [visitors])

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <CrmNav />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '24px', flexShrink: 0 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#fff' }}>🗺️ Carte GPS</h1>
            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
              {visitors.length} position{visitors.length > 1 ? 's' : ''} GPS · {total - visitors.length} sans GPS
            </p>
          </div>
          {visitors.length > 0 && (
            <span style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399', fontSize: '12px', padding: '4px 12px', borderRadius: '20px' }}>
              ✓ {visitors.length} visiteur{visitors.length > 1 ? 's' : ''} géolocalisé{visitors.length > 1 ? 's' : ''}
            </span>
          )}
        </div>

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Carte */}
          <div style={{ flex: 1, position: 'relative' }}>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
            {visitors.length === 0
              ? <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: 'rgba(255,255,255,0.2)' }}>
                <div style={{ fontSize: '48px' }}>📍</div>
                <div style={{ fontSize: '15px', fontWeight: 600 }}>Aucune position GPS</div>
                <div style={{ fontSize: '13px' }}>Les visiteurs doivent autoriser la géolocalisation sur le site</div>
              </div>
              : <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
            }
          </div>

          {/* Panneau latéral */}
          <div style={{ width: '260px', borderLeft: '1px solid rgba(255,255,255,0.06)', overflowY: 'auto', flexShrink: 0 }}>
            {selected && (
              <div style={{ padding: '16px', borderBottom: '1px solid rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.08)' }}>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '14px' }}>{selected.city}</div>
                <div style={{ color: '#a5b4fc', fontSize: '12px', marginTop: '2px' }}>{selected.country}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', marginTop: '6px' }}>
                  {selected.lat.toFixed(5)}, {selected.lng.toFixed(5)}
                  {selected.geo_accuracy && ` ±${Math.round(selected.geo_accuracy)}m`}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '8px' }}>📱 {selected.device} · {selected.browser}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>⚡ {selected.click_count} clics · {selected.visit_count} visites</div>
                <Link href={`/crm/visitors/${selected.id}`} style={{ display: 'inline-block', marginTop: '10px', fontSize: '12px', color: '#6366f1', textDecoration: 'none', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', padding: '4px 10px', borderRadius: '8px' }}>
                  Voir le profil →
                </Link>
              </div>
            )}

            <div>
              {visitors.length === 0 && (
                <div style={{ padding: '24px 16px', color: 'rgba(255,255,255,0.2)', fontSize: '13px', textAlign: 'center' }}>Aucune position GPS</div>
              )}
              {visitors.map(v => (
                <div key={v.id} onClick={() => setSelected(v)} style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  cursor: 'pointer',
                  background: selected?.id === v.id ? 'rgba(99,102,241,0.08)' : 'transparent',
                  transition: 'background 0.15s',
                }}>
                  <div style={{ fontWeight: 500, fontSize: '13px', color: '#fff' }}>{v.city}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{v.country} · {v.device} · {v.click_count} clics</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
