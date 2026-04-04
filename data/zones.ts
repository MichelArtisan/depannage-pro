export type Zone = {
  slug: string
  name: string
  shortName: string
  department: '75' | '92'
  index: number
  monument?: string        // 75 uniquement — nom du lieu iconique
  heroGradient?: string    // couleur de fond si pas encore de photo
  lat?: number
  lng?: number
}

// Couleurs représentatives par ville 92 (en attendant la photo camion)
export const city92Colors: Record<string, string> = {
  'antony':                'from-slate-800 to-slate-600',
  'asnieres-sur-seine':    'from-blue-900 to-blue-700',
  'bagneux':               'from-zinc-800 to-zinc-600',
  'bois-colombes':         'from-green-900 to-green-700',
  'boulogne-billancourt':  'from-indigo-900 to-indigo-700',
  'bourg-la-reine':        'from-violet-900 to-violet-700',
  'chatenay-malabry':      'from-emerald-900 to-emerald-700',
  'chatillon':             'from-cyan-900 to-cyan-700',
  'chaville':              'from-teal-900 to-teal-700',
  'clamart':               'from-sky-900 to-sky-700',
  'clichy':                'from-blue-800 to-blue-600',
  'colombes':              'from-slate-900 to-slate-700',
  'courbevoie':            'from-indigo-800 to-indigo-600',
  'fontenay-aux-roses':    'from-rose-900 to-rose-700',
  'garches':               'from-stone-800 to-stone-600',
  'gennevilliers':         'from-gray-900 to-gray-700',
  'issy-les-moulineaux':   'from-blue-900 to-cyan-700',
  'la-garenne-colombes':   'from-teal-800 to-teal-600',
  'le-plessis-robinson':   'from-violet-800 to-violet-600',
  'levallois-perret':      'from-indigo-900 to-blue-700',
  'malakoff':              'from-zinc-900 to-zinc-700',
  'marnes-la-coquette':    'from-emerald-800 to-emerald-600',
  'meudon':                'from-green-800 to-green-600',
  'montrouge':             'from-slate-800 to-blue-700',
  'nanterre':              'from-gray-800 to-gray-600',
  'neuilly-sur-seine':     'from-blue-900 to-indigo-700',
  'puteaux':               'from-sky-800 to-sky-600',
  'rueil-malmaison':       'from-stone-900 to-stone-700',
  'saint-cloud':           'from-cyan-800 to-cyan-600',
  'sceaux':                'from-violet-900 to-indigo-700',
  'suresnes':              'from-blue-800 to-sky-700',
  'vanves':                'from-slate-700 to-slate-500',
  'vaucresson':            'from-emerald-900 to-teal-700',
  'ville-davray':          'from-green-900 to-emerald-700',
  'villeneuve-la-garenne': 'from-zinc-800 to-slate-700',
  'rueil':                 'from-stone-800 to-stone-600',
}

export const zones: Zone[] = [
  // Paris 75 — 20 arrondissements (monument = lieu iconique de l'arrondissement)
  { slug: 'paris-1er', name: 'Paris 1er arrondissement', shortName: 'Paris 1er', department: '75', index: 0,  monument: 'Le Louvre', heroGradient: 'from-amber-900 to-amber-700' },
  { slug: 'paris-2e',  name: 'Paris 2e arrondissement',  shortName: 'Paris 2e',  department: '75', index: 1,  monument: 'Bourse de Commerce', heroGradient: 'from-stone-800 to-stone-600' },
  { slug: 'paris-3e',  name: 'Paris 3e arrondissement',  shortName: 'Paris 3e',  department: '75', index: 2,  monument: 'Musée Carnavalet', heroGradient: 'from-zinc-800 to-zinc-600' },
  { slug: 'paris-4e',  name: 'Paris 4e arrondissement',  shortName: 'Paris 4e',  department: '75', index: 3,  monument: 'Notre-Dame de Paris', heroGradient: 'from-slate-800 to-slate-600' },
  { slug: 'paris-5e',  name: 'Paris 5e arrondissement',  shortName: 'Paris 5e',  department: '75', index: 4,  monument: 'Panthéon', heroGradient: 'from-gray-800 to-gray-600' },
  { slug: 'paris-6e',  name: 'Paris 6e arrondissement',  shortName: 'Paris 6e',  department: '75', index: 5,  monument: 'Jardin du Luxembourg', heroGradient: 'from-green-900 to-green-700' },
  { slug: 'paris-7e',  name: 'Paris 7e arrondissement',  shortName: 'Paris 7e',  department: '75', index: 6,  monument: 'Tour Eiffel', heroGradient: 'from-blue-900 to-blue-700' },
  { slug: 'paris-8e',  name: 'Paris 8e arrondissement',  shortName: 'Paris 8e',  department: '75', index: 7,  monument: 'Arc de Triomphe', heroGradient: 'from-indigo-900 to-indigo-700' },
  { slug: 'paris-9e',  name: 'Paris 9e arrondissement',  shortName: 'Paris 9e',  department: '75', index: 8,  monument: 'Opéra Garnier', heroGradient: 'from-violet-900 to-violet-700' },
  { slug: 'paris-10e', name: 'Paris 10e arrondissement', shortName: 'Paris 10e', department: '75', index: 9,  monument: 'Canal Saint-Martin', heroGradient: 'from-cyan-900 to-cyan-700' },
  { slug: 'paris-11e', name: 'Paris 11e arrondissement', shortName: 'Paris 11e', department: '75', index: 10, monument: 'Place de la Bastille', heroGradient: 'from-rose-900 to-rose-700' },
  { slug: 'paris-12e', name: 'Paris 12e arrondissement', shortName: 'Paris 12e', department: '75', index: 11, monument: 'Bois de Vincennes', heroGradient: 'from-emerald-900 to-emerald-700' },
  { slug: 'paris-13e', name: 'Paris 13e arrondissement', shortName: 'Paris 13e', department: '75', index: 12, monument: 'Bibliothèque François Mitterrand', heroGradient: 'from-teal-900 to-teal-700' },
  { slug: 'paris-14e', name: 'Paris 14e arrondissement', shortName: 'Paris 14e', department: '75', index: 13, monument: 'Catacombes de Paris', heroGradient: 'from-gray-900 to-gray-700' },
  { slug: 'paris-15e', name: 'Paris 15e arrondissement', shortName: 'Paris 15e', department: '75', index: 14, monument: 'Tour Montparnasse', heroGradient: 'from-slate-900 to-slate-700' },
  { slug: 'paris-16e', name: 'Paris 16e arrondissement', shortName: 'Paris 16e', department: '75', index: 15, monument: 'Trocadéro', heroGradient: 'from-blue-800 to-sky-700' },
  { slug: 'paris-17e', name: 'Paris 17e arrondissement', shortName: 'Paris 17e', department: '75', index: 16, monument: 'Palais des Congrès', heroGradient: 'from-sky-900 to-sky-700' },
  { slug: 'paris-18e', name: 'Paris 18e arrondissement', shortName: 'Paris 18e', department: '75', index: 17, monument: 'Sacré-Cœur Montmartre', heroGradient: 'from-purple-900 to-purple-700' },
  { slug: 'paris-19e', name: 'Paris 19e arrondissement', shortName: 'Paris 19e', department: '75', index: 18, monument: 'Parc des Buttes-Chaumont', heroGradient: 'from-lime-900 to-lime-700' },
  { slug: 'paris-20e', name: 'Paris 20e arrondissement', shortName: 'Paris 20e', department: '75', index: 19, monument: 'Cimetière du Père-Lachaise', heroGradient: 'from-stone-900 to-stone-700' },
  // Hauts-de-Seine 92 — 36 communes
  { slug: 'antony',                 name: 'Antony',                  shortName: 'Antony',                 department: '92', index: 20 },
  { slug: 'asnieres-sur-seine',     name: 'Asnières-sur-Seine',      shortName: 'Asnières',               department: '92', index: 21 },
  { slug: 'bagneux',                name: 'Bagneux',                  shortName: 'Bagneux',                department: '92', index: 22 },
  { slug: 'bois-colombes',          name: 'Bois-Colombes',            shortName: 'Bois-Colombes',          department: '92', index: 23 },
  { slug: 'boulogne-billancourt',   name: 'Boulogne-Billancourt',     shortName: 'Boulogne',               department: '92', index: 24 },
  { slug: 'bourg-la-reine',         name: 'Bourg-la-Reine',           shortName: 'Bourg-la-Reine',         department: '92', index: 25 },
  { slug: 'chatenay-malabry',       name: 'Châtenay-Malabry',         shortName: 'Châtenay-Malabry',       department: '92', index: 26 },
  { slug: 'chatillon',              name: 'Châtillon',                shortName: 'Châtillon',              department: '92', index: 27 },
  { slug: 'chaville',               name: 'Chaville',                 shortName: 'Chaville',               department: '92', index: 28 },
  { slug: 'clamart',                name: 'Clamart',                  shortName: 'Clamart',                department: '92', index: 29 },
  { slug: 'clichy',                 name: 'Clichy',                   shortName: 'Clichy',                 department: '92', index: 30 },
  { slug: 'colombes',               name: 'Colombes',                 shortName: 'Colombes',               department: '92', index: 31 },
  { slug: 'courbevoie',             name: 'Courbevoie',               shortName: 'Courbevoie',             department: '92', index: 32 },
  { slug: 'fontenay-aux-roses',     name: 'Fontenay-aux-Roses',       shortName: 'Fontenay-aux-Roses',     department: '92', index: 33 },
  { slug: 'garches',                name: 'Garches',                  shortName: 'Garches',                department: '92', index: 34 },
  { slug: 'gennevilliers',          name: 'Gennevilliers',            shortName: 'Gennevilliers',          department: '92', index: 35 },
  { slug: 'issy-les-moulineaux',    name: 'Issy-les-Moulineaux',      shortName: 'Issy-les-Moulineaux',    department: '92', index: 36 },
  { slug: 'la-garenne-colombes',    name: 'La Garenne-Colombes',      shortName: 'La Garenne-Colombes',    department: '92', index: 37 },
  { slug: 'le-plessis-robinson',    name: 'Le Plessis-Robinson',      shortName: 'Le Plessis-Robinson',    department: '92', index: 38 },
  { slug: 'levallois-perret',       name: 'Levallois-Perret',         shortName: 'Levallois-Perret',       department: '92', index: 39 },
  { slug: 'malakoff',               name: 'Malakoff',                 shortName: 'Malakoff',               department: '92', index: 40 },
  { slug: 'marnes-la-coquette',     name: 'Marnes-la-Coquette',       shortName: 'Marnes-la-Coquette',     department: '92', index: 41 },
  { slug: 'meudon',                 name: 'Meudon',                   shortName: 'Meudon',                 department: '92', index: 42 },
  { slug: 'montrouge',              name: 'Montrouge',                shortName: 'Montrouge',              department: '92', index: 43 },
  { slug: 'nanterre',               name: 'Nanterre',                 shortName: 'Nanterre',               department: '92', index: 44 },
  { slug: 'neuilly-sur-seine',      name: 'Neuilly-sur-Seine',        shortName: 'Neuilly-sur-Seine',      department: '92', index: 45 },
  { slug: 'puteaux',                name: 'Puteaux',                  shortName: 'Puteaux',                department: '92', index: 46 },
  { slug: 'rueil-malmaison',        name: 'Rueil-Malmaison',          shortName: 'Rueil-Malmaison',        department: '92', index: 47 },
  { slug: 'saint-cloud',            name: 'Saint-Cloud',              shortName: 'Saint-Cloud',            department: '92', index: 48 },
  { slug: 'sceaux',                 name: 'Sceaux',                   shortName: 'Sceaux',                 department: '92', index: 49 },
  { slug: 'suresnes',               name: 'Suresnes',                 shortName: 'Suresnes',               department: '92', index: 50 },
  { slug: 'vanves',                 name: 'Vanves',                   shortName: 'Vanves',                 department: '92', index: 51 },
  { slug: 'vaucresson',             name: 'Vaucresson',               shortName: 'Vaucresson',             department: '92', index: 52 },
  { slug: 'ville-davray',           name: "Ville-d'Avray",            shortName: "Ville-d'Avray",          department: '92', index: 53 },
  { slug: 'villeneuve-la-garenne',  name: 'Villeneuve-la-Garenne',    shortName: 'Villeneuve-la-Garenne',  department: '92', index: 54 },
  { slug: 'rueil',                  name: 'Rueil',                    shortName: 'Rueil',                  department: '92', index: 55 },
]

export function getZoneBySlug(slug: string): Zone | undefined {
  return zones.find(z => z.slug === slug)
}
