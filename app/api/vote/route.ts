export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { allTechnicians } from '@/data/technicians'

function getIP(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  )
}

/** Initialise les stats d'un technicien si elles n'existent pas encore */
function seedStatsIfNeeded(techId: number) {
  const exists = db.prepare('SELECT 1 FROM tech_stats WHERE tech_id = ?').get(techId)
  if (exists) return

  // Trouve le technicien dans les données
  let tech = null
  for (const list of Object.values(allTechnicians)) {
    const found = list.find(t => t.id === techId)
    if (found) { tech = found; break }
  }
  if (!tech) return

  // Note de base déterministe entre 4.0 et 5.0
  const baseRating = tech.rating ?? parseFloat((4.0 + ((techId * 17) % 10) / 10).toFixed(1))
  // Votes initiaux : entre 159 et interventions (jamais plus)
  const baseVotes = Math.min(tech.interventions, 159 + ((techId * 31) % Math.max(1, tech.interventions - 159)))

  db.prepare('INSERT INTO tech_stats (tech_id, total_score, vote_count) VALUES (?, ?, ?)').run(
    techId,
    parseFloat((baseRating * baseVotes).toFixed(2)),
    baseVotes
  )
}

/** GET /api/vote?techId=3 */
export async function GET(req: NextRequest) {
  const techId = parseInt(req.nextUrl.searchParams.get('techId') ?? '0', 10)
  if (!techId) return NextResponse.json({ error: 'Missing techId' }, { status: 400 })

  seedStatsIfNeeded(techId)

  const ip = getIP(req)
  const myVote = db.prepare('SELECT star FROM tech_votes WHERE tech_id = ? AND ip = ?').get(techId, ip) as { star: number } | undefined
  const stats = db.prepare('SELECT total_score, vote_count FROM tech_stats WHERE tech_id = ?').get(techId) as { total_score: number; vote_count: number }

  const rating = stats ? (stats.total_score / stats.vote_count).toFixed(1) : '4.5'
  const votes = stats?.vote_count ?? 159

  return NextResponse.json({
    alreadyVoted: !!myVote,
    star: myVote?.star ?? null,
    rating,
    votes,
  })
}

/** POST /api/vote */
export async function POST(req: NextRequest) {
  const { techId, star } = await req.json() as { techId: number; star: number }

  if (!techId || !star || star < 1 || star > 5) {
    return NextResponse.json({ error: 'Invalid params' }, { status: 400 })
  }

  const ip = getIP(req)
  seedStatsIfNeeded(techId)

  try {
    // Enregistre le vote individuel (bloque les doublons par IP)
    db.prepare('INSERT INTO tech_votes (tech_id, ip, star) VALUES (?, ?, ?)').run(techId, ip, star)

    // Met à jour le total agrégé
    db.prepare('UPDATE tech_stats SET total_score = total_score + ?, vote_count = vote_count + 1 WHERE tech_id = ?').run(star, techId)

    const stats = db.prepare('SELECT total_score, vote_count FROM tech_stats WHERE tech_id = ?').get(techId) as { total_score: number; vote_count: number }

    return NextResponse.json({
      success: true,
      rating: (stats.total_score / stats.vote_count).toFixed(1),
      votes: stats.vote_count,
    })
  } catch {
    // UNIQUE constraint → déjà voté
    const stats = db.prepare('SELECT total_score, vote_count FROM tech_stats WHERE tech_id = ?').get(techId) as { total_score: number; vote_count: number }
    return NextResponse.json({
      error: 'already_voted',
      rating: (stats.total_score / stats.vote_count).toFixed(1),
      votes: stats.vote_count,
    }, { status: 409 })
  }
}
