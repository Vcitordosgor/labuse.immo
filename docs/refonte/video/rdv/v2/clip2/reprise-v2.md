# Reprise — clip rdv 2 « Le problème résolu », VERSION 2 (1920×1080)

Dossier : SP/rdv2 (R2). Aucun fichier de la v1 n'est modifié (probleme.html, tout.sh, monter.sh, frames/final1, vidéo v1 livrée : intacts).

Demandes du dirigeant :
3. « Météo-France » → « DEAL Réunion » (onglet : titre + pastille « D », page vide, barre d'adresse, étiquette autour de la parcelle) : tout passe par NOMS[8].
4. Fraîcheur refaite : panneau des dix sources, vague verte, « dernière version », compteur 1/10 → 10/10 « sources à jour », chiffres qui roulent et se posent.

Fichiers v2 :
- v2src/fraicheur2.js : le code nouveau (panneau, vague, tuiles, roulement des chiffres).
- v2src/fabriquer.py : fabrique scenes/probleme2.html à partir de scenes/probleme.html (remplacements exacts vérifiés) + fraicheur2.js.
  → toujours modifier fraicheur2.js / fabriquer.py puis relancer `/usr/bin/python3 -I v2src/fabriquer.py`, jamais probleme2.html à la main.
- rendre-v2.sh <nom> <dpr> <de> <a> : rendu d'une plage (un seul processus, nice 19), drapeau journaux/<nom>.fini.
- tout-v2.sh <nom> : rendu complet (744 images), suite + 60 copies, encodage SP/rdv1/encoder-fixe.sh (tenue dès l'image 743),
  planche livrée (SP/rdv1/planche12.py), controle.py, sauts.py ; journal journaux/tout-<nom>.log.

Découpage de la nouvelle fraîcheur (le reste = v1) :
- 15,3–16,5 recul vers la fiche entière (en-tête → Identité) ; le panneau des dix sources entre à gauche (gris, « 0/10 sources à jour »), la parcelle se recentre entre panneau et fiche.
- 16,5–19,9 la vague verte (bande douce + cœur net, légèrement en diagonale) descend en travers du panneau et de la fiche ;
  sources allumées à 17,16 / 17,30 / 17,47 / 17,66 / 17,89 / 18,12 / 18,35 / 18,55 / 18,73 / 18,87 s (pastille verte cochée + « dernière version », compteur n/10) ;
  tuiles touchées à 17,64 (Pente) 17,80 (Zone) 17,98 (Surface) 18,48 (SDP) 18,62 (Risques) 18,75 (Exposition) : liseré vert + coche sur le bouton « i ».
- 19,35–21,1 recalcul : les chiffres roulent (rouleau, flou de mouvement 6 poses) et se posent tuile après tuile (20,15 → 21,0) ; U3c et Ouest s'effacent et se re-tapent ;
  0,25 s après la pose, retour aux pixels de la capture (valeurs réelles : 3 722 m², U3c, 13,2°, Ouest, 1, 3 015 m²).
- 21,05–21,5 « Une seule fiche. » monte ; 21,5 « Toujours la dernière donnée. », tout bat ensemble ; → 24,8 tout se pose ; + 2 s fixes (montage). Total 26,8 s, 804 images.

Réglages : en tête de fraicheur2.js (PANEL, VAGUE, T_ROULE, T_POSE0, PAS_POSE…) et T / T_RECUL / T_MONTE (fabriquer.py).

## LIVRÉ (6 déc.)
- `./tout-v2.sh final-v2` → SP/livraison/LABUSE-film-rdv/LABUSE-rdv-2-probleme-v2-1920x1080.mp4 (1920×1080, 30 i/s, H.264 High, yuv420p, bt709, sans son ; 804 images = 26,8 s ; 10,2 Mo ;
  tenue : 61 dernières images identiques au pixel près) et SP/livraison/planche-rdv-2-v2.jpg (12 vignettes).
- Vu : controle/v2-f-frais1/2/3.jpg (15,3 → 22,0 s, une image sur deux, tirées du fichier encodé), v2-derniere.png, v2-deal*.png (onglet, page, barre d'adresse, étiquette), v2-roule-zoom.png, v2-align.png.
- sauts.py : pics seulement aux mêmes endroits que la v1 (pages d'onglets 170–172, 188 ; battement 436) et à l'arrivée du dernier titre (646–648).
