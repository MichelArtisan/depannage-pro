export type Technician = {
  id: number
  name: string
  location: string
  specialty: string
  experience: number
  interventions: number
  service: 'serrurier' | 'plombier' | 'electricien'
  rating?: number
}

export const serruriers: Technician[] = [
  { id: 1,  name: 'David',      location: 'Paris 15e',            specialty: 'Ouverture porte, blindage',       experience: 8,  interventions: 1347, service: 'serrurier' },
  { id: 2,  name: 'Thomas',     location: 'Paris 11e',            specialty: 'Serrure 3 points, multipoints',  experience: 6,  interventions: 983,  service: 'serrurier' },
  { id: 3,  name: 'Jonathan',   location: 'Boulogne-Billancourt', specialty: 'Urgence 24h/24, effraction',     experience: 10, interventions: 2113, service: 'serrurier', rating: 4.9 },
  { id: 4,  name: 'Carlos',     location: 'Neuilly-sur-Seine',    specialty: 'Installation, remplacement',     experience: 5,  interventions: 763,  service: 'serrurier' },
  { id: 5,  name: 'Samuel',     location: 'Paris 8e',             specialty: 'Blindage porte, digicodes',      experience: 12, interventions: 2897, service: 'serrurier' },
  { id: 6,  name: 'Maxime',     location: 'Courbevoie',           specialty: 'Ouverture sans casse, urgence',  experience: 4,  interventions: 541,  service: 'serrurier' },
  { id: 7,  name: 'Élie',       location: 'Paris 20e',            specialty: 'Serrure haute sécurité, Fichet', experience: 9,  interventions: 1673, service: 'serrurier' },
  { id: 8,  name: 'Mamadou',    location: 'Levallois-Perret',     specialty: 'Remplacement cylindre, badges',  experience: 7,  interventions: 1158, service: 'serrurier' },
  { id: 9,  name: 'Aaron',      location: 'Paris 5e',             specialty: 'Clés magnétiques, interphones',  experience: 11, interventions: 2207, service: 'serrurier' },
  { id: 10, name: 'Nicolas',    location: 'Montrouge',            specialty: 'Ouverture porte blindée, coffre',experience: 6,  interventions: 891,  service: 'serrurier' },
  { id: 11, name: 'Raphaël',    location: 'Nanterre',             specialty: 'Serrure multipoints, blindage',  experience: 5,  interventions: 724,  service: 'serrurier' },
  { id: 12, name: 'Pierre',     location: 'Paris 17e',            specialty: 'Urgence nuit, digicode, badge',  experience: 8,  interventions: 1438, service: 'serrurier' },
  { id: 13, name: 'Yacine',     location: 'Issy-les-Moulineaux',  specialty: 'Cylindre européen',              experience: 3,  interventions: 412,  service: 'serrurier' },
  { id: 14, name: 'Benjamin',   location: 'Paris 3e',             specialty: 'Porte blindée, serrurerie',      experience: 14, interventions: 3107, service: 'serrurier' },
  { id: 15, name: 'Julien',     location: 'Suresnes',             specialty: 'Coffre-fort, serrure électro',   experience: 6,  interventions: 986,  service: 'serrurier' },
  { id: 16, name: 'Moshé',      location: 'Paris 10e',            specialty: 'Dépannage toutes marques',       experience: 7,  interventions: 1264, service: 'serrurier' },
  { id: 17, name: 'Diego',      location: 'Colombes',             specialty: 'Porte claquée, urgence',         experience: 4,  interventions: 533,  service: 'serrurier' },
  { id: 18, name: 'Noam',       location: 'Paris 14e',            specialty: 'Remplacement serrure, blindage', experience: 9,  interventions: 1784, service: 'serrurier' },
  { id: 19, name: 'Ibrahima',   location: 'Gennevilliers',        specialty: 'Sécurité porte, anti-effraction',experience: 5,  interventions: 692,  service: 'serrurier' },
  { id: 20, name: 'Nathaniel',  location: 'Paris 7e',             specialty: 'Clé perdue, cylindre',           experience: 11, interventions: 2053, service: 'serrurier' },
  { id: 21, name: 'Florian',    location: 'Paris 9e',             specialty: 'Serrure connectée, accès',       experience: 7,  interventions: 1127, service: 'serrurier' },
  { id: 22, name: 'Clément',    location: 'Vincennes',            specialty: 'Remplacement urgence 24h',       experience: 5,  interventions: 843,  service: 'serrurier' },
]

export const plombiers: Technician[] = [
  { id: 31, name: 'Marc',       location: 'Paris 12e',           specialty: 'Fuite, débouchage, remplacement',experience: 10, interventions: 1893, service: 'plombier' },
  { id: 32, name: 'Antoine',    location: 'Clichy',              specialty: 'Chaudière, ballon eau chaude',   experience: 8,  interventions: 1427, service: 'plombier' },
  { id: 33, name: 'Esther',     location: 'Paris 14e',           specialty: 'Débouchage urgence, canalisation',experience: 12, interventions: 2641, service: 'plombier' },
  { id: 34, name: 'Pablo',      location: 'Colombes',            specialty: 'Robinetterie, sanitaire',        experience: 6,  interventions: 943,  service: 'plombier' },
  { id: 35, name: 'Myriam',     location: 'Paris 18e',           specialty: 'Fuite eau, réparation tuyau',   experience: 9,  interventions: 1736, service: 'plombier' },
  { id: 36, name: 'Clément',    location: 'Asnières-sur-Seine',  specialty: 'Chauffe-eau, ballon thermo',    experience: 7,  interventions: 1183, service: 'plombier' },
  { id: 37, name: 'Shlomo',     location: 'Paris 7e',            specialty: 'Débouchage WC, évier, baignoire',experience: 5,  interventions: 762,  service: 'plombier' },
  { id: 38, name: 'Moussa',     location: 'Rueil-Malmaison',     specialty: 'Rénovation salle de bain',      experience: 14, interventions: 3204, service: 'plombier' },
  { id: 39, name: 'Élie',       location: 'Paris 2e',            specialty: 'Urgence fuite, dégât des eaux', experience: 11, interventions: 2107, service: 'plombier' },
  { id: 40, name: 'Thomas',     location: 'Clamart',             specialty: 'Pompe de relevage, assainissement',experience: 6, interventions: 893, service: 'plombier' },
  { id: 41, name: 'David',      location: 'Paris 16e',           specialty: 'Chaudière gaz, entretien',      experience: 13, interventions: 2783, service: 'plombier' },
  { id: 42, name: 'Nassim',     location: 'Vanves',              specialty: 'Mitigeur, robinet, WC',         experience: 5,  interventions: 671,  service: 'plombier' },
  { id: 43, name: 'Jonathan',   location: 'Paris 10e',           specialty: 'Débouchage colonne, tuyau',     experience: 7,  interventions: 1243, service: 'plombier', rating: 4.9 },
  { id: 44, name: 'Pierre',     location: 'Puteaux',             specialty: 'Installation chauffe-eau, PAC', experience: 9,  interventions: 1561, service: 'plombier' },
  { id: 45, name: 'Rachel',     location: 'Paris 4e',            specialty: 'Fuite urgente, joints, raccords',experience: 4,  interventions: 523, service: 'plombier' },
  { id: 46, name: 'Miguel',     location: 'Antony',              specialty: 'Chauffage central, radiateur',  experience: 8,  interventions: 1382, service: 'plombier' },
  { id: 47, name: 'Julien',     location: 'Paris 13e',           specialty: 'Ballon, chauffe-eau',           experience: 6,  interventions: 923,  service: 'plombier' },
  { id: 48, name: 'Aaron',      location: 'Meudon',              specialty: 'Inspection caméra, débouchage', experience: 10, interventions: 1871, service: 'plombier' },
  { id: 49, name: 'Amine',      location: 'Paris 19e',           specialty: 'Robinetterie, salle de bain',   experience: 5,  interventions: 743,  service: 'plombier' },
  { id: 50, name: 'Benjamin',   location: 'Boulogne-Billancourt',specialty: 'Plomberie générale, rénovation',experience: 16, interventions: 3607, service: 'plombier' },
  { id: 51, name: 'Nicolas',    location: 'Paris 11e',           specialty: 'Fuite urgente, réparation',     experience: 6,  interventions: 1013, service: 'plombier' },
  { id: 52, name: 'Benoît',     location: 'Issy-les-Moulineaux', specialty: 'Chauffage, chaudière fioul',    experience: 9,  interventions: 1553, service: 'plombier' },
]

export const electriciens: Technician[] = [
  { id: 61, name: 'Samuel',     location: 'Paris 9e',            specialty: 'Tableau électrique, disjoncteur',experience: 9,  interventions: 1653, service: 'electricien' },
  { id: 62, name: 'Nicolas',    location: 'Gennevilliers',       specialty: 'Installation, mise aux normes', experience: 7,  interventions: 1193, service: 'electricien' },
  { id: 63, name: 'Ruben',      location: 'Paris 13e',           specialty: 'Panne, dépannage urgent 24h/24',experience: 11, interventions: 2347, service: 'electricien' },
  { id: 64, name: 'Thomas',     location: 'Malakoff',            specialty: 'Câblage, prises, interrupteurs',experience: 5,  interventions: 782,  service: 'electricien' },
  { id: 65, name: 'Jonathan',   location: 'Paris 6e',            specialty: 'Rénovation électrique, tableaux',experience: 8, interventions: 1433, service: 'electricien', rating: 4.9 },
  { id: 66, name: 'Carlos',     location: 'Saint-Cloud',         specialty: 'Domotique, alarme, sécurité',   experience: 12, interventions: 2563, service: 'electricien' },
  { id: 67, name: 'Élie',       location: 'Paris 1er',           specialty: 'Prise de courant, luminaire',   experience: 6,  interventions: 943,  service: 'electricien' },
  { id: 68, name: 'Ibrahima',   location: 'Bagneux',             specialty: 'Mise en conformité, diagnostic',experience: 10, interventions: 1894, service: 'electricien' },
  { id: 69, name: 'David',      location: 'Paris 19e',           specialty: 'Câblage informatique, réseau',  experience: 7,  interventions: 1123, service: 'electricien' },
  { id: 70, name: 'Pierre',     location: 'Antony',              specialty: 'Chauffage électrique',          experience: 9,  interventions: 1683, service: 'electricien' },
  { id: 71, name: 'Moshé',      location: 'Paris 17e',           specialty: 'Tableau, différentiel, fusible',experience: 4,  interventions: 563,  service: 'electricien' },
  { id: 72, name: 'Antoine',    location: 'Châtillon',           specialty: 'Installation borne recharge VE',experience: 6,  interventions: 872,  service: 'electricien' },
  { id: 73, name: 'Noam',       location: 'Paris 11e',           specialty: 'Panne électrique, court-circuit',experience: 13, interventions: 2873, service: 'electricien' },
  { id: 74, name: 'Julien',     location: 'Montrouge',           specialty: 'Éclairage LED, spots encastrés',experience: 5,  interventions: 723,  service: 'electricien' },
  { id: 75, name: 'Benjamin',   location: 'Courbevoie',          specialty: 'Climatisation, pompe à chaleur',experience: 8,  interventions: 1343, service: 'electricien' },
  { id: 76, name: 'Marc',       location: 'Paris 4e',            specialty: 'Interphone, visiophone, accès', experience: 7,  interventions: 1093, service: 'electricien' },
  { id: 77, name: 'Raphaël',    location: 'Nanterre',            specialty: 'Mise aux normes NFC 15-100',    experience: 10, interventions: 1924, service: 'electricien' },
  { id: 78, name: 'Diego',      location: 'Paris 16e',           specialty: 'Domotique, volets roulants',    experience: 6,  interventions: 981,  service: 'electricien' },
  { id: 79, name: 'Sami',       location: 'Levallois-Perret',    specialty: 'Câblage réseau, fibre optique', experience: 9,  interventions: 1531, service: 'electricien' },
  { id: 80, name: 'Nathaniel',  location: 'Paris 8e',            specialty: 'Urgence panne, 24h/24 7j/7',   experience: 11, interventions: 2183, service: 'electricien' },
  { id: 81, name: 'Adrien',     location: 'Paris 15e',           specialty: 'Disjoncteur, tableau général',  experience: 7,  interventions: 1184, service: 'electricien' },
  { id: 82, name: 'Guillaume',  location: 'Boulogne-Billancourt',specialty: 'Installation électrique neuf', experience: 5,  interventions: 763,  service: 'electricien' },
]

export const allTechnicians: Record<string, Technician[]> = {
  serrurier: serruriers,
  plombier: plombiers,
  electricien: electriciens,
}
