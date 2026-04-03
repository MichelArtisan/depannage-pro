import { allTechnicians, Technician } from '@/data/technicians'

/**
 * Retourne 10 techniciens éparpillés pour une zone donnée.
 * L'algorithme décale le point de départ selon l'index de zone
 * pour que chaque page affiche une combinaison différente.
 */
export function getTechniciansForZone(service: string, zoneIndex: number): Technician[] {
  const pool = allTechnicians[service]
  if (!pool) return []

  const total = pool.length // 20
  const count = 10
  const results: Technician[] = []

  // Décalage de départ unique par zone
  const start = (zoneIndex * 3) % total

  // On prend 10 techniciens en sautant 1 sur 2 pour les éparpiller
  for (let i = 0; i < count; i++) {
    const idx = (start + i * 2) % total
    results.push(pool[idx])
  }

  return results
}
