import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { zones, getZoneBySlug, city92Colors } from '@/data/zones'
import { getTechniciansForZone } from '@/lib/getTechnicians'
import { serviceLabels, serviceEmoji, serviceDescription, serviceHeroTitle } from '@/data/config'
import { PHONE_URGENCE_DISPLAY, PHONE_SOCIETE_DISPLAY, PHONE_URGENCE, PHONE_SOCIETE } from '@/data/config'
import TechnicianCard from '@/components/TechnicianCard'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import MapSection from '@/components/MapSection'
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

// ── Données services détaillés ──────────────────────────────────────────────

type ServiceCard = {
  icon: string
  title: string
  description: string
}

const serviceCards: Record<string, ServiceCard[]> = {
  serrurier: [
    { icon: '🚪', title: 'Ouverture porte claquée',   description: 'Intervention sans dégât, ouverture en douceur quelle que soit la serrure.' },
    { icon: '🔒', title: 'Remplacement de serrure',   description: 'Pose de cylindre ou de serrure complète, toutes marques.' },
    { icon: '🛡️', title: 'Blindage de porte',         description: 'Renforcement anti-effraction avec bloc-porte blindé certifié.' },
    { icon: '🔑', title: 'Serrure multipoints',        description: 'Installation ou remplacement de serrure 3 et 5 points haute sécurité.' },
    { icon: '📲', title: 'Digicode / badge',           description: "Contrôle d'accès numérique, interphone connecté, clavier à code." },
    { icon: '🗄️', title: 'Coffre-fort',               description: 'Ouverture, installation et changement de combinaison de coffre-fort.' },
  ],
  plombier: [
    { icon: '💧', title: "Fuite d'eau urgente",        description: 'Détection et réparation de fuite visible ou cachée, coupure immédiate.' },
    { icon: '🚽', title: 'Débouchage WC / évier',      description: 'Débouchage mécanisé ou haute pression, évier, baignoire et canalisation.' },
    { icon: '🔥', title: 'Chauffe-eau / ballon',       description: 'Dépannage, remplacement et installation de chauffe-eau électrique ou gaz.' },
    { icon: '🪛', title: 'Robinetterie',               description: 'Remplacement de robinet, mitigeur, joint et pommeau de douche.' },
    { icon: '🌊', title: 'Dégât des eaux',             description: "Intervention d'urgence et établissement du rapport pour votre assurance." },
    { icon: '♨️',  title: 'Chauffage',                 description: 'Entretien, dépannage et remplacement de chaudière et radiateurs.' },
  ],
  electricien: [
    { icon: '⚡', title: 'Panne électrique',           description: 'Diagnostic et remise en service rapide en cas de coupure générale ou partielle.' },
    { icon: '🔌', title: 'Tableau / disjoncteur',      description: 'Remplacement de disjoncteur, mise à niveau du tableau électrique.' },
    { icon: '📋', title: 'Mise aux normes NFC 15-100', description: 'Mise en conformité de votre installation selon la norme en vigueur.' },
    { icon: '💡', title: 'Prise / luminaire',          description: "Installation ou remplacement de prises, interrupteurs et points d'éclairage." },
    { icon: '🏠', title: 'Domotique',                  description: 'Automatisation, volets roulants connectés, thermostat intelligent.' },
    { icon: '🚗', title: 'Borne de recharge',          description: 'Installation de wallbox pour véhicule électrique, conforme IRVE.' },
  ],
}

// ── Garanties ───────────────────────────────────────────────────────────────

const guarantees = [
  { icon: '⏱️', title: 'Intervention sous 30 min', description: 'Nos techniciens interviennent en moins de 30 minutes sur Paris et le 92.' },
  { icon: '📄', title: 'Devis gratuit',             description: 'Estimation chiffrée communiquée avant toute intervention, sans engagement.' },
  { icon: '✅', title: 'Certifié et assuré',        description: 'Tous nos techniciens sont qualifiés, assurés en responsabilité civile.' },
  { icon: '🔒', title: 'Paiement sécurisé',        description: "CB, espèces ou virement. Facture détaillée remise à l'issue de chaque intervention." },
]

// ────────────────────────────────────────────────────────────────────────────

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

  const cards = serviceCards[service] ?? []

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* ===== HERO PLEIN ÉCRAN ===== */}
      <section className="relative h-screen min-h-[600px] flex flex-col text-white overflow-hidden">

        {/* Photo de fond plein écran */}
        {truckPhoto ? (
          <Image
            src={`/camion/${zone.slug}.jpg`}
            alt={`${label} à ${zone.shortName}`}
            fill
            className="object-cover object-top"
            priority
            unoptimized
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
        )}

        {/* Overlay sombre pour lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Contenu centré verticalement */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-5 gap-5">

          {/* Pastille disponibilité */}
          <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Techniciens disponibles près de vous
          </div>

          {/* Titre principal — très grand */}
          <div className="space-y-2">
            <p className="text-white/80 text-lg sm:text-xl font-medium uppercase tracking-widest">
              {zone.shortName}
            </p>
            <h1 className="text-5xl sm:text-7xl font-black uppercase leading-none drop-shadow-2xl">
              {heroTitle}
            </h1>
            <p className="text-white/70 text-base sm:text-lg max-w-md mx-auto pt-1">
              {serviceDescription[service]}
            </p>
          </div>

          {/* BOUTONS TÉLÉPHONE */}
          <div className="flex flex-col w-full max-w-sm gap-3 mt-2">
            <a href={`tel:${PHONE_URGENCE}`}
              className="flex items-center gap-4 bg-red-600 active:bg-red-800 text-white font-bold py-4 px-5 rounded-2xl shadow-2xl text-left">
              <span className="text-3xl">📞</span>
              <div>
                <div className="text-xs font-normal opacity-80">Urgence — 24h/24 — 7j/7</div>
                <div className="text-xl tracking-widest">
                  {urgence.visible} <span className="opacity-40">{urgence.hidden}</span>
                </div>
              </div>
            </a>
            <a href={`tel:${PHONE_SOCIETE}`}
              className="flex items-center gap-4 bg-white/15 backdrop-blur-sm active:bg-white/25 text-white font-bold py-4 px-5 rounded-2xl border border-white/30 text-left">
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

        {/* Flèche scroll vers le bas */}
        <div className="relative z-10 flex justify-center pb-6 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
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

      {/* ===== 1. SERVICES DÉTAILLÉS ===== */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
            Nos prestations {label.toLowerCase()} à {zone.shortName}
          </h2>
          <p className="text-sm text-gray-500 text-center mb-7">
            Intervention rapide, devis gratuit sur place
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card) => (
              <div
                key={card.title}
                className="flex gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors"
              >
                <span className="text-3xl flex-shrink-0 mt-0.5" aria-hidden="true">
                  {card.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{card.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
          {/* CTA sous la grille */}
          <div className="mt-7 text-center">
            <a
              href={`tel:${PHONE_URGENCE}`}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-7 py-4 rounded-2xl shadow-md transition-colors"
            >
              📞 Appeler pour un devis gratuit
            </a>
          </div>
        </div>
      </section>

      {/* ===== 2. AVIS CLIENTS ===== */}
      <Reviews service={service} zoneName={zone.shortName} />

      {/* ===== 3. CARTE ===== */}
      <MapSection zoneSlug={zone.slug} zoneName={zone.name} />

      {/* ===== 4. TECHNICIENS ===== */}
      <section className="flex-1 px-3 py-6 bg-white">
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

      {/* ===== 5. FAQ ===== */}
      <FAQ />

      {/* ===== 6. GARANTIES ===== */}
      <section className="py-10 bg-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-1">
            Nos engagements
          </h2>
          <p className="text-sm text-blue-200 text-center mb-8">
            La qualité de service que vous méritez
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {guarantees.map((g) => (
              <div
                key={g.title}
                className="flex flex-col items-center text-center gap-3 bg-white/10 rounded-2xl p-5 border border-white/20"
              >
                <span className="text-4xl" aria-hidden="true">{g.icon}</span>
                <h3 className="font-bold text-sm leading-snug">{g.title}</h3>
                <p className="text-xs text-blue-100 leading-relaxed">{g.description}</p>
              </div>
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
