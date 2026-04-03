'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Tracker() {
  const pathname = usePathname()
  const visitorId = useRef<string | null>(null)
  const geoSent = useRef(false)
  const [showBanner, setShowBanner] = useState(false)

  // Enregistre la visite dès le chargement de page
  useEffect(() => {
    if (pathname.startsWith('/crm')) return

    const stored = sessionStorage.getItem('visitor_id')

    async function trackVisit() {
      const res = await fetch('/api/track/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, referrer: document.referrer }),
      })
      const data = await res.json()
      if (data.visitor_id) {
        visitorId.current = data.visitor_id
        sessionStorage.setItem('visitor_id', data.visitor_id)
      }
    }

    if (stored) {
      visitorId.current = stored
      fetch('/api/track/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, referrer: document.referrer }),
      })
    } else {
      trackVisit()
    }
  }, [pathname])

  // Affiche la bannière après 3 secondes (une seule fois par session)
  useEffect(() => {
    if (pathname.startsWith('/crm')) return
    if (geoSent.current) return
    if (!('geolocation' in navigator)) return
    if (sessionStorage.getItem('geo_asked')) return

    const timer = setTimeout(() => setShowBanner(true), 3000)
    return () => clearTimeout(timer)
  }, [pathname])

  function requestGeo() {
    setShowBanner(false)
    sessionStorage.setItem('geo_asked', '1')

    const vid = visitorId.current || sessionStorage.getItem('visitor_id')
    if (!vid) return

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (geoSent.current) return
        geoSent.current = true
        fetch('/api/track/geo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            visitor_id: vid,
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
        })
      },
      () => {},
      { timeout: 10000, maximumAge: 300000 }
    )
  }

  function dismissBanner() {
    setShowBanner(false)
    sessionStorage.setItem('geo_asked', '1')
  }

  // Écoute tous les clics
  useEffect(() => {
    if (pathname.startsWith('/crm')) return

    function handleClick(e: MouseEvent) {
      const vid = visitorId.current || sessionStorage.getItem('visitor_id')
      if (!vid) return

      const target = e.target as HTMLElement
      const closest = target.closest('a, button, [data-track]') as HTMLElement | null
      const el = closest || target

      const tag = el.tagName.toLowerCase()
      const text = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('title') || '').trim().slice(0, 80)
      const href = el instanceof HTMLAnchorElement ? el.getAttribute('href') || '' : ''
      const dataTrack = el.getAttribute('data-track') || ''
      const elementName = dataTrack || href || `${tag}:${text}` || tag

      fetch('/api/track/click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitor_id: vid,
          element: elementName,
          element_text: text,
          page: pathname,
        }),
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [pathname])

  if (!showBanner) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        maxWidth: '360px',
        width: 'calc(100% - 32px)',
        border: '1px solid #e5e7eb',
      }}
    >
      <span style={{ fontSize: '28px', flexShrink: 0 }}>📍</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: '14px', color: '#111827' }}>
          Technicien proche de vous
        </div>
        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
          Autorisez la localisation pour trouver le plus proche disponible
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
        <button
          onClick={requestGeo}
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '6px 12px',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Autoriser
        </button>
        <button
          onClick={dismissBanner}
          style={{
            background: 'transparent',
            color: '#9ca3af',
            border: 'none',
            fontSize: '11px',
            cursor: 'pointer',
            padding: '2px',
          }}
        >
          Non merci
        </button>
      </div>
    </div>
  )
}
