export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { visitor_id, lat, lng, accuracy } = await req.json()

    if (!visitor_id || lat == null || lng == null) {
      return NextResponse.json({ error: 'Données manquantes' }, { status: 400 })
    }

    // Vérifie que le visiteur existe
    const visitor = db.prepare('SELECT id FROM visitors WHERE id = ?').get(visitor_id)
    if (!visitor) return NextResponse.json({ error: 'Visiteur inconnu' }, { status: 404 })

    db.prepare(
      'UPDATE visitors SET lat = ?, lng = ?, geo_accuracy = ? WHERE id = ?'
    ).run(lat, lng, accuracy ?? null, visitor_id)

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[track/geo]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
