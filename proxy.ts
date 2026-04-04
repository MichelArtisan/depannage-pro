import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

// Mapping domaine → service
const DOMAIN_SERVICE: Record<string, string> = {
  'les-meilleurs-serrurier.fr':   'serrurier',
  'les-meilleurs-plombier.fr':    'plombier',
  'les-meilleurs-electricien.fr': 'electricien',
}

const DEFAULT_ZONE = 'paris-1er'

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protection CRM
  const isProtected = pathname.startsWith('/crm/') && pathname !== '/crm'
  if (isProtected) {
    const token = req.cookies.get('crm_token')?.value
    if (!token || !verifyToken(token)) {
      return NextResponse.redirect(new URL('/crm', req.url))
    }
  }

  // Routing par domaine
  const host = req.headers.get('host') ?? ''
  const domain = host.replace(/^www\./, '').split(':')[0]
  const service = DOMAIN_SERVICE[domain]

  if (!service) return NextResponse.next()

  // Ignorer les assets, api, _next
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/crm') ||
    pathname.startsWith('/camion') ||
    pathname.startsWith('/logos') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Déjà préfixé par le bon service
  if (pathname.startsWith(`/${service}/`)) return NextResponse.next()

  // Racine "/" → page d'accueil du service
  if (pathname === '/') {
    return NextResponse.rewrite(new URL(`/${service}/${DEFAULT_ZONE}`, req.url))
  }

  // "/paris-15e" etc. → préfixer avec le service
  return NextResponse.rewrite(new URL(`/${service}${pathname}`, req.url))
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
