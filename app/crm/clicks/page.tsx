'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import CrmNav from '@/components/CrmNav'

interface Click {
  id: number
  visitor_id: string
  element: string
  element_text: string
  page: string
  timestamp: string
  city: string
  country: string
  device: string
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

export default function ClicksPage() {
  const [clicks, setClicks] = useState<Click[]>([])
  const [search, setSearch] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('/api/crm/clicks').then(r => {
      if (r.status === 401) { router.push('/crm'); return null }
      return r.json()
    }).then(d => d && setClicks(d))
  }, [router])

  const filtered = clicks.filter(c =>
    [c.element, c.element_text, c.page, c.city, c.country].some(f =>
      (f || '').toLowerCase().includes(search.toLowerCase())
    )
  )

  // Top 5 comptage
  const summary: Record<string, number> = {}
  clicks.forEach(c => { const k = c.element_text || c.element; summary[k] = (summary[k] || 0) + 1 })
  const top5 = Object.entries(summary).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const maxTop = top5[0]?.[1] || 1

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <CrmNav />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#fff' }}>Clics</h1>
          <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.35)', fontSize: '13px' }}>{clicks.length} clics enregistrés</p>
        </div>

        {/* Top 5 */}
        <div style={{ ...card, padding: '24px' }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '20px' }}>⚡ Top 5 — éléments les plus cliqués</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {top5.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucun clic enregistré</div>}
            {top5.map(([name, count], i) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  width: '22px', height: '22px', borderRadius: '6px', flexShrink: 0,
                  background: i === 0 ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${i === 0 ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  color: i === 0 ? '#fbbf24' : 'rgba(255,255,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 700,
                }}>{i + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', color: '#fff', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '5px' }}>
                    {name}
                  </div>
                  <div style={{ height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
                    <div style={{
                      height: '100%', width: `${(count / maxTop) * 100}%`,
                      background: i === 0 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                      borderRadius: '2px',
                    }} />
                  </div>
                </div>
                <span style={{
                  background: i === 0 ? 'rgba(245,158,11,0.15)' : 'rgba(99,102,241,0.15)',
                  border: `1px solid ${i === 0 ? 'rgba(245,158,11,0.3)' : 'rgba(99,102,241,0.3)'}`,
                  color: i === 0 ? '#fbbf24' : '#a5b4fc',
                  fontSize: '12px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px', flexShrink: 0,
                }}>{count}x</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tableau */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>Tous les clics</div>
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px', padding: '9px 14px', color: '#fff', fontSize: '13px', outline: 'none', width: '200px',
            }}
          />
        </div>

        <div style={{ ...card, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Élément cliqué', 'Page', 'Appareil', 'Localisation', 'Date / Heure'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontWeight: 600, fontSize: '11px', letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucun clic</td></tr>
              )}
              {filtered.map((c, i) => (
                <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <td style={{ padding: '14px 16px', maxWidth: '240px' }}>
                    <div style={{ color: '#fff', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.element_text || '—'}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.element}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.4)', fontSize: '12px', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.page}</td>
                  <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>
                    {deviceIcon[c.device] || '💻'} {c.device || '—'}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ color: 'rgba(255,255,255,0.7)' }}>{c.city || '—'}</div>
                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>{c.country || ''}</div>
                  </td>
                  <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.3)', fontSize: '12px', whiteSpace: 'nowrap' }}>{fmt(c.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
