# Clip rdv 3 « Tout ce que contient LABUSE » — fichier de reprise

Dossier : SP/rdv3 (SP = /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad). Rien n'est modifié hors de rdv3 et des deux fichiers livrés.

## Étape 1 — lecture, matière, scène (FAIT)
- Fait : vidéos 4 et 2 regardées (tmp/v4-rafale.jpg, tmp/v2-fin.jpg) ; toutes les couches de la rafale passées en revue (tmp/toutes-couches.jpg).
  Constat clé : v4/app3/ile-00-sombre.png (fond de la rafale) et promo/data/app-carte/ile.png (île sombre de la vidéo 2) sont la MÊME capture au pixel près (même bbox3857) :
  le raccord couches → île sombre se fait donc dans un seul repère (pixels de la capture), sans calage approximatif.
- Copié dans rdv3 : lib/anim.js, lib/base.css (v4), lib/fonts (promo), lib/ile.js (promo), lib/serveur.mjs et lib/rendre.mjs (v4, racine rdv3), lib/points.js (promo/lib/s-points.js à deux échelles),
  data/ (parcelles.bin, parcelles.meta.json, ile.png, ile.json, couches.json, rafale.json, rafale/00 + les 12 couches retenues).
- scenes/rdv3.html : un seul plan continu, tout est fonction du numéro d'image (voir l'en-tête du fichier pour le découpage).
- Couches retenues (rang dans le panneau de 59) : 08 SUP, 10 EBC, 13 aléa mouvement de terrain, 20 ravines (DPF), 21 PPR multirisque, 25 courbes de niveau, 26 parc national,
  30 espaces naturels protégés, 45 transport public, 48 ZFANG, 56 équipements OSM, 57 prix du logement neuf (VEFA). Compteur « N/59 ».

## Étape 2 — essais demi-définition (FAIT)
- tmp/a1.jpg (tout le film), tmp/a2.jpg (buse et tableau), tmp/a3 (pleine définition : buse, image finale). Corrections : filigrane plus sombre (0,90), entrées des chiffres après l'assombrissement,
  colonnes du tableau calculées sur la largeur réelle des textes, libellé de la première case aligné, buse 200 px.

## Étape 3 — rendu pleine définition (FAIT)
- frames/hd/00000…00809.png (810 images, deux processus : 361 s et 280 s), puis retouches (retouche.sh) : ouverture (images 0-10 : l'île est visible dès l'image 0, à 40 %, et monte en 10 images),
  sortie de la buse plus courte (BU = 506, 546, 576 ; images 500-590), libellés de la première case sans chevauchement (images 723-760).
- Contrôles sur les PNG : aucun saut hors des moments voulus (l'île qui s'allume d'un coup à l'image 687, repris de la vidéo 2 ; l'assombrissement réparti sur 723-750) ; 800-809 identiques.

## Étape 4 — montage et livraison (FAIT)
- monter.sh : 810 images + l'image 809 répétée 60 fois → 870 images, 29,0 s ; H.264 High, yuv420p, bt709 tv, crf 20, plafond 5 Mbit/s, faststart ;
  image clé forcée à 800 et images 801-869 au quantificateur 51 (blocs sautés) : les 70 dernières images DÉCODÉES sont identiques au pixel près (framemd5 vérifié).
- Livré : ../livraison/LABUSE-toutes-les-videos/LABUSE-rdv-3-richesse-1920x1080.mp4 (17,1 Mo) et ../livraison/planche-rdv-3.jpg (12 vignettes du fichier encodé, planche-finale.py).
- Planches de contrôle : tmp/r-raccord1.jpg (couches → buse → île sombre, images 500-593), tmp/r-raccord2.jpg (compteur → tableau, 712-805), tmp/r-fondu.jpg (fondu de couches 96-113), tmp/qualite395.jpg (PNG / encodé, PSNR 34,5 dB).
- Reste : rien d'obligatoire.
- Reprendre (retouche) : modifier scenes/rdv3.html ; ré-rendre les images concernées : `nohup setsid bash retouche.sh 723,724,725 x >/dev/null 2>&1 &` (ou tout : `bash rendre.sh 0 13.5 a` et `bash rendre.sh 13.5 27 b` en arrière-plan, au plus deux) ;
  puis `bash monter.sh 20 && /usr/bin/python3 -I planche-finale.py`.
