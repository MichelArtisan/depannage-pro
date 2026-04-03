import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  const validUser = process.env.CRM_USER || 'admin'
  const validPass = process.env.CRM_PASS || 'admin123'

  if (username !== validUser || password !== validPass) {
    return NextResponse.json({ error: 'Identifiants incorrects' }, { status: 401 })
  }

  const token = signToken(username)
  const res = NextResponse.json({ ok: true })
  res.cookies.set('crm_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 jours
    path: '/',
  })
  return res
}
