export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import db from '@/lib/db'

export async function GET(req: NextRequest) {
  const token = req.cookies.get('crm_token')?.value
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const total_visitors = (db.prepare('SELECT COUNT(*) as c FROM visitors').get() as { c: number }).c
  const total_clicks = (db.prepare('SELECT COUNT(*) as c FROM clicks').get() as { c: number }).c
  const today_visitors = (db.prepare("SELECT COUNT(*) as c FROM visitors WHERE date(first_visit) = date('now')").get() as { c: number }).c
  const today_clicks = (db.prepare("SELECT COUNT(*) as c FROM clicks WHERE date(timestamp) = date('now')").get() as { c: number }).c

  const top_clicks = db.prepare(`
    SELECT element, element_text, COUNT(*) as count
    FROM clicks
    GROUP BY element, element_text
    ORDER BY count DESC
    LIMIT 10
  `).all()

  const clicks_by_day = db.prepare(`
    SELECT date(timestamp) as day, COUNT(*) as count
    FROM clicks
    WHERE timestamp >= datetime('now', '-7 days')
    GROUP BY day
    ORDER BY day
  `).all()

  const visitors_by_country = db.prepare(`
    SELECT country, COUNT(*) as count
    FROM visitors
    GROUP BY country
    ORDER BY count DESC
    LIMIT 8
  `).all()

  const visitors_by_device = db.prepare(`
    SELECT device, COUNT(*) as count
    FROM visitors
    GROUP BY device
    ORDER BY count DESC
  `).all()

  return NextResponse.json({
    total_visitors,
    total_clicks,
    today_visitors,
    today_clicks,
    top_clicks,
    clicks_by_day,
    visitors_by_country,
    visitors_by_device,
  })
}
