import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protège toutes les pages /crm/* sauf /crm (page login)
  const isProtected = pathname.startsWith('/crm/') && pathname !== '/crm'

  if (isProtected) {
    const token = req.cookies.get('crm_token')?.value
    if (!token || !verifyToken(token)) {
      return NextResponse.redirect(new URL('/crm', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/crm/:path+'],
}
