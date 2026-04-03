'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import CrmNav from '@/components/CrmNav'

interface Visitor {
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
  click_count: number
  lat: number | null
  lng: number | null
}

const deviceIcon: Record<string, string> = { mobile: '📱', desktop: '💻', tablet: '📟' }

function fmt(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
}

const card: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  backdropFilter: 'blur(10px)',
}

export default function VisitorsPage() {
  const [visitors, setVisitors] = useState<Visitor[]>([])
  const [search, setSearch] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('/api/crm/visitors').then(r => {
      if (r.status === 401) { router.push('/crm'); return null }
      return r.json()
    }).then(d => d && setVisitors(d))
  }, [router])

  const filtered = visitors.filter(v =>
    [v.city, v.country, v.ip, v.device, v.browser].some(f =>
      (f || '').toLowerCase().includes(search.toLowerCase())
    )
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <CrmNav />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#fff' }}>Visiteurs</h1>
            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.35)', fontSize: '13px' }}>
              {visitors.length} visiteur{visitors.length > 1 ? 's' : ''} enregistré{visitors.length > 1 ? 's' : ''}
            </p>
          </div>
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#fff',
              fontSize: '13px',
              outline: 'none',
              width: '220px',
            }}
          />
        </div>

        <div style={{ ...card, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Appareil', 'Localisation', 'Navigateur', 'GPS', 'Visites', 'Clics', 'Dernière visite', ''].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontWeight: 600, fontSize: '11px', letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucun visiteur</td></tr>
              )}
              {filtered.map((v, i) => (
                <tr key={v.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>
                    {deviceIcon[v.device] || '💻'} <span style={{ color: 'rgba(255,255,255,0.5)', marginLeft: '4px' }}>{v.device}</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ color: '#fff', fontWeight: 500 }}>{v.city}</div>
                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', marginTop: '2px' }}>{v.country}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ color: 'rgba(255,255,255,0.6)' }}>{v.browser}</div>
                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', marginTop: '2px' }}>{v.os}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {v.lat != null
                      ? <span style={{ color: '#34d399', fontSize: '12px', background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', padding: '2px 8px', borderRadius: '20px' }}>✓ GPS</span>
                      : <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px' }}>—</span>
                    }
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                    <span style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc', fontWeight: 700, fontSize: '12px', padding: '3px 10px', borderRadius: '20px' }}>
                      {v.visit_count}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                    <span style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd', fontWeight: 700, fontSize: '12px', padding: '3px 10px', borderRadius: '20px' }}>
                      {v.click_count}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.3)', fontSize: '12px', whiteSpace: 'nowrap' }}>{fmt(v.last_visit)}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Link href={`/crm/visitors/${v.id}`} style={{
                      color: '#6366f1', fontSize: '12px', fontWeight: 600, textDecoration: 'none',
                      background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                      padding: '4px 10px', borderRadius: '8px', whiteSpace: 'nowrap',
                    }}>Voir →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
