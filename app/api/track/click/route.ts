export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { visitor_id, element, element_text, page } = await req.json()

    if (!visitor_id) return NextResponse.json({ error: 'visitor_id manquant' }, { status: 400 })

    db.prepare(
      'INSERT INTO clicks (visitor_id, element, element_text, page) VALUES (?, ?, ?, ?)'
    ).run(visitor_id, element || 'inconnu', (element_text || '').slice(0, 100), page || '/')

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[track/click]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
