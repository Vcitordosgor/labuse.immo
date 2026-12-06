# Clip rdv 3 v2 « Tout ce que contient LABUSE » — fichier de reprise

Dossier : SP/rdv3/v2 (SP = /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad). Aucun fichier de la v1 (SP/rdv3), de la vidéo 4 (SP/v4) ni aucune vidéo livrée n'a été modifié.
Livré : SP/livraison/LABUSE-film-rdv/LABUSE-rdv-3-richesse-v2-1920x1080.mp4 (771 images, 25,70 s, 17,8 Mo, H.264 High, 30 i/s, sans son) et SP/livraison/planche-rdv-3-v2.jpg.
Planche du raccord : planche-raccord.jpg (images 366-425, une à une).

## Découpage (images du clip)
- 0-375 vedettes (frames/vedettes) : coupes 0 59 105 151 196 241 285 329 ; titres 29 75 121 166 211 255 299 342 ; arrachages 18,5→30,3 65→76,3 111,6→122,3 157,1→167,3 202,7→212,3 247,2→256,3 291,7→300,3 335,3→343,3.
  Chaque plan est joué à la vitesse exacte de la vidéo 4 (68/61 du temps du modèle) ; on y entre au début du recul de la carte postale (0,24 s-modèle avant l'arrachage ; +12 images pour le premier, qui monte en lumière de 40 % en 10 images) ; le titre reste 30 images avant la coupe suivante (plein 28 images = 0,93 s). Dernier titre : plein 344-372, effacé 372-377.
- 376-408 raccord (frames/raccord) : recul de la caméra de l'aéroport au cadre de l'île de l'image 507 de la v1 (32 images, échelle ×1/26, smootherstep en log), flou de mouvement par 5 à 41 sous-images (outils/sous.py) ; la vedette rapetisse à sa place exacte sur l'île (emprises app3/aeroport2.json et app3/ile.json) et s'efface, l'île (floutée tant qu'elle est agrandie) apparaît autour, la couche « Prix du logement neuf » (la dernière de la v1, que la buse efface) monte quand la caméra se pose.
- 409-414 : images 508-513 de la scène v1 rendues sans le fil des noms ni le compteur « 57/59 ».
- 415-770 : images 514-869 du montage v1, liens vers rdv3/frames/hd, sans modification (buse dès 416, parcelles, compteur, tableau). Tenue finale : 701-770 (= 800-869 de la v1), strictement fixe (vérifié après décodage).

## Fichiers
- outils/faire-vedettes.py → racine4/scenes/vedettes.html (depuis v4/scenes/couches3.html) ; outils/faire-raccord.py → racine3/scenes/raccord.html (depuis rdv3/scenes/rdv3.html).
- racine4/, racine3/ : racines de serveur faites de liens (v4 et rdv3 en lecture seule) ; lib/rendre.mjs et lib/serveur.mjs : copies avec racine $RACINE et option --fr (images fractionnaires).
- copier-v4.sh : les images des vedettes identiques à celles de la vidéo 4 (même temps du modèle ; écart moyen < 0,1 niveau, vérifié) sont copiées de v4/frames/couches-v3 ; rendre-vedettes.sh ne rend que les autres (0-50, 3 images après chaque coupe pour la montée en lumière, 372-401).
- rendre-raccord.sh puis outils/moyenner.py (moyenne des sous-images) ; monter.sh (liens frames/montage + encoder-fixe.sh, copie de rdv1/encoder-fixe.sh avec MAXRATE réglable, défaut 6M) ; outils/ecarts.py (écarts image à image, journaux/ecarts.json) ; outils/planche-raccord.sh.

## Reprendre
- `cd SP/rdv3/v2 && bash copier-v4.sh && bash rendre-vedettes.sh 0 402 x` (un seul processus) ; `bash rendre-raccord.sh && /usr/bin/python3 -I outils/moyenner.py` ; `bash monter.sh` ; `/usr/bin/python3 -I SP/rdv1/planche12.py <mp4> SP/livraison/planche-rdv-3-v2.jpg`.
- Temps constatés (machine chargée, 14) : 51 + 51 images de vedettes ≈ 15 min ; raccord 860 sous-images 934 s ; montage + encodage ≈ 3 min.

## Contrôles faits
- Écarts image à image : plus grands écarts = arrachages et coupes entre vedettes (comme dans la vidéo 4) ; aux coutures rendu/copie, vedette/raccord (375→376 : 2,0) et raccord/v1 (414→415 : 1,8) rien d'anormal ; raccord en cloche régulière (pic 22,7 au milieu du recul, 0 à l'arrivée).
- Tenue : 70 images STRICTEMENT FIXES après décodage. PSNR encodé/PNG : 32-36 dB sur les cartes postales et les cartes, 43 dB dans le recul.
