/**
 * Témoignages FICTIFS (démo). Personnes inventées : pas de photo, initiales seulement.
 * Pour un vrai client : témoignages réels, avec l'accord écrit des personnes.
 */
type L = { fr: string; en: string };

export interface Testimonial {
  initials: string;
  name: string;
  place: L;
  property: L;
  quote: L;
  highlight?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    initials: 'AK', name: 'Aurélie K.', place: { fr: 'Infirmière, Lyon (France)', en: 'Nurse, Lyon (France)' },
    property: { fr: 'Villa 4 chambres, Abomey-Calavi', en: '4-bedroom villa, Abomey-Calavi' },
    quote: {
      fr: "Après une mauvaise expérience avec un terrain vendu deux fois, je ne voulais plus rien acheter à distance. Ici, j'ai reçu le numéro du titre foncier avant de verser un franc, et c'est mon propre notaire qui a tout vérifié.",
      en: 'After a bad experience with a plot sold twice, I didn’t want to buy anything remotely again. Here, I got the land title number before paying a single franc, and my own notary checked everything.',
    },
    highlight: true,
  },
  {
    initials: 'JD', name: 'Jean-Marc D.', place: { fr: 'Ingénieur, Montréal (Canada)', en: 'Engineer, Montreal (Canada)' },
    property: { fr: 'Appartement, Cotonou', en: 'Apartment, Cotonou' },
    quote: {
      fr: "Les visites vidéo le soir, à mon heure, ont tout changé. Je recevais chaque mois les photos du chantier, et je ne payais une échéance qu'une fois l'étape terminée.",
      en: 'Evening video tours, in my own time zone, changed everything. Every month I received photos of the site, and I only paid an instalment once the stage was finished.',
    },
    highlight: true,
  },
  {
    initials: 'FS', name: 'Fatou S.', place: { fr: 'Commerçante, Bruxelles (Belgique)', en: 'Shop owner, Brussels (Belgium)' },
    property: { fr: 'Parcelle 500 m², Abomey-Calavi', en: '500 m² plot, Abomey-Calavi' },
    quote: {
      fr: "J'ai payé ma parcelle en 12 mois. On m'a envoyé une vidéo des bornes posées par le géomètre, puis le titre à mon nom.",
      en: 'I paid for my plot over 12 months. They sent me a video of the surveyor’s boundary markers, then the title in my name.',
    },
    highlight: true,
  },
  {
    initials: 'RA', name: 'Rodrigue A.', place: { fr: 'Comptable, Houston (États-Unis)', en: 'Accountant, Houston (USA)' },
    property: { fr: 'Villa 3 chambres, Sèmè-Podji', en: '3-bedroom villa, Sèmè-Podji' },
    quote: {
      fr: "Tout est passé par le compte bancaire de la société, avec un reçu à chaque versement. Mon frère à Cotonou a signé chez le notaire avec ma procuration.",
      en: 'Every payment went to the company’s bank account, with a receipt each time. My brother in Cotonou signed at the notary with my power of attorney.',
    },
  },
  {
    initials: 'NH', name: 'Nadège H.', place: { fr: 'Pharmacienne, Paris (France)', en: 'Pharmacist, Paris (France)' },
    property: { fr: 'Duplex, Porto-Novo', en: 'Duplex, Porto-Novo' },
    quote: {
      fr: "J'ai pu comparer les prix en euros sans faire de calcul, et tout le dossier foncier m'a été envoyé en PDF avant la visite. C'est rare.",
      en: 'I could compare prices in euros without doing any maths, and the whole land file was sent to me as a PDF before the tour. That’s rare.',
    },
  },
  {
    initials: 'SO', name: 'Serge O.', place: { fr: 'Retraité, Londres (Royaume-Uni)', en: 'Retired, London (UK)' },
    property: { fr: 'Villa, Ouidah', en: 'Villa, Ouidah' },
    quote: {
      fr: "Je prépare mon retour au pays. L'équipe m'a mis en relation avec un notaire et m'a laissé le temps de tout faire vérifier.",
      en: 'I am preparing to move back home. The team put me in touch with a notary and gave me time to have everything checked.',
    },
  },
];
