'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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

const deviceIcon: Record<string, string> = { mobile: '📱', desktop: '💻', tablet: '📟' }

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/crm/stats')
      .then(r => {
        if (r.status === 401) { router.push('/crm'); return null }
        return r.json()
      })
      .then(d => d && setStats(d))
  }, [router])

  async function logout() {
    await fetch('/api/crm/logout', { method: 'POST' })
    router.push('/crm')
  }

  if (!stats) return <div className="min-h-screen flex items-center justify-center text-gray-500">Chargement...</div>

  const maxClicks = Math.max(...stats.clicks_by_day.map(d => d.count), 1)

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-lg">📊 CRM</span>
          <Link href="/crm/dashboard" className="text-blue-300 text-sm font-medium">Dashboard</Link>
          <Link href="/crm/visitors" className="text-gray-300 hover:text-white text-sm">Visiteurs</Link>
          <Link href="/crm/clicks" className="text-gray-300 hover:text-white text-sm">Clics</Link>
          <Link href="/crm/carte" className="text-gray-300 hover:text-white text-sm">🗺️ Carte</Link>
        </div>
        <button onClick={logout} className="text-gray-400 hover:text-white text-sm">Déconnexion</button>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Visiteurs total', value: stats.total_visitors, icon: '👥', color: 'bg-blue-500' },
            { label: "Clics total", value: stats.total_clicks, icon: '🖱️', color: 'bg-purple-500' },
            { label: "Visiteurs aujourd'hui", value: stats.today_visitors, icon: '📅', color: 'bg-green-500' },
            { label: "Clics aujourd'hui", value: stats.today_clicks, icon: '⚡', color: 'bg-orange-500' },
          ].map(card => (
            <div key={card.label} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
              <div className={`${card.color} text-white text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                {card.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{card.value}</div>
                <div className="text-xs text-gray-500">{card.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Top clics */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">🏆 Top 10 éléments cliqués</h2>
            <div className="space-y-2">
              {stats.top_clicks.length === 0 && <p className="text-gray-400 text-sm">Aucun clic enregistré</p>}
              {stats.top_clicks.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-5 text-right">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800 truncate">{c.element_text || c.element}</div>
                    <div className="text-xs text-gray-400 truncate">{c.element}</div>
                  </div>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                    {c.count}x
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Clics 7 derniers jours */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">📈 Clics — 7 derniers jours</h2>
            {stats.clicks_by_day.length === 0
              ? <p className="text-gray-400 text-sm">Aucune donnée</p>
              : <div className="flex items-end gap-2 h-32">
                {stats.clicks_by_day.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500">{d.count}</span>
                    <div
                      className="w-full bg-blue-500 rounded-t-md"
                      style={{ height: `${(d.count / maxClicks) * 100}%`, minHeight: '4px' }}
                    />
                    <span className="text-xs text-gray-400 rotate-0">{d.day.slice(5)}</span>
                  </div>
                ))}
              </div>
            }
          </div>

          {/* Pays */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">🌍 Visiteurs par pays</h2>
            <div className="space-y-2">
              {stats.visitors_by_country.length === 0 && <p className="text-gray-400 text-sm">Aucune donnée</p>}
              {stats.visitors_by_country.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm text-gray-700 flex-1">{c.country}</span>
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">{c.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Appareils */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">📱 Appareils utilisés</h2>
            <div className="space-y-3">
              {stats.visitors_by_device.length === 0 && <p className="text-gray-400 text-sm">Aucune donnée</p>}
              {stats.visitors_by_device.map((d, i) => {
                const total = stats.visitors_by_device.reduce((s, x) => s + x.count, 0)
                const pct = Math.round((d.count / total) * 100)
                return (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{deviceIcon[d.device] || '💻'} {d.device}</span>
                      <span className="text-gray-500">{d.count} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Link href="/crm/visitors" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            Voir tous les visiteurs →
          </Link>
          <Link href="/crm/clicks" className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            Voir tous les clics →
          </Link>
        </div>
      </main>
    </div>
  )
}
