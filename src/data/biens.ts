/**
 * Catalogue de biens FICTIFS (démo). Aucun programme, aucun titre foncier,
 * aucune adresse précise réels : les quartiers servent seulement à situer.
 *
 * Pour un vrai client, ces données viendraient du back-office maison
 * (Cloudflare D1, voir 01_marque/technique.md).
 */
import type { PhotoKey } from './photos';

type L = { fr: string; en: string };
type LL = { fr: string[]; en: string[] };

export type PropertyType = 'villa' | 'appartement' | 'duplex' | 'parcelle';
export type PropertyStatus = 'disponible' | 'construction' | 'reserve';
export type City = 'Cotonou' | 'Abomey-Calavi' | 'Porto-Novo' | 'Ouidah' | 'Sèmè-Podji';
export type DocKey = 'tf' | 'tfMere' | 'morcellement' | 'etat' | 'situation' | 'permis' | 'notaire';
export type DocStatus = 'ok' | 'pending' | 'signing';
export type PaymentPlan = 'built' | 'construction' | 'plot';

export interface Property {
  slug: string;
  name: L;
  type: PropertyType;
  city: City;
  district: string;
  price: number; // FCFA
  status: PropertyStatus;
  delivery?: L;
  surface?: number; // m² habitables
  land?: number; // m² de terrain
  plotDims?: { w: number; d: number }; // mètres (parcelles)
  bedrooms?: number;
  bathrooms?: number;
  image: PhotoKey;
  gallery: PhotoKey[];
  featured?: boolean;
  summary: L;
  description: LL;
  features: LL;
  docs: { key: DocKey; status: DocStatus; date?: string }[];
  payment: PaymentPlan;
  /** Position approximative du quartier (plan de situation). */
  geo: { lat: number; lng: number };
}

export const cities: City[] = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Ouidah', 'Sèmè-Podji'];
export const types: PropertyType[] = ['villa', 'appartement', 'duplex', 'parcelle'];

export const typeLabels: Record<PropertyType, L> = {
  villa: { fr: 'Villa', en: 'Villa' },
  appartement: { fr: 'Appartement', en: 'Apartment' },
  duplex: { fr: 'Duplex', en: 'Duplex' },
  parcelle: { fr: 'Parcelle', en: 'Plot' },
};

export const statusLabels: Record<PropertyStatus, L> = {
  disponible: { fr: 'Disponible', en: 'Available' },
  construction: { fr: 'En construction', en: 'Under construction' },
  reserve: { fr: 'Réservé', en: 'Reserved' },
};

/** Libellés et explications des documents fonciers (vérifiés : voir RECHERCHE_FONCIER.md). */
export const docLabels: Record<DocKey, { title: L; text: L }> = {
  tf: {
    title: { fr: 'Titre foncier', en: 'Land title (titre foncier)' },
    text: {
      fr: "Le seul document qui confère la pleine propriété au Bénin. Son numéro vous est communiqué avant toute réservation pour que vous le fassiez vérifier.",
      en: 'The only document that grants full ownership in Benin. We share its number before any reservation so you can have it checked.',
    },
  },
  tfMere: {
    title: { fr: "Titre foncier du terrain d'assiette", en: 'Land title of the whole site' },
    text: {
      fr: 'Le terrain sur lequel le programme est construit est titré au nom de la société.',
      en: 'The land the project is built on holds a land title in the company’s name.',
    },
  },
  morcellement: {
    title: { fr: 'Morcellement du titre foncier', en: 'Subdivision of the land title' },
    text: {
      fr: 'Chaque parcelle reçoit son propre titre foncier, issu du titre du lotissement. Demande déposée auprès de l’ANDF.',
      en: 'Each plot receives its own land title, split from the subdivision’s title. Application filed with ANDF.',
    },
  },
  etat: {
    title: { fr: 'État descriptif (ANDF)', en: 'Title status report (ANDF “état descriptif”)' },
    text: {
      fr: "Document délivré par l'Agence nationale du domaine et du foncier : propriétaire inscrit, contenance et inscriptions (hypothèque, saisie). Aucune inscription à la date indiquée.",
      en: 'Issued by Benin’s land agency (ANDF): registered owner, area and any entries (mortgage, seizure). No entries on the date shown.',
    },
  },
  situation: {
    title: { fr: 'Situation géographique de la parcelle (ANDF)', en: 'Plot location check (ANDF)' },
    text: {
      fr: "Vérifie que la parcelle n'empiète ni sur le domaine de l'État, ni sur une zone d'utilité publique, ni sur une autre parcelle titrée.",
      en: 'Confirms the plot does not overlap State land, a public-interest zone or another titled plot.',
    },
  },
  permis: {
    title: { fr: 'Permis de construire', en: 'Building permit' },
    text: {
      fr: 'Délivré par la mairie de la commune. Copie remise avec le dossier.',
      en: 'Issued by the town hall. A copy is included in your file.',
    },
  },
  notaire: {
    title: { fr: 'Acte de vente notarié et mutation', en: 'Notarised deed of sale and transfer' },
    text: {
      fr: "Signé chez le notaire de votre choix, qui fait ensuite muter le titre foncier à votre nom. Possible à distance, par procuration.",
      en: 'Signed before the notary of your choice, who then transfers the land title to your name. Can be done remotely by power of attorney.',
    },
  },
};

export const docStatusLabels: Record<DocStatus, L> = {
  ok: { fr: 'Vérifié', en: 'Verified' },
  pending: { fr: 'En cours', en: 'In progress' },
  signing: { fr: 'À la signature', en: 'At signing' },
};

/** Échéanciers types (montants en % du prix). Exemples commerciaux fictifs. */
export const paymentPlans: Record<PaymentPlan, { pct: number; label: L }[]> = {
  built: [
    { pct: 10, label: { fr: 'Réservation (contrat de réservation)', en: 'Reservation (reservation agreement)' } },
    { pct: 40, label: { fr: 'Signature de l’acte chez le notaire', en: 'Signing of the deed at the notary' } },
    { pct: 50, label: { fr: 'Solde en 6 à 12 mensualités, avant remise des clés', en: 'Balance in 6 to 12 monthly instalments, before handover' } },
  ],
  construction: [
    { pct: 20, label: { fr: 'Réservation et signature chez le notaire', en: 'Reservation and signing at the notary' } },
    { pct: 25, label: { fr: 'Gros œuvre terminé (photos et vidéo envoyées)', en: 'Structural work completed (photos and video sent)' } },
    { pct: 25, label: { fr: 'Toiture posée, bâtiment hors d’eau', en: 'Roof installed, building weathertight' } },
    { pct: 30, label: { fr: 'Finitions et remise des clés', en: 'Finishing and handover of keys' } },
  ],
  plot: [
    { pct: 30, label: { fr: 'Réservation de la parcelle', en: 'Plot reservation' } },
    { pct: 70, label: { fr: 'Solde en 12 mensualités maximum, puis acte notarié', en: 'Balance in up to 12 monthly instalments, then notarised deed' } },
  ],
};

export const properties: Property[] = [
  {
    slug: 'residence-les-flamboyants-t3',
    name: { fr: 'Résidence Les Flamboyants, appartement 3 pièces', en: 'Les Flamboyants Residence, 2-bedroom apartment' },
    type: 'appartement', city: 'Cotonou', district: 'Fidjrossè',
    price: 58_500_000, status: 'construction',
    delivery: { fr: 'Livraison prévue : fin 2027', en: 'Expected handover: late 2027' },
    surface: 96, bedrooms: 2, bathrooms: 2,
    image: 'residence-balcons', gallery: ['residence-balcons', 'salon', 'chantier'], featured: true,
    summary: {
      fr: 'Petite résidence de 12 appartements, à quelques minutes de la plage. Idéal pour un pied-à-terre ou un investissement locatif.',
      en: 'A small 12-unit residence a few minutes from the beach. Ideal as a home base or a rental investment.',
    },
    description: {
      fr: [
        "Les Flamboyants est une résidence fictive de 12 appartements sur trois niveaux, conçue pour les familles de la diaspora qui veulent un pied-à-terre à Cotonou, et pour ceux qui souhaitent le louer le reste de l'année.",
        'Chaque appartement dispose d’un grand balcon, d’une cuisine fermée et d’une place de parking. Les parties communes sont gardiennées et équipées d’une citerne et d’un groupe électrogène.',
      ],
      en: [
        'Les Flamboyants is a fictional 12-unit residence over three floors, designed for diaspora families who want a home base in Cotonou, and for those who wish to rent it out the rest of the year.',
        'Each apartment has a large balcony, a separate kitchen and a parking space. Common areas have a caretaker, a water tank and a backup generator.',
      ],
    },
    features: {
      fr: ['Balcon de 12 m²', 'Place de parking', 'Gardiennage 24 h/24', 'Citerne et groupe électrogène', 'Gestion locative possible'],
      en: ['12 m² balcony', 'Parking space', '24/7 caretaker', 'Water tank and backup generator', 'Rental management available'],
    },
    docs: [
      { key: 'tfMere', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-11-24' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'construction',
    geo: { lat: 6.357, lng: 2.37 },
  },
  {
    slug: 'villa-les-manguiers-togba',
    name: { fr: 'Villa Les Manguiers, 4 chambres', en: 'Les Manguiers Villa, 4 bedrooms' },
    type: 'villa', city: 'Abomey-Calavi', district: 'Togba',
    price: 85_000_000, status: 'disponible',
    surface: 185, land: 400, bedrooms: 4, bathrooms: 3,
    image: 'villa-tropicale', gallery: ['villa-tropicale', 'salon', 'contrat'], featured: true,
    summary: {
      fr: 'Villa terminée sur 400 m² de terrain titré, jardin arboré, quartier calme et en pleine croissance.',
      en: 'Completed villa on a 400 m² titled plot, with a leafy garden, in a quiet and fast-growing area.',
    },
    description: {
      fr: [
        'Une villa de plain-pied lumineuse, livrée et prête à habiter : séjour traversant, cuisine équipée, quatre chambres dont une suite parentale.',
        'Le terrain est clôturé et planté de manguiers. Le titre foncier est individuel : il sera muté à votre nom par le notaire après la signature.',
      ],
      en: [
        'A bright single-storey villa, finished and ready to move in: through living room, fitted kitchen and four bedrooms including a master suite.',
        'The plot is walled and planted with mango trees. The land title is individual: the notary will transfer it to your name after signing.',
      ],
    },
    features: {
      fr: ['Suite parentale', 'Cuisine équipée', 'Jardin clôturé', 'Forage et citerne', 'Garage 2 voitures'],
      en: ['Master suite', 'Fitted kitchen', 'Walled garden', 'Borehole and water tank', 'Two-car garage'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-12-02' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'built',
    geo: { lat: 6.47, lng: 2.31 },
  },
  {
    slug: 'parcelles-horizon-zopah',
    name: { fr: 'Parcelles Horizon, 500 m²', en: 'Horizon plots, 500 m²' },
    type: 'parcelle', city: 'Abomey-Calavi', district: 'Zopah',
    price: 9_500_000, status: 'disponible',
    land: 500, plotDims: { w: 20, d: 25 },
    image: 'parcelles-lotissement', gallery: ['parcelles-lotissement', 'cotonou-aerien'], featured: true,
    summary: {
      fr: 'Lotissement de 40 parcelles bornées, voies tracées, à acheter comptant ou en 12 mensualités.',
      en: 'A 40-plot subdivision with boundary markers and laid-out roads, payable in cash or in 12 monthly instalments.',
    },
    description: {
      fr: [
        "Les Parcelles Horizon (programme fictif) sont 40 terrains de 500 m² bornés par un géomètre, le long de voies de 12 m déjà tracées.",
        'Le lotissement repose sur un titre foncier unique, en cours de morcellement : chaque acheteur reçoit le titre foncier individuel de sa parcelle, remis par le notaire.',
      ],
      en: [
        'Horizon plots (a fictional project) are 40 plots of 500 m², marked out by a surveyor along 12 m roads already laid out.',
        'The subdivision sits on a single land title that is being split: each buyer receives the individual land title for their plot from the notary.',
      ],
    },
    features: {
      fr: ['Bornage par géomètre', 'Voies de 12 m', 'Électricité en bordure', 'Visite vidéo du bornage', 'Paiement en 12 mois'],
      en: ['Surveyor boundary markers', '12 m roads', 'Electricity at the plot edge', 'Video tour of the markers', '12-month payment plan'],
    },
    docs: [
      { key: 'tfMere', status: 'ok' },
      { key: 'morcellement', status: 'pending' },
      { key: 'etat', status: 'ok', date: '2026-11-18' },
      { key: 'situation', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'plot',
    geo: { lat: 6.46, lng: 2.34 },
  },
  {
    slug: 'duplex-ouando',
    name: { fr: 'Duplex Ouando, 3 chambres', en: 'Ouando duplex, 3 bedrooms' },
    type: 'duplex', city: 'Porto-Novo', district: 'Ouando',
    price: 62_000_000, status: 'disponible',
    surface: 150, land: 300, bedrooms: 3, bathrooms: 3,
    image: 'maison-hublots', gallery: ['maison-hublots', 'salon', 'contrat'],
    summary: {
      fr: 'Duplex au style contemporain, terrasse à l’étage, à quelques minutes du centre de Porto-Novo.',
      en: 'Contemporary duplex with an upstairs terrace, a few minutes from central Porto-Novo.',
    },
    description: {
      fr: [
        'Rez-de-chaussée ouvert sur le jardin, trois chambres à l’étage chacune avec sa salle d’eau, et une terrasse couverte pour les soirées.',
        'Le bien est livré, titré et prêt à la visite vidéo.',
      ],
      en: [
        'Open-plan ground floor onto the garden, three upstairs bedrooms each with its own shower room, and a covered terrace for evenings.',
        'The property is finished, titled and ready for a video tour.',
      ],
    },
    features: {
      fr: ['3 chambres avec salle d’eau', 'Terrasse couverte', 'Jardin', 'Quartier résidentiel'],
      en: ['3 bedrooms with en-suite', 'Covered terrace', 'Garden', 'Residential area'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-11-30' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'built',
    geo: { lat: 6.5, lng: 2.64 },
  },
  {
    slug: 'villa-oceane-ouidah',
    name: { fr: 'Villa Océane, 5 chambres et piscine', en: 'Océane Villa, 5 bedrooms and pool' },
    type: 'villa', city: 'Ouidah', district: 'Route des Pêches',
    price: 145_000_000, status: 'reserve',
    surface: 260, land: 800, bedrooms: 5, bathrooms: 5,
    image: 'villa-piscine', gallery: ['villa-piscine', 'salon', 'contrat'],
    summary: {
      fr: 'Villa de standing proche de la mer, piscine et grand jardin. Réservée par une famille de la diaspora.',
      en: 'Upscale villa near the sea, with a pool and large garden. Reserved by a diaspora family.',
    },
    description: {
      fr: [
        'Cinq suites, une piscine et 800 m² de jardin entre Ouidah et l’océan. Un projet pensé pour la famille et pour la location saisonnière.',
        'Ce bien est réservé : il reste affiché pour montrer le type de villas que nous livrons.',
      ],
      en: [
        'Five suites, a pool and 800 m² of garden between Ouidah and the ocean. Designed for family use and seasonal rentals.',
        'This property is reserved: it stays listed to show the kind of villas we deliver.',
      ],
    },
    features: {
      fr: ['5 suites', 'Piscine', 'Jardin de 800 m²', 'Logement de gardien'],
      en: ['5 suites', 'Swimming pool', '800 m² garden', 'Caretaker’s lodge'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-10-15' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'built',
    geo: { lat: 6.34, lng: 2.09 },
  },
  {
    slug: 'villa-palmeraie-seme-podji',
    name: { fr: 'Villa Palmeraie, 3 chambres', en: 'Palmeraie Villa, 3 bedrooms' },
    type: 'villa', city: 'Sèmè-Podji', district: 'Ekpè',
    price: 48_000_000, status: 'construction',
    delivery: { fr: 'Livraison prévue : mi-2027', en: 'Expected handover: mid-2027' },
    surface: 130, land: 300, bedrooms: 3, bathrooms: 2,
    image: 'villa-blanche-palmier', gallery: ['villa-blanche-palmier', 'chantier', 'salon'],
    summary: {
      fr: 'Villa compacte et moderne en construction, payable selon l’avancement du chantier.',
      en: 'Compact modern villa under construction, paid as the work progresses.',
    },
    description: {
      fr: [
        'Trois chambres, un séjour ouvert et une toiture-terrasse accessible. Vous suivez le chantier par photos et vidéo chaque mois.',
        'Chaque échéance correspond à une étape terminée et constatée : vous ne payez jamais en avance sur les travaux.',
      ],
      en: [
        'Three bedrooms, an open living area and an accessible roof terrace. You follow the work through monthly photos and video.',
        'Each instalment matches a completed, documented stage: you never pay ahead of the work.',
      ],
    },
    features: {
      fr: ['Toiture-terrasse', 'Suivi de chantier mensuel', 'Paiement à l’avancement', 'Proche de la route Cotonou–Porto-Novo'],
      en: ['Roof terrace', 'Monthly site updates', 'Pay-as-built schedule', 'Near the Cotonou–Porto-Novo road'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-11-12' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'construction',
    geo: { lat: 6.38, lng: 2.57 },
  },
  {
    slug: 'parcelle-agla-300',
    name: { fr: 'Parcelle Agla, 300 m²', en: 'Agla plot, 300 m²' },
    type: 'parcelle', city: 'Cotonou', district: 'Agla',
    price: 36_000_000, status: 'disponible',
    land: 300, plotDims: { w: 15, d: 20 },
    image: 'cotonou-aerien', gallery: ['cotonou-aerien', 'parcelles-lotissement'],
    summary: {
      fr: 'Rare : une parcelle titrée en ville, dans un quartier résidentiel desservi.',
      en: 'Rare: a titled plot in the city, in a well-served residential area.',
    },
    description: {
      fr: [
        'Terrain de 300 m² (15 × 20 m) sur une voie praticable, déjà raccordable à l’eau et à l’électricité.',
        'Titre foncier individuel, état descriptif récent et contrôle de situation géographique : le dossier complet vous est envoyé avant la visite.',
      ],
      en: [
        '300 m² plot (15 × 20 m) on a usable road, ready for water and power connections.',
        'Individual land title, recent status report and location check: the full file is sent to you before the tour.',
      ],
    },
    features: {
      fr: ['Titre foncier individuel', 'Eau et électricité raccordables', 'Quartier résidentiel', 'Accompagnement pour construire'],
      en: ['Individual land title', 'Water and power available', 'Residential area', 'Support to build'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-12-04' },
      { key: 'situation', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'plot',
    geo: { lat: 6.39, lng: 2.39 },
  },
  {
    slug: 'villa-les-cocotiers-akassato',
    name: { fr: 'Villa Les Cocotiers, 4 chambres', en: 'Les Cocotiers Villa, 4 bedrooms' },
    type: 'villa', city: 'Abomey-Calavi', district: 'Akassato',
    price: 72_000_000, status: 'disponible',
    surface: 170, land: 450, bedrooms: 4, bathrooms: 3,
    image: 'maison-plain-pied', gallery: ['maison-plain-pied', 'salon', 'contrat'],
    summary: {
      fr: 'Villa à étage, toit de tuiles et grand jardin planté de cocotiers.',
      en: 'Two-storey villa with a tiled roof and a large garden of coconut palms.',
    },
    description: {
      fr: [
        'Séjour sous arcades, quatre chambres, véranda à l’étage. Le jardin de 450 m² offre la place pour une annexe ou une piscine.',
        'Le bien est titré, livré et visitable en vidéo dès cette semaine.',
      ],
      en: [
        'Arched living room, four bedrooms and an upstairs veranda. The 450 m² garden leaves room for an annex or a pool.',
        'The property is titled, completed and available for a video tour this week.',
      ],
    },
    features: {
      fr: ['Véranda à l’étage', 'Jardin de 450 m²', 'Cuisine extérieure', 'Forage'],
      en: ['Upstairs veranda', '450 m² garden', 'Outdoor kitchen', 'Borehole'],
    },
    docs: [
      { key: 'tf', status: 'ok' },
      { key: 'etat', status: 'ok', date: '2026-11-27' },
      { key: 'situation', status: 'ok' },
      { key: 'permis', status: 'ok' },
      { key: 'notaire', status: 'signing' },
    ],
    payment: 'built',
    geo: { lat: 6.5, lng: 2.36 },
  },
];

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

/** Référence de dossier affichée en mono (AH-0001…), dans l'ordre du catalogue. */
export function propertyRef(slug: string): string {
  const i = properties.findIndex((p) => p.slug === slug);
  return `AH-${String(i + 1).padStart(4, '0')}`;
}
