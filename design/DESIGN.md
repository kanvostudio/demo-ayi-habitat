# DESIGN.md : Ayi Habitat (démo Immobilier diaspora)

Statut : version 1 **validée par l'utilisateur le 2026-12-09**. **Refonte « L'immersion »** demandée le même jour (section « Structure » ci-dessous) : maquette de l'accueil **validée par l'utilisateur le 2026-12-09**, toutes les pages refaites le 2026-12-10 (passe unslop, Lighthouse mobile 97 à 100, registre rempli).

Point de départ : `ui-ux-pro-max` (« Hero-Centric », Glassmorphism, sarcelle et bleu, Cinzel / Josefin Sans). Tout est écarté sauf le principe d'un héros dominant avec un seul CTA. Le verre dépoli et la sarcelle font « application fintech », et Cinzel fait « hôtel de luxe ». La piste « Legal Professional » (serif et sans-serif sobre) a orienté le choix des polices. Moodboard : `design/moodboard.md`.

## Direction (5 lignes)

- **Produit :** le site d'un promoteur et lotisseur fictif de Cotonou, qui vend maisons et parcelles à des Béninois de la diaspora et leur prouve, document par document, que le terrain est réellement à vendre.
- **Caractère :** vérifiable, posé, terrien.
- **Monde :** le dossier du géomètre et du notaire : plan de bornage sur papier calque, bornes numérotées, cotes, références de titre foncier, tampon ; et la latérite rouge des parcelles du sud du Bénin.
- **Moments :** (1) le héros en **feuille de plan** : grande photo d'une maison, bornée aux quatre coins (B1 à B4) avec une limite en pointillés, et un cartouche de plan qui porte le titre ; (2) sur chaque fiche, le **dossier foncier** : les documents rangés comme les intercalaires d'une chemise, chacun avec son statut, et un tampon « Vérifié » à la date de la vérification.
- **Signature :** **la borne**, une petite croix de géomètre avec son numéro (B1, B2…), placée aux coins des photos importantes et reliée par un fin trait en pointillés latérite. Un seul détail, partout le même.


## Structure : refonte « L'immersion » (2026-12-09)

Pourquoi : les trois démos v1 partageaient le même squelette (barre de menu classique, héros texte + photo avec un encart qui chevauche, conteneur de 1140 px, fond clair, bouton plein + contour, pastille WhatsApp flottante). Ayi Habitat devient l'archétype **L'immersion** : un site sombre, où l'on entre dans le quartier avant de lire.

On garde : le nom, les contenus, les pages, le catalogue filtrable, la palette (latérite, bistre, sable, calque), Newsreader + Public Sans + IBM Plex Mono. **La borne reste la signature, en plus discret** : une petite croix latérite devant les références mono (`+ AH-0003`) et la numérotation B1 à B5 du parcours. Plus de bornes aux quatre coins des photos, plus de cartouche, plus de tampon incliné sur l'accueil.

### Les 8 axes

| Axe | Ayi Habitat v2 « L'immersion » | v1 (squelette commun aux 3 démos) |
|---|---|---|
| **Menu** | Logo **centré**. Bouton « Menu » à gauche, **y compris sur ordinateur**, qui ouvre un panneau sombre plein écran (liens en Newsreader, grands). À droite, seulement « Visite vidéo » en lien discret. Barre **transparente** au-dessus du héros, qui prend le fond bistre après défilement. | Barre classique : logo à gauche, 5 liens, « EN », bouton plein |
| **Héros** | **Vidéo plein écran** (100 % de la largeur et de la hauteur, `100svh`), sans cadre ni encart. Titre court **centré en bas** de l'écran, une ligne de référence mono au-dessus, **un seul** appel à l'action en lien souligné. Dégradé sombre en bas pour la lisibilité. | Texte à gauche, photo à droite, élément qui chevauche |
| **Grille** | **Pleine largeur**, sections bord à bord, beaucoup d'air. Les biens en vedette forment une **galerie à défilement horizontal** (`scroll-snap`, natif, flèches précédent/suivant en ~15 lignes de JS). Texte en colonnes étroites décalées, jamais dans une boîte. | Conteneur centré de 1140 px |
| **Clair / sombre** | **Sombre** partout : fond bistre profond, textes sable et calque. Une seule bande latérite pleine (l'appel final). | Clair |
| **Images** | Photos **bord à bord**, sans cadre, sans filet, sans ombre ; légende mono en dessous. | Photos encadrées, bornes aux coins |
| **Formes** | **Filets fins** de 1 px (sable à 16 %) et angles vifs ; aucune carte, aucun encadré, aucun rayon. | Cartes, angles de 2 px, double filet |
| **Boutons** | **Liens soulignés** très fins (1 px, décalés) + flèche `→`. Références en petites capitales Plex Mono. Aucun bouton plein. | Bouton plein + contour |
| **WhatsApp** | **Icône ronde discrète** (contour fin, 40 px) dans le panneau du menu et en bas de page, à côté du numéro. Pas de pastille verte flottante. | Pastille verte flottante avec texte |

Écart avec chacun des sites du registre : 8 axes sur 8 par rapport au squelette v1. Par rapport aux refontes en cours, à recouper quand leurs lignes seront remplies : « L'affiche » (SAE) et « Le journal » (École) n'ont pas de héros vidéo ni de mode sombre, et « Le journal » met son menu sous le logo centré, alors qu'ici il est caché derrière un bouton.

### Palette en mode sombre (contrastes calculés, WCAG 2.1)

| Rôle | Code | Sur fond `#15100D` | Sur surface `#1E1713` |
|---|---|---|---|
| Fond : bistre profond | `#15100D` | | |
| Surface (bandes alternées) | `#1E1713` | | |
| Titres : calque | `#F4F1EB` | 16,8:1 | 15,7:1 |
| Texte : sable | `#E8DFD0` | 14,3:1 | 13,4:1 |
| Texte secondaire : sable éteint | `#B3A594` | 7,9:1 | 7,4:1 |
| Liens, accents texte : latérite au soleil | `#D9774F` | 6,0:1 | 5,7:1 |
| Latérite (décor : borne, filet, bande pleine) | `#9B3A1C` | 2,7:1, **jamais pour du texte** sur fond sombre | |
| Calque sur latérite (bande d'appel) | | 6,2:1 sur `#9B3A1C` | |
| Statut vérifié | `#8CC59A` | 9,5:1 | 8,9:1 |
| Statut en cours | `#E2B45C` | 9,8:1 | 9,2:1 |
| Erreur | `#F08A7E` | 7,8:1 | 7,3:1 |
| Filets | `rgb(232 223 208 / 0.16)` | décoratif | |

Texte sur la vidéo : calque `#F4F1EB` sur un dégradé qui descend à `#15100D` à 85 % d'opacité, au moins. Contraste vérifié sur l'image d'affiche dans Lighthouse.

### Vidéo du héros

- Pexels [34494551](https://www.pexels.com/video/34494551/), auteur « K » : survol lent d'un quartier résidentiel (pistes en latérite, toits de tôle, jardins), crédible pour la périphérie de Cotonou. Présentée comme vidéo d'illustration.
- 960 × 540, 12 s en aller-retour, sans son. MP4 H.264 1,3 Mo, WebM VP9 1,3 Mo.
- Image d'affiche WebP (image 0,2 s) servie en `<Image>` prioritaire : c'est elle, l'élément LCP.
- `preload="none"`. Lecture seulement à partir de 48rem de large, sans `Save-Data` ni `prefers-reduced-motion`. Sur mobile : l'affiche seule. Bouton pause discret en bas à droite (WCAG 2.2.2).

### Accueil, de haut en bas

1. Héros vidéo plein écran : « Le titre d'abord, la maison ensuite. » et le lien « Planifier une visite vidéo → ».
2. Déclaration : une grande phrase en Newsreader sur toute la largeur (« Nous ne vendons que des biens dont le titre foncier a été vérifié… »), ligne de chiffres en mono dessous (8 biens titrés sur 8, notaire au choix, paiement par virement).
3. Galerie horizontale des biens : grandes photos bord à bord (format 4:5), référence mono, nom, quartier, prix FCFA et €. Dernière diapositive : lien « Les 8 biens et parcelles → ».
4. Ce que nous vérifions : quatre lignes séparées par des filets fins, en très grand, sans tableau ni encadré.
5. Photo du chantier bord à bord (21:9 sur ordinateur), légende mono, puis le paiement à l'avancement en deux colonnes étroites.
6. Le parcours B1 à B5 : une ligne horizontale de cinq bornes sur ordinateur, verticale sur mobile.
7. Une seule citation en grand (Newsreader italique), avec initiales et la mention « témoignage fictif ».
8. Bande latérite pleine largeur : « Visitez un bien ce week-end, sans prendre l'avion », lien souligné, icône WhatsApp.
9. Pied de page sombre, en colonnes, avec l'icône WhatsApp ronde.

## Palette « Latérite et calque »

| Rôle | Nom | Code | Usage |
|---|---|---|---|
| Fond | Calque | `#F4F1EB` | Fond général |
| Fond alterné | Sable | `#E8DFD0` | Sections alternées, cartouche, chemise du dossier |
| Texte, zones sombres | Encre bistre | `#221A16` | Texte, pied de page, bandeau diaspora |
| Texte secondaire | Bistre clair | `#5A4E46` | Légendes, références, méta |
| Action et signature | Latérite | `#9B3A1C` | Bouton principal, bornes, pointillés, tampon, liens |
| Statut validé | Vert dossier | `#2E6B3F` | « Titre foncier vérifié » (usage fonctionnel uniquement) |
| Statut en cours | Ambre | `#8A5A00` | « En cours », « Morcellement en cours » (fonctionnel) |
| Filets | Trait | `#D8CBB6` | Bordures, séparateurs, grille du plan |

Contrastes calculés (WCAG 2.1) :

| Paire | Ratio | Niveau |
|---|---|---|
| Encre bistre sur calque | 15,2:1 | AAA |
| Bistre clair sur calque | 7,1:1 | AAA |
| Latérite sur calque (liens, prix) | 6,2:1 | AA (AAA en grand) |
| Blanc sur latérite (bouton principal) | 7,0:1 | AAA |
| Calque sur encre bistre (pied de page) | 15,2:1 | AAA |
| Encre bistre sur sable | 13,0:1 | AAA |
| Bistre clair sur sable | 6,1:1 | AA |
| Latérite sur sable | 5,3:1 | AA |
| Vert dossier sur calque | 5,7:1 | AA |
| Ambre sur calque | 5,3:1 | AA |

Ce qui disparaît par rapport à la version construite : le **vert lagune et le laiton**. Ils étaient trop proches du vert tableau et du jaune soleil de la démo École, et le laiton faisait « or de luxe ». Pas de dégradé, pas de verre dépoli, pas d'ombre colorée. Une seule ombre est autorisée, courte et neutre, sous le cartouche du héros.

## Polices

- **Titres : Newsreader** (serif éditoriale à grandes capitales, registre « acte » ou « journal officiel » sans raideur), graisses 500 et 600, via `@fontsource/newsreader` (sous-ensemble latin).
- **Texte : Public Sans** (conçue pour les sites publics américains : neutre, lisible et digne de confiance), 400 et 600, via `@fontsource/public-sans`.
- **Références : IBM Plex Mono 500**, réservée aux références qu'on pourrait recopier (n° de bien `AH-0007`, cotes `20,00 m`, statut d'un document, heure d'un créneau), via `@fontsource/ibm-plex-mono`. Jamais pour des titres ni des paragraphes.
- Prix en `tabular-nums`. Casse de phrase partout, pas de capitales espacées, sauf la ligne de référence du cartouche en mono.
- Poids visé : environ 85 Ko de WOFF2, `font-display: swap`, préchargement de Newsreader 600 seule.

## Héros (accueil) : la feuille de plan (v1, remplacé par la section « Structure »)

- **Ordinateur :** une feuille encadrée d'un filet bistre (marge de 12 px, comme un tirage de plan). La photo de la maison remplit la feuille. Aux quatre coins de la photo, des **bornes B1 à B4** reliées par une limite en pointillés latérite, en retrait de 24 px. En bas à droite, le **cartouche** (fond sable, filets fins, ~420 px de large) contient :
  - la ligne de référence en mono : `AYI HABITAT · COTONOU · PLAN N° 2026-01` ;
  - le titre en Newsreader : « Le titre d'abord, la maison ensuite. » ;
  - une phrase : « Nous ne vendons que des biens dont le titre foncier a été vérifié, et nous vous montrons chaque document avant le premier versement. » ;
  - le bouton latérite « Planifier une visite vidéo » et le lien « Voir les biens et parcelles ».
- **Mobile :** la photo en 4:3 avec ses quatre bornes, puis le cartouche en pleine largeur juste dessous. Le bouton reste visible sans défiler sur un écran de 667 px.
- **Pas de vidéo** dans le héros : les bornes et la limite doivent tomber sur une image fixe. **Vidéo validée** dans la section « Visite vidéo » : boucle Pexels de 10 à 15 s, sans son, 720p maximum, moins de 2 Mo (H.264 et WebM), avec image d'affiche ; pas de lecture automatique si `prefers-reduced-motion` ou `Save-Data`.

## Style des sections (v1 ; les fiches et le dossier foncier restent la référence)

- **Ce que nous vérifions** (juste après le héros) : pas de rangée de trois cartes à icônes. C'est un **registre** sur fond sable, en quatre lignes : document, ce qu'il prouve, où on le vérifie (ANDF, notaire, mairie), et un statut en mono « vérifié ».
- **Biens mis en avant :** trois **rangées éditoriales** larges. Photo à gauche (bornée aux coins), nom en Newsreader, ligne mono `AH-0003 · Fidjrossè · 285 m² · TF vérifié`, prix en FCFA avec l'équivalent en euros. Le catalogue garde sa grille de cartes, qui sert à filtrer.
- **Acheter depuis l'étranger :** les sept étapes forment un **tracé** de bornes numérotées, reliées par un pointillé latérite (vertical sur mobile, en zigzag sur deux colonnes sur ordinateur).
- **Fiche de bien :** le second moment, le **dossier foncier**. C'est une chemise sable avec un intercalaire par document (TF, état descriptif, situation géographique, permis, acte notarié), chacun avec un statut coloré et une ligne « ce que ça prouve ». Le tampon latérite « Vérifié le 14/11/2026 » est incliné de −3°. Le plan reste un plan au trait (pièces ou bornage avec cotes). La carte reste schématique, au trait.
- **Garanties :** une liste numérotée sobre. La section « Vérifiez-nous » (RCCM, IFU, agrément fictifs) est présentée comme une **fiche d'identité** en mono, que l'on peut recopier.
- **Témoignages :** citations en Newsreader italique. Les **initiales sont dans un carré à coins coupés**, comme une borne vue de dessus (pas de cercle, pour se distinguer de l'École). Ville et date en mono. Aucune photo de personne.
- **Contact et visite vidéo :** les créneaux forment un tableau horaire en mono (heure de Cotonou et heure du visiteur côte à côte).
- **Pied de page :** fond encre bistre, texte calque, ligne « Site de démonstration réalisé par Kanvo Studio ».
- **Ornements autorisés :** la borne, la limite en pointillés, les cotes, le tampon « Vérifié », les filets de cartouche. Rien d'autre.
- **Icônes :** Lucide, 18 px, trait 1,5, couleur bistre clair. Pas d'émoji. Rayons : 2 px (on reste dans le registre du document), 0 sur les photos.

## Photos (Pexels)

Cherchées sur pexels.com : « african house », « modern house Africa », « Cotonou », « Lagos residential », « Ghana villa », « laterite », « construction site Africa ». Il faut des maisons et des chantiers crédibles pour le sud du Bénin : enduit clair, claustras, tôle ou dalle, végétation tropicale. Pas de villa californienne, pas de logo ni de marque visible. Aucune personne identifiable en portrait. Téléchargement en `?auto=compress&cs=tinysrgb&w=1600`, puis WebP de moins de 150 Ko via `<Image>`.

## Écarts avec le registre des styles

| Axe | Kanvo Studio | Les Rôniers (École) | Ayi Habitat |
|---|---|---|---|
| Style | Sobre, artisanal, crème | Cahier d'écolier, papier réglé | Dossier de géomètre, papier calque |
| Palette | Indigo nuit + ocre + crème | Vert tableau + jaune soleil + rouge marge | Latérite + encre bistre + sable |
| Polices | Outfit / Inter | Literata / Atkinson Hyperlegible | Newsreader / Public Sans (+ IBM Plex Mono) |
| Héros | (à venir) | Cahier ouvert : texte + photo + cachet | Feuille de plan : photo bornée + cartouche |
| Signature | Motif du pagne kanvô | Marge rouge | La borne B1 à B4 |

Le site diffère sur les 5 axes des deux sites déjà documentés. La démo SAE n'a pas encore de `DESIGN.md` : il faudra recouper quand elle en aura un.

## Ce qui change par rapport à la version déjà construite

On garde : le nom Ayi Habitat, l'accroche, l'arborescence FR/EN, les huit biens, les filtres, la prise de rendez-vous vidéo, les contenus fonciers. On change : la palette (vert et laiton remplacés par latérite et bistre), les polices (Fraunces et Manrope remplacées par Newsreader, Public Sans et Plex Mono), le héros (feuille de plan), les biens mis en avant (rangées), le registre « Ce que nous vérifions », le tracé des étapes, le dossier foncier des fiches, les initiales en borne, les photos (Pexels à la place d'Unsplash). Puis passe `unslop` page par page.
