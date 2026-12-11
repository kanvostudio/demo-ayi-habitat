# Démo immobilier : Ayi Habitat (fictif)

> **État au 2026-12-10 : v2 « L'immersion » terminée.**
> - Refonte complète demandée le 2026-12-09 : site sombre, menu en panneau, héros vidéo plein écran, pleine largeur, aucun bouton plein. La maquette de l'accueil a été validée par l'utilisateur avant les autres pages.
> - Build OK : 33 pages FR/EN.
> - Lighthouse mobile entre 97 et 100 sur les quatre catégories (tableau plus bas).
> - Captures dans `captures/` (`v1-*` pour l'ancienne version, `v2-*` pour la nouvelle).
> - Pas de commit git.

## Concept

Ayi Habitat est un promoteur et une agence immobilière **fictifs** de Cotonou, qui vend surtout à la **diaspora** béninoise (France, Belgique, Canada, États-Unis).

Leur crainte numéro un est l'arnaque foncière : terrain vendu deux fois, vendeur sans titre, simple ADC présentée comme un titre. Le site répond par la **preuve** plutôt que par la promesse : chaque bien a un dossier foncier numéroté (AH-000x), avec ses pièces, leurs dates et leur statut.

- **Accroche :** « Le titre d'abord, la maison ensuite. » / « Title first, then home. »
- **Contenu 100 % fictif :** entreprise, biens, prix, témoignages, numéros, agrément. Aucun notaire, aucun programme et aucune personne réels.
- **Mentions démo :** `concept.enabled = false`. Le pied de page indique « Site de démonstration réalisé par Kanvo Studio ». Les témoignages portent la mention « Témoignages (fictifs) » et utilisent des initiales, jamais de photo.

## Direction de design (v2 « L'immersion »)

Voir `design/moodboard.md` et `design/DESIGN.md`, section « Structure : refonte L'immersion ». La v1 (« dossier de géomètre » sur fond clair) y reste décrite pour mémoire.

- **Clair / sombre :** sombre partout, fond bistre `#15100D`. Textes sable `#E8DFD0` (14,3 : 1), titres calque `#F4F1EB` (16,8 : 1), texte secondaire `#B3A594` (7,9 : 1), liens latérite au soleil `#D9774F` (6,0 : 1). La latérite `#9B3A1C` ne sert qu'en aplat (bande d'appel, texte calque à 6,2 : 1) et en décor.
- **Polices :** inchangées. Newsreader 500 pour les titres, Public Sans 400/600 pour le texte, IBM Plex Mono 500 pour les références, prix en euros et sur-titres.
- **Menu :** barre transparente sur le héros, qui devient bistre au défilement. Bouton « Menu » à gauche, logo centré, seul lien « Visite vidéo » à droite. Le menu est un panneau sombre plein écran, même sur ordinateur. Il fonctionne sans JS (`:target`) ; le JS ajoute Échap, le piège du focus et `aria-expanded`.
- **Héros :** vidéo Pexels plein écran (vue aérienne d'un quartier aux pistes en latérite), boucle de 12 s, 1,3 Mo, sans son. L'image d'affiche s'affiche d'abord ; la vidéo ne se lance qu'à partir de 48rem, sans `Save-Data` ni mouvement réduit, avec un bouton pause. Titre court centré en bas, un seul lien souligné.
- **Grille :** sections bord à bord et très aérées. Biens vedettes en **galerie horizontale** `scroll-snap` native (flèches ajoutées en JS). Les pages intérieures ont un grand en-tête en deux colonnes et des textes en colonnes asymétriques.
- **Images :** bord à bord, sans cadre ni filet ; légendes en mono dessous.
- **Boutons :** aucun bouton plein. Liens fins soulignés en latérite, suivis d'une flèche →.
- **WhatsApp :** petite icône ronde au contour fin (menu, pied de page, fiche, contact). Plus de pastille flottante.
- **Signature (plus discrète) :** la borne. Croix latérite devant les références et sur-titres, bornes B1… du parcours, logo maison-borne. Le tampon « Vérifié le … » clôt chaque dossier foncier. Les bornes ne sont plus posées sur les photos.
- **Registre :** la v2 diffère des démos SAE et École sur les 8 axes structurels (voir `00_pilotage/registre_styles.md`).

## Pages

| FR | EN | Contenu |
|---|---|---|
| `/` | `/en/` | Héros vidéo plein écran, phrase-manifeste et chiffres, **galerie horizontale des 8 biens**, « Ce que nous vérifions », chantier bord à bord, parcours en 5 bornes, une grande citation, bande latérite « visite vidéo » |
| `/biens/` | `/en/properties/` | **Îlot React** (seul JS lourd du site, chargé à l'affichage). Filtres ville, type et budget en FCFA **ou** en EUR (parité fixe 655,957), tri, filtres recopiés dans l'URL |
| `/biens/<slug>/` (8) | `/en/properties/<slug>/` | Galerie plein écran, référence de dossier, prix FCFA/EUR, plan SVG (pièces ou bornage), plan de situation schématique, **dossier foncier** (pièces, dates, statut, tampon), échéancier, biens similaires en galerie horizontale, JSON-LD `RealEstateListing` |
| `/acheter-depuis-letranger/` | `/en/buying-from-abroad/` | 7 étapes, lexique foncier (TF, ANDF, état descriptif, notaire, ADC, CPF), paiement, **boucle vidéo**, FAQ, sources |
| `/garanties/` | `/en/guarantees/` | 6 engagements numérotés, « Vérifiez-nous », signaux d'une arnaque foncière |
| `/temoignages/` | `/en/testimonials/` | 6 témoignages fictifs en grandes citations (initiales, ville, bien acheté) |
| `/contact/` | `/en/contact/` | **RDV vidéo selon le fuseau horaire** (fuseau détecté, créneaux convertis, confirmation WhatsApp, fichier .ics), WhatsApp, formulaire en mode démo |

Hors catalogue, le site est en HTML statique avec environ 3 Ko de JS natif (menu, galerie, vidéo, prise de RDV).

## Lighthouse mobile (v2, 2026-12-10, `astro preview`, Lighthouse CLI)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | Poids |
|---|---|---|---|---|---|---|---|
| `/` | 97 | 100 | 100 | 100 | 2,5 s | 0,00 | 532 Ko |
| `/biens/` | 98 | 100 | 100 | 100 | 1,4 s | 0,00 | 381 Ko |
| `/biens/villa-les-manguiers-togba/` | 100 | 100 | 100 | 100 | 1,6 s | 0,00 | 143 Ko |
| `/biens/parcelle-agla-300/` | 99 | 100 | 100 | 100 | 2,1 s | 0,00 | 251 Ko |
| `/acheter-depuis-letranger/` | 99 | 100 | 100 | 100 | 2,0 s | 0,00 | 166 Ko |
| `/garanties/` | 100 | 100 | 100 | 100 | 1,4 s | 0,00 | 80 Ko |
| `/temoignages/` | 100 | 100 | 100 | 100 | 1,4 s | 0,00 | 79 Ko |
| `/contact/` | 100 | 100 | 100 | 100 | 1,4 s | 0,00 | 68 Ko |
| `/confidentialite/` | 100 | 100 | 100 | 100 | 1,4 s | 0,00 | 78 Ko |
| `/en/` | 97 | 100 | 100 | 100 | 2,5 s | 0,00 | 531 Ko |

Sur mobile, la vidéo du héros n'est pas chargée (affiche seule) : le poids de l'accueil vient surtout des 8 photos de la galerie horizontale, chargées en différé.

Captures (`captures/`) :
- `v2-accueil-ordinateur-heros.png`, `v2-accueil-ordinateur-page.png`, `v2-accueil-mobile-heros.png`, `v2-accueil-mobile-page.png` : accueil validé ;
- `v2-menu-ordinateur.png` : panneau du menu ouvert ;
- `v2-biens-ordinateur.png`, `v2-fiche-bien-ordinateur.png`, `v2-fiche-bien-mobile.png`, `v2-etranger-mobile.png`, `v2-garanties-ordinateur.png`, `v2-temoignages-ordinateur.png`, `v2-contact-mobile.png` : autres pages ;
- `v1-accueil-ordinateur.png`, `v1-fiche-bien-mobile.png` : la v1, pour comparaison.

Filtres testés sur mobile :
- ville = Abomey-Calavi donne 3 biens ;
- ajouter le type villa, la devise EUR et un budget de 100 000 € donne 0 bien, ce qui est juste (les villas coûtent 109 800 € et 129 600 €) ;
- passer le budget à 150 000 € donne 2 biens ;
- l'URL suit les filtres.

## Arguments de vente

À présenter à un promoteur ou une agence qui vise la diaspora :

1. **La confiance se montre.** Un dossier foncier par bien, avec ses pièces datées, vaut mieux qu'un slogan « 100 % sécurisé ». La page Garanties aide aussi l'acheteur à reconnaître une arnaque, ce qui place l'agence du côté de l'acheteur.
2. **Pensé pour quelqu'un qui achète à 6 000 km.**
   - Prix en FCFA et en euros.
   - Visite vidéo proposée dans le fuseau horaire de l'acheteur.
   - Paiement par virement, à l'avancement du chantier.
   - Notaire choisi par l'acheteur.
   - Site en FR/EN.
3. **WhatsApp partout.** Un bouton flottant, la confirmation de RDV et chaque fiche pré-remplissent le message avec le nom du bien.
4. **Rapide en 3G.** Les pages de contenu pèsent entre 83 et 330 Ko, et la vidéo ne se charge pas sur mobile.
5. **Trouvable.**
   - JSON-LD `RealEstateListing` sur chaque fiche.
   - Balises `hreflang` FR/EN, sitemap.
   - Image de partage générée.
   - Une page par bien, qu'on peut partager sur WhatsApp.
6. **Une identité qui ne ressemble pas à un modèle d'agence.** Le site a l'allure d'un dossier de géomètre et non d'un thème immobilier générique.

## Fichiers utiles

- `CREDITS.md` : médias Pexels, auteurs et usages.
- `RECHERCHE_FONCIER.md` : sources des termes fonciers employés sur le site.
- `NOTES_BASE.md` : améliorations proposées pour `04_demos/_base/`.

## Commandes

- `npm install`
- `npm run dev` ou `npm run preview` (port **4333**)
- `npm run build`
- `npm run og` (image de partage)
