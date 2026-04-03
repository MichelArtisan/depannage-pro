import Link from 'next/link'
import { PHONE_URGENCE_DISPLAY, PHONE_SOCIETE_DISPLAY, PHONE_URGENCE, PHONE_SOCIETE } from '@/data/config'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Dépannage Pro<br />
            <span className="text-blue-300">Paris & Hauts-de-Seine</span>
          </h1>
          <p className="text-blue-200 text-lg">
            Serrurier · Plombier · Électricien — Intervention rapide 24h/24
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${PHONE_URGENCE}`}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-2xl text-xl transition-colors shadow-xl"
          >
            📞 {PHONE_URGENCE_DISPLAY}
          </a>
          <a
            href={`tel:${PHONE_SOCIETE}`}
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-2xl text-xl transition-colors"
          >
            🏢 {PHONE_SOCIETE_DISPLAY}
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4">
          {[
            { emoji: '🔐', label: 'Serrurier', service: 'serrurier' },
            { emoji: '🔧', label: 'Plombier', service: 'plombier' },
            { emoji: '⚡', label: 'Électricien', service: 'electricien' },
          ].map(({ emoji, label, service }) => (
            <Link
              key={service}
              href={`/${service}/paris-1er`}
              className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 text-center transition-colors"
            >
              <div className="text-4xl mb-2">{emoji}</div>
              <div className="font-semibold">{label}</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
