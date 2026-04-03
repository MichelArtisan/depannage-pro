import { PHONE_URGENCE, PHONE_SOCIETE } from '@/data/config'

// Affiche le début du numéro et cache la fin pour inciter l'appel
function maskPhone(display: string) {
  // Ex : "01 23 45 67 89" → "01 23 45 ·· ··"
  const parts = display.split(' ')
  const visible = parts.slice(0, 3).join(' ')
  return { visible, hidden: '·· ··' }
}

type Props = {
  urgenceDisplay: string
  societeDisplay: string
}

export default function PhoneButtons({ urgenceDisplay, societeDisplay }: Props) {
  const urgence = maskPhone(urgenceDisplay)
  const societe = maskPhone(societeDisplay)

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <a
        href={`tel:${PHONE_URGENCE}`}
        className="flex-1 flex items-center justify-center gap-3 bg-red-600 active:bg-red-800 text-white font-bold py-4 px-5 rounded-2xl text-base shadow-lg"
      >
        <span className="text-2xl">📞</span>
        <div className="flex flex-col items-start leading-tight">
          <span className="text-xs font-normal opacity-80">Urgence 24h/24</span>
          <span className="text-lg tracking-wide">
            {urgence.visible}{' '}
            <span className="opacity-50">{urgence.hidden}</span>
          </span>
        </div>
      </a>
      <a
        href={`tel:${PHONE_SOCIETE}`}
        className="flex-1 flex items-center justify-center gap-3 bg-gray-800 active:bg-gray-900 text-white font-bold py-4 px-5 rounded-2xl text-base shadow-lg"
      >
        <span className="text-2xl">🏢</span>
        <div className="flex flex-col items-start leading-tight">
          <span className="text-xs font-normal opacity-80">Notre société</span>
          <span className="text-lg tracking-wide">
            {societe.visible}{' '}
            <span className="opacity-50">{societe.hidden}</span>
          </span>
        </div>
      </a>
    </div>
  )
}
