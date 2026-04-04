import { NextRequest, NextResponse } from 'next/server'

// Mapping domaine → service
const DOMAIN_SERVICE: Record<string, string> = {
  'les-meilleurs-serrurier.fr':    'serrurier',
  'les-meilleurs-plombier.fr':     'plombier',
  'les-meilleurs-electricien.fr':  'electricien',
}

// Zone d'accueil par défaut si on arrive sur /
const DEFAULT_ZONE = 'paris-1er'

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? ''
  const domain = host.replace(/^www\./, '').split(':')[0]
  const service = DOMAIN_SERVICE[domain]

  // Pas de domaine reconnu (dev local, autre) → on laisse passer
  if (!service) return NextResponse.next()

  const { pathname } = req.nextUrl

  // Ignorer les assets, api, _next
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/camion') ||
    pathname.startsWith('/logos') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Déjà préfixé par le bon service → pas de boucle
  if (pathname.startsWith(`/${service}/`)) return NextResponse.next()

  // Racine "/" → page d'accueil du service (zone par défaut)
  if (pathname === '/') {
    return NextResponse.rewrite(
      new URL(`/${service}/${DEFAULT_ZONE}`, req.url)
    )
  }

  // "/paris-15e", "/levallois-perret", etc. → préfixer avec le service
  return NextResponse.rewrite(
    new URL(`/${service}${pathname}`, req.url)
  )
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
