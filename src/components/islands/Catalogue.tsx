/**
 * Îlot React : catalogue filtrable (ville, type, budget en FCFA ou en EUR, tri).
 * - Rendu côté serveur (liste complète dans le HTML : indexable et lisible sans JS).
 * - Hydraté avec client:visible : React n'est chargé que sur cette page.
 * - Les filtres sont recopiés dans l'URL (?ville=…&type=…) : un lien filtré
 *   peut être partagé sur WhatsApp.
 */
import { useEffect, useMemo, useState } from 'react';
import { EUR_RATE, type Currency } from '../../lib/money';
import PropertyCard, { type CardData } from './PropertyCard';
import Ico from './Ico';

type Lang = 'fr' | 'en';
type Sort = 'recent' | 'price-asc' | 'price-desc';

interface Props {
  cards: CardData[];
  lang: Lang;
  cities: string[];
  types: { value: string; label: string }[];
  whatsappHref: string;
}

const T = {
  fr: {
    legend: 'Filtrer les biens', city: 'Ville', allCities: 'Toutes les villes', type: 'Type de bien', allTypes: 'Tous',
    budget: 'Budget maximum', anyBudget: 'Tous les budgets', upTo: 'Jusqu’à', currency: 'Afficher les prix en', sort: 'Trier par',
    recent: 'Nouveautés', asc: 'Prix croissant', desc: 'Prix décroissant', reset: 'Réinitialiser',
    count: (n: number) => (n === 0 ? 'Aucun bien ne correspond' : n === 1 ? '1 bien correspond' : `${n} biens correspondent`),
    emptyTitle: 'Aucun bien ne correspond à ces critères.',
    emptyText: 'Élargissez votre budget ou dites-nous ce que vous cherchez : de nouveaux biens titrés arrivent chaque mois.',
    emptyCta: 'Décrire ma recherche sur WhatsApp', rate: 'Parité fixe : 1 € = 655,957 FCFA.',
  },
  en: {
    legend: 'Filter properties', city: 'City', allCities: 'All cities', type: 'Property type', allTypes: 'All',
    budget: 'Maximum budget', anyBudget: 'Any budget', upTo: 'Up to', currency: 'Show prices in', sort: 'Sort by',
    recent: 'Newest', asc: 'Price: low to high', desc: 'Price: high to low', reset: 'Reset',
    count: (n: number) => (n === 0 ? 'No matching properties' : n === 1 ? '1 matching property' : `${n} matching properties`),
    emptyTitle: 'No property matches these filters.',
    emptyText: 'Widen your budget or tell us what you are looking for: new titled properties come in every month.',
    emptyCta: 'Describe my search on WhatsApp', rate: 'Fixed peg: €1 = 655.957 CFA francs.',
  },
};

/** Plafonds de budget proposés, dans chaque devise (montants « ronds » pour l'utilisateur). */
const BUDGETS: Record<Currency, number[]> = {
  XOF: [10_000_000, 30_000_000, 60_000_000, 100_000_000],
  EUR: [15_000, 50_000, 100_000, 150_000],
};
const toFcfa = (v: number, c: Currency) => (c === 'EUR' ? v * EUR_RATE : v);

function fmt(v: number, c: Currency, lang: Lang) {
  const n = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(v);
  if (c === 'EUR') return lang === 'fr' ? `${n} €` : `€${n}`;
  return v >= 1_000_000 ? `${new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(v / 1_000_000)} M FCFA` : `${n} FCFA`;
}

export default function Catalogue({ cards, lang, cities, types, whatsappHref }: Props) {
  const t = T[lang];
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [currency, setCurrency] = useState<Currency>('XOF');
  const [budget, setBudget] = useState(0); // plafond dans la devise affichée (0 = aucun)
  const [sort, setSort] = useState<Sort>('recent');

  // Lecture des filtres présents dans l'URL au chargement.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('devise') === 'EUR' ? 'EUR' : 'XOF';
    setCurrency(c);
    if (q.get('ville') && cities.includes(q.get('ville')!)) setCity(q.get('ville')!);
    if (q.get('type') && types.some((x) => x.value === q.get('type'))) setType(q.get('type')!);
    const b = Number(q.get('budget'));
    if (BUDGETS[c].includes(b)) setBudget(b);
    const s = q.get('tri');
    if (s === 'price-asc' || s === 'price-desc') setSort(s);
  }, []);

  // Écriture des filtres dans l'URL (sans recharger la page).
  useEffect(() => {
    const q = new URLSearchParams();
    if (city) q.set('ville', city);
    if (type) q.set('type', type);
    if (budget) q.set('budget', String(budget));
    if (currency === 'EUR') q.set('devise', 'EUR');
    if (sort !== 'recent') q.set('tri', sort);
    const qs = q.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }, [city, type, budget, currency, sort]);

  // Changer de devise garde un plafond équivalent (le plus petit plafond qui couvre l'ancien).
  function changeCurrency(next: Currency) {
    if (next === currency) return;
    if (budget) {
      const fcfa = toFcfa(budget, currency);
      const match = BUDGETS[next].find((v) => toFcfa(v, next) >= fcfa * 0.98);
      setBudget(match ?? 0);
    }
    setCurrency(next);
  }

  const results = useMemo(() => {
    const max = budget ? toFcfa(budget, currency) : Infinity;
    const list = cards.filter((c) => (!city || c.city === city) && (!type || c.type === type) && c.price <= max);
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cards, city, type, budget, currency, sort]);

  const filtered = Boolean(city || type || budget);
  const reset = () => { setCity(''); setType(''); setBudget(0); setSort('recent'); };

  return (
    <div className="catalogue">
      <form className="filters" role="search" aria-label={t.legend} onSubmit={(e) => e.preventDefault()}>
        <div className="filters__row">
          <div className="field">
            <label htmlFor="f-city">{t.city}</label>
            <select id="f-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">{t.allCities}</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-budget">{t.budget}</label>
            <select id="f-budget" value={budget} onChange={(e) => setBudget(Number(e.target.value))}>
              <option value={0}>{t.anyBudget}</option>
              {BUDGETS[currency].map((v) => <option key={v} value={v}>{t.upTo} {fmt(v, currency, lang)}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-sort">{t.sort}</label>
            <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="recent">{t.recent}</option>
              <option value="price-asc">{t.asc}</option>
              <option value="price-desc">{t.desc}</option>
            </select>
          </div>
        </div>

        <div className="filters__row filters__row--chips">
          <fieldset className="chips">
            <legend>{t.type}</legend>
            {[{ value: '', label: t.allTypes }, ...types].map((x) => (
              <label key={x.value || 'all'} className="chip">
                <input type="radio" name="f-type" value={x.value} checked={type === x.value} onChange={() => setType(x.value)} />
                <span>{x.label}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="chips chips--currency">
            <legend>{t.currency}</legend>
            {(['XOF', 'EUR'] as Currency[]).map((c) => (
              <label key={c} className="chip">
                <input type="radio" name="f-currency" value={c} checked={currency === c} onChange={() => changeCurrency(c)} />
                <span>{c === 'XOF' ? 'FCFA' : 'EUR (€)'}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </form>

      <div className="catalogue__bar">
        <p className="catalogue__count" role="status" aria-live="polite"><Ico name="search" /> {t.count(results.length)}</p>
        {filtered ? <button type="button" className="catalogue__reset" onClick={reset}><Ico name="x" /> {t.reset}</button> : null}
      </div>

      {results.length > 0 ? (
        <ul className="prop-grid">
          {results.map((c, i) => <li key={c.slug}><PropertyCard card={c} lang={lang} currency={currency} eager={i < 2} /></li>)}
        </ul>
      ) : (
        <div className="catalogue__empty">
          <p><strong>{t.emptyTitle}</strong></p>
          <p>{t.emptyText}</p>
          <div className="btn-row">
            <a className="btn" href={whatsappHref} target="_blank" rel="noopener">{t.emptyCta}</a>
            <button type="button" className="btn btn--secondary btn--noarrow" onClick={reset}>{t.reset}</button>
          </div>
        </div>
      )}
      <p className="fineprint catalogue__rate">{t.rate}</p>
    </div>
  );
}
