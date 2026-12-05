# Vidéos 6 et 7 — fabrication

Scripts seulement : aucune image, aucune donnée téléchargée, aucun identifiant. Les chemins absolus pointent vers
le dossier de travail de la session (à adapter pour rejouer).

## Carton de fin commun (3 s)
`carton/rendre-carton.mjs <largeur> <hauteur> <sortie> <image de départ>` : la dernière image du film s'éteint, la buse
arrive (même oiseau que les signatures des vidéos 1 à 4), « LABUSE », « Le trésor est sous vos pieds. », puis
« Démo gratuite sur labuse.immo ». Un seul fichier HTML pour 1920×1080 et 1080×1920.

## Vidéo 6 « Dix onglets » (15 s + carton)
`v6/scenes/dix-onglets.html`, paramétrée par la taille. Onglets stylisés (titre seul, pastille neutre, aucun logo ni
page de site reproduite), puis la fiche réelle de 97415000EY1231 tirée des captures de l'application. La valeur de la
ligne « Identité » est repeinte (`masquer.py`) : aucun nom de propriétaire à l'écran. `tout.sh` refait rendu, montage
et planches.

## Vidéo 7 « Ce que vous pouvez construire ? » (15 s + carton)
Parcelle 97415000EY1231 (Plateau Caillou, Saint-Paul). Valeurs de la fiche de l'application : zone d'implantation
2 866 m², hauteur 12 m max (égout 9 m), SDP restante 3 015 m², capacité R+2, reculs U3c 4 m sur voie et 3 m sur limites.
- `v7/data/reculs.py` : zone d'implantation par retrait des limites (4 m / 3 m).
- `v7/data/gabarit.py` : emprise d'un niveau = 3 015 / 3 m², dans la zone, coupée au sud par une façade droite.
- `v7/data/preparer.py` : scène en mètres locaux. Sources publiques IGN : photo aérienne (HR.ORTHOIMAGERY.ORTHOPHOTOS),
  relief (ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES), bâtiments voisins et hauteurs (BD TOPO, WFS `BDTOPO_V3:batiment`).
- `v7/scenes/gabarit.html` : three.js. Contour, bande de recul (ocre, comme le schéma de l'application) et ligne des
  reculs en vert, puis 3 niveaux qui sortent du sol avec le compteur de SDP, volume de toiture translucide de 9 à 12 m,
  tour complet de la caméra.
- `node lib/rendre.mjs scenes/gabarit.html --de 0 --a 15 --l 1920 --h 1080 --sortie frames/h169` (idem 1080×1920),
  puis `bash monter.sh h169 1920 1080`.
