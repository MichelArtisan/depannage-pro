export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'

function getIP(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

export async function POST(req: NextRequest) {
  try {
    const { author, rating, text, service, zone } = await req.json() as {
      author: string; rating: number; text: string; service: string; zone: string
    }

    if (!author?.trim() || !text?.trim() || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Données invalides' }, { status: 400 })
    }
    if (text.trim().length < 10) {
      return NextResponse.json({ error: 'Avis trop court' }, { status: 400 })
    }

    const ip = getIP(req)

    // Limite : 1 avis par IP toutes les 24h
    const recent = db.prepare(
      `SELECT id FROM user_reviews WHERE ip = ? AND created_at > datetime('now', '-24 hours')`
    ).get(ip)
    if (recent) {
      return NextResponse.json({ error: 'Vous avez déjà laissé un avis récemment.' }, { status: 429 })
    }

    db.prepare(
      `INSERT INTO user_reviews (ip, author, rating, text, service, zone, approved) VALUES (?, ?, ?, ?, ?, ?, 1)`
    ).run(ip, author.trim().slice(0, 50), rating, text.trim().slice(0, 500), service || '', zone || '')

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
