# Améliorations suggérées pour `04_demos/_base` (retour de la démo immobilier)

La démo n'a pas modifié la base. Voici ce qui serait utile d'y reporter, du plus important au moins important.

## 1. Décalage de mise en page au chargement (CLS) dans le Header

Le Header ajoute la classe `js-nav` dans un script de module (`Header.astro`, ligne 53). Ce script s'exécute **après** le premier affichage. Sur mobile, le menu sans JS (déplié) s'affiche donc un instant, puis se replie : tout le contenu remonte.

- Mesure sur le catalogue : `main` passait de y = 386 à y = 64 à 191 ms, pour un CLS de 0,369. Le résultat variait d'un passage à l'autre.
- Correctif appliqué dans la démo : un script en ligne placé juste après `<meta charset>` dans le layout.
  ```html
  <script is:inline>document.documentElement.classList.add('js-nav')</script>
  ```
- Résultat : CLS de 0 sur 4 passages, et un score de Performance stable.
- À reporter dans `BaseLayout.astro` de la base, puis supprimer la ligne du Header.

## 2. Préchargement des polices réellement utilisées au-dessus de la ligne de flottaison

Une fiche de bien avait un CLS de 0,116 (« Web font loaded »). La cause : le texte en Public Sans 600 et en IBM Plex Mono changeait de taille au chargement de la police. Le CLS est revenu à 0 en préchargeant, avec `?url` + `<link rel="preload" as="font" crossorigin>` :
- la police des titres ;
- celle du texte en 400 ;
- celle du texte en 600 ;
- la police mono.

Proposition : dans la base, une liste `preloadFonts` déclarée dans `theme` ou dans le layout, que chaque site complète.

## 3. Footer : le bouton WhatsApp perd sa couleur

`.site-footer a { color: inherit }` écrase la couleur de `.btn--whatsapp`. Le bouton se retrouve en texte clair sur vert, avec un contraste de 1,75:1, ce qui fait échouer Lighthouse. Correctif : `.site-footer a:not(.btn)`. Ce point avait déjà été relevé par la démo SAE ; il se reproduit ici.

Le bouton WhatsApp flottant a aussi `color: #fff` sur `#25d366` (environ 2:1). Sur mobile, il n'affiche qu'une icône. Quand le libellé apparaît sur grand écran, la démo passe le texte et l'icône en `#0b3d22`, qui atteint le niveau AA.

## 4. Couleur du focus des champs en dur

`global.css`, ligne 91 : `box-shadow: 0 0 0 3px rgb(217 130 43 / 0.35)` reprend l'ocre de Kanvo. Sur un autre site, l'anneau de focus n'est pas de la bonne couleur. Il faudrait une variable `--color-focus-ring` dans `theme.css`.

## 5. Variables de thème manquantes

- `--font-mono` et `--fs-mono` : utiles pour les références, cotes et prix secondaires. La démo les a ajoutées.
- `--font-button` : les boutons héritent de la police du texte, alors que certains styles les veulent dans la police des titres ou en mono.
- `--radius` et `--radius-card` existent, mais plusieurs composants (chips, badges, galerie) gardent un rayon en dur. Il faudrait les faire passer par les variables.

## 6. Logo et crédit de pied de page configurables

- Un composant `LogoMark` (SVG en ligne) branché sur `site.ts` permettrait de changer de logo sans toucher au Header ni au Footer.
- La ligne « Site de démonstration réalisé par Kanvo Studio » devrait venir de `site.ts`, avec un complément optionnel (« Entreprise, biens et témoignages fictifs »).

## 7. Héritage des en-têtes de page sombres

Les en-têtes de page de la base sont sombres (`on-dark`). La démo les a passés en clair, avec un séparateur. Il faudrait proposer les deux variantes par une prop (`tone="light" | "dark"`) plutôt que par une classe à retirer page par page.

## 8. Icônes

La démo a ajouté `chevron-left`, `chevron-right` (galerie), `file-check`, `shield-check` et `x-circle` (statuts du dossier foncier). Il serait pratique d'étendre `Icon.astro` avec un jeu « immobilier / foncier », ou de documenter comment ajouter une icône Lucide.

## 9. Composant vidéo en boucle réutilisable

`src/components/LoopVideo.astro` applique toutes les règles vidéo du CLAUDE.md :
- `preload="none"` et image d'affiche WebP via `getImage` ;
- lecture automatique seulement à partir de 48rem, sans `Save-Data` ni `prefers-reduced-motion`, quand la vidéo devient visible (IntersectionObserver) ;
- bouton pause/lecture (WCAG 2.2.2) ;
- sources WebM et MP4.

C'est un bon candidat pour devenir un **bloc Kanvo** de la base. Les commandes ffmpeg utilisées sont notées dans `CREDITS.md`.

## 10. Carte de bien statique et îlot de filtres

Le motif « carte rendue en Astro + îlot React qui ne fait que filtrer et trier des données JSON » garde le JS minimal. Il pourrait servir aussi au catalogue de formations (démo école) ou à un annuaire d'entreprises accompagnées (démo SAE). Les filtres sont recopiés dans l'URL avec `history.replaceState`.

## 11. Petits points

- **Hiérarchie des titres :** une page dont le contenu principal est un îlot sans `<h2>` déclenche `heading-order`. La démo ajoute un `<h2 class="sr-only">`.
- **Liens sans href :** un `<a>` sans `href` (bouton de confirmation dont le lien est construit en JS) déclenche `crawlable-anchors`. Il faut toujours donner un `href` de repli.
- **Sous Windows,** `robocopy` renvoie le code 1 quand il a copié des fichiers. Un script de copie de la base qui chaîne avec `&&` s'arrête donc à tort.
- **sharp :** l'attribut `position="center 62%"` sur `<Image fit="cover">` fait planter la transformation (`CouldNotTransformImage`). Il faut utiliser une valeur simple (`center`, `top`…) ou recadrer en CSS avec `object-position`.

## 12. Blocs de la v2 « L'immersion » (2026-12-10) qui pourraient rejoindre la base

- **Menu en panneau sans JS :** lien `href="#menu"` + `:target`, puis le JS ajoute `role="button"`, `aria-expanded`, Échap et le piège du focus. Le panneau marche donc même si le JS ne charge pas en 3G. Voir `src/components/Header.astro`.
- **En-tête superposé au héros :** prop `overlayHeader` du layout. Barre `position: fixed` transparente avec un dégradé `no-repeat`, qui devient pleine après 40 px de défilement. Attention : sans `border-bottom: 0`, le dégradé se répète dans la bordure et dessine une ligne.
- **Galerie horizontale `scroll-snap` :** une grille `grid-auto-flow: column` avec `grid-auto-columns: min(78vw, 24rem)`, alignée sur le conteneur grâce à un `padding-inline` calculé. Les flèches ne s'affichent qu'avec le JS. Classe `.rail` dans `src/styles/immo.css`.
- **Héros vidéo plein écran :** même règles que la boucle vidéo (point 9), plus une image d'affiche servie en `<Image>` `eager` / `fetchpriority="high"` pour le LCP (largeurs 480, 768 et 1280).
- **Libellé court sur mobile :** pour un lien dont le texte change selon la largeur, masquer le libellé long **visuellement** (style `sr-only`) et non avec `display: none`, sinon Lighthouse signale `link-name`.

