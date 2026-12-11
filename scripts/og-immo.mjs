// Image de partage Ayi Habitat (1200 × 630) : photo bornée + cartouche, comme le héros.
// Usage : node scripts/og-immo.mjs
import sharp from 'sharp';
const L = '#9b3a1c', C = '#f4f1eb', I = '#221a16', S = '#e8dfd0';
const borne = (x, y, n, dx, dy) => `<g><circle cx="${x}" cy="${y}" r="7" fill="${L}" stroke="${C}" stroke-width="3"/><rect x="${x + dx}" y="${y + dy}" width="34" height="20" fill="${C}"/><text x="${x + dx + 17}" y="${y + dy + 15}" text-anchor="middle" font-family="Consolas, monospace" font-size="14" fill="${I}">B${n}</text></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="${C}" stroke-width="2.5" stroke-dasharray="12 8"/>
  ${borne(34, 34, 1, 14, 12)}${borne(1166, 34, 2, -48, 12)}${borne(1166, 596, 3, -48, -32)}${borne(34, 596, 4, 14, -32)}
  <g transform="translate(560 250)">
    <rect width="560" height="290" fill="${S}" stroke="${I}" stroke-width="2"/>
    <line x1="0" y1="44" x2="560" y2="44" stroke="${I}" stroke-width="2"/>
    <text x="24" y="29" font-family="Consolas, monospace" font-size="18" fill="${I}">Ayi Habitat · Cotonou · plan n° 2026-01</text>
    <text x="24" y="120" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${I}">Le titre d'abord,</text>
    <text x="24" y="180" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${I}">la maison ensuite.</text>
    <text x="24" y="240" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#5a4e46">Villas et parcelles sous titre foncier vérifié</text>
  </g>
</svg>`;
await sharp('src/assets/photos/hero-villa-jardin.jpg').resize(1200, 630, { fit: 'cover' })
  .composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 78 }).toFile('public/og-default.jpg');
console.log('public/og-default.jpg généré');
