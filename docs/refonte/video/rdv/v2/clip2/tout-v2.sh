#!/bin/bash
# v2 — chaîne complète : les 744 images (0–24,8 s) rendues depuis probleme2.html (dpr 1, JPEG 97, un seul processus nice 19 ; on ne reprend pas
# les images v1 : elles ne sont pas identiques au bit près, écart max 7/255), suite + 60 copies de la dernière (2 s fixes),
# encodage SP/rdv1/encoder-fixe.sh (tenue forcée dès l'image 743), planche livrée 12 vignettes (planche12.py), contrôles.
#   ./tout-v2.sh <nom>   → journaux/tout-<nom>.log, drapeau journaux/tout-<nom>.fini
SP=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad; R=$SP/rdv2; N=${1:-final-v2}; cd $R
OUT=$SP/livraison/LABUSE-film-rdv/LABUSE-rdv-2-probleme-v2-1920x1080.mp4
{ set -e; rm -f journaux/tout-$N.fini; rm -rf frames/$N; mkdir -p frames/$N
  nice -n 19 node lib/rendre.mjs scenes/probleme2.html --dpr 1 --q 97 --de 0 --a 24.8 --garder 1 --sortie frames/$N
  [ "$(ls frames/$N | wc -l)" = 744 ] || { echo "il manque des images"; exit 1; }
  S=frames/seq-$N; rm -rf $S; mkdir -p $S; i=0
  for f in $(ls frames/$N/*.jpg | sort); do ln -s $R/$f $S/$(printf %05d $i).jpg; DER=$R/$f; i=$((i+1)); done
  for k in $(seq 1 60); do ln -s $DER $S/$(printf %05d $i).jpg; i=$((i+1)); done
  bash $SP/rdv1/encoder-fixe.sh $S %05d.jpg $OUT 743
  /usr/bin/python3 -I $SP/rdv1/planche12.py $OUT $SP/livraison/planche-rdv-2-v2.jpg
  /usr/bin/python3 -I controle.py $OUT controle/v2-controle12.jpg
  /usr/bin/python3 -I sauts.py $OUT; } > journaux/tout-$N.log 2>&1
touch journaux/tout-$N.fini
