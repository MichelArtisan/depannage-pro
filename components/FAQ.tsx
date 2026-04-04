'use client'

import { useState } from 'react'

type FaqItem = {
  question: string
  answer: string
}

const CERTIFIED: Record<string, string> = {
  serrurier:
    "Tous nos serruriers sont titulaires de la carte professionnelle obligatoire délivrée par la préfecture, et disposent d'une assurance responsabilité civile professionnelle. Ils sont formés aux techniques d'ouverture sans dommage et aux normes de sécurité en vigueur. Nos attestations sont disponibles sur demande.",
  plombier:
    "Tous nos plombiers sont certifiés Qualibat et disposent d'une assurance décennale. Ils sont habilités à intervenir sur les installations gaz, eau froide et eau chaude sanitaire, et respectent les normes DTU en vigueur. Nos attestations sont disponibles sur demande.",
  electricien:
    "Tous nos électriciens sont certifiés QUALIFELEC et détiennent l'habilitation électrique obligatoire. Ils interviennent dans le respect de la norme NF C 15-100 et sont couverts par une assurance responsabilité civile professionnelle. Nos attestations sont disponibles sur demande.",
}

const BASE_ITEMS: FaqItem[] = [
  {
    question: 'Combien coûte une intervention ?',
    answer:
      "Le devis est toujours gratuit et communiqué avant le début de toute intervention. Le tarif dépend du type de prestation, de l'heure d'appel et des matériaux éventuellement nécessaires. Nos techniciens s'engagent à respecter le devis annoncé sans supplément caché.",
  },
  {
    question: 'Intervenez-vous la nuit et le week-end ?',
    answer:
      "Oui, nos techniciens sont disponibles 24h/24, 7j/7, y compris les jours fériés. Un service d'astreinte nocturne est assuré pour toutes les urgences. Le même numéro de téléphone reste actif quelle que soit l'heure.",
  },
  {
    question: 'Combien de temps pour arriver ?',
    answer:
      "Nous visons une intervention sous 30 minutes dans Paris et les Hauts-de-Seine. Le délai réel dépend de la localisation et du trafic. Notre technicien vous confirme son temps d'arrivée estimé lors de l'appel.",
  },
  {
    question: 'Êtes-vous certifiés ?',
    answer: '', // rempli dynamiquement
  },
  {
    question: 'Acceptez-vous les assurances ?',
    answer:
      "Oui, nous établissons des devis et factures détaillés compatibles avec les demandes de remboursement auprès de votre assurance habitation. En cas de dégât des eaux ou sinistre, notre technicien peut vous aider à constituer le dossier de déclaration.",
  },
]

export default function FAQ({ service = 'serrurier' }: { service?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = BASE_ITEMS.map(item =>
    item.question === 'Êtes-vous certifiés ?'
      ? { ...item, answer: CERTIFIED[service] ?? CERTIFIED.serrurier }
      : item
  )

  function toggle(index: number) {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <section className="py-10 bg-white">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Questions fréquentes
        </h2>
        <p className="text-sm text-gray-500 text-center mb-7">
          Tout ce que vous devez savoir avant d&apos;appeler
        </p>

        <div className="flex flex-col gap-2">
          {items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 bg-gray-50 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
