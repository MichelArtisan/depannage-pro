import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { zones, getZoneBySlug, city92Colors } from '@/data/zones'
import { getTechniciansForZone } from '@/lib/getTechnicians'
import { serviceLabels, serviceEmoji, serviceDescription, serviceHeroTitle } from '@/data/config'
import { PHONE_URGENCE_DISPLAY, PHONE_SOCIETE_DISPLAY, PHONE_URGENCE, PHONE_SOCIETE } from '@/data/config'
import TechnicianCard from '@/components/TechnicianCard'
import fs from 'fs'
import path from 'path'

type Props = {
  params: Promise<{ service: string; zone: string }>
}

const validServices = ['serrurier', 'plombier', 'electricien']

export async function generateStaticParams() {
  return validServices.flatMap(service =>
    zones.map(zone => ({ service, zone: zone.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, zone: zoneSlug } = await params
  const zone = getZoneBySlug(zoneSlug)
  if (!zone || !validServices.includes(service)) return {}
  const label = serviceLabels[service]
  return {
    title: `${label} ${zone.shortName} — Intervention rapide 24h/24`,
    description: `${label} urgence à ${zone.name}. Techniciens disponibles, intervention rapide. ${serviceDescription[service]}. Appelez maintenant.`,
  }
}

function maskPhone(display: string) {
  const parts = display.split(' ')
  return { visible: parts.slice(0, 3).join(' '), hidden: '·· ··' }
}

// Vérifie si la photo camion personnalisée existe dans /public/camion/
function hasTruckPhoto(slug: string): boolean {
  try {
    const filePath = path.join(process.cwd(), 'public', 'camion', `${slug}.jpg`)
    return fs.existsSync(filePath)
  } catch { return false }
}

export default async function ServiceZonePage({ params }: Props) {
  const { service, zone: zoneSlug } = await params

  if (!validServices.includes(service)) notFound()
  const zone = getZoneBySlug(zoneSlug)
  if (!zone) notFound()

  const technicians = getTechniciansForZone(service, zone.index)
  const label = serviceLabels[service]
  const emoji = serviceEmoji[service]
  const heroTitle = serviceHeroTitle[service]

  const urgence = maskPhone(PHONE_URGENCE_DISPLAY)
  const societe = maskPhone(PHONE_SOCIETE_DISPLAY)

  const is92 = zone.department === '92'
  const gradient = is92
    ? (city92Colors[zone.slug] ?? 'from-blue-900 to-blue-700')
    : (zone.heroGradient ?? 'from-blue-900 to-blue-700')

  const truckPhoto = is92 && hasTruckPhoto(zone.slug)

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* ===== HERO ===== */}
      <section className={`relative bg-gradient-to-br ${gradient} text-white overflow-hidden`}>

        {/* Photo camion 92 (quand disponible) — opacité 45% */}
        {truckPhoto && (
          <div className="absolute inset-0">
            <Image
              src={`/camion/${zone.slug}.jpg`}
              alt={`Technicien ${label} à ${zone.shortName}`}
              fill
              className="object-cover object-center"
              style={{ opacity: 0.45 }}
              priority
              unoptimized
            />
          </div>
        )}

        {/* Badge monument (75 uniquement) */}
        {!is92 && zone.monument && (
          <div className="absolute top-0 right-0 m-3">
            <span className="bg-white/10 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/20">
              📍 {zone.monument}
            </span>
          </div>
        )}

        {/* Nom ville sur camion (92) */}
        {is92 && (
          <div className="absolute top-0 right-0 m-3">
            <span className="bg-white/10 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/20 font-bold">
              {zone.shortName}
            </span>
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-10 pb-8 gap-4">

          {/* Pastille disponibilité */}
          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Techniciens disponibles près de vous
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            {emoji} {heroTitle}<br />
            <span className="text-white/90">{zone.shortName}</span>
          </h1>

          <p className="text-white/70 text-sm max-w-sm">
            {serviceDescription[service]}
          </p>

          {/* BOUTONS TÉLÉPHONE — grands, tactiles */}
          <div className="flex flex-col w-full max-w-sm gap-3 mt-1">
            <a href={`tel:${PHONE_URGENCE}`}
              className="flex items-center gap-4 bg-red-600 active:bg-red-800 text-white font-bold py-4 px-5 rounded-2xl shadow-xl text-left">
              <span className="text-3xl">📞</span>
              <div>
                <div className="text-xs font-normal opacity-80">Urgence — 24h/24 — 7j/7</div>
                <div className="text-xl tracking-widest">
                  {urgence.visible} <span className="opacity-40">{urgence.hidden}</span>
                </div>
              </div>
            </a>
            <a href={`tel:${PHONE_SOCIETE}`}
              className="flex items-center gap-4 bg-white/15 backdrop-blur-sm active:bg-white/25 text-white font-bold py-4 px-5 rounded-2xl border border-white/20 text-left">
              <span className="text-3xl">🏢</span>
              <div>
                <div className="text-xs font-normal opacity-80">Notre société</div>
                <div className="text-xl tracking-widest">
                  {societe.visible} <span className="opacity-40">{societe.hidden}</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ===== BADGES DE CONFIANCE ===== */}
      <section className="bg-white border-b border-gray-100 py-3 px-4">
        <div className="flex overflow-x-auto gap-4 text-xs text-gray-500 whitespace-nowrap scrollbar-hide justify-center">
          {['✅ Intervention sous 30 min', '✅ Devis gratuit', '✅ Techniciens certifiés', '✅ 24h/24 — 7j/7'].map(b => (
            <span key={b} className="flex-shrink-0">{b}</span>
          ))}
        </div>
      </section>

      {/* ===== TECHNICIENS ===== */}
      <section className="flex-1 px-3 py-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-xl font-bold text-gray-900 mb-1">
            {label}s disponibles autour de {zone.shortName}
          </h2>
          <p className="text-center text-sm text-gray-400 mb-5">
            {technicians.length} techniciens dans votre secteur
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {technicians.map(tech => (
              <TechnicianCard key={tech.id} tech={tech} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOUTON FLOTTANT MOBILE ===== */}
      <div className="sticky bottom-0 z-50 px-3 py-3 bg-white/90 backdrop-blur-sm border-t border-gray-200 sm:hidden">
        <a href={`tel:${PHONE_URGENCE}`}
          className="flex items-center justify-center gap-3 bg-red-600 text-white font-bold py-4 rounded-2xl text-lg w-full shadow-lg active:bg-red-800">
          📞 Appeler maintenant — 24h/24
        </a>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="text-center py-4 text-xs text-gray-400 bg-gray-100 pb-20 sm:pb-4">
        © {new Date().getFullYear()} Dépannage Pro — {label} {zone.name}
      </footer>
    </main>
  )
}
