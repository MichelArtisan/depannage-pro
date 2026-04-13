import { NextRequest, NextResponse } from 'next/server'

const DOMAIN_MAP: Record<string, string> = {
  'votre-meilleur-serrurier.fr':   '/serrurier',
  'votre-meilleur-plombier.fr':    '/plombier',
  'votre-meilleur-electricien.fr': '/electricien',
}

export function middleware(req: NextRequest) {
  const host = req.headers.get('host')?.replace(/:\d+$/, '') ?? ''
  const service = DOMAIN_MAP[host]

  if (service && req.nextUrl.pathname === '/') {
    return NextResponse.rewrite(new URL(service, req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico).*)'],
}
