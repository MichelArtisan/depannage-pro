export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import db from '@/lib/db'

export async function GET(req: NextRequest) {
  const token = req.cookies.get('crm_token')?.value
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const clicks = db.prepare(`
    SELECT c.*, v.city, v.country, v.device
    FROM clicks c
    LEFT JOIN visitors v ON c.visitor_id = v.id
    ORDER BY c.timestamp DESC
    LIMIT 300
  `).all()

  return NextResponse.json(clicks)
}
