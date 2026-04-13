export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import db from '@/lib/db'

export async function GET(req: NextRequest) {
  const token = req.cookies.get('crm_token')?.value
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const visitors = db.prepare(`
    SELECT
      v.*,
      (SELECT COUNT(*) FROM clicks WHERE visitor_id = v.id) as click_count,
      (SELECT COUNT(*) FROM page_views WHERE visitor_id = v.id) as page_views
    FROM visitors v
    ORDER BY v.last_visit DESC
    LIMIT 200
  `).all()

  return NextResponse.json(visitors)
}
