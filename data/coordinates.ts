export type ZoneCoords = {
  lat: number
  lng: number
  zoom: number
  label: string
}

export const zoneCoordinates: Record<string, ZoneCoords> = {
  // Paris 75 — arrondissements
  'paris-1er':  { lat: 48.8606, lng: 2.3477,  zoom: 14, label: 'Paris 1er' },
  'paris-2e':   { lat: 48.8671, lng: 2.3491,  zoom: 14, label: 'Paris 2e'  },
  'paris-3e':   { lat: 48.8637, lng: 2.3599,  zoom: 14, label: 'Paris 3e'  },
  'paris-4e':   { lat: 48.8534, lng: 2.3522,  zoom: 14, label: 'Paris 4e'  },
  'paris-5e':   { lat: 48.8462, lng: 2.3509,  zoom: 14, label: 'Paris 5e'  },
  'paris-6e':   { lat: 48.8496, lng: 2.3338,  zoom: 14, label: 'Paris 6e'  },
  'paris-7e':   { lat: 48.8566, lng: 2.3120,  zoom: 14, label: 'Paris 7e'  },
  'paris-8e':   { lat: 48.8741, lng: 2.3087,  zoom: 14, label: 'Paris 8e'  },
  'paris-9e':   { lat: 48.8782, lng: 2.3379,  zoom: 14, label: 'Paris 9e'  },
  'paris-10e':  { lat: 48.8765, lng: 2.3590,  zoom: 14, label: 'Paris 10e' },
  'paris-11e':  { lat: 48.8593, lng: 2.3780,  zoom: 14, label: 'Paris 11e' },
  'paris-12e':  { lat: 48.8409, lng: 2.3870,  zoom: 13, label: 'Paris 12e' },
  'paris-13e':  { lat: 48.8322, lng: 2.3561,  zoom: 13, label: 'Paris 13e' },
  'paris-14e':  { lat: 48.8330, lng: 2.3240,  zoom: 13, label: 'Paris 14e' },
  'paris-15e':  { lat: 48.8421, lng: 2.2990,  zoom: 13, label: 'Paris 15e' },
  'paris-16e':  { lat: 48.8640, lng: 2.2769,  zoom: 13, label: 'Paris 16e' },
  'paris-17e':  { lat: 48.8882, lng: 2.3118,  zoom: 14, label: 'Paris 17e' },
  'paris-18e':  { lat: 48.8924, lng: 2.3445,  zoom: 14, label: 'Paris 18e' },
  'paris-19e':  { lat: 48.8850, lng: 2.3820,  zoom: 13, label: 'Paris 19e' },
  'paris-20e':  { lat: 48.8636, lng: 2.3969,  zoom: 13, label: 'Paris 20e' },
  // Hauts-de-Seine 92
  'antony':                 { lat: 48.7535, lng: 2.2977,  zoom: 13, label: 'Antony'                 },
  'asnieres-sur-seine':     { lat: 48.9167, lng: 2.2833,  zoom: 13, label: 'Asnières-sur-Seine'     },
  'bagneux':                { lat: 48.7975, lng: 2.3095,  zoom: 13, label: 'Bagneux'                 },
  'bois-colombes':          { lat: 48.9225, lng: 2.2726,  zoom: 14, label: 'Bois-Colombes'           },
  'boulogne-billancourt':   { lat: 48.8352, lng: 2.2400,  zoom: 13, label: 'Boulogne-Billancourt'   },
  'bourg-la-reine':         { lat: 48.7796, lng: 2.3130,  zoom: 14, label: 'Bourg-la-Reine'         },
  'chatenay-malabry':       { lat: 48.7663, lng: 2.2668,  zoom: 13, label: 'Châtenay-Malabry'       },
  'chatillon':              { lat: 48.8030, lng: 2.2940,  zoom: 14, label: 'Châtillon'               },
  'chaville':               { lat: 48.8057, lng: 2.1893,  zoom: 14, label: 'Chaville'                },
  'clamart':                { lat: 48.7990, lng: 2.2622,  zoom: 13, label: 'Clamart'                 },
  'clichy':                 { lat: 48.9042, lng: 2.3108,  zoom: 13, label: 'Clichy'                  },
  'colombes':               { lat: 48.9209, lng: 2.2521,  zoom: 13, label: 'Colombes'                },
  'courbevoie':             { lat: 48.8974, lng: 2.2565,  zoom: 13, label: 'Courbevoie'              },
  'fontenay-aux-roses':     { lat: 48.7902, lng: 2.2884,  zoom: 14, label: 'Fontenay-aux-Roses'     },
  'garches':                { lat: 48.8457, lng: 2.1817,  zoom: 14, label: 'Garches'                 },
  'gennevilliers':          { lat: 48.9333, lng: 2.3000,  zoom: 13, label: 'Gennevilliers'           },
  'issy-les-moulineaux':    { lat: 48.8237, lng: 2.2747,  zoom: 13, label: 'Issy-les-Moulineaux'    },
  'la-garenne-colombes':    { lat: 48.9101, lng: 2.2468,  zoom: 14, label: 'La Garenne-Colombes'    },
  'le-plessis-robinson':    { lat: 48.7797, lng: 2.2656,  zoom: 14, label: 'Le Plessis-Robinson'    },
  'levallois-perret':       { lat: 48.8951, lng: 2.2878,  zoom: 13, label: 'Levallois-Perret'       },
  'malakoff':               { lat: 48.8162, lng: 2.2990,  zoom: 14, label: 'Malakoff'                },
  'marnes-la-coquette':     { lat: 48.8289, lng: 2.1895,  zoom: 14, label: 'Marnes-la-Coquette'     },
  'meudon':                 { lat: 48.8140, lng: 2.2356,  zoom: 13, label: 'Meudon'                  },
  'montrouge':              { lat: 48.8186, lng: 2.3197,  zoom: 14, label: 'Montrouge'               },
  'nanterre':               { lat: 48.8921, lng: 2.2072,  zoom: 13, label: 'Nanterre'                },
  'neuilly-sur-seine':      { lat: 48.8846, lng: 2.2690,  zoom: 13, label: 'Neuilly-sur-Seine'      },
  'puteaux':                { lat: 48.8836, lng: 2.2378,  zoom: 14, label: 'Puteaux'                 },
  'rueil-malmaison':        { lat: 48.8770, lng: 2.1860,  zoom: 13, label: 'Rueil-Malmaison'        },
  'rueil':                  { lat: 48.8770, lng: 2.1860,  zoom: 13, label: 'Rueil'                   },
  'saint-cloud':            { lat: 48.8465, lng: 2.2108,  zoom: 13, label: 'Saint-Cloud'             },
  'sceaux':                 { lat: 48.7777, lng: 2.2936,  zoom: 14, label: 'Sceaux'                  },
  'suresnes':               { lat: 48.8700, lng: 2.2270,  zoom: 13, label: 'Suresnes'                },
  'vanves':                 { lat: 48.8214, lng: 2.2887,  zoom: 14, label: 'Vanves'                  },
  'vaucresson':             { lat: 48.8375, lng: 2.1579,  zoom: 14, label: 'Vaucresson'              },
  'ville-davray':           { lat: 48.8218, lng: 2.1922,  zoom: 14, label: "Ville-d'Avray"           },
  'villeneuve-la-garenne':  { lat: 48.9368, lng: 2.3265,  zoom: 13, label: 'Villeneuve-la-Garenne'  },
}

export function getCoordsForZone(slug: string): ZoneCoords {
  return (
    zoneCoordinates[slug] ?? { lat: 48.8566, lng: 2.3522, zoom: 12, label: 'Paris' }
  )
}
