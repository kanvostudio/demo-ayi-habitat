/**
 * Carte d'un bien. Composant React utilisé :
 *  - SANS directive client sur l'accueil et les fiches (HTML statique, 0 Ko de JS) ;
 *  - dans l'îlot Catalogue (filtres).
 */
import { formatPrice, type Currency } from '../../lib/money';
import Ico from './Ico';

export interface CardData {
  slug: string;
  href: string;
  title: string;
  type: string;
  typeLabel: string;
  city: string;
  district: string;
  price: number;
  status: 'disponible' | 'construction' | 'reserve';
  statusLabel: string;
  surface?: number;
  land?: number;
  bedrooms?: number;
  titled: boolean;
  delivery?: string;
  img: { src: string; srcset: string; width: number; height: number; alt: string };
}

const L = {
  fr: { bedrooms: (n: number) => `${n} ch.`, living: 'habitables', land: 'terrain', titled: 'Titre foncier vérifié' },
  en: { bedrooms: (n: number) => `${n} bed`, living: 'living', land: 'land', titled: 'Land title verified' },
};

export default function PropertyCard({ card, lang, currency = 'XOF', eager = false }: { card: CardData; lang: 'fr' | 'en'; currency?: Currency; eager?: boolean }) {
  const t = L[lang];
  const p = formatPrice(card.price, lang, currency);
  const statusClass = card.status === 'disponible' ? 'badge--ok' : card.status === 'construction' ? 'badge--pending' : 'badge--neutral';
  return (
    <article className="prop-card">
      <div className="prop-card__media">
        <img
          src={card.img.src} srcSet={card.img.srcset}
          sizes="(min-width: 88rem) 27rem, (min-width: 64rem) 31vw, (min-width: 40rem) 50vw, 100vw"
          width={card.img.width} height={card.img.height} alt={card.img.alt}
          loading={eager ? 'eager' : 'lazy'} decoding="async"
        />
      </div>
      <div className="prop-card__body">
        <p className="prop-card__badges">
          <span className="badge badge--dark">{card.typeLabel}</span>
          <span className={`badge ${statusClass}`}>{card.statusLabel}</span>
        </p>
        <p className="prop-card__place"><Ico name="map-pin" /> {card.district}, {card.city}</p>
        <h3 className="prop-card__title"><a href={card.href}>{card.title}</a></h3>
        <p className="prop-card__facts">
          {card.bedrooms ? <span><Ico name="bed" /> {t.bedrooms(card.bedrooms)}</span> : null}
          {card.surface ? <span><Ico name="area" /> {card.surface} m² {t.living}</span> : null}
          {card.land ? <span><Ico name="plot" /> {card.land} m² {t.land}</span> : null}
        </p>
        {card.delivery ? <p className="fineprint">{card.delivery}</p> : null}
        <div className="prop-card__foot">
          <p className="price">{p.main}<small>{p.alt}</small></p>
          {card.titled ? <span className="prop-card__tf"><Ico name="shield-check" /> {t.titled}</span> : null}
        </div>
      </div>
    </article>
  );
}
