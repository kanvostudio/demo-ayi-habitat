/**
 * Prix en FCFA (XOF) et conversion en euros.
 * Le franc CFA (UEMOA) a une parité FIXE avec l'euro : 1 € = 655,957 FCFA.
 * La conversion est donc exacte, et non une estimation de marché.
 */
export const EUR_RATE = 655.957;

export type Currency = 'XOF' | 'EUR';
type Lang = 'fr' | 'en';

const nf = (lang: Lang) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 0 });

export function toEur(fcfa: number): number {
  return fcfa / EUR_RATE;
}

/** 58 500 000 FCFA */
export function formatFcfa(fcfa: number, lang: Lang): string {
  return `${nf(lang).format(fcfa)} FCFA`;
}

/** ≈ 89 200 € (arrondi à la centaine) */
export function formatEur(fcfa: number, lang: Lang, approx = true): string {
  const eur = Math.round(toEur(fcfa) / 100) * 100;
  const s = lang === 'fr' ? `${nf(lang).format(eur)} €` : `€${nf(lang).format(eur)}`;
  return approx ? `≈ ${s}` : s;
}

/** Montant principal et secondaire selon la devise choisie. */
export function formatPrice(fcfa: number, lang: Lang, currency: Currency = 'XOF'): { main: string; alt: string } {
  return currency === 'EUR'
    ? { main: formatEur(fcfa, lang, false), alt: formatFcfa(fcfa, lang) }
    : { main: formatFcfa(fcfa, lang), alt: formatEur(fcfa, lang) };
}
