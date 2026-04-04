export type VoteStats = { rating: string; votes: number }

/** Stats initiales affichées avant le chargement de l'API */
export function placeholderStats(techId: number, interventions: number, fixedRating?: number): VoteStats {
  const rating = fixedRating ?? parseFloat((4.0 + ((techId * 17) % 10) / 10).toFixed(1))
  const votes = Math.min(interventions, 159 + ((techId * 31) % Math.max(1, interventions - 159)))
  return { rating: rating.toFixed(1), votes }
}

/** Charge les stats réelles depuis l'API (vérifie aussi si déjà voté) */
export async function fetchStats(techId: number): Promise<{ rating: string; votes: number; alreadyVoted: boolean; star: number | null }> {
  try {
    const res = await fetch(`/api/vote?techId=${techId}`)
    return await res.json()
  } catch {
    return { rating: '4.5', votes: 159, alreadyVoted: false, star: null }
  }
}

/** Envoie un vote, retourne les nouvelles stats */
export async function submitVote(techId: number, star: number): Promise<{ rating: string; votes: number; alreadyVoted: boolean }> {
  try {
    const res = await fetch('/api/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ techId, star }),
    })
    const data = await res.json()
    if (res.status === 409) return { rating: data.rating, votes: data.votes, alreadyVoted: true }
    return { rating: data.rating, votes: data.votes, alreadyVoted: false }
  } catch {
    return { rating: '4.5', votes: 159, alreadyVoted: false }
  }
}
