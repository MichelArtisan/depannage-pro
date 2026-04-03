export type Technician = {
  id: number
  name: string
  photoId: number
  location: string
  specialty: string
  experience: number
  interventions: number
  service: 'serrurier' | 'plombier' | 'electricien'
}

export const serruriers: Technician[] = [
  { id: 1,  name: 'Thomas Merlin',     photoId: 11, location: 'Paris 15e',              specialty: 'Ouverture de porte, blindage',      experience: 8,  interventions: 1340, service: 'serrurier' },
  { id: 2,  name: 'Nicolas Fabre',     photoId: 12, location: 'Paris 11e',              specialty: 'Serrure 3 points, multipoints',     experience: 6,  interventions: 980,  service: 'serrurier' },
  { id: 3,  name: 'Julien Rousseau',   photoId: 13, location: 'Boulogne-Billancourt',   specialty: 'Urgence 24h/24, effraction',        experience: 10, interventions: 2100, service: 'serrurier' },
  { id: 4,  name: 'Sébastien Blanc',   photoId: 14, location: 'Neuilly-sur-Seine',      specialty: 'Installation, remplacement serrure',experience: 5,  interventions: 760,  service: 'serrurier' },
  { id: 5,  name: 'Antoine Girard',    photoId: 15, location: 'Paris 8e',               specialty: 'Blindage porte, digicodes',         experience: 12, interventions: 2890, service: 'serrurier' },
  { id: 6,  name: 'Maxime Laurent',    photoId: 16, location: 'Courbevoie',             specialty: 'Ouverture sans casse, urgence',     experience: 4,  interventions: 540,  service: 'serrurier' },
  { id: 7,  name: 'Pierre Moreau',     photoId: 17, location: 'Paris 20e',              specialty: 'Serrure haute sécurité, Fichet',    experience: 9,  interventions: 1670, service: 'serrurier' },
  { id: 8,  name: 'Romain Lefèvre',    photoId: 18, location: 'Levallois-Perret',       specialty: 'Remplacement cylindre, badges',     experience: 7,  interventions: 1150, service: 'serrurier' },
  { id: 9,  name: 'David Chevalier',   photoId: 19, location: 'Paris 5e',               specialty: 'Clés magnétiques, interphones',     experience: 11, interventions: 2200, service: 'serrurier' },
  { id: 10, name: 'Karim Benali',      photoId: 20, location: 'Montrouge',              specialty: 'Ouverture porte blindée, coffre',   experience: 6,  interventions: 890,  service: 'serrurier' },
  { id: 11, name: 'Kévin Martin',      photoId: 21, location: 'Nanterre',               specialty: 'Serrure multipoints, blindage',     experience: 5,  interventions: 720,  service: 'serrurier' },
  { id: 12, name: 'Alexis Bernard',    photoId: 22, location: 'Paris 17e',              specialty: 'Urgence nuit, digicode, badge',     experience: 8,  interventions: 1430, service: 'serrurier' },
  { id: 13, name: 'Florian Petit',     photoId: 23, location: 'Issy-les-Moulineaux',    specialty: 'Cylindre européen, remplacement',   experience: 3,  interventions: 410,  service: 'serrurier' },
  { id: 14, name: 'Damien Simon',      photoId: 24, location: 'Paris 3e',               specialty: 'Serrurerie générale, porte blindée',experience: 14, interventions: 3100, service: 'serrurier' },
  { id: 15, name: 'Lucas Dupont',      photoId: 25, location: 'Suresnes',               specialty: 'Coffre-fort, serrure électronique', experience: 6,  interventions: 980,  service: 'serrurier' },
  { id: 16, name: 'Mehdi Larbi',       photoId: 26, location: 'Paris 10e',              specialty: 'Dépannage toutes marques',          experience: 7,  interventions: 1260, service: 'serrurier' },
  { id: 17, name: 'Théo Dufour',       photoId: 27, location: 'Colombes',               specialty: 'Porte claquée, ouverture urgence',  experience: 4,  interventions: 530,  service: 'serrurier' },
  { id: 18, name: 'Christophe Valet',  photoId: 28, location: 'Paris 14e',              specialty: 'Remplacement serrure, blindage',    experience: 9,  interventions: 1780, service: 'serrurier' },
  { id: 19, name: 'Jonathan Camus',    photoId: 29, location: 'Gennevilliers',           specialty: 'Sécurité porte, anti-effraction',   experience: 5,  interventions: 690,  service: 'serrurier' },
  { id: 20, name: 'Xavier Pons',       photoId: 30, location: 'Paris 7e',               specialty: 'Clé perdue, remplacement cylindre', experience: 11, interventions: 2050, service: 'serrurier' },
]

export const plombiers: Technician[] = [
  { id: 21, name: 'Marc Thibault',        photoId: 31, location: 'Paris 12e',           specialty: 'Fuite, débouchage, remplacement',   experience: 10, interventions: 1890, service: 'plombier' },
  { id: 22, name: 'Bruno Leclerc',        photoId: 32, location: 'Clichy',              specialty: 'Chaudière, ballon eau chaude',       experience: 8,  interventions: 1420, service: 'plombier' },
  { id: 23, name: 'Stéphane Gauthier',    photoId: 33, location: 'Paris 14e',           specialty: 'Débouchage urgence, canalisation',   experience: 12, interventions: 2640, service: 'plombier' },
  { id: 24, name: 'Frédéric Morel',       photoId: 34, location: 'Colombes',            specialty: 'Robinetterie, installation sanitaire',experience: 6,  interventions: 940,  service: 'plombier' },
  { id: 25, name: 'Olivier Renard',       photoId: 35, location: 'Paris 18e',           specialty: 'Fuite eau, réparation tuyau',        experience: 9,  interventions: 1730, service: 'plombier' },
  { id: 26, name: 'Christophe Dumont',    photoId: 36, location: 'Asnières-sur-Seine',  specialty: 'Chauffe-eau, ballon thermodynamique',experience: 7,  interventions: 1180, service: 'plombier' },
  { id: 27, name: 'Vincent Lemaire',      photoId: 37, location: 'Paris 7e',            specialty: 'Débouchage WC, évier, baignoire',    experience: 5,  interventions: 760,  service: 'plombier' },
  { id: 28, name: 'Emmanuel Carpentier',  photoId: 38, location: 'Rueil-Malmaison',     specialty: 'Rénovation salle de bain, plomberie',experience: 14, interventions: 3200, service: 'plombier' },
  { id: 29, name: 'Patrick Perrin',       photoId: 39, location: 'Paris 2e',            specialty: 'Urgence fuite, dégât des eaux',      experience: 11, interventions: 2100, service: 'plombier' },
  { id: 30, name: 'Jérémy Barbier',       photoId: 40, location: 'Clamart',             specialty: 'Pompe de relevage, assainissement',  experience: 6,  interventions: 890,  service: 'plombier' },
  { id: 31, name: 'Laurent Masson',       photoId: 41, location: 'Paris 16e',           specialty: 'Chaudière gaz, entretien annuel',    experience: 13, interventions: 2780, service: 'plombier' },
  { id: 32, name: 'Cédric Arnaud',        photoId: 42, location: 'Vanves',              specialty: 'Mitigeur, robinet, WC',              experience: 5,  interventions: 670,  service: 'plombier' },
  { id: 33, name: 'Hugo Guérin',          photoId: 43, location: 'Paris 10e',           specialty: 'Débouchage colonne, tuyau',          experience: 7,  interventions: 1240, service: 'plombier' },
  { id: 34, name: 'Mathieu Fontaine',     photoId: 44, location: 'Puteaux',             specialty: 'Installation chauffe-eau, PAC',      experience: 9,  interventions: 1560, service: 'plombier' },
  { id: 35, name: 'Samuel Picard',        photoId: 45, location: 'Paris 4e',            specialty: 'Fuite urgente, joints, raccords',    experience: 4,  interventions: 520,  service: 'plombier' },
  { id: 36, name: 'Rémi Charpentier',     photoId: 46, location: 'Antony',              specialty: 'Chauffage central, radiateur',       experience: 8,  interventions: 1380, service: 'plombier' },
  { id: 37, name: 'Benoît Tessier',       photoId: 47, location: 'Paris 13e',           specialty: 'Remplacement ballon, chauffe-eau',   experience: 6,  interventions: 920,  service: 'plombier' },
  { id: 38, name: 'Arnaud Moulin',        photoId: 48, location: 'Meudon',              specialty: 'Inspection caméra, débouchage',      experience: 10, interventions: 1870, service: 'plombier' },
  { id: 39, name: 'Gaël Bernier',         photoId: 49, location: 'Paris 19e',           specialty: 'Robinetterie, salle de bain',        experience: 5,  interventions: 740,  service: 'plombier' },
  { id: 40, name: 'Thierry Aubert',       photoId: 50, location: 'Boulogne-Billancourt',specialty: 'Plomberie générale, rénovation',     experience: 16, interventions: 3600, service: 'plombier' },
]

export const electriciens: Technician[] = [
  { id: 41, name: 'Alexandre Roux',     photoId: 51, location: 'Paris 9e',              specialty: 'Tableau électrique, disjoncteur',   experience: 9,  interventions: 1650, service: 'electricien' },
  { id: 42, name: 'Benjamin Garnier',   photoId: 52, location: 'Gennevilliers',         specialty: 'Installation, mise aux normes',     experience: 7,  interventions: 1190, service: 'electricien' },
  { id: 43, name: 'Clément Vidal',      photoId: 53, location: 'Paris 13e',             specialty: 'Panne, dépannage urgent 24h/24',    experience: 11, interventions: 2340, service: 'electricien' },
  { id: 44, name: 'Dylan Bourgeois',    photoId: 54, location: 'Malakoff',              specialty: 'Câblage, prises, interrupteurs',    experience: 5,  interventions: 780,  service: 'electricien' },
  { id: 45, name: 'Ethan Lacroix',      photoId: 55, location: 'Paris 6e',              specialty: 'Rénovation électrique, tableaux',   experience: 8,  interventions: 1430, service: 'electricien' },
  { id: 46, name: 'Fabrice Maillard',   photoId: 56, location: 'Saint-Cloud',           specialty: 'Domotique, alarme, sécurité',       experience: 12, interventions: 2560, service: 'electricien' },
  { id: 47, name: 'Guillaume Noël',     photoId: 57, location: 'Paris 1er',             specialty: 'Prise de courant, luminaire',       experience: 6,  interventions: 940,  service: 'electricien' },
  { id: 48, name: 'Harold Giraud',      photoId: 58, location: 'Bagneux',               specialty: 'Mise en conformité, diagnostic',    experience: 10, interventions: 1890, service: 'electricien' },
  { id: 49, name: 'Issam Chérif',       photoId: 59, location: 'Paris 19e',             specialty: 'Câblage informatique, réseau',      experience: 7,  interventions: 1120, service: 'electricien' },
  { id: 50, name: 'Jonathan Leroy',     photoId: 60, location: 'Antony',                specialty: 'Chauffage électrique, convecteur',  experience: 9,  interventions: 1680, service: 'electricien' },
  { id: 51, name: 'Killian Pons',       photoId: 61, location: 'Paris 17e',             specialty: 'Tableau, différentiel, fusible',    experience: 4,  interventions: 560,  service: 'electricien' },
  { id: 52, name: 'Lionel Caron',       photoId: 62, location: 'Châtillon',             specialty: 'Installation borne recharge VE',    experience: 6,  interventions: 870,  service: 'electricien' },
  { id: 53, name: 'Mehdi Aziz',         photoId: 63, location: 'Paris 11e',             specialty: 'Panne électrique, court-circuit',   experience: 13, interventions: 2870, service: 'electricien' },
  { id: 54, name: 'Nathan Perrot',      photoId: 64, location: 'Montrouge',             specialty: 'Éclairage LED, spots encastrés',    experience: 5,  interventions: 720,  service: 'electricien' },
  { id: 55, name: 'Oscar Hubert',       photoId: 65, location: 'Courbevoie',            specialty: 'Climatisation, pompe à chaleur',    experience: 8,  interventions: 1340, service: 'electricien' },
  { id: 56, name: 'Paul Renaud',        photoId: 66, location: 'Paris 4e',              specialty: 'Interphone, visiophone, accès',     experience: 7,  interventions: 1090, service: 'electricien' },
  { id: 57, name: 'Quentin Sauvage',    photoId: 67, location: 'Nanterre',              specialty: 'Mise aux normes NFC 15-100',        experience: 10, interventions: 1920, service: 'electricien' },
  { id: 58, name: 'Raphaël Comte',      photoId: 68, location: 'Paris 16e',             specialty: 'Domotique, volets roulants, store', experience: 6,  interventions: 980,  service: 'electricien' },
  { id: 59, name: 'Simon Devaux',       photoId: 69, location: 'Levallois-Perret',      specialty: 'Câblage réseau, fibre optique',     experience: 9,  interventions: 1530, service: 'electricien' },
  { id: 60, name: 'Tristan Morin',      photoId: 70, location: 'Paris 8e',              specialty: 'Urgence panne, 24h/24 7j/7',        experience: 11, interventions: 2180, service: 'electricien' },
]

export const allTechnicians: Record<string, Technician[]> = {
  serrurier: serruriers,
  plombier: plombiers,
  electricien: electriciens,
}
