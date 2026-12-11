import { site, type Locale } from '../site.config';

/**
 * Chemins de chaque page par langue.
 * Les fiches de biens ont des chemins dynamiques : voir propertyPath().
 */
export const routes = {
  home: { fr: '/', en: '/en/' },
  properties: { fr: '/biens/', en: '/en/properties/' },
  abroad: { fr: '/acheter-depuis-letranger/', en: '/en/buying-from-abroad/' },
  guarantees: { fr: '/garanties/', en: '/en/guarantees/' },
  testimonials: { fr: '/temoignages/', en: '/en/testimonials/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  thanks: { fr: '/merci/', en: '/en/thank-you/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

/** Chemin de la fiche d'un bien. */
export function propertyPath(lang: Locale, slug: string): string {
  return `${routes.properties[lang]}${slug}/`;
}
export function propertyAlternates(slug: string): Record<Locale, string> {
  return { fr: propertyPath('fr', slug), en: propertyPath('en', slug) };
}

/** Liens du menu principal (dans l'ordre). */
export const nav: { key: UIKey; href: Record<Locale, string> }[] = [
  { key: 'nav.properties', href: routes.properties },
  { key: 'nav.abroad', href: routes.abroad },
  { key: 'nav.guarantees', href: routes.guarantees },
  { key: 'nav.testimonials', href: routes.testimonials },
  { key: 'nav.contact', href: routes.contact },
];

/** Textes d'interface (pas le contenu des pages, qui reste dans chaque vue). */
export const ui = {
  fr: {
    'skip': 'Aller au contenu',
    'nav.home': 'Accueil',
    'nav.properties': 'Biens et parcelles',
    'nav.abroad': 'Acheter depuis l’étranger',
    'nav.guarantees': 'Garanties',
    'nav.testimonials': 'Témoignages',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',
    'lang.label': 'Langue',
    'lang.switch': 'English',
    'cta.whatsapp': 'Écrire sur WhatsApp',
    'cta.call': 'Appeler',
    'cta.contact': 'Nous contacter',
    'cta.visio': 'Planifier une visite vidéo',
    'cta.visioShort': 'Visite vidéo',
    'cta.properties': 'Voir les biens',
    'cta.directions': 'Itinéraire',
    'whatsapp.float': 'Discuter sur WhatsApp',
    'form.name': 'Nom complet',
    'form.phone': 'Téléphone / WhatsApp',
    'form.email': 'E-mail (facultatif)',
    'form.subject': 'Objet',
    'form.message': 'Votre message',
    'form.consent': "J'accepte que mes coordonnées soient utilisées pour répondre à ma demande.",
    'form.privacy': 'Voir la politique de confidentialité',
    'form.submit': 'Envoyer ma demande',
    'form.sending': 'Envoi en cours…',
    'form.success': 'Merci, votre message est bien parti. Nous vous répondons sous 24 h ouvrées.',
    'form.error': "L'envoi a échoué. Vérifiez votre connexion ou écrivez-nous sur WhatsApp.",
    'form.demo': 'Démo : ce formulaire n’est relié à aucune boîte e-mail. Aucun message n’a été envoyé.',
    'form.required': 'Champ obligatoire',
    'footer.contact': 'Contact',
    'footer.hours': 'Horaires',
    'footer.explore': 'Explorer',
    'footer.follow': 'Suivez-nous',
    'footer.privacy': 'Confidentialité et mentions légales',
    'footer.rights': 'Tous droits réservés.',
    'footer.credit': 'Site de démonstration réalisé par',
    'footer.fictional': 'Entreprise, biens et témoignages fictifs.',
    'demo.banner': 'Site de démonstration : Ayi Habitat est une entreprise fictive. Aucun bien n’est à vendre. Conçu par Kanvo Studio.',
    'demo.cta': 'Vous voulez le même ? WhatsApp',
    'demo.property': 'Démo : bien, prix et échéancier fictifs. Aucun bien n’est à vendre, ne versez rien.',
    'demo.whatsapp': 'Démo : ce lien ouvre WhatsApp vers Kanvo Studio, le concepteur du site, et non vers un promoteur.',
    'concept.banner': 'Concept non officiel réalisé par Kanvo Studio à titre de démonstration. Ce site n’est pas le site officiel de',
  },
  en: {
    'skip': 'Skip to content',
    'nav.home': 'Home',
    'nav.properties': 'Homes and plots',
    'nav.abroad': 'Buying from abroad',
    'nav.guarantees': 'Guarantees',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'lang.label': 'Language',
    'lang.switch': 'Français',
    'cta.whatsapp': 'Chat on WhatsApp',
    'cta.call': 'Call',
    'cta.contact': 'Contact us',
    'cta.visio': 'Book a video tour',
    'cta.visioShort': 'Video tour',
    'cta.properties': 'See properties',
    'cta.directions': 'Directions',
    'whatsapp.float': 'Chat on WhatsApp',
    'form.name': 'Full name',
    'form.phone': 'Phone / WhatsApp',
    'form.email': 'Email (optional)',
    'form.subject': 'Subject',
    'form.message': 'Your message',
    'form.consent': 'I agree that my details may be used to answer my request.',
    'form.privacy': 'Read the privacy policy',
    'form.submit': 'Send my request',
    'form.sending': 'Sending…',
    'form.success': 'Thank you, your message has been sent. We reply within one business day.',
    'form.error': 'Sending failed. Check your connection or message us on WhatsApp.',
    'form.demo': 'Demo: this form is not connected to a mailbox. No message was sent.',
    'form.required': 'Required field',
    'footer.contact': 'Contact',
    'footer.hours': 'Opening hours',
    'footer.explore': 'Explore',
    'footer.follow': 'Follow us',
    'footer.privacy': 'Privacy and legal notice',
    'footer.rights': 'All rights reserved.',
    'footer.credit': 'Demo website by',
    'footer.fictional': 'Fictional company, properties and testimonials.',
    'demo.banner': 'Demo website: Ayi Habitat is a fictional company. No property is for sale. Designed by Kanvo Studio.',
    'demo.cta': 'Want the same? WhatsApp',
    'demo.property': 'Demo: fictional property, price and payment plan. Nothing is for sale, do not pay anything.',
    'demo.whatsapp': 'Demo: this link opens WhatsApp with Kanvo Studio, the site’s designer, not a developer.',
    'concept.banner': 'Unofficial concept made by Kanvo Studio for demonstration purposes. This is not the official website of',
  },
} as const;

export type UIKey = keyof (typeof ui)['fr'];

/** Renvoie la fonction de traduction pour une langue. */
export function useTranslations(lang: Locale) {
  return (key: UIKey): string => ui[lang][key] ?? ui[site.defaultLocale][key];
}

export const isMultilingual = site.locales.length > 1;

/** Code de langue HTML / Open Graph. */
export const htmlLang: Record<Locale, string> = { fr: 'fr-BJ', en: 'en' };
export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' };

/** Lien WhatsApp avec message prérempli (encodé). */
export function whatsappLink(lang: Locale, message?: string): string {
  // En mode démo, le numéro est celui de Kanvo Studio : on n'envoie jamais
  // de message rédigé au nom d'un client d'Ayi Habitat (entreprise fictive).
  const text = site.demo.enabled ? site.contact.whatsappMessage[lang] : (message ?? site.contact.whatsappMessage[lang]);
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
