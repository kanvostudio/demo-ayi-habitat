# Crédits des médias : Ayi Habitat (démo fictive)

Toutes les photos et la vidéo viennent de **Pexels** et sont sous la [licence Pexels](https://www.pexels.com/license/) : usage gratuit, y compris commercial, sans attribution obligatoire. Les crédits sont donnés par courtoisie et permettent de vérifier la licence.

Respect de la licence :
- aucune photo ne sert de portrait (les témoignages utilisent des initiales) ;
- aucune personne n'est présentée de façon négative ;
- aucune ne laisse croire qu'elle soutient Ayi Habitat ;
- aucun logo ni aucune marque ne sont visibles.

Plusieurs photos ont été prises au Nigeria ou au Ghana (Abuja, Lagos, Accra). Le site les présente comme **photos d'illustration** et ne les situe jamais dans un lieu précis.

Les photos ont été téléchargées depuis `images.pexels.com` avec `?auto=compress&cs=tinysrgb&w=1600`, puis rangées dans `src/assets/photos/`. Astro les convertit en WebP au build : 131 Ko au maximum par fichier servi.

## Photos

| Fichier | Photo Pexels | Auteur | Usage sur le site |
|---|---|---|---|
| hero-villa-jardin.jpg | [20512825](https://www.pexels.com/photo/20512825/) | Diego Romero | Image de partage `og-default.jpg` (héros de la v1, plus affiché dans les pages) |
| quartier-heros.jpg | image tirée de la vidéo du héros (à 0,2 s, débruitée) | K | Image d'affiche (`poster`) du héros vidéo de l'accueil, version de secours sur mobile |
| villa-tropicale.jpg | [31032367](https://www.pexels.com/photo/31032367/) | Emmanuel Abiodun | Villa Les Manguiers (Togba) : carte, fiche |
| villa-blanche-palmier.jpg | [30762640](https://www.pexels.com/photo/30762640/) | Andy Coffie | Villa Palmeraie (Sèmè-Podji) : carte, fiche |
| residence-balcons.jpg | [38040954](https://www.pexels.com/photo/38040954/) | Taiye Salawu | Résidence Les Flamboyants : carte, fiche |
| maison-hublots.jpg | [38040972](https://www.pexels.com/photo/38040972/) | Taiye Salawu | Duplex Ouando : carte, fiche |
| maison-plain-pied.jpg | [34432716](https://www.pexels.com/photo/34432716/) | yahaya ahmed | Les Cocotiers (Akassato) : carte, fiche |
| parcelles-lotissement.jpg | [35175022](https://www.pexels.com/photo/35175022/) | Cephas Phaso | Parcelles Horizon (Zopah) : carte, fiche ; galerie de la parcelle d'Agla |
| villa-piscine.jpg | [12715490](https://www.pexels.com/photo/12715490/) | Keegan Checks | Villa Océane (Ouidah) : carte, fiche |
| cotonou-aerien.jpg | [41353364](https://www.pexels.com/photo/41353364/) | Taiwo Samson | Parcelle Agla 300 m² : carte, fiche ; galerie des Parcelles Horizon |
| chantier.jpg | [33595992](https://www.pexels.com/photo/33595992/) | snazzy Photography | Section « le chantier » de l'accueil (bord à bord), galeries |
| salon.jpg | [36429333](https://www.pexels.com/photo/36429333/) | Taiye Salawu | Galeries des fiches (intérieur) |
| signature.jpg | [955393](https://www.pexels.com/photo/955393/) | Cytonn Photography | Page Garanties, photo bord à bord au-dessus de « Vérifiez-nous » |
| contrat.jpg | [7841486](https://www.pexels.com/photo/7841486/) | RDNE Stock project | Galeries des fiches (étape notaire) |
| visio.jpg | image tirée de la vidéo ci-dessous (à 0,5 s) | Vitalis Nwenyi | Image d'affiche (`poster`) et version de secours de la boucle vidéo |

## Vidéo

| Fichier | Vidéo Pexels | Auteur | Usage sur le site |
|---|---|---|---|
| public/videos/quartier-heros.mp4 et .webm | [34494551](https://www.pexels.com/video/34494551/) | K | **Héros plein écran de l'accueil** (v2 « L'immersion ») : vue aérienne d'un quartier résidentiel aux pistes en latérite (filmé à Banjul, présenté comme vidéo d'illustration) |
| public/videos/visite-quartier.mp4 et .webm | [27515679](https://www.pexels.com/video/27515679/) | Vitalis Nwenyi | Boucle bord à bord de la section « Visite vidéo » de la page « Acheter depuis l'étranger » |

Traitement des vidéos avec ffmpeg (aller-retour, « boomerang », pour une boucle sans saut ; aucune piste son) :
- **héros** `quartier-heros` : 6 s aller + 6 s retour = 12 s, 960 × 540, MP4 H.264 (crf 31) 1,3 Mo, WebM VP9 (crf 45) 1,3 Mo ;
- **visite** `visite-quartier` : 960 × 540, 10,6 s, MP4 H.264 1,1 Mo, WebM VP9 0,8 Mo.

Conditions de lecture (les deux vidéos) :
- `preload="none"`, image d'affiche toujours affichée d'abord ;
- lecture automatique seulement à partir de 48rem de large, sans `Save-Data` ni `prefers-reduced-motion` ;
- bouton pause/lecture.

## Autres ressources

- **Image de partage** `public/og-default.jpg` : générée par `scripts/og-immo.mjs` à partir de la photo du héros.
- **Icônes** : Lucide (licence ISC).
- **Polices** : Newsreader, Public Sans et IBM Plex Mono (SIL Open Font License), via `@fontsource`.
- **Plans, cartes de situation, logo et favicon** : dessinés en SVG pour la démo.
