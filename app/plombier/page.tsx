import ServiceLandingPage from '@/components/ServiceLandingPage'

export const metadata = {
  title: 'Plombier Paris & Hauts-de-Seine — Urgence 24h/24',
  description: 'Plombier urgence Paris 75 et Hauts-de-Seine 92. Fuite d\'eau, débouchage, chauffe-eau, dégât des eaux. Intervention sous 30 min.',
}

const prestations = [
  { icon: '💧', title: "Fuite d'eau urgente",  desc: 'Détection et réparation visible ou cachée.' },
  { icon: '🚽', title: 'Débouchage WC/évier',  desc: 'Mécanisé ou haute pression, toutes canalisations.' },
  { icon: '🔥', title: 'Chauffe-eau / ballon', desc: 'Dépannage, remplacement, installation gaz ou élec.' },
  { icon: '🪛', title: 'Robinetterie',          desc: 'Robinet, mitigeur, joint, pommeau de douche.' },
  { icon: '🌊', title: 'Dégât des eaux',        desc: 'Intervention urgente + rapport pour assurance.' },
  { icon: '♨️', title: 'Chauffage',             desc: 'Entretien, dépannage, remplacement chaudière.' },
]

export default function PlombierPage() {
  return (
    <ServiceLandingPage
      service="plombier"
      label="Plombier"
      emoji="🔧"
      description="Nos plombiers certifiés interviennent dans tout Paris et les Hauts-de-Seine en moins de 30 minutes. Fuite d'eau, débouchage, chauffe-eau, dégât des eaux — disponibles 24h/24."
      gradient="from-cyan-600 to-blue-700"
      accent="from-cyan-400 to-blue-400"
      prestations={prestations}
    />
  )
}
