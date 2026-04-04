// Récupère la photo principale d'un monument via l'API Wikipedia (REST)
// Utilisé côté serveur uniquement au moment du rendu de page
export async function getMonumentPhoto(monument: string): Promise<string | null> {
  try {
    const encoded = encodeURIComponent(monument)
    const url = `https://fr.wikipedia.org/api/rest_v1/page/summary/${encoded}`
    const res = await fetch(url, {
      next: { revalidate: 86400 }, // cache 24h
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) return null
    const data = await res.json()
    // originalimage est la photo en pleine résolution, thumbnail sinon
    return data?.originalimage?.source ?? data?.thumbnail?.source ?? null
  } catch {
    return null
  }
}
