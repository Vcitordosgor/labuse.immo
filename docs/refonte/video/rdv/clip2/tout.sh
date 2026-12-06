#!/bin/bash
# Chaîne complète : rendu définitif, montage (avec 2 s de dernière image fixe), planche livrée (12 vignettes), contrôles (sauts, tenue finale, taille).
# ./tout.sh <nom>   → journaux/tout-<nom>.log, drapeau journaux/tout-<nom>.fini
SP=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad; R=$SP/rdv2; N=${1:-final}; cd $R
OUT=$SP/livraison/LABUSE-toutes-les-videos/LABUSE-rdv-2-probleme-1920x1080.mp4
{ ./rendre-final.sh $N && ./monter.sh $N $OUT &&
  /usr/bin/python3 -I controle.py $OUT $SP/livraison/planche-rdv-2.jpg &&
  /usr/bin/python3 -I sauts.py $OUT; } > journaux/tout-$N.log 2>&1
touch journaux/tout-$N.fini
