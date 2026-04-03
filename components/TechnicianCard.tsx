import { Technician } from '@/data/technicians'
import { PHONE_URGENCE } from '@/data/config'
import StatusBadge from './StatusBadge'

type Props = {
  tech: Technician
}

const COLORS = [
  'bg-blue-600', 'bg-indigo-600', 'bg-violet-600', 'bg-sky-600',
  'bg-teal-600', 'bg-emerald-600', 'bg-orange-600', 'bg-rose-600',
  'bg-cyan-600', 'bg-purple-600',
]

function getInitials(name: string) {
  const parts = name.split(' ')
  return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')
}

export default function TechnicianCard({ tech }: Props) {
  const color = COLORS[tech.id % COLORS.length]
  const initials = getInitials(tech.name)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3 active:scale-95 transition-transform">
      <div className="flex items-center gap-3">
        {/* Avatar initiales */}
        <div className={`w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-lg ${color}`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-sm truncate">{tech.name}</p>
          <p className="text-xs text-blue-600 font-medium truncate">📍 {tech.location}</p>
          <div className="mt-1">
            <StatusBadge techId={tech.id} />
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 line-clamp-2 border-t border-gray-50 pt-2">{tech.specialty}</p>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>⭐ {tech.experience} ans exp.</span>
        <span>{tech.interventions.toLocaleString('fr-FR')} interv.</span>
      </div>

      <a
        href={`tel:${PHONE_URGENCE}`}
        className="w-full text-center bg-blue-600 active:bg-blue-800 text-white font-semibold py-3 rounded-xl text-sm"
      >
        Appeler maintenant
      </a>
    </div>
  )
}
