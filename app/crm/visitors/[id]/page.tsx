'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import CrmNav from '@/components/CrmNav'

interface VisitorDetail {
  id: string
  ip: string
  city: string
  country: string
  region: string
  device: string
  browser: string
  os: string
  referrer: string
  first_visit: string
  last_visit: string
  visit_count: number
  lat: number | null
  lng: number | null
  geo_accuracy: number | null
  clicks: { id: number; element: string; element_text: string; page: string; timestamp: string }[]
  page_views: { id: number; page: string; timestamp: string }[]
}

function fmt(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
}

const card: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '24px',
}

export default function VisitorDetailPage() {
  const [visitor, setVisitor] = useState<VisitorDetail | null>(null)
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    fetch(`/api/crm/visitors/${params.id}`).then(r => {
      if (r.status === 401) { router.push('/crm'); return null }
      if (r.status === 404) { router.push('/crm/visitors'); return null }
      return r.json()
    }).then(d => d && setVisitor(d))
  }, [params.id, router])

  if (!visitor) return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <CrmNav />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>Chargement...</div>
    </div>
  )

  const infos = [
    ['📍 Ville', visitor.city],
    ['🌍 Pays', visitor.country],
    ['🗺️ Région', visitor.region],
    ['📱 Appareil', visitor.device],
    ['🌐 Navigateur', visitor.browser],
    ['💻 OS', visitor.os],
    ['🔗 Source', visitor.referrer || 'Direct'],
    ['📅 1ère visite', fmt(visitor.first_visit)],
    ['🕐 Dernière visite', fmt(visitor.last_visit)],
    ['🔁 Nb visites', String(visitor.visit_count)],
    ['🖱️ Nb clics', String(visitor.clicks.length)],
    ['📄 Pages vues', String(visitor.page_views.length)],
    ...(visitor.lat != null ? [['📍 GPS', `${visitor.lat.toFixed(4)}, ${visitor.lng!.toFixed(4)}${visitor.geo_accuracy ? ` ±${Math.round(visitor.geo_accuracy)}m` : ''}`]] : []),
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <CrmNav />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '960px' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/crm/visitors" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
            ← Retour
          </Link>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#fff' }}>Profil visiteur</h1>
            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>{visitor.city}, {visitor.country}</p>
          </div>
          {visitor.lat != null && (
            <span style={{ marginLeft: 'auto', background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)', color: '#34d399', fontSize: '12px', padding: '4px 12px', borderRadius: '20px' }}>
              ✓ Position GPS disponible
            </span>
          )}
        </div>

        {/* Infos */}
        <div style={{ ...card }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '20px' }}>Informations</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            {infos.map(([label, value]) => (
              <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px 14px' }}>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>{label}</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* Clics */}
          <div style={{ ...card }}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>⚡ Clics ({visitor.clicks.length})</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto' }}>
              {visitor.clicks.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucun clic</div>}
              {visitor.clicks.map(c => (
                <div key={c.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '13px', color: '#fff', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.element_text || c.element}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>{c.page}</span>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>{fmt(c.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div style={{ ...card }}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>📄 Pages visitées ({visitor.page_views.length})</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto' }}>
              {visitor.page_views.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucune page</div>}
              {visitor.page_views.map(p => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '10px 12px' }}>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.page}</span>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', flexShrink: 0, marginLeft: '8px' }}>{fmt(p.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
