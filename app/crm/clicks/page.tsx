'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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

  async function logout() {
    await fetch('/api/crm/logout', { method: 'POST' })
    router.push('/crm')
  }

  const filtered = clicks.filter(c =>
    [c.element, c.element_text, c.page, c.city, c.country].some(f =>
      (f || '').toLowerCase().includes(search.toLowerCase())
    )
  )

  // Comptage par élément
  const summary: Record<string, number> = {}
  clicks.forEach(c => {
    const key = c.element_text || c.element
    summary[key] = (summary[key] || 0) + 1
  })
  const topElements = Object.entries(summary).sort((a, b) => b[1] - a[1]).slice(0, 5)

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-lg">📊 CRM</span>
          <Link href="/crm/dashboard" className="text-gray-300 hover:text-white text-sm">Dashboard</Link>
          <Link href="/crm/visitors" className="text-gray-300 hover:text-white text-sm">Visiteurs</Link>
          <Link href="/crm/clicks" className="text-blue-300 text-sm font-medium">Clics</Link>
          <Link href="/crm/carte" className="text-gray-300 hover:text-white text-sm">🗺️ Carte</Link>
        </div>
        <button onClick={logout} className="text-gray-400 hover:text-white text-sm">Déconnexion</button>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">

        {/* Résumé top 5 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4">🏆 Top 5 éléments les plus cliqués</h2>
          <div className="flex flex-wrap gap-3">
            {topElements.map(([name, count]) => (
              <div key={name} className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2 flex items-center gap-2">
                <span className="font-semibold text-blue-700 text-sm">{name}</span>
                <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{count}x</span>
              </div>
            ))}
            {topElements.length === 0 && <p className="text-gray-400 text-sm">Aucun clic enregistré</p>}
          </div>
        </div>

        {/* Tableau détail */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">🖱️ Tous les clics ({clicks.length})</h1>
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Élément cliqué', 'Page', 'Appareil', 'Localisation', 'Date/heure'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="text-center py-8 text-gray-400">Aucun clic</td></tr>
                )}
                {filtered.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{c.element_text || '—'}</div>
                      <div className="text-gray-400 text-xs truncate max-w-xs">{c.element}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{c.page}</td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {deviceIcon[c.device] || '💻'} {c.device || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-gray-700">{c.city || '—'}</div>
                      <div className="text-gray-400 text-xs">{c.country || ''}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{fmt(c.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
