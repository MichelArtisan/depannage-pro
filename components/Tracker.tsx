'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function Tracker() {
  const pathname = usePathname()
  const visitorId = useRef<string | null>(null)

  // Enregistre la visite dès le chargement de page
  useEffect(() => {
    // Pas de tracking sur les pages CRM
    if (pathname.startsWith('/crm')) return

    const stored = sessionStorage.getItem('visitor_id')

    async function trackVisit() {
      const res = await fetch('/api/track/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: pathname,
          referrer: document.referrer,
        }),
      })
      const data = await res.json()
      if (data.visitor_id) {
        visitorId.current = data.visitor_id
        sessionStorage.setItem('visitor_id', data.visitor_id)
      }
    }

    if (stored) {
      visitorId.current = stored
      // Enregistre quand même le changement de page
      fetch('/api/track/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, referrer: document.referrer }),
      })
    } else {
      trackVisit()
    }
  }, [pathname])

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

  return null
}
