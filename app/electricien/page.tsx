import ServiceLandingPage from '@/components/ServiceLandingPage'

export const metadata = {
  title: 'Électricien Paris & Hauts-de-Seine — Urgence 24h/24',
  description: 'Électricien urgence Paris 75 et Hauts-de-Seine 92. Panne électrique, tableau, mise aux normes, domotique. Intervention sous 30 min.',
}

const prestations = [
  { icon: '⚡', title: 'Panne électrique',      desc: 'Diagnostic et remise en service rapide.' },
  { icon: '🔌', title: 'Tableau / disjoncteur', desc: 'Remplacement, mise à niveau aux normes.' },
  { icon: '📋', title: 'Normes NFC 15-100',     desc: 'Mise en conformité de votre installation.' },
  { icon: '💡', title: 'Prise / luminaire',     desc: 'Installation prises, interrupteurs, spots.' },
  { icon: '🏠', title: 'Domotique',             desc: 'Volets connectés, thermostat intelligent.' },
  { icon: '🚗', title: 'Borne de recharge',     desc: 'Wallbox véhicule électrique, conforme IRVE.' },
]

export default function ElectricienPage() {
  return (
    <ServiceLandingPage
      service="electricien"
      label="Électricien"
      emoji="⚡"
      description="Nos électriciens certifiés interviennent dans tout Paris et les Hauts-de-Seine en moins de 30 minutes. Panne électrique, tableau, mise aux normes, domotique — disponibles 24h/24."
      gradient="from-amber-500 to-orange-600"
      accent="from-amber-300 to-orange-400"
      prestations={prestations}
    />
  )
}
