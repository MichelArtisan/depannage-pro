'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import CrmNav from '@/components/CrmNav'

interface Stats {
  total_visitors: number
  total_clicks: number
  today_visitors: number
  today_clicks: number
  top_clicks: { element: string; element_text: string; count: number }[]
  clicks_by_day: { day: string; count: number }[]
  visitors_by_country: { country: string; count: number }[]
  visitors_by_device: { device: string; count: number }[]
}

const S: React.CSSProperties = {
  display: 'flex', minHeight: '100vh',
}

const card: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  padding: '24px',
  backdropFilter: 'blur(10px)',
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/crm/stats').then(r => {
      if (r.status === 401) { router.push('/crm'); return null }
      return r.json()
    }).then(d => d && setStats(d))
  }, [router])

  if (!stats) return (
    <div style={S}>
      <CrmNav />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>
        Chargement...
      </div>
    </div>
  )

  const maxClicks = Math.max(...stats.clicks_by_day.map(d => d.count), 1)
  const deviceIcons: Record<string, string> = { mobile: '📱', desktop: '💻', tablet: '📟' }

  const statCards = [
    { label: 'Visiteurs total', value: stats.total_visitors, icon: '👥', color: '#6366f1', glow: 'rgba(99,102,241,0.3)' },
    { label: 'Clics total', value: stats.total_clicks, icon: '⚡', color: '#8b5cf6', glow: 'rgba(139,92,246,0.3)' },
    { label: "Visiteurs aujourd'hui", value: stats.today_visitors, icon: '📅', color: '#06b6d4', glow: 'rgba(6,182,212,0.3)' },
    { label: "Clics aujourd'hui", value: stats.today_clicks, icon: '🔥', color: '#f59e0b', glow: 'rgba(245,158,11,0.3)' },
  ]

  return (
    <div style={S}>
      <CrmNav />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Header */}
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#fff' }}>Dashboard</h1>
          <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.35)', fontSize: '13px' }}>Vue d'ensemble de ton trafic</p>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {statCards.map(c => (
            <div key={c.label} style={{ ...card, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px', flexShrink: 0,
                background: `${c.color}22`,
                border: `1px solid ${c.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px',
                boxShadow: `0 0 20px ${c.glow}`,
              }}>{c.icon}</div>
              <div>
                <div style={{ fontSize: '28px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>{c.value}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>{c.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Graphique + Top clics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

          {/* Graphique 7 jours */}
          <div style={card}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>Activité — 7 derniers jours</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>Nombre de clics par jour</div>
            </div>
            {stats.clicks_by_day.length === 0
              ? <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px', textAlign: 'center', padding: '40px 0' }}>Pas encore de données</div>
              : <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px' }}>
                {stats.clicks_by_day.map((d, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>{d.count}</span>
                    <div style={{
                      width: '100%',
                      height: `${Math.max((d.count / maxClicks) * 80, 4)}px`,
                      background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
                      borderRadius: '6px 6px 3px 3px',
                      boxShadow: '0 0 10px rgba(99,102,241,0.3)',
                    }} />
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>{d.day.slice(5)}</span>
                  </div>
                ))}
              </div>
            }
          </div>

          {/* Top clics */}
          <div style={card}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>Top éléments cliqués</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>Les boutons les plus populaires</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stats.top_clicks.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucun clic enregistré</div>}
              {stats.top_clicks.slice(0, 6).map((c, i) => {
                const max = stats.top_clicks[0]?.count || 1
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', width: '16px', textAlign: 'right' }}>{i + 1}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.element_text || c.element}
                      </div>
                      <div style={{ marginTop: '4px', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
                        <div style={{ height: '100%', width: `${(c.count / max) * 100}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)', borderRadius: '2px' }} />
                      </div>
                    </div>
                    <span style={{
                      background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
                      color: '#a5b4fc', fontSize: '11px', fontWeight: 700,
                      padding: '2px 8px', borderRadius: '20px', flexShrink: 0,
                    }}>{c.count}x</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Pays + Appareils */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={card}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>🌍 Visiteurs par pays</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stats.visitors_by_country.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucune donnée</div>}
              {stats.visitors_by_country.map((c, i) => {
                const max = stats.visitors_by_country[0]?.count || 1
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', flex: 1 }}>{c.country}</span>
                    <div style={{ width: '80px', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
                      <div style={{ height: '100%', width: `${(c.count / max) * 100}%`, background: '#06b6d4', borderRadius: '2px' }} />
                    </div>
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', width: '24px', textAlign: 'right' }}>{c.count}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={card}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>📱 Appareils</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {stats.visitors_by_device.length === 0 && <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '13px' }}>Aucune donnée</div>}
              {stats.visitors_by_device.map((d, i) => {
                const total = stats.visitors_by_device.reduce((s, x) => s + x.count, 0)
                const pct = Math.round((d.count / total) * 100)
                return (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>{deviceIcons[d.device] || '💻'} {d.device}</span>
                      <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{d.count} · {pct}%</span>
                    </div>
                    <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #8b5cf6, #6366f1)', borderRadius: '2px' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Liens rapides */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/crm/visitors" style={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none', borderRadius: '12px', padding: '12px 20px',
            color: '#fff', fontWeight: 600, fontSize: '13px',
            textDecoration: 'none', boxShadow: '0 0 20px rgba(99,102,241,0.3)',
          }}>Voir les visiteurs →</Link>
          <Link href="/crm/carte" style={{
            background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)',
            borderRadius: '12px', padding: '12px 20px',
            color: '#22d3ee', fontWeight: 600, fontSize: '13px', textDecoration: 'none',
          }}>🗺️ Ouvrir la carte →</Link>
        </div>

      </main>
    </div>
  )
}
