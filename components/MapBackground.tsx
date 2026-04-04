'use client'

import { useEffect, useRef } from 'react'
import type { TechnicianWithDistance } from '@/lib/getTechnicians'

type Props = {
  centerLat: number
  centerLng: number
  zoom: number
  userPos: { lat: number; lng: number } | null
  technicians: TechnicianWithDistance[]
}

function getInitials(name: string) {
  const p = name.trim().split(' ')
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase()
}

// Position déterministe autour d'un centre selon distanceM et tech.id
function techPosition(techId: number, distanceM: number, centerLat: number, centerLng: number) {
  const angle = (techId * 137.508) % 360
  const rad = (angle * Math.PI) / 180
  const distDeg = distanceM / 111000
  const lat = centerLat + distDeg * Math.cos(rad)
  const lng = centerLng + distDeg * Math.sin(rad) / Math.cos((centerLat * Math.PI) / 180)
  return { lat, lng }
}

// Statut déterministe (même logique que TechnicianCard)
function getStatus(techId: number): 'dispo' | 'inter' {
  if ((techId * 17) % 4 === 0) return 'inter'
  return 'dispo'
}

export default function MapBackground({ centerLat, centerLng, zoom, userPos, technicians }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)
  const userMarkerRef = useRef<import('leaflet').Marker | null>(null)
  const techMarkersRef = useRef<import('leaflet').Marker[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    import('leaflet').then(L => {
      // Fix icônes par défaut Leaflet
      // @ts-expect-error _getIconUrl
      delete L.Icon.Default.prototype._getIconUrl
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      // Init map une seule fois
      if (!mapRef.current) {
        mapRef.current = L.map(containerRef.current!, {
          center: [centerLat, centerLng],
          zoom,
          zoomControl: false,
          scrollWheelZoom: false,
          dragging: false,
          doubleClickZoom: false,
          attributionControl: false,
        })
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapRef.current)
      }

      const map = mapRef.current
      const origin = userPos ?? { lat: centerLat, lng: centerLng }

      // Recentrer si position user change
      map.setView([origin.lat, origin.lng], userPos ? zoom + 1 : zoom, { animate: true })

      // Marqueur utilisateur
      if (userMarkerRef.current) userMarkerRef.current.remove()
      if (userPos) {
        const userIcon = L.divIcon({
          className: '',
          html: `<div style="
            width:20px;height:20px;border-radius:50%;
            background:#3b82f6;border:3px solid #fff;
            box-shadow:0 0 0 4px #3b82f688;
          "></div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        })
        userMarkerRef.current = L.marker([userPos.lat, userPos.lng], { icon: userIcon })
          .addTo(map)
          .bindPopup('<b>Votre position</b>')
      }

      // Supprimer anciens marqueurs techniciens
      techMarkersRef.current.forEach(m => m.remove())
      techMarkersRef.current = []

      // Ajouter marqueurs techniciens
      technicians.forEach(tech => {
        const pos = techPosition(tech.id, tech.distanceM, origin.lat, origin.lng)
        const status = getStatus(tech.id)
        const color = status === 'dispo' ? '#22c55e' : '#f97316'
        const initials = getInitials(tech.name)

        const icon = L.divIcon({
          className: '',
          html: `<div style="
            width:36px;height:36px;border-radius:50%;
            background:${color};border:2px solid #fff;
            display:flex;align-items:center;justify-content:center;
            color:#fff;font-size:10px;font-weight:900;
            box-shadow:0 2px 8px #0006;
            font-family:Arial,sans-serif;
          ">${initials}</div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        })

        const marker = L.marker([pos.lat, pos.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Arial;min-width:120px">
              <b style="font-size:13px">${tech.name}</b><br/>
              <span style="color:${color};font-weight:bold;font-size:11px">
                ${status === 'dispo' ? '● Disponible' : '● En intervention'}
              </span><br/>
              <span style="color:#888;font-size:11px">⭐ ${tech.rating ?? '4.8'} — ${Math.round(tech.distanceM / 100) / 10} km</span>
            </div>
          `)

        techMarkersRef.current.push(marker)
      })

      // Ajuster le zoom pour voir tous les marqueurs
      if (technicians.length > 0) {
        const allPoints: [number, number][] = [
          [origin.lat, origin.lng],
          ...technicians.map(t => {
            const p = techPosition(t.id, t.distanceM, origin.lat, origin.lng)
            return [p.lat, p.lng] as [number, number]
          })
        ]
        map.fitBounds(L.latLngBounds(allPoints), { padding: [30, 30], maxZoom: 14 })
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
      <div ref={containerRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }} />
    </>
  )
}
