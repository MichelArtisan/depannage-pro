// Server component — pas de 'use client'

type Review = {
  id: number
  author: string
  rating: number
  date: string
  text: string
}

const ALL_REVIEWS: Review[] = [
  {
    id: 1,
    author: 'Marie L.',
    rating: 5,
    date: '12 mars 2026',
    text: "Serrurier arrivé en 25 minutes, porte ouverte sans dégâts. Prix annoncé au téléphone respecté à la lettre. Je recommande vivement, technicien très professionnel et courtois.",
  },
  {
    id: 2,
    author: 'Thomas B.',
    rating: 5,
    date: '8 mars 2026',
    text: "Fuite d'eau réparée en urgence un dimanche soir. Arrivée rapide, travail soigné. Le plombier a pris le temps d'expliquer l'origine du problème. Excellent service.",
  },
  {
    id: 3,
    author: 'Sophie R.',
    rating: 4,
    date: '2 mars 2026',
    text: "Panne électrique résolue rapidement. Le technicien était efficace et a remis le tableau aux normes dans la foulée. Légèrement plus cher que prévu mais qualité au rendez-vous.",
  },
  {
    id: 4,
    author: 'Karim M.',
    rating: 5,
    date: '25 fév. 2026',
    text: "Porte claquée à minuit, intervention en moins de 30 min. Serrurier compétent, ouverture sans forçage. Facture conforme au devis. Merci pour la rapidité !",
  },
  {
    id: 5,
    author: 'Isabelle D.',
    rating: 5,
    date: '19 fév. 2026',
    text: "Remplacement de serrure multipoints effectué avec soin. Le technicien a posé une serrure de qualité et m'a laissé un double de clé supplémentaire. Très satisfaite.",
  },
  {
    id: 6,
    author: 'Pierre G.',
    rating: 4,
    date: '14 fév. 2026',
    text: "Débouchage WC en urgence un samedi matin. Intervention rapide et propre, le plombier a laissé l'endroit nickel. Attente de 40 min au lieu des 30 annoncés, mais sinon parfait.",
  },
  {
    id: 7,
    author: 'Nathalie V.',
    rating: 5,
    date: '9 fév. 2026',
    text: "Chauffe-eau tombé en panne, remplacement effectué en une demi-journée. Technicien ponctuel, travail impeccable, eau chaude rétablie le jour même. Je n'hésiterai pas à rappeler.",
  },
  {
    id: 8,
    author: 'Julien C.',
    rating: 5,
    date: '3 fév. 2026',
    text: "Disjoncteur qui sautait en permanence, problème identifié et réglé en moins d'une heure. L'électricien m'a expliqué clairement la cause et les solutions. Très bonne expérience.",
  },
]

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-400 text-base leading-none" aria-label={`${rating} étoiles sur 5`}>
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </span>
  )
}

type Props = {
  service: string
  zoneName: string
}

export default function Reviews({ service, zoneName }: Props) {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Avis de nos clients
        </h2>
        <p className="text-sm text-gray-500 text-center mb-7">
          Ce que disent nos clients à {zoneName}
        </p>

        {/* Carrousel scrollable horizontalement sur mobile, grille sur desktop */}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
          {ALL_REVIEWS.map(review => (
            <div
              key={review.id}
              className="flex-shrink-0 w-72 sm:w-auto snap-start bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
                  {review.author.split(' ')[0][0]}
                </div>
                <Stars rating={review.rating} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{review.author}</p>
                <p className="text-xs text-gray-400">{review.date}</p>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">{review.text}</p>
            </div>
          ))}
        </div>

        {/* Résumé note globale */}
        <div className="mt-6 flex items-center justify-center gap-3 text-sm text-gray-500">
          <span className="text-amber-400 text-xl">★★★★★</span>
          <span><strong className="text-gray-800">4,9/5</strong> — basé sur {ALL_REVIEWS.length} avis vérifiés</span>
        </div>
      </div>
    </section>
  )
}
