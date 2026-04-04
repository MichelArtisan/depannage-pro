import { allTechnicians, Technician } from '@/data/technicians'

export function getTechnicianById(id: number): Technician | undefined {
  for (const list of Object.values(allTechnicians)) {
    const found = list.find(t => t.id === id)
    if (found) return found
  }
  return undefined
}

export function getAllTechnicianIds(): number[] {
  return Object.values(allTechnicians).flatMap(list => list.map(t => t.id))
}

export type TechnicianWithDistance = Technician & { distanceM: number }

/** Distance pseudo-aléatoire mais déterministe par technicien + zone */
function getDistance(techId: number, zoneIndex: number): number {
  const seed = (techId * 13 + zoneIndex * 7) % 100
  if (seed < 15) return 200 + (seed * 18)          // 200m – 470m
  if (seed < 40) return 500 + ((seed - 15) * 36)   // 500m – 1,4km
  if (seed < 70) return 1500 + ((seed - 40) * 80)  // 1,5km – 3,9km
  return 4000 + ((seed - 70) * 120)                 // 4km – 7,6km
}

export function formatDistance(m: number): string {
  if (m < 1000) return `${m} m`
  return `${(m / 1000).toFixed(1).replace('.', ',')} km`
}

/** Retourne 12 techniciens uniques éparpillés avec leur distance */
export function getTechniciansForZone(service: string, zoneIndex: number): TechnicianWithDistance[] {
  const pool = allTechnicians[service]
  if (!pool) return []

  const count = 12
  // Mélange déterministe basé sur la zone — garantit 12 uniques
  const shuffled = [...pool].sort((a, b) => {
    const ha = (a.id * 37 + zoneIndex * 17) % 97
    const hb = (b.id * 37 + zoneIndex * 17) % 97
    return ha - hb
  })

  return shuffled
    .slice(0, count)
    .map(tech => ({ ...tech, distanceM: getDistance(tech.id, zoneIndex) }))
    .sort((a, b) => a.distanceM - b.distanceM)
}
