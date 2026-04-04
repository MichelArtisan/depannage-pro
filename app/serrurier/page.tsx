import ServiceLandingPage from '@/components/ServiceLandingPage'

export const metadata = {
  title: 'Serrurier Paris & Hauts-de-Seine — Urgence 24h/24',
  description: 'Serrurier urgence Paris 75 et Hauts-de-Seine 92. Porte claquée, remplacement serrure, blindage, coffre-fort. Intervention sous 30 min.',
}

const prestations = [
  { icon: '🚪', title: 'Porte claquée',       desc: 'Ouverture en douceur sans dégât, toutes serrures.' },
  { icon: '🔒', title: 'Remplacement serrure', desc: 'Toutes marques, dans un temps record.' },
  { icon: '🛡️', title: 'Blindage de porte',   desc: 'Renforcement anti-effraction certifié.' },
  { icon: '🔑', title: 'Serrure multipoints',  desc: 'Fichet, Vachette, JPM, Bricard et plus.' },
  { icon: '📲', title: 'Digicode / badge',      desc: 'Serrure connectée, clavier à code, badge.' },
  { icon: '🗄️', title: 'Coffre-fort',          desc: 'Ouverture, installation électronique ou biométrique.' },
]

export default function SerrurierPage() {
  return (
    <ServiceLandingPage
      service="serrurier"
      label="Serrurier"
      emoji="🔐"
      description="Nos maîtres serruriers interviennent dans tout Paris et les Hauts-de-Seine en moins de 30 minutes. Porte claquée, remplacement de serrure, blindage, coffre-fort — disponibles 24h/24."
      gradient="from-blue-600 to-indigo-700"
      accent="from-blue-400 to-indigo-400"
      prestations={prestations}
    />
  )
}
