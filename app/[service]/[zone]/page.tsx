import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { zones, getZoneBySlug, city92Colors } from '@/data/zones'
import { getTechniciansForZone } from '@/lib/getTechnicians'
import { serviceLabels, serviceEmoji, serviceDescription, serviceHeroTitle } from '@/data/config'
import { PHONE_URGENCE_DISPLAY, PHONE_SOCIETE_DISPLAY, PHONE_URGENCE, PHONE_SOCIETE } from '@/data/config'
import TechnicianSection from '@/components/TechnicianSection'
import PrestationCard from '@/components/PrestationCard'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import IntroAnimation from '@/components/IntroAnimation'
import { getCommune, getSatelliteUrl } from '@/lib/getCommune'
import fs from 'fs'
import path from 'path'

type Props = { params: Promise<{ service: string; zone: string }> }

const validServices = ['serrurier', 'plombier', 'electricien']

// Seules les pages connues sont pré-générées au build
// Toutes les autres villes françaises sont générées à la demande (ISR)
export const dynamicParams = true
export const revalidate = 86400 // revalidation toutes les 24h

export async function generateStaticParams() {
  return validServices.flatMap(service => zones.map(zone => ({ service, zone: zone.slug })))
}

// Résout une zone connue ou n'importe quelle commune française
async function resolveZone(slug: string) {
  const known = getZoneBySlug(slug)
  if (known) return {
    nom: known.name,
    shortName: known.shortName,
    slug: known.slug,
    lat: known.lat ?? 48.8566,
    lng: known.lng ?? 2.3522,
    department: known.department ?? '75',
    heroGradient: known.heroGradient ?? 'from-blue-900 to-blue-700',
    zoneIndex: known.index,
    codePostal: '',
    isKnown: true,
  }
  // Commune inconnue → on cherche via l'API gouvernementale
  const commune = await getCommune(slug)
  if (!commune) return null
  return { ...commune, isKnown: false }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, zone: zoneSlug } = await params
  if (!validServices.includes(service)) return {}
  const zone = await resolveZone(zoneSlug)
  if (!zone) return {}
  const label = serviceLabels[service]
  return {
    title: `${label} ${zone.shortName} — Intervention rapide 24h/24`,
    description: `${label} urgence à ${zone.nom}. Techniciens disponibles, intervention en moins de 30 minutes. ${serviceDescription[service]}. Appelez maintenant.`,
  }
}

function maskPhone(display: string) {
  const parts = display.split(' ')
  return { visible: parts.slice(0, 3).join(' '), hidden: '·· ··' }
}

function hasTruckPhoto(slug: string): boolean {
  try { return fs.existsSync(path.join(process.cwd(), 'public', 'camion', `${slug}.jpg`)) }
  catch { return false }
}

type ServiceCard = { icon: string; title: string; description: string; color: string; details: string[] }

const serviceCards: Record<string, ServiceCard[]> = {
  serrurier: [
    { icon: '🚪', title: 'Porte claquée',        description: "Ouverture en douceur par nos maîtres serruriers — expertise sans dégâts garantie.",                                                      color: 'from-blue-500 to-indigo-600',   details: ["Intervention en moins de 30 minutes, 24h/24 et 7j/7","Ouverture non destructive dans 95% des cas — aucun dégât","Technicien diplômé, assurance RC Pro incluse","Devis transparent sur place avant toute intervention","Toutes marques et tous types de serrures","Si ouverture impossible sans dommages : remplacement immédiat"] },
    { icon: '🔒', title: 'Remplacement serrure',  description: "Nous remplaçons toutes sortes de serrures, toutes marques, dans un temps record.",                                                         color: 'from-violet-500 to-purple-600', details: ["Cylindres européens, américains, à gorges ou à disques","Marques : Fichet, Vachette, JPM, Abus, Bricard, Picard et plus","Remplacement complet en moins d'une heure sur place","Fourniture et pose incluses, facture détaillée","Garantie pièce et main d'œuvre","Conseil personnalisé selon votre niveau de sécurité souhaité"] },
    { icon: '🛡️', title: 'Blindage de porte',    description: "Renforcement anti-effraction — mettez-vous en sécurité grâce à nos maîtres serruriers-métalliers.",                                       color: 'from-slate-600 to-slate-800',   details: ["Bloc-porte blindé certifié A2P BP1, BP2 ou BP3","Résistance aux tentatives d'effraction : 5 à 20 minutes selon niveau","Pose par nos maîtres serruriers-métalliers qualifiés","Compatible avec toutes les serrures multipoints","Améliore aussi l'isolation phonique et thermique","Finitions personnalisables : couleur, poignée, aspect"] },
    { icon: '🔑', title: 'Serrure multipoints',   description: "Fichet ? Vachette ? JPM ? Abus ? Bricard ? Pollux ? Picard ? Muel ? Peu importe — des années d'expérience nous garantissent une ouverture professionnelle.",  color: 'from-emerald-500 to-teal-600', details: ["Ouverture et remplacement 3, 5 ou 7 points, basse/haute sécurité","Marques traitées : Fichet, Vachette, JPM, Bricard, Pollux, Picard, Muel…","Techniciens formés et agréés par les fabricants","Remplacement à l'identique ou upgrade sécurité disponible","Aucune dégradation — ouverture professionnelle garantie","Devis gratuit sur place avant toute opération"] },
    { icon: '📲', title: 'Digicode / badge',       description: "Serrure et poignée connectée, contrôle d'accès numérique, interphone et clavier à code.",                                                color: 'from-cyan-500 to-blue-500',    details: ["Installation serrure connectée, clavier à code, badge RFID","Compatible smartphone (Bluetooth, Wi-Fi, Z-Wave)","Gestion multi-utilisateurs : codes temporaires, accès à distance","Interphone vidéo et contrôle d'accès immeuble","Marques : Yale, Nuki, Somfy, Digicode, Codinox et plus","Programmation et mise en service incluses"] },
    { icon: '🗄️', title: 'Coffre-fort',           description: "Ouverture avec le plus grand soin par nos serruriers spécialisés — installation coffres électroniques, à clé, digitaux ou biométriques.", color: 'from-amber-500 to-orange-600', details: ["Ouverture coffre-fort sans dégradation par serruriers spécialisés","Codes oubliés, panne électronique, blocage mécanique : on gère","Installation coffre neuf : électronique, à clé, digital ou biométrique","Fixation murale ou sol incluse, discrétion garantie","Marques : Fichet, Hartmann, Burg-Wächter, Phoenix, Format…","Changement de combinaison et entretien également disponibles"] },
  ],
  plombier: [
    { icon: '💧', title: "Fuite d'eau urgente",  description: 'Détection et réparation de fuite visible ou cachée.',        color: 'from-blue-500 to-cyan-600',    details: ["Localisation précise par détection acoustique ou thermique","Réparation fuite visible ou cachée sous dalle, encastrée","Coupure d'eau d'urgence et sécurisation immédiate","Rapport écrit pour votre assurance si nécessaire","Intervention 24h/24, 7j/7 — délai sous 30 minutes","Devis sur place, aucune surfacturation de nuit"] },
    { icon: '🚽', title: 'Débouchage WC/évier',  description: 'Débouchage mécanisé ou haute pression, toutes canalisations.',color: 'from-teal-500 to-emerald-600', details: ["Débouchage furet, sonde électrique ou hydrocureur haute pression","WC, lavabo, évier, douche, baignoire, colonne d'immeuble","Caméra d'inspection disponible pour diagnostic précis","Traitement des racines et dépôts calcaires","Intervention propre, sans démontage sauf nécessité","Garantie résultat ou retour gratuit sous 48h"] },
    { icon: '🔥', title: 'Chauffe-eau / ballon', description: 'Dépannage, remplacement, installation électrique ou gaz.',   color: 'from-orange-500 to-red-500',   details: ["Dépannage ballon électrique, thermodynamique ou gaz","Remplacement résistance, thermostat, anode, groupe de sécurité","Pose chauffe-eau neuf : toutes marques, toutes capacités","Chauffe-eau instantané ou à accumulation selon votre usage","Mise en service et vérification complète incluses","Aide aux démarches fabricant si appareil sous garantie"] },
    { icon: '🪛', title: 'Robinetterie',          description: 'Remplacement robinet, mitigeur, joint, pommeau de douche.', color: 'from-indigo-500 to-violet-600', details: ["Remplacement robinet, mitigeur, mélangeur, thermostatique","Joint, cartouche, clapet, pommeau de douche, flexible","Toutes marques : Grohe, Hansgrohe, Jacob Delafon, Ideal Standard…","Réparation fuite au niveau robinetterie sans casse carrelage","Pose robinetterie neuve fournie ou fournie par client","Diagnostic pression et qualité d'eau offert"] },
    { icon: '🌊', title: 'Dégât des eaux',        description: "Intervention urgente + rapport pour votre assurance.",      color: 'from-sky-500 to-blue-600',    details: ["Intervention d'urgence pour stopper la source immédiatement","Mise hors d'eau et sécurisation des zones touchées","Constat détaillé avec photos pour votre déclaration assurance","Coordination avec votre assureur si besoin","Nettoyage et séchage préliminaire inclus","Remise en état disponible : peinture, carrelage, plomberie"] },
    { icon: '♨️', title: 'Chauffage',            description: 'Entretien, dépannage, remplacement chaudière et radiateurs.',color: 'from-rose-500 to-pink-600',    details: ["Dépannage chaudière gaz, fioul ou électrique — toutes marques","Entretien annuel obligatoire avec certificat","Remplacement radiateur, vanne thermostatique, circulateur","Désembouage du circuit de chauffage si nécessaire","Installation chaudière à condensation ou pompe à chaleur","Vérification gaz, combustion et sécurité incluse"] },
  ],
  electricien: [
    { icon: '⚡', title: 'Panne électrique',      description: 'Diagnostic et remise en service rapide, coupure totale/partielle.',color: 'from-yellow-500 to-amber-600', details: ["Diagnostic complet de l'installation en cas de panne","Remise en service coupure totale ou partielle","Recherche de court-circuit, surcharge, fil coupé","Intervention 24h/24, 7j/7 — sous 30 minutes","Vérification tableau, disjoncteurs et prises","Rapport d'intervention et conseils de prévention"] },
    { icon: '🔌', title: 'Tableau / disjoncteur', description: 'Remplacement disjoncteur, mise à niveau tableau.',           color: 'from-blue-600 to-indigo-700',  details: ["Remplacement disjoncteur différentiel ou divisionnaire","Mise à niveau tableau électrique aux normes NFC 15-100","Ajout de circuits, protection parafoudre","Installation tableau neuf avec câblage complet","Étiquetage et documentation inclus","Consuel possible pour logements neufs ou rénovés"] },
    { icon: '📋', title: 'Normes NFC 15-100',     description: 'Mise en conformité de votre installation électrique.',      color: 'from-slate-600 to-gray-700',   details: ["Audit complet de votre installation électrique","Liste des non-conformités avec priorités de mise en sécurité","Devis de mise en conformité NFC 15-100","Travaux de remise aux normes : tableau, liaisons, prises","Rapport CONSUEL disponible si vente ou rénovation","Indispensable pour assurance habitation et vente immobilière"] },
    { icon: '💡', title: 'Prise / luminaire',     description: "Installation ou remplacement prises, interrupteurs, spots.", color: 'from-amber-400 to-orange-500', details: ["Pose prise de courant, USB, RJ45, TV, HDMI","Remplacement interrupteur, va-et-vient, variateur","Installation spots encastrés, suspensions, appliques","Câblage apparent ou encastré selon vos contraintes","Toutes marques : Legrand, Schneider, Hager, BTicino…","Conseil sur l'éclairage LED et économies d'énergie"] },
    { icon: '🏠', title: 'Domotique',             description: 'Volets connectés, thermostat intelligent, automatisation.', color: 'from-emerald-500 to-green-600', details: ["Installation volets roulants motorisés et connectés","Thermostat intelligent : Nest, Netatmo, Somfy, Philips Hue","Automatisation éclairage, prises, alarme","Compatibilité Google Home, Alexa, Apple HomeKit","Programmation et configuration incluses","Formation à l'utilisation de votre nouvelle installation"] },
    { icon: '🚗', title: 'Borne de recharge',     description: 'Installation wallbox véhicule électrique, conforme IRVE.', color: 'from-cyan-500 to-teal-600',    details: ["Installation wallbox 7kW, 11kW ou 22kW selon compteur","Conforme IRVE — technicien certifié obligatoire","Compatible toutes marques : Tesla, Renault, Peugeot, BMW…","Pose en garage, parking privé ou copropriété","Démarches ENEDIS et Consuel prises en charge","Éligible crédit d'impôt et aides ADVENIR"] },
  ],
}

const serviceBgIcons: Record<string, string[]> = {
  serrurier:   ['🚪','🔒','🛡️','🔑','🗄️','🔐','🗝️','🔓','🚪','🔒','🛡️','🔑','🗄️','🔐','🗝️','🔓','🔑','🚪','🗄️','🛡️'],
  plombier:    ['💧','🚽','🔧','🪛','🌊','♨️','🚰','🪠','🛁','💧','🔧','🌊','🚽','♨️','🪛','💧','🛁','🚰','🔧','🌊'],
  electricien: ['⚡','🔌','💡','📋','🏠','🔋','⚙️','🔌','💡','⚡','📋','⚙️','🔌','⚡','💡','🏠','🔋','⚙️','🔌','💡'],
}

const serviceAccentColor: Record<string, string> = {
  serrurier:   'from-blue-600 to-indigo-700',
  plombier:    'from-cyan-600 to-blue-700',
  electricien: 'from-amber-500 to-orange-600',
}

const guarantees = [
  { icon: '⚡', title: 'Sous 30 min',      description: 'Intervention en moins de 30 minutes garantie',   color: 'bg-yellow-400 text-yellow-900' },
  { icon: '💬', title: 'Devis gratuit',    description: 'Estimation sur place sans engagement',            color: 'bg-green-400 text-green-900' },
  { icon: '🏅', title: 'Certifié & assuré',description: 'Techniciens qualifiés, RC professionnelle',      color: 'bg-blue-400 text-blue-900' },
  { icon: '💳', title: 'Paiement sécurisé',description: 'CB, espèces ou virement, facture détaillée',     color: 'bg-purple-400 text-purple-900' },
]

export default async function ServiceZonePage({ params }: Props) {
  const { service, zone: zoneSlug } = await params

  if (!validServices.includes(service)) notFound()

  const zone = await resolveZone(zoneSlug)
  if (!zone) notFound()

  const technicians = getTechniciansForZone(service, zone.zoneIndex)
  const label = serviceLabels[service]
  const emoji = serviceEmoji[service]
  const heroTitle = serviceHeroTitle[service]
  const urgence = maskPhone(PHONE_URGENCE_DISPLAY)
  const societe = maskPhone(PHONE_SOCIETE_DISPLAY)

  const is92 = zone.department === '92'
  const gradient = is92 ? (city92Colors[zone.slug] ?? 'from-blue-900 to-blue-700') : (zone.heroGradient ?? 'from-blue-900 to-blue-700')

  // Photo : d'abord camion local, sinon satellite Mapbox, sinon gradient
  const truckPhoto = hasTruckPhoto(zone.slug)
  const satelliteUrl = !truckPhoto ? getSatelliteUrl(zone.lat, zone.lng) : null

  const cards = serviceCards[service] ?? []
  const bgIcons = serviceBgIcons[service] ?? []
  const accent = serviceAccentColor[service] ?? 'from-blue-600 to-indigo-700'

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <IntroAnimation service={service} />

      {/* ═══════════════════ BARRE SOCIÉTÉ FIXE EN HAUT ═══════════════════ */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-sm border-b border-white/10 px-4 py-2 flex items-center justify-between">
        <span className="text-white/50 text-xs uppercase tracking-widest hidden sm:block">Notre société</span>
        <a href={`tel:${PHONE_SOCIETE}`}
          className="flex items-center gap-2 text-white font-bold text-sm hover:text-gray-300 transition-colors mx-auto sm:mx-0">
          <span>🏢</span>
          <span>{societe.visible} <span className="text-white/40">{societe.hidden}</span></span>
        </a>
      </div>

      {/* ═══════════════════ HERO PLEIN ÉCRAN ═══════════════════ */}
      <section className="relative h-screen min-h-[600px] flex flex-col text-white overflow-hidden">
        {truckPhoto ? (
          <Image src={`/camion/${zone.slug}.jpg`} alt={`${label} à ${zone.shortName}`}
            fill className="object-cover object-top" priority unoptimized />
        ) : satelliteUrl ? (
          <Image src={satelliteUrl} alt={`Vue aérienne de ${zone.shortName}`}
            fill className="object-cover object-center" priority unoptimized />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />

        <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-5 gap-5">
          <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Techniciens disponibles près de vous
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-white/40" />
              <p className="text-white/70 text-xs font-bold uppercase tracking-[0.3em]">Artisans locaux depuis 3 générations</p>
              <span className="h-px w-8 bg-white/40" />
            </div>
            <h1 className="text-4xl sm:text-6xl font-black uppercase leading-tight drop-shadow-2xl tracking-tight text-white">{heroTitle}</h1>
            <h2 className="text-xl sm:text-2xl font-bold uppercase leading-none drop-shadow-xl tracking-widest text-white/70">
              {zone.shortName}
            </h2>
            <p className="text-white/60 text-xs sm:text-sm max-w-xs mx-auto pt-1 leading-relaxed">
              Nous vous faisons intervenir les meilleurs techniciens de <span className="text-white font-bold">{zone.shortName}</span> — ou des alentours si non disponible.
            </p>
          </div>

          <div className="flex flex-col w-full max-w-sm gap-3 mt-1">
            <a href={`tel:${PHONE_URGENCE}`}
              className="btn-gyrophare flex items-center gap-4 text-white font-bold py-4 px-5 rounded-2xl text-left">
              <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
              <div className="flex-1">
                <div className="text-xs font-normal opacity-90 uppercase tracking-widest">🔴 Urgence — 24h/24 — 7j/7</div>
                <div className="text-xl tracking-widest font-black">{urgence.visible} <span className="opacity-40">{urgence.hidden}</span></div>
              </div>
              <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
            </a>
          </div>
        </div>

        <div className="relative z-10 flex justify-center pb-6 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════ TECHNICIENS — JUSTE SOUS LE HERO ═══════════════════ */}
      <TechnicianSection
        technicians={technicians}
        label={label}
        service={service}
        zoneName={zone.shortName}
        zoneSlug={zone.slug}
        emoji={emoji}
        accent={accent}
        phoneUrgence={PHONE_URGENCE}
      />

      {/* ═══════════════════ BANDE DE CONFIANCE ANIMÉE ═══════════════════ */}
      <div className="bg-gray-900 text-white py-3 overflow-hidden">
        <div className="flex gap-10 whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {['⚡ Intervention sous 30 min', '✅ Devis 100% gratuit', '🏅 Techniciens certifiés', '📞 Disponible 24h/24 — 7j/7', '🔒 Assurance RC Pro', '⭐ 4,9/5 — +2 400 avis',
            '⚡ Intervention sous 30 min', '✅ Devis 100% gratuit', '🏅 Techniciens certifiés', '📞 Disponible 24h/24 — 7j/7', '🔒 Assurance RC Pro', '⭐ 4,9/5 — +2 400 avis'].map((t, i) => (
            <span key={i} className="text-sm font-medium flex-shrink-0">{t}</span>
          ))}
        </div>
      </div>

      {/* ═══════════════════ SERVICES DÉTAILLÉS ═══════════════════ */}
      <section className="py-16 bg-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-3xl`} />
          <div className={`absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-3xl`} />
          {[
            { i:0,  top:'4%',  left:'2%',  size:'2.8rem', anim:'a', dur:'7s',  delay:'0s'   },
            { i:1,  top:'8%',  left:'82%', size:'2rem',   anim:'b', dur:'9s',  delay:'1.2s' },
            { i:2,  top:'18%', left:'12%', size:'3.2rem', anim:'c', dur:'11s', delay:'0.5s' },
            { i:3,  top:'22%', left:'70%', size:'2.2rem', anim:'a', dur:'8s',  delay:'3s'   },
            { i:4,  top:'35%', left:'88%', size:'2.6rem', anim:'b', dur:'10s', delay:'1.8s' },
            { i:5,  top:'38%', left:'5%',  size:'2rem',   anim:'c', dur:'6.5s',delay:'2.2s' },
            { i:6,  top:'50%', left:'60%', size:'3rem',   anim:'a', dur:'9.5s',delay:'0.8s' },
            { i:7,  top:'55%', left:'22%', size:'2.4rem', anim:'b', dur:'7.5s',delay:'4s'   },
            { i:8,  top:'65%', left:'78%', size:'2rem',   anim:'c', dur:'8.5s',delay:'1s'   },
            { i:9,  top:'68%', left:'8%',  size:'3rem',   anim:'a', dur:'11s', delay:'2.5s' },
            { i:10, top:'78%', left:'50%', size:'2.2rem', anim:'b', dur:'7s',  delay:'0.3s' },
            { i:11, top:'82%', left:'35%', size:'2.8rem', anim:'c', dur:'9s',  delay:'3.5s' },
            { i:12, top:'88%', left:'90%', size:'2rem',   anim:'a', dur:'10s', delay:'1.5s' },
            { i:13, top:'92%', left:'18%', size:'2.4rem', anim:'b', dur:'8s',  delay:'2.8s' },
            { i:14, top:'12%', left:'45%', size:'1.8rem', anim:'c', dur:'12s', delay:'0.7s' },
            { i:15, top:'42%', left:'40%', size:'1.6rem', anim:'a', dur:'8.5s',delay:'5s'   },
            { i:16, top:'72%', left:'65%', size:'2rem',   anim:'b', dur:'9s',  delay:'1.1s' },
            { i:17, top:'28%', left:'55%', size:'2.6rem', anim:'c', dur:'7.5s',delay:'3.8s' },
            { i:18, top:'58%', left:'95%', size:'2rem',   anim:'a', dur:'10.5s',delay:'2s'  },
            { i:19, top:'95%', left:'72%', size:'2.4rem', anim:'b', dur:'6.5s',delay:'4.5s' },
          ].map(({ i, top, left, size, anim, dur, delay }) => (
            <span
              key={i}
              className={`float-bg-${anim} absolute select-none`}
              style={{ top, left, fontSize: size, opacity: 0.18, ['--dur' as string]: dur, ['--delay' as string]: delay }}
            >
              {bgIcons[i % bgIcons.length]}
            </span>
          ))}
        </div>

        <div className="max-w-5xl mx-auto px-4 relative z-10">

          {/* En-tête */}
          <div className="text-center mb-12">
            <span className={`inline-block text-xs font-bold uppercase tracking-[0.3em] bg-gradient-to-r ${accent} bg-clip-text text-transparent mb-4`}>
              Nos prestations
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              {label} à {zone.shortName} —{' '}
              <span className={`bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>ce qu&apos;on fait</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {['✅ Devis 100% gratuit', '⚡ Sous 30 min', '🏅 Certifiés & assurés', '🔒 Sans mauvaise surprise'].map(b => (
                <span key={b} className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Grille des prestations */}
          {(() => {
            const iconAnims = ['anim-bounce', 'anim-spin', 'anim-shake', 'anim-pulse-scale', 'anim-drip', 'anim-flash', 'anim-swing', 'anim-tada']
            const badges = ['✅ Devis gratuit', '⚡ Sous 30 min', '🏅 Certifié', '🔒 Sans engagement', '📞 24h/24', '⭐ 4,9/5']
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cards.map((card, i) => (
                  <PrestationCard
                    key={card.title}
                    icon={card.icon}
                    title={card.title}
                    description={card.description}
                    color={card.color}
                    details={card.details}
                    badge={badges[i % badges.length]}
                    animClass={iconAnims[i % iconAnims.length]}
                  />
                ))}
              </div>
            )
          })()}

          {/* Stat bar */}
          <div className="mt-10 grid grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            <div className="bg-gray-900 px-2 py-6 text-center">
              <p className="text-2xl sm:text-3xl font-black text-yellow-400">4,9★</p>
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1 uppercase tracking-widest">Note moyenne</p>
            </div>
            <div className="bg-gray-900 px-2 py-6 text-center">
              <p className="text-2xl sm:text-3xl font-black text-emerald-400">+2 400</p>
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1 uppercase tracking-widest">Interventions</p>
            </div>
            <div className="bg-gray-900 px-2 py-6 text-center">
              <p className="text-2xl sm:text-3xl font-black text-blue-400">30 min</p>
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1 uppercase tracking-widest">Délai moyen</p>
            </div>
          </div>

        </div>
      </section>

      {/* ── BOUTON 3 : neon border centré ── */}
      <div className="bg-gray-950 py-6 flex justify-center px-4">
        <a href={`tel:${PHONE_URGENCE}`}
          className="btn-neon flex items-center gap-4 px-10 py-4 rounded-full text-base">
          <span className="phone-ring">📞</span>
          <span>Appeler maintenant — Devis gratuit</span>
          <span className="text-xs opacity-60 font-normal">{urgence.visible} {urgence.hidden}</span>
        </a>
      </div>

      {/* ═══════════════════ GARANTIES ═══════════════════ */}
      <section className="py-14 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-white/[0.02] blur-3xl rounded-full" />
          {(['⚡','💬','🏅','💳','✅','⭐','🔒','🛡️','📞','🤝','🏆','⭐','⚡','💬','🏅','💳','✅','⭐','🔒','🛡️'] as const).map((icon, i) => {
            const positions = [
              { top:'5%',  left:'3%'  }, { top:'10%', left:'88%' }, { top:'20%', left:'15%' },
              { top:'25%', left:'72%' }, { top:'38%', left:'92%' }, { top:'42%', left:'6%'  },
              { top:'55%', left:'55%' }, { top:'58%', left:'28%' }, { top:'68%', left:'80%' },
              { top:'72%', left:'10%' }, { top:'80%', left:'45%' }, { top:'85%', left:'33%' },
              { top:'90%', left:'88%' }, { top:'93%', left:'20%' }, { top:'14%', left:'48%' },
              { top:'46%', left:'38%' }, { top:'75%', left:'62%' }, { top:'30%', left:'60%' },
              { top:'62%', left:'97%' }, { top:'97%', left:'70%' },
            ]
            const anims = ['a','b','c','b','a','c','a','b','c','a','b','c','a','b','c','a','b','c','a','b']
            const durs  = ['7s','9s','11s','8s','10s','6.5s','9.5s','7.5s','8.5s','11s','7s','9s','10s','8s','12s','8.5s','9s','7.5s','10.5s','6.5s']
            const delays= ['0s','1.2s','0.5s','3s','1.8s','2.2s','0.8s','4s','1s','2.5s','0.3s','3.5s','1.5s','2.8s','0.7s','5s','1.1s','3.8s','2s','4.5s']
            const sizes = ['2.6rem','1.8rem','3rem','2.2rem','2.8rem','2rem','3.2rem','2.4rem','2rem','3rem','2.2rem','2.8rem','2rem','2.4rem','1.8rem','2.6rem','2rem','2.8rem','2rem','2.4rem']
            const { top, left } = positions[i]
            return (
              <span
                key={i}
                className={`float-bg-${anims[i]} absolute select-none`}
                style={{ top, left, fontSize: sizes[i], opacity: 0.09, ['--dur' as string]: durs[i], ['--delay' as string]: delays[i] }}
              >
                {icon}
              </span>
            )
          })}
        </div>
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 mb-2">Pourquoi nous choisir</p>
            <h2 className="text-3xl font-black text-white">Nos <span className="text-yellow-400">engagements</span></h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {guarantees.map((g, i) => {
              const anims = ['anim-flash', 'anim-bounce', 'anim-pulse-scale', 'anim-swing']
              return (
                <div key={g.title}
                  className="group relative flex flex-col items-center text-center gap-4 rounded-2xl p-6 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/25 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                  {/* Halo coloré au hover */}
                  <div className={`absolute inset-0 ${g.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl`} />
                  {/* Icône */}
                  <div className={`relative w-16 h-16 rounded-2xl ${g.color} flex items-center justify-center text-3xl shadow-lg`}>
                    <span className={anims[i % anims.length]}>{g.icon}</span>
                  </div>
                  <div className="relative">
                    <h3 className="font-black text-base leading-tight mb-1">{g.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{g.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── BOUTON 4 : pill flottant sur fond clair ── */}
      <div className="bg-gray-100 py-6 flex flex-col items-center gap-2 px-4">
        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Technicien disponible maintenant</p>
        <a href={`tel:${PHONE_URGENCE}`}
          className="btn-float flex items-center gap-4 px-8 py-4 rounded-2xl text-base">
          <span className="phone-ring text-xl">📞</span>
          <div className="text-left">
            <p className="text-xs text-gray-400 font-normal">Intervention sous 30 min</p>
            <p className="font-black text-gray-900">{urgence.visible} <span className="text-gray-300">{urgence.hidden}</span></p>
          </div>
          <span className="ml-2 bg-green-500 text-white text-xs font-black px-3 py-1 rounded-full">Gratuit</span>
        </a>
      </div>

      {/* ═══════════════════ AVIS CLIENTS ═══════════════════ */}
      <Reviews service={service} zoneName={zone.shortName} techNames={technicians.map(t => t.name)} />

{/* ═══════════════════ FAQ ═══════════════════ */}
      <FAQ service={service} />

      {/* ═══════════════════ MARQUES PARTENAIRES (serrurier uniquement) ═══════════════════ */}
      {service === 'serrurier' && (
        <section className="py-8 bg-white border-t border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4">
            <p className="text-center text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-6">Marques agréées &amp; certifiées</p>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-6 gap-y-5 items-center justify-items-center">

              {/* RONIS */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-6 h-6 rounded-full border-2 border-gray-700 flex items-center justify-center mb-0.5">
                  <span className="text-gray-700 font-black text-[9px]">R</span>
                </div>
                <span className="text-sm font-bold text-gray-700 tracking-[0.2em]">RONIS</span>
              </div>

              {/* BRICARD */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="flex items-center gap-1 mb-0.5">
                  <div className="w-6 h-5 border border-[#1a3a6b] rounded-sm flex items-center justify-center">
                    <span className="text-[8px] text-[#1a3a6b]">🏰</span>
                  </div>
                  <span className="text-sm font-black text-[#1a3a6b] tracking-widest">BRICARD</span>
                </div>
                <span className="text-[7px] text-[#1a3a6b] italic">fermez en toute sécurité</span>
              </div>

              {/* MUEL */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-[8px] text-gray-500 tracking-widest font-semibold">SERRURES</span>
                <span className="text-xl font-black text-[#c0392b] tracking-wider leading-tight">MUEL</span>
              </div>

              {/* DOM */}
              <div className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="border-2 border-[#c0392b] px-3 py-1">
                  <span className="text-lg font-black text-[#c0392b] tracking-widest">DOM</span>
                </div>
              </div>

              {/* PICARD */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-[7px] text-[#1a5fa8] font-semibold italic mb-0.5">Serrurier agréé</span>
                <div className="flex items-center gap-1">
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="w-1.5 h-1.5 bg-[#1a5fa8]"/><div className="w-1.5 h-1.5 bg-[#1a5fa8]"/>
                    <div className="w-1.5 h-1.5 bg-[#1a5fa8]"/><div className="w-1.5 h-1.5 bg-[#1a5fa8]"/>
                  </div>
                  <span className="text-sm font-black text-[#1a5fa8] tracking-wider">PICARD</span>
                </div>
                <span className="text-[7px] text-[#1a5fa8] tracking-widest">SERRURES</span>
              </div>

              {/* VACHETTE */}
              <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-6 h-6 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6"><polygon points="12,2 22,22 2,22" fill="none" stroke="#c0392b" strokeWidth="2.5"/><text x="12" y="19" textAnchor="middle" fontSize="9" fontWeight="900" fill="#c0392b">V</text></svg>
                </div>
                <span className="text-sm font-black text-gray-800 tracking-widest">VACHETTE</span>
              </div>

              {/* KESO */}
              <div className="flex items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-lg font-black text-gray-900 tracking-wider">KESO</span>
                <sup className="text-[8px] text-gray-500 ml-0.5">®</sup>
              </div>

              {/* MÉTALUX */}
              <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-4 h-8 bg-gray-900 flex-shrink-0"/>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-black text-[#1a5fa8] tracking-wide">métalux</span>
                  <span className="text-[6px] text-gray-500 leading-tight">SERRURES ET SYSTÈMES DE VERROUILLAGE</span>
                </div>
              </div>

              {/* REELAX */}
              <div className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="border-2 border-[#c0392b] rounded-full px-3 py-1">
                  <span className="text-sm font-black text-[#c0392b] tracking-wider">REELAX</span>
                </div>
              </div>

              {/* KABA */}
              <div className="flex items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-xl font-black text-gray-900 tracking-widest">KABA</span>
              </div>

              {/* JPM */}
              <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-8 h-8 bg-[#c0392b] rotate-45 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-[9px] -rotate-45">JPM</span>
                </div>
              </div>

              {/* FICHET */}
              <div className="flex items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-9 h-9 border-2 border-gray-900 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#c8d400]" />
                  <span className="relative z-10 font-black text-gray-900 text-base leading-none">F</span>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-base font-black text-gray-900 tracking-widest" style={{ letterSpacing: '0.1em' }}>FICHeT</span>
                  <span className="text-[7px] text-gray-500">Serrurerie Bâtiment</span>
                </div>
              </div>

              {/* POLLUX */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="font-black text-[#1a5fa8]" style={{ fontSize: '18px', fontStyle: 'italic' }}>Pollux</span>
              </div>

              {/* BEZAULT */}
              <div className="flex items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-base font-black text-gray-900 tracking-wider">BEZAULT</span>
              </div>

              {/* AVIVA */}
              <div className="flex items-center gap-1 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <svg viewBox="0 0 16 20" className="w-3 h-4 flex-shrink-0"><rect x="0" y="0" width="5" height="20" fill="#002395"/><rect x="5" y="0" width="6" height="20" fill="white"/><rect x="11" y="0" width="5" height="20" fill="#ED2939"/></svg>
                <span className="text-base font-black text-[#1a3a6b] tracking-wider">AVIVA</span>
                <span className="text-[7px] text-gray-500 leading-tight max-w-[40px]">Serrures de Haute Sécurité</span>
              </div>

              {/* CITY */}
              <div className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="bg-[#f5a623] px-3 py-1.5">
                  <span className="text-sm font-black text-white tracking-widest">CITY</span>
                </div>
              </div>

              {/* LAPERCHE */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <span className="text-sm font-black text-gray-900 tracking-widest">LAPERCHE</span>
                <div className="h-0.5 w-full bg-[#c0392b] mt-0.5"/>
                <span className="text-[6px] text-gray-500 tracking-wide">SERRURES DE SÉCURITÉ</span>
              </div>

              {/* CARMINE */}
              <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-8 h-8 rounded-full border-2 border-[#2e7d32] flex items-center justify-center mb-0.5">
                  <span className="text-[#2e7d32] text-lg">🐚</span>
                </div>
                <span className="text-[9px] font-black text-gray-700 tracking-widest">CARMINE</span>
              </div>

              {/* ABUS */}
              <div className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <div className="bg-[#c0392b] rounded-sm px-3 py-1.5">
                  <span className="text-sm font-black text-white tracking-widest">ABUS</span>
                </div>
                <div className="flex flex-col ml-1">
                  <span className="text-[6px] text-gray-500">Security Tech</span>
                  <span className="text-[6px] text-gray-500">Germany</span>
                </div>
              </div>

              {/* CISA */}
              <div className="flex items-center gap-1 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                <svg viewBox="0 0 20 12" className="w-5 h-3"><path d="M2,6 L18,6 M14,2 L18,6 L14,10" stroke="#1a5fa8" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="text-lg font-black text-[#1a5fa8] tracking-widest">CISA</span>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════ MARQUES PARTENAIRES (plombier uniquement) ═══════════════════ */}
      {service === 'plombier' && (
        <section className="py-8 bg-white border-t border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 flex flex-col gap-8">

            {/* ── Chauffe-eau & Chauffage ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-lg">🔥</span>
                <span className="text-xs font-black uppercase tracking-widest text-gray-500">Chauffe-eau &amp; Chauffage</span>
                <div className="flex-1 h-px bg-gray-100"/>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-6 gap-y-5 items-center justify-items-center">

                {/* Chaffoteaux */}
                <div className="flex items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 32 32" className="w-8 h-8 flex-shrink-0">
                    <circle cx="16" cy="16" r="15" fill="#e8f0fe"/>
                    <path d="M22,8 A10,10 0 1,0 22,24 L18,20 A5,5 0 1,1 18,12Z" fill="#c0392b"/>
                    <path d="M22,8 A10,10 0 0,1 22,24" fill="#1a5fa8"/>
                  </svg>
                  <span className="text-base font-black text-gray-800 tracking-wide">Chaffoteaux</span>
                </div>

                {/* Frisquet */}
                <div className="flex items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="w-7 h-7 bg-[#c0392b] rounded flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-sm">F</span>
                  </div>
                  <span className="text-base font-black text-gray-900 tracking-widest">FRISQUET</span>
                </div>

                {/* Chappée */}
                <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 40 20" className="w-10 h-5 mb-0.5">
                    <path d="M5,18 Q15,2 35,10" stroke="#e07b00" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    <path d="M30,5 L35,10 L28,12" fill="#e07b00"/>
                  </svg>
                  <span className="text-sm font-black text-[#e07b00] tracking-widest">CHAPPEE</span>
                </div>

                {/* De Dietrich */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="flex flex-col items-end leading-tight">
                    <span className="text-xs text-gray-500 font-semibold">De</span>
                    <span className="text-base font-black text-gray-900 tracking-wide">Dietrich</span>
                  </div>
                  <svg viewBox="0 0 16 16" className="w-4 h-4 flex-shrink-0">
                    <polygon points="8,0 16,8 8,16 0,8" fill="#e07b00"/>
                  </svg>
                </div>

                {/* Saunier Duval */}
                <div className="flex items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0">
                    <path d="M12,3 C16,3 20,7 18,12 C16,17 10,20 8,16 C6,12 10,8 12,3Z" fill="#c0392b"/>
                  </svg>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-black text-gray-800 tracking-wider">SAUNIER</span>
                    <span className="text-[10px] font-black text-gray-800 tracking-wider">DUVAL</span>
                  </div>
                </div>

                {/* e.l.m. leblanc */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="w-9 h-9 bg-[#f5c400] flex items-center justify-center flex-shrink-0 rounded-sm">
                    <span className="text-gray-900 font-black text-base leading-none">L</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-black text-[#1a3a6b] tracking-wide">e.l.m. leblanc</span>
                    <span className="text-[7px] text-gray-500">Groupe Bosch</span>
                  </div>
                </div>

                {/* Atlantic */}
                <div className="flex items-center gap-2 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 28 28" className="w-7 h-7 flex-shrink-0">
                    <circle cx="14" cy="14" r="13" fill="#0072c6"/>
                    <circle cx="14" cy="14" r="7" fill="#00b4d8"/>
                    <circle cx="14" cy="14" r="3" fill="white"/>
                  </svg>
                  <span className="text-base font-black text-[#0072c6] tracking-wide">atlantic</span>
                </div>

              </div>
            </div>

            {/* ── Sanitaire ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-lg">🚿</span>
                <span className="text-xs font-black uppercase tracking-widest text-gray-500">Sanitaire</span>
                <div className="flex-1 h-px bg-gray-100"/>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-6 gap-y-5 items-center justify-items-center">

                {/* Saunier Duval */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
                    <path d="M12,3 C16,3 20,7 18,12 C16,17 10,20 8,16 C6,12 10,8 12,3Z" fill="#c0392b"/>
                  </svg>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-black text-gray-800 tracking-wider">SAUNIER</span>
                    <span className="text-[10px] font-black text-gray-800 tracking-wider">DUVAL</span>
                  </div>
                </div>

                {/* ELM Leblanc */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="w-8 h-8 bg-[#f5c400] flex items-center justify-center flex-shrink-0 rounded-sm">
                    <span className="text-gray-900 font-black text-base leading-none">L</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-black text-[#1a3a6b] tracking-wide">e.l.m. leblanc</span>
                    <span className="text-[7px] text-gray-500">Groupe Bosch</span>
                  </div>
                </div>

                {/* Frisquet */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="w-6 h-6 bg-[#c0392b] rounded flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-sm">F</span>
                  </div>
                  <span className="text-sm font-black text-gray-900 tracking-widest">FRISQUET</span>
                </div>

                {/* Pacific */}
                <div className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="border-2 border-[#1a5fa8] px-3 py-1">
                    <span className="text-sm font-black text-[#1a5fa8] tracking-widest">PACIFIC</span>
                  </div>
                </div>

                {/* Thermor */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 20 24" className="w-4 h-5 flex-shrink-0">
                    <path d="M10,2 C12,2 14,4 14,8 L14,16 C16,17 17,19 17,21 C17,23 15,24 10,24 C5,24 3,23 3,21 C3,19 4,17 6,16 L6,8 C6,4 8,2 10,2Z" fill="#c0392b"/>
                    <rect x="8" y="19" width="4" height="3" fill="white" rx="1"/>
                  </svg>
                  <span className="text-sm font-black text-gray-800 tracking-widest">Thermor</span>
                </div>

                {/* Ariston */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="w-6 h-6 border-2 border-[#c0392b] rounded flex items-center justify-center flex-shrink-0">
                    <span className="text-[#c0392b] font-black text-[10px]">A</span>
                  </div>
                  <span className="text-sm font-black text-gray-800 tracking-wider">ARISTON</span>
                </div>

                {/* Chappée */}
                <div className="flex flex-col items-center opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 40 20" className="w-9 h-4 mb-0.5">
                    <path d="M5,18 Q15,2 35,10" stroke="#e07b00" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    <path d="M30,5 L35,10 L28,12" fill="#e07b00"/>
                  </svg>
                  <span className="text-sm font-black text-[#e07b00] tracking-widest">CHAPPEE</span>
                </div>

                {/* Chaffoteaux */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 32 32" className="w-7 h-7 flex-shrink-0">
                    <circle cx="16" cy="16" r="15" fill="#e8f0fe"/>
                    <path d="M22,8 A10,10 0 1,0 22,24 L18,20 A5,5 0 1,1 18,12Z" fill="#c0392b"/>
                    <path d="M22,8 A10,10 0 0,1 22,24" fill="#1a5fa8"/>
                  </svg>
                  <span className="text-sm font-black text-gray-800 tracking-wide">Chaffoteaux</span>
                </div>

                {/* De Dietrich */}
                <div className="flex items-center gap-1 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <div className="flex flex-col items-end leading-tight">
                    <span className="text-[9px] text-gray-500 font-semibold">De</span>
                    <span className="text-sm font-black text-gray-900 tracking-wide">Dietrich</span>
                  </div>
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 flex-shrink-0">
                    <polygon points="8,0 16,8 8,16 0,8" fill="#e07b00"/>
                  </svg>
                </div>

                {/* Atlantic */}
                <div className="flex items-center gap-1.5 opacity-65 hover:opacity-100 transition-opacity cursor-default">
                  <svg viewBox="0 0 28 28" className="w-6 h-6 flex-shrink-0">
                    <circle cx="14" cy="14" r="13" fill="#0072c6"/>
                    <circle cx="14" cy="14" r="7" fill="#00b4d8"/>
                    <circle cx="14" cy="14" r="3" fill="white"/>
                  </svg>
                  <span className="text-sm font-black text-[#0072c6] tracking-wide">atlantic</span>
                </div>

              </div>
            </div>

          </div>
        </section>
      )}

      {/* ═══════════════════ CTA FINAL ═══════════════════ */}
      <section className="relative text-white text-center overflow-hidden">
        <div className="relative w-full h-64 sm:h-80">
          {truckPhoto ? (
            <Image src={`/camion/${zone.slug}.jpg`} alt={`${label} à ${zone.shortName}`}
              fill className="object-cover object-center" unoptimized />
          ) : satelliteUrl ? (
            <Image src={satelliteUrl} alt={`Vue aérienne de ${zone.shortName}`}
              fill className="object-cover object-center" unoptimized />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h2 className="text-3xl sm:text-4xl font-black mb-3">
              Besoin d&apos;un {label.toLowerCase()} à {zone.shortName} ?
            </h2>
            <p className="text-white/70 mb-6 text-base">Nos techniciens interviennent en moins de 30 minutes.</p>
            <div className="flex flex-col gap-3 justify-center w-full max-w-sm">
              <a href={`tel:${PHONE_URGENCE}`}
                className="btn-gyrophare flex items-center gap-4 text-white font-bold py-4 px-5 rounded-2xl text-left">
                <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
                <div className="flex-1">
                  <div className="text-xs font-normal opacity-90 uppercase tracking-widest">🔴 Urgence — 24h/24 — 7j/7</div>
                  <div className="text-xl tracking-widest font-black">{urgence.visible} <span className="opacity-40">{urgence.hidden}</span></div>
                </div>
                <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
              </a>
              <a href={`tel:${PHONE_SOCIETE}`}
                className="flex items-center gap-4 bg-white/10 border border-white/25 hover:bg-white/20 transition-colors text-white font-bold py-4 px-5 rounded-2xl text-left">
                <span className="text-2xl">🏢</span>
                <div className="flex-1">
                  <div className="text-xs font-normal opacity-70 uppercase tracking-widest">Standard — Prise de RDV</div>
                  <div className="text-xl tracking-widest font-black">{societe.visible} <span className="opacity-40">{societe.hidden}</span></div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ BANNIÈRE FIXE — suit le scroll ═══════════════════ */}
      {/* Desktop : onglet vertical sur le côté droit */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden sm:flex flex-col items-center">
        <a href={`tel:${PHONE_URGENCE}`}
          className="btn-gyrophare flex flex-col items-center gap-2 px-3 py-5 rounded-l-2xl shadow-2xl text-white font-black text-xs"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
          <span className="gyrophare-icon gyrophare-btn-glow" style={{ writingMode: 'horizontal-tb' }}>📞</span>
          <span className="tracking-widest">APPELER</span>
          <span className="font-normal opacity-80 text-xs">{urgence.visible}</span>
          <span className="gyrophare-icon gyrophare-btn-glow" style={{ writingMode: 'horizontal-tb' }}>📞</span>
        </a>
      </div>
      {/* Mobile : barre fixe en bas */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden">
        <a href={`tel:${PHONE_URGENCE}`}
          className="btn-gyrophare flex items-center justify-center gap-3 text-white font-black py-4 px-4 w-full shadow-xl">
          <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
          <span>Appeler — 24h/24 &nbsp; {urgence.visible} <span className="opacity-50">{urgence.hidden}</span></span>
          <span className="gyrophare-icon gyrophare-btn-glow">📞</span>
        </a>
      </div>

      <footer className="text-center py-4 text-xs text-gray-400 bg-gray-100 pb-20 sm:pb-4">
        © {new Date().getFullYear()} Dépannage Pro — {label} {zone.name}
      </footer>
    </main>
  )
}
