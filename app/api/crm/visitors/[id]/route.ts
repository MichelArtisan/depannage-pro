export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import db from '@/lib/db'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const token = req.cookies.get('crm_token')?.value
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const { id } = await params
  const visitor = db.prepare('SELECT * FROM visitors WHERE id = ?').get(id)
  if (!visitor) return NextResponse.json({ error: 'Visiteur non trouvé' }, { status: 404 })

  const clicks = db.prepare('SELECT * FROM clicks WHERE visitor_id = ? ORDER BY timestamp DESC').all(id)
  const page_views = db.prepare('SELECT * FROM page_views WHERE visitor_id = ? ORDER BY timestamp DESC').all(id)

  return NextResponse.json({ ...visitor as object, clicks, page_views })
}
