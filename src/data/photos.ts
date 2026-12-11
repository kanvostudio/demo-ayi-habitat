/**
 * Photos (Pexels, licence Pexels : voir CREDITS.md).
 * Téléchargées depuis images.pexels.com en 1600 px de large ; Astro les
 * convertit en WebP aux tailles utiles au moment du build.
 * Aucune photo ne sert de portrait (témoignages : initiales).
 */
import type { ImageMetadata } from 'astro';
import heroVillaJardin from '../assets/photos/hero-villa-jardin.jpg';
import villaTropicale from '../assets/photos/villa-tropicale.jpg';
import villaBlanchePalmier from '../assets/photos/villa-blanche-palmier.jpg';
import residenceBalcons from '../assets/photos/residence-balcons.jpg';
import maisonHublots from '../assets/photos/maison-hublots.jpg';
import maisonPlainPied from '../assets/photos/maison-plain-pied.jpg';
import parcellesLotissement from '../assets/photos/parcelles-lotissement.jpg';
import villaPiscine from '../assets/photos/villa-piscine.jpg';
import chantier from '../assets/photos/chantier.jpg';
import salon from '../assets/photos/salon.jpg';
import visio from '../assets/photos/visio.jpg';
import signature from '../assets/photos/signature.jpg';
import contrat from '../assets/photos/contrat.jpg';
import cotonouAerien from '../assets/photos/cotonou-aerien.jpg';
import quartierHeros from '../assets/photos/quartier-heros.jpg';

export type PhotoKey =
  | 'hero-villa-jardin' | 'villa-tropicale' | 'villa-blanche-palmier' | 'residence-balcons'
  | 'maison-hublots' | 'maison-plain-pied' | 'parcelles-lotissement' | 'villa-piscine' | 'chantier'
  | 'salon' | 'visio' | 'signature' | 'contrat' | 'cotonou-aerien' | 'quartier-heros';

export const photos: Record<PhotoKey, { src: ImageMetadata; alt: { fr: string; en: string } }> = {
  'hero-villa-jardin': { src: heroVillaJardin, alt: { fr: 'Villa blanche à étage, piscine et palmiers dans un jardin clos', en: 'Two-storey white villa with a pool and palm trees in a walled garden' } },
  'villa-tropicale': { src: villaTropicale, alt: { fr: 'Villa blanche à étage derrière son portail, entourée de cocotiers', en: 'White two-storey villa behind its gate, surrounded by coconut palms' } },
  'villa-blanche-palmier': { src: villaBlanchePalmier, alt: { fr: 'Maison de plain-pied neuve au toit rouge, sur une parcelle encore nue', en: 'New single-storey house with a red roof on a still bare plot' } },
  'residence-balcons': { src: residenceBalcons, alt: { fr: 'Petit immeuble résidentiel blanc de quatre niveaux avec balcons', en: 'Small four-storey white residential building with balconies' } },
  'maison-hublots': { src: maisonHublots, alt: { fr: 'Façade de duplex en enduit gris et brique, avec balcon en saillie', en: 'Duplex façade in grey render and brick, with a projecting balcony' } },
  'maison-plain-pied': { src: maisonPlainPied, alt: { fr: 'Maisons de plain-pied à arcades sous les palmiers, allée pavée', en: 'Single-storey arcaded houses under palm trees, paved driveway' } },
  'parcelles-lotissement': { src: parcellesLotissement, alt: { fr: 'Vue aérienne d’un quartier en extension, rues en latérite et parcelles', en: 'Aerial view of an expanding neighbourhood, laterite roads and plots' } },
  'villa-piscine': { src: villaPiscine, alt: { fr: 'Terrasse couverte d’une villa de plain-pied donnant sur une piscine', en: 'Covered terrace of a single-storey villa overlooking a pool' } },
  chantier: { src: chantier, alt: { fr: 'Fondations en parpaings dans une tranchée de terre rouge', en: 'Concrete-block foundations in a red-earth trench' } },
  salon: { src: salon, alt: { fr: 'Salon lumineux, canapé clair devant une grande baie ronde', en: 'Bright living room, light sofa in front of a large round window' } },
  visio: { src: visio, alt: { fr: 'Vue aérienne d’un quartier résidentiel en cours de lotissement', en: 'Aerial view of a residential area being divided into plots' } },
  signature: { src: signature, alt: { fr: 'Mains signant un document posé sur un bureau en bois', en: 'Hands signing a document on a wooden desk' } },
  contrat: { src: contrat, alt: { fr: 'Mains tenant un contrat, lunettes posées à côté', en: 'Hands holding a contract, glasses beside it' } },
  'cotonou-aerien': { src: cotonouAerien, alt: { fr: 'Vue aérienne d’un quartier résidentiel au bord d’une lagune', en: 'Aerial view of a residential area by a lagoon' } },
  'quartier-heros': { src: quartierHeros, alt: { fr: 'Vue aérienne d’un quartier résidentiel : maisons aux toits de tôle, jardins et pistes en latérite', en: 'Aerial view of a residential area: tin-roofed houses, gardens and laterite tracks' } },
};
