'use client'

import { useEffect, useState } from 'react'

type Props = {
  techId: number
}

export default function StatusBadge({ techId }: Props) {
  const [status, setStatus] = useState<'disponible' | 'intervention'>('disponible')

  useEffect(() => {
    const hour = new Date().getHours()
    // ~30% en intervention, déterministe par technicien + heure
    const seed = (techId * 7 + hour * 3) % 10
    setStatus(seed < 3 ? 'intervention' : 'disponible')
  }, [techId])

  if (status === 'intervention') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        En intervention
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
      <span className="w-2 h-2 rounded-full bg-green-500" />
      Disponible
    </span>
  )
}
