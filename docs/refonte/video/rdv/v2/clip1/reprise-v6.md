# Reprise de la vidéo 1 « Le vol » — version 6 = clip 1 « Ouverture » v2 du film de rendez-vous (fichier de suivi)

Dossier : /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/vol
Demande du dirigeant sur le clip 1 v1 (= images 0 → 548 de la v5 + 60 copies de la dernière) :
 1. « Le passage de l'oiseau est un peu long : accélère-le de 10 %. »
 2. « Quand l'oiseau passe sur l'île devenue noire, le rond qui dévoile le tracé des parcelles ne le suit pas bien. Le centre du rond doit rester accroché à l'oiseau,
    avec un mouvement fluide et amorti, sans retard ni saccade. »
Rien d'autre ne change (couleurs, trajectoire, caméra, signature).
NE PAS écraser : tout ce qui est v1 → v5 et les vidéos livrées. Empreintes d'avant : journaux/v6-avant.md5, journaux/v6-avant-images.md5 (frames/vol5-1080) :
`md5sum -c --quiet journaux/v6-avant.md5` et `(cd frames && md5sum -c --quiet ../journaux/v6-avant-images.md5)`.
Fichiers v6 (nouveaux) : lib/trajet6.js, lib/monde6.js (fabriqué), scenes/vol6.html (fabriquée), outils/fabriquer6.py, outils/rendre6.sh, outils/essai-onde6.mjs, outils/essai-hist6.mjs,
outils/suite6.py, outils/controle6.py, frames/vol6-1080 (images rendues), frames/clip1-v2 (suite du film, liens), frames/v6-*, controle/v6/, controle/planche-v6-*.jpg.
Livrables : ../livraison/LABUSE-film-rdv/LABUSE-rdv-1-ouverture-v2-1920x1080.mp4, ../livraison/planche-rdv-1-v2.jpg.

## Ce qui est fait (méthode)
- 1. TEMPS DU FILM (lib/trajet6.js, tempsScene / vitesseTemps ; la scène reçoit τ = temps du film et calcule t = temps de la scène) :
  t = τ jusqu'à τA = 9,5333 s (image 286) ; vitesse dt/dτ de 1,0 à 1,1 en 0,3 s (smoothstep : accélération continue), plateau 1,1 pendant 5,367 s, retour à 1,0 en 0,3 s ;
  à τB = 15,5 s (image 465 du film), t = 16,0667 s = image 482 de la v5 (première image noire après le volet d'aile) ; ensuite t = τ + 17/30 exactement.
  Donc : images 0 → 286 du film = images 0 → 286 de la v5 (recopiées) ; 287 → 464 rendues ; 465 → … = images 482 → … de la v5 (recopiées) : la signature est celle de la v5 à l'image près,
  0,567 s plus tôt. Plage accélérée en temps de scène : 9,533 → 16,067 s (6,533 s joués en 5,967 s). L'obturateur garde son angle (dtImg = vitesse/30).
- 2. ONDE ACCROCHÉE (lib/trajet6.js ondeCentre / ondeHist ; lib/monde6.js revPasse) : cible = point de la carte sous l'oiseau à l'écran (rayon caméra → oiseau prolongé jusqu'au relief) ;
  centre = ressort amorti critique ω = 32 rad/s, visée avec une avance de 2/ω (aucun retard pour un mouvement régulier, aucun dépassement), intégré à 1/4800 s, départ au point de départ de la v5
  (12,05 s), figé après T.ILE + 0,35 s (le rayon couvre alors toute l'île). Rayon inchangé (rayonOnde de trajet3).
  Zone dévoilée = réunion des disques passés (échantillons tous les 1/30 s de scène) ; un disque est retiré s'il est contenu, bord doux compris, dans un plus récent :
  |Δc| ≤ 0,97·(r_récent − r_ancien) − 0,5 m (bord doux 0,03·r + 20 m ; la condition est transitive). Au plus 39 disques gardés (14,27 s) ; jusqu'à 64 dans le shader.
  Le reflet de l'anneau sur la mer (post4) suit de lui-même (il lit uOnde).
  Contrôle numérique : `node outils/essai-onde6.mjs` → écart centre / oiseau à l'écran ≤ 11 px (rayon du rond 31 → 2400 px) de 12,05 à 15,2 s.

## TERMINÉ (13:25 UTC) : livrables en place, ne rien relancer
- Rendu : frames/vol6-1080 = images 286 → 465 du film (180 images, 2 processus, ≈ 12 s par image sur la machine chargée). Contrôles : 286 = v5 286 octet pour octet ; 465 = v5 482 (0 niveau d'écart) ;
  464 ≈ v5 481 (moyenne 0,1 niveau), 463 ≈ v5 480 : raccords invisibles.
- Suite : `/usr/bin/python3 -I outils/suite6.py` → frames/clip1-v2 (592 liens : 0 → 286 v5 ; 287 → 464 v6 ; 465 → 531 = v5 482 → 548 ; 532 → 591 = 60 × v5 599, comme la v1).
- Film : `bash ../rdv1/encoder-fixe.sh frames/clip1-v2 %05d.jpg ../livraison/LABUSE-film-rdv/LABUSE-rdv-1-ouverture-v2-1920x1080.mp4 532`
  → 1920×1080, 30 i/s, H.264 High yuv420p, sans son, 592 images, 19,733 s, 12,4 Mo ; tenue 532 → 591 « STRICTEMENT FIXE ».
- Planches : ../livraison/planche-rdv-1-v2.jpg (planche12.py) ; controle/planche-v6-passage-1/2/3.jpg (film encodé, toutes les 3 images de 9,3 à 16,4 s : `outils/controle6.py <film>`),
  controle/v6/e1.jpg (essai demi-définition), controle/v6/hd-13.40-gauche.jpg (bord de la zone dévoilée hors de l'anneau, à 100 %).
- Vu sur les planches : le rond est centré sur l'oiseau de 11,9 s (film) jusqu'à sa sortie de l'image (≈ 14,4 s film) ; signature identique à la v5.
- Versions précédentes intactes (md5 v6-avant OK).
- Limites : quand le centre va plus vite que le rayon ne grandit (≈ 13,0 → 14,5 s scène), la zone déjà dévoilée déborde de l'anneau du côté d'où vient l'oiseau
  (bord doux sans anneau) : c'est la conséquence voulue de « ce qui a été dévoilé reste dévoilé ». Écart centre / oiseau ≤ 11 px (calcul).
