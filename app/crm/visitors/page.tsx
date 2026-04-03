'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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
  page_views: number
}

const deviceIcon: Record<string, string> = { mobile: '📱', desktop: '💻', tablet: '📟' }

function fmt(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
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

  async function logout() {
    await fetch('/api/crm/logout', { method: 'POST' })
    router.push('/crm')
  }

  const filtered = visitors.filter(v =>
    [v.city, v.country, v.ip, v.device, v.browser].some(f =>
      f.toLowerCase().includes(search.toLowerCase())
    )
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-lg">📊 CRM</span>
          <Link href="/crm/dashboard" className="text-gray-300 hover:text-white text-sm">Dashboard</Link>
          <Link href="/crm/visitors" className="text-blue-300 text-sm font-medium">Visiteurs</Link>
          <Link href="/crm/clicks" className="text-gray-300 hover:text-white text-sm">Clics</Link>
          <Link href="/crm/carte" className="text-gray-300 hover:text-white text-sm">🗺️ Carte</Link>
        </div>
        <button onClick={logout} className="text-gray-400 hover:text-white text-sm">Déconnexion</button>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">👥 Visiteurs ({visitors.length})</h1>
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
                  {['Appareil', 'Localisation', 'Navigateur', 'Visites', 'Clics', 'Dernière visite', 'Détail'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="text-center py-8 text-gray-400">Aucun visiteur</td></tr>
                )}
                {filtered.map(v => (
                  <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-lg">{deviceIcon[v.device] || '💻'}</span>
                      <span className="ml-1 text-gray-600">{v.device}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{v.city}</div>
                      <div className="text-gray-400 text-xs">{v.country}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-gray-700">{v.browser}</div>
                      <div className="text-gray-400 text-xs">{v.os}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full">{v.visit_count}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-purple-100 text-purple-700 font-bold px-2 py-0.5 rounded-full">{v.click_count}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-xs">{fmt(v.last_visit)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/crm/visitors/${v.id}`} className="text-blue-600 hover:underline text-xs font-medium">
                        Voir →
                      </Link>
                    </td>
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
