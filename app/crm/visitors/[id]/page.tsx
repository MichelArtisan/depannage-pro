'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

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
  clicks: { id: number; element: string; element_text: string; page: string; timestamp: string }[]
  page_views: { id: number; page: string; timestamp: string }[]
}

function fmt(dt: string) {
  return new Date(dt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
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

  if (!visitor) return <div className="min-h-screen flex items-center justify-center text-gray-500">Chargement...</div>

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
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Link href="/crm/visitors" className="text-blue-600 hover:underline text-sm">← Retour aux visiteurs</Link>

        {/* Profil */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 mb-4">👤 Profil visiteur</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            {[
              ['📍 Ville', visitor.city],
              ['🌍 Pays', visitor.country],
              ['🗺️ Région', visitor.region],
              ['📱 Appareil', visitor.device],
              ['🌐 Navigateur', visitor.browser],
              ['💻 OS', visitor.os],
              ['🔗 Source', visitor.referrer || 'Direct'],
              ['📅 Première visite', fmt(visitor.first_visit)],
              ['🕐 Dernière visite', fmt(visitor.last_visit)],
              ['🔁 Nb visites', String(visitor.visit_count)],
              ['🖱️ Nb clics', String(visitor.clicks.length)],
              ['📄 Pages vues', String(visitor.page_views.length)],
            ].map(([label, value]) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3">
                <div className="text-xs text-gray-500 mb-0.5">{label}</div>
                <div className="font-semibold text-gray-800">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Historique clics */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">🖱️ Clics ({visitor.clicks.length})</h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {visitor.clicks.length === 0 && <p className="text-gray-400 text-sm">Aucun clic</p>}
              {visitor.clicks.map(c => (
                <div key={c.id} className="border border-gray-100 rounded-xl p-3">
                  <div className="font-medium text-gray-800 text-sm truncate">{c.element_text || c.element}</div>
                  <div className="text-xs text-gray-400 truncate">{c.element}</div>
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>{c.page}</span>
                    <span>{fmt(c.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pages visitées */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">📄 Pages visitées ({visitor.page_views.length})</h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {visitor.page_views.length === 0 && <p className="text-gray-400 text-sm">Aucune page</p>}
              {visitor.page_views.map(p => (
                <div key={p.id} className="flex justify-between items-center border border-gray-100 rounded-xl px-3 py-2 text-sm">
                  <span className="text-gray-700 truncate">{p.page}</span>
                  <span className="text-gray-400 text-xs flex-shrink-0 ml-2">{fmt(p.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
