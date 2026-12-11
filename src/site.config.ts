/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION DU SITE : Ayi Habitat (DÉMO, entreprise fictive)
 * ─────────────────────────────────────────────────────────────
 * Démo Kanvo Studio pour la niche « promoteurs et agences immobilières
 * visant la diaspora ». Toutes les données ci-dessous sont FICTIVES :
 * nom, adresse, numéros, agrément, RCCM. Aucune personne ni aucun
 * programme réels.
 */

export type Locale = 'fr' | 'en';

export const site = {
  /** Nom commercial affiché partout. */
  name: 'Ayi Habitat',
  /** Raison sociale complète (mentions légales). */
  legalName: 'Ayi Habitat SARL (entreprise fictive)',
  /** Phrase d'accroche, par langue. */
  tagline: {
    fr: "Le titre d'abord, la maison ensuite.",
    en: 'Title first, then home.',
  },
  /** Description par défaut (balise meta), 150 à 160 caractères maximum. */
  description: {
    fr: "Villas, appartements et parcelles sous titre foncier à Cotonou, Calavi et Porto-Novo. Achetez depuis l'étranger : visite vidéo, notaire, paiement échelonné.",
    en: 'Villas, apartments and plots with a land title in Cotonou, Calavi and Porto-Novo. Buy from abroad with video tours, a notary and staged payments.',
  },

  /** URL publique définitive, sans barre finale (sert au sitemap et aux canoniques). */
  url: 'https://demo-immo.kanvostudio.com',

  /** Langues actives. */
  locales: ['fr', 'en'] as Locale[],
  defaultLocale: 'fr' as Locale,

  contact: {
    /** Numéros fictifs (format béninois à 10 chiffres). */
    phone: '+2290100000000',
    phoneDisplay: '+229 01 00 00 00 00',
    whatsapp: '2290100000000',
    whatsappMessage: {
      fr: "Bonjour Ayi Habitat, je vis à l'étranger et je souhaite des informations sur vos biens au Bénin.",
      en: "Hello Ayi Habitat, I live abroad and would like information about your properties in Benin.",
    },
    email: 'contact@ayihabitat.example',
    address: {
      street: 'Rue 000 (adresse fictive)',
      district: 'Haie Vive',
      city: 'Cotonou',
      region: 'Littoral',
      postalCode: '',
      country: 'BJ',
    },
    geo: { lat: 6.3554, lng: 2.3936 },
    mapsUrl: 'https://maps.google.com/?q=Haie+Vive,+Cotonou,+B%C3%A9nin',
  },

  /** Horaires (format schema.org), heure de Cotonou (UTC+1, sans heure d'été). */
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
    { days: ['Saturday'], opens: '09:00', closes: '14:00' },
  ],
  openingHoursDisplay: {
    fr: ['Lun – Ven : 8 h – 19 h (heure de Cotonou)', 'Sam : 9 h – 14 h', 'Visites vidéo aussi le soir, sur rendez-vous'],
    en: ['Mon – Fri: 8am – 7pm (Cotonou time)', 'Sat: 9am – 2pm', 'Evening video tours by appointment'],
  },

  /** Réseaux sociaux : vides pour une entreprise fictive (aucun faux lien). */
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  },

  schemaType: 'RealEstateAgent',
  priceRange: '9 500 000 – 145 000 000 FCFA',

  /** Formulaire : vide = mode démo (aucun envoi). */
  form: {
    web3formsKey: '',
  },

  ogImage: '/og-default.jpg',

  /**
   * Entreprise fictive (pas une refonte d'un vrai acteur) : le bandeau
   * « concept non officiel » reste désactivé. La mention « site de
   * démonstration » est dans le pied de page.
   */
  concept: {
    enabled: false,
    realName: '',
  },

  /** Crédit en pied de page. */
  credit: { name: 'Kanvo Studio', url: 'https://kanvostudio.com' },
} as const;

export type Site = typeof site;
