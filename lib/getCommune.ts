export type Commune = {
  nom: string
  shortName: string
  slug: string
  lat: number
  lng: number
  department: string
  codePostal: string
  zoneIndex: number
  heroGradient: string
}

// Dégradés par département (fallback si pas de photo satellite)
const DEPT_GRADIENTS: Record<string, string> = {
  '75': 'from-slate-900 to-blue-900',
  '92': 'from-blue-900 to-indigo-900',
  '93': 'from-indigo-900 to-purple-900',
  '94': 'from-blue-800 to-cyan-900',
  '77': 'from-green-900 to-emerald-800',
  '78': 'from-teal-900 to-blue-800',
  '91': 'from-sky-900 to-blue-800',
  '95': 'from-blue-900 to-sky-800',
  '06': 'from-blue-700 to-cyan-600',
  '13': 'from-orange-800 to-blue-700',
  '33': 'from-amber-800 to-blue-700',
  '69': 'from-red-900 to-orange-800',
  '31': 'from-rose-900 to-pink-800',
  '59': 'from-gray-800 to-blue-800',
  '67': 'from-blue-900 to-gray-800',
  '44': 'from-green-800 to-teal-700',
  '34': 'from-cyan-700 to-blue-600',
  '76': 'from-gray-700 to-blue-800',
  '57': 'from-green-900 to-gray-800',
  '29': 'from-blue-800 to-gray-700',
}

function getDeptGradient(dept: string): string {
  return DEPT_GRADIENTS[dept] ?? 'from-gray-900 to-blue-900'
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['']/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getSatelliteUrl(lat: number, lng: number): string | null {
  const token = process.env.MAPBOX_TOKEN
  if (!token) return null
  return `https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/${lng},${lat},13,0/1200x630?access_token=${token}`
}

export async function getCityPhoto(cityName: string): Promise<string | null> {
  const key = process.env['PEXELS_API_KEY']
  if (!key) return null
  try {
    const query = encodeURIComponent(`${cityName} france ville`)
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${query}&per_page=1&orientation=landscape`,
      { headers: { Authorization: key }, next: { revalidate: 86400 * 30 } }
    )
    if (!res.ok) return null
    const data = await res.json()
    return data.photos?.[0]?.src?.large2x ?? null
  } catch {
    return null
  }
}

export async function getCommune(slug: string): Promise<Commune | null> {
  try {
    // Convertit le slug en terme de recherche
    const searchName = slug
      .replace(/-/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())

    const url = `https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(searchName)}&fields=nom,code,codeDepartement,codesPostaux,centre,population&format=json&geometry=centre&limit=10`

    const res = await fetch(url, { next: { revalidate: 86400 } })
    if (!res.ok) return null

    const data: Array<{
      nom: string
      code: string
      codeDepartement: string
      codesPostaux: string[]
      centre?: { type: string; coordinates: [number, number] }
      population?: number
    }> = await res.json()

    if (!data.length) return null

    // Cherche la correspondance la plus précise
    const match =
      data.find(c => slugify(c.nom) === slug) ??
      data.sort((a, b) => (b.population ?? 0) - (a.population ?? 0))[0]

    const lat = match.centre?.coordinates?.[1] ?? 48.8566
    const lng = match.centre?.coordinates?.[0] ?? 2.3522
    const dept = match.codeDepartement ?? '75'

    return {
      nom: match.nom,
      shortName: match.nom,
      slug,
      lat,
      lng,
      department: dept,
      codePostal: match.codesPostaux?.[0] ?? '',
      zoneIndex: parseInt(match.code, 10) % 9999,
      heroGradient: getDeptGradient(dept),
    }
  } catch {
    return null
  }
}
