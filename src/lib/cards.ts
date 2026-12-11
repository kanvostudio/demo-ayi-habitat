/**
 * Prépare les données sérialisables des cartes de biens (pour React),
 * avec des images optimisées par Astro (WebP, 3 largeurs).
 */
import { getImage } from 'astro:assets';
import type { Locale } from '../site.config';
import { photos } from '../data/photos';
import { statusLabels, typeLabels, type Property } from '../data/biens';
import { propertyPath } from '../i18n/ui';
import type { CardData } from '../components/islands/PropertyCard';

export async function toCard(p: Property, lang: Locale): Promise<CardData> {
  const photo = photos[p.image];
  const img = await getImage({ src: photo.src, width: 760, height: 507, fit: 'cover', widths: [380, 560, 760], format: 'webp', quality: 62 });
  return {
    slug: p.slug,
    href: propertyPath(lang, p.slug),
    title: p.name[lang],
    type: p.type,
    typeLabel: typeLabels[p.type][lang],
    city: p.city,
    district: p.district,
    price: p.price,
    status: p.status,
    statusLabel: statusLabels[p.status][lang],
    surface: p.surface,
    land: p.land,
    bedrooms: p.bedrooms,
    titled: p.docs.some((d) => (d.key === 'tf' || d.key === 'tfMere') && d.status === 'ok'),
    delivery: p.delivery?.[lang],
    img: {
      src: img.src,
      srcset: img.srcSet.attribute,
      width: Number(img.attributes.width ?? 760),
      height: Number(img.attributes.height ?? 507),
      alt: photo.alt[lang],
    },
  };
}

export function toCards(list: Property[], lang: Locale): Promise<CardData[]> {
  return Promise.all(list.map((p) => toCard(p, lang)));
}
