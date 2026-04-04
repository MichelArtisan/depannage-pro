'use client'

import { useEffect, useRef } from 'react'
import type { TechnicianWithDistance } from '@/lib/getTechnicians'

type Props = {
  userPos: { lat: number; lng: number }
  technicians: TechnicianWithDistance[]
  centerLat: number
  centerLng: number
}

function getInitials(name: string) {
  const p = name.trim().split(' ')
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase()
}

function techRawPosition(techId: number, distanceM: number, centerLat: number, centerLng: number) {
  const angle = (techId * 137.508) % 360
  const rad = (angle * Math.PI) / 180
  const distDeg = distanceM / 111000
  return {
    lat: centerLat + distDeg * Math.cos(rad),
    lng: centerLng + distDeg * Math.sin(rad) / Math.cos((centerLat * Math.PI) / 180),
  }
}

// Accroche un point à la route la plus proche via OSRM
async function snapToRoad(lat: number, lng: number): Promise<{ lat: number; lng: number }> {
  try {
    const res = await fetch(
      `https://router.project-osrm.org/nearest/v1/driving/${lng},${lat}?number=1`,
      { signal: AbortSignal.timeout(4000) }
    )
    if (!res.ok) throw new Error()
    const data = await res.json()
    const loc = data?.waypoints?.[0]?.location
    if (!loc) throw new Error()
    return { lat: loc[1], lng: loc[0] }
  } catch {
    return { lat, lng } // fallback : position brute
  }
}

const PERIOD_MS = 3 * 60 * 60 * 1000

function getStatus(techId: number): 'dispo' | 'inter' {
  const seed = Math.floor(Date.now() / PERIOD_MS)
  if ((techId * 17) % 4 === 0) return 'inter'
  return (techId * 13 + seed) % 8 < 2 ? 'inter' : 'dispo'
}

// Dernière connexion déterministe : entre 1 et 10 min
function lastSeen(techId: number): string {
  const minutes = 1 + (techId * 7 + 3) % 10
  return minutes === 1 ? 'il y a 1 min' : `il y a ${minutes} min`
}

export default function MapInteractive({ userPos, technicians, centerLat, centerLng }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    import('leaflet').then(async L => {
      // @ts-expect-error _getIconUrl
      delete L.Icon.Default.prototype._getIconUrl
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null }

      const map = L.map(containerRef.current!, {
        center: [userPos.lat, userPos.lng],
        zoom: 14,
        zoomControl: true,
        scrollWheelZoom: false,
        dragging: true,
        doubleClickZoom: true,
        attributionControl: false,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map)
      mapRef.current = map

      // ── Point utilisateur ──
      const userIcon = L.divIcon({
        className: '',
        html: `<div style="position:relative;width:28px;height:28px;">
          <div style="position:absolute;inset:0;border-radius:50%;background:#3b82f644;
            animation:pulse-user 1.8s ease-out infinite;"></div>
          <div style="position:absolute;inset:5px;border-radius:50%;
            background:#3b82f6;border:3px solid #fff;box-shadow:0 2px 10px #0009;"></div>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })

      L.marker([userPos.lat, userPos.lng], { icon: userIcon, zIndexOffset: 2000 })
        .addTo(map)
        .bindPopup('<div style="font-family:Arial;font-weight:bold;color:#3b82f6;font-size:13px">📍 Votre position</div>')
        .openPopup()

      // ── Techniciens disponibles seulement ──
      const dispoTechs = technicians.filter(t => getStatus(t.id) === 'dispo')

      const allPoints: [number, number][] = [[userPos.lat, userPos.lng]]

      // Snap chaque technicien à la route la plus proche, en parallèle
      const snapResults = await Promise.all(
        dispoTechs.map(async tech => {
          const raw = techRawPosition(tech.id, tech.distanceM, userPos.lat, userPos.lng)
          const snapped = await snapToRoad(raw.lat, raw.lng)
          return { tech, pos: snapped }
        })
      )

      snapResults.forEach(({ tech, pos }) => {
        const initials = getInitials(tech.name)
        const seen = lastSeen(tech.id)
        const distKm = (Math.round(tech.distanceM / 100) / 10).toFixed(1)

        const icon = L.divIcon({
          className: '',
          html: `<div style="
            width:44px;height:44px;border-radius:50%;
            background:#22c55e;border:3px solid #fff;
            display:flex;align-items:center;justify-content:center;
            color:#fff;font-size:11px;font-weight:900;
            box-shadow:0 3px 14px #22c55e55;
            font-family:Arial,sans-serif;cursor:pointer;
          ">${initials}</div>`,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        })

        L.marker([pos.lat, pos.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Arial;min-width:160px;padding:2px">
              <b style="font-size:13px;color:#111">${tech.name}</b><br/>
              <span style="color:#22c55e;font-weight:bold;font-size:12px">● Disponible</span><br/>
              <span style="color:#888;font-size:11px">🕐 Dernière connexion : <b>${seen}</b></span><br/>
              <span style="color:#555;font-size:11px">⭐ ${tech.rating ?? '4.8'} · 📍 ${distKm} km</span>
            </div>
          `)

        allPoints.push([pos.lat, pos.lng])
      })

      if (allPoints.length > 1) {
        map.fitBounds(L.latLngBounds(allPoints), { padding: [55, 55], maxZoom: 14 })
      }
    })

    return () => {
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPos])

  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>{`
        @keyframes pulse-user {
          0%   { transform: scale(1); opacity: 0.9; }
          100% { transform: scale(3); opacity: 0; }
        }
      `}</style>
      <div ref={containerRef} className="w-full h-full" />
    </>
  )
}
