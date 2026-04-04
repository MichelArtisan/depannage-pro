import { notFound } from 'next/navigation'
import { getTechnicianById, getAllTechnicianIds } from '@/lib/getTechnicians'
import RatingCard from './RatingCard'
import Link from 'next/link'

export function generateStaticParams() {
  return getAllTechnicianIds().map(id => ({ id: String(id) }))
}

type Props = { params: Promise<{ id: string }> }

export default async function TechnicianPage({ params }: Props) {
  const { id } = await params
  const tech = getTechnicianById(parseInt(id, 10))
  if (!tech) notFound()

  const serviceLabel = tech.service === 'serrurier' ? 'Serrurier' : tech.service === 'plombier' ? 'Plombier' : 'Électricien'

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col items-center justify-center px-4 py-12 gap-8">

      {/* Header */}
      <div className="text-center text-white">
        <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-2">{serviceLabel} certifié</p>
        <h1 className="text-3xl font-black">Évaluez {tech.name}</h1>
        <p className="text-white/60 text-sm mt-2">Cliquez sur la carte pour noter votre intervention</p>
      </div>

      {/* Grande carte flip */}
      <RatingCard tech={tech} />

    </main>
  )
}
