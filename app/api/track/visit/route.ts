export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import db from '@/lib/db'
import { geolocate, parseUserAgent } from '@/lib/geoip'

export async function POST(req: NextRequest) {
  try {
    const { page, referrer } = await req.json()

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1'

    const ua = req.headers.get('user-agent') || ''
    const { device, browser, os } = parseUserAgent(ua)

    // Cherche un visiteur existant avec cette IP
    const existing = db.prepare('SELECT id FROM visitors WHERE ip = ?').get(ip) as { id: string } | undefined

    let visitorId: string

    if (existing) {
      visitorId = existing.id
      db.prepare(
        'UPDATE visitors SET last_visit = CURRENT_TIMESTAMP, visit_count = visit_count + 1 WHERE id = ?'
      ).run(visitorId)
    } else {
      visitorId = uuidv4()
      const geo = await geolocate(ip)
      db.prepare(`
        INSERT INTO visitors (id, ip, city, country, region, device, browser, os, referrer)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(visitorId, ip, geo.city, geo.country, geo.region, device, browser, os, referrer || '')
    }

    db.prepare('INSERT INTO page_views (visitor_id, page) VALUES (?, ?)').run(visitorId, page || '/')

    return NextResponse.json({ visitor_id: visitorId })
  } catch (err) {
    console.error('[track/visit]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
