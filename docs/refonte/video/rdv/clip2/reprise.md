# Reprise — clip rdv 2 « Le problème résolu » (1920×1080)

Dossier : /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2 (appelé R2). Rien n'est modifié hors de R2,
sauf les deux livrables : SP/livraison/LABUSE-toutes-les-videos/LABUSE-rdv-2-probleme-1920x1080.mp4 et SP/livraison/planche-rdv-2.jpg.

Fichiers :
- scenes/probleme.html : la scène unique (réglages en tête : T, OUVRE, T_DET, T_PLONGE, FA/FC/FF = cadrages de la fiche, PAS_FRAIS, T_RECUL…).
- lib/serveur.mjs (/rdv2/… → R2 ; captures de la fiche → R2/overlay, masquées ; toute capture non masquée est refusée ; le reste → SP/promo en lecture seule),
  lib/rendre.mjs (copie de v6/lib/rendre.mjs), masquer.py (copie de v6/masquer.py → R2/overlay), planche.py, sauts.py (copies de v6).
- rendre-demi.sh (essai dpr 0,5, deux moitiés parallèles), rendre-final.sh, monter.sh (images + 60 copies de la dernière → MP4), tout.sh.

## Étape 1 — étude, scène écrite, images clés vues (6 déc.)
- Fait : vu les vidéos 6 et 2 (ref/v6.jpg, ref/v2.jpg) ; captures masquées (masquer.py, 0 pixel restant ; identiques à celles de la vidéo 6) ;
  scène écrite ; 20 images clés en demi-définition vues (controle/e1.jpg) ; corrigé : couleurs mêlées (mix), fondu de fin de nom sur les étiquettes.
- Reste : essai complet en demi-définition, planches image par image des raccords, corrections, rendu final, montage, planche livrée, contrôles.
- Reprendre : `./rendre-demi.sh demi1` (drapeau journaux/demi1.fini) puis `/usr/bin/python3 -I planche.py frames/demi1 controle/x.jpg --de 7.3 --a 9.4 --n 30 --cols 6 --larg 320`.

## Étape 2 — essai complet en demi-définition vu, corrections, rendu définitif lancé (6 déc.)
- Fait : `./rendre-demi.sh demi1` (720 images, 3 min) ; planches regardées : controle/d1-debut.jpg, d1-raccord.jpg, d1-clic.jpg, d1-serre.jpg, d1-frais.jpg, d1-recul.jpg ;
  essai encodé controle/demi1.mp4 + sauts.py (pics seulement à l'ouverture des pages d'onglets et à l'arrivée du dernier titre, attendus).
  Corrigé : la fenêtre se fond dans la photo (cadre et fond autour deviennent la même photo, sous les onglets encore dans la barre, 7,8 → 8,5 s) au lieu d'un bord dur qui descend ;
  convergence des noms vers la fiche plus rapide (0,42 s, 0,028 s d'écart) ; fraîcheur plus lisible (le contenu de la tuile s'atténue pendant la mise à jour, balayage plus net).
  Écrit : rendre-final.sh, monter.sh, controle.py (planche de 12 vignettes + contrôle de la tenue finale), tout.sh.
- Reste : regarder le rendu définitif (planches image par image), vérifier taille / tenue / sauts, compte rendu.
- Reprendre : `nohup setsid ./tout.sh final1 &` (journal journaux/tout-final1.log, drapeau journaux/tout-final1.fini).

## Étape 3 — LIVRÉ (6 déc.)
- Fait : `./tout.sh final1` → SP/livraison/LABUSE-toutes-les-videos/LABUSE-rdv-2-probleme-1920x1080.mp4 (1920×1080, 30 i/s, H.264 High, yuv420p, bt709 tv, sans son, faststart ;
  780 images = 26,0 s : 720 images de scène + 60 copies de la dernière ; 7,9 Mo, ≈ 2,4 Mbit/s) et SP/livraison/planche-rdv-2.jpg (12 vignettes tirées du fichier encodé, la dernière = image 780).
  La première tenue encodée n'était pas fixe (x264 raffine une image fixe d'une image à l'autre : 1 seule image identique) → monter.sh force une image clé au début de la tenue
  (q 14) puis q 51 sur les 59 suivantes : 60 dernières images identiques au pixel près (controle.py), PSNR de la dernière image 51 dB.
  Vu sur le fichier encodé : controle/f1-raccord.jpg (7,6 → 8,9 s image par image), f1-clic.jpg (11,9 → 12,9 s), f1-frais.jpg, f1-derniere.png (ligne « Identité » vide).
  sauts.py : pics seulement à l'ouverture des pages d'onglets (images 170–172, 188), au battement des cadres (436) et à l'arrivée du dernier titre (616–618). Aucun « image refaite » ni capture refusée dans les journaux.
- Reste : rien d'obligatoire.
- Reprendre / modifier : réglages en tête de scenes/probleme.html ; essai rapide `nice -n 19 node lib/rendre.mjs scenes/probleme.html --dpr 0.5 --de 12 --a 13 --sortie frames/essai` ;
  remonter sans re-rendre : `./monter.sh final1 SP/livraison/LABUSE-toutes-les-videos/LABUSE-rdv-2-probleme-1920x1080.mp4 && /usr/bin/python3 -I controle.py <mp4> SP/livraison/planche-rdv-2.jpg` ;
  tout refaire : `nohup setsid ./tout.sh final2 &`.
