#!/bin/bash
# Montage du clip rdv 3 v2 (771 images, 25,7 s) dans frames/montage (liens) :
#   0-375   vedettes (frames/vedettes, rendu de racine4/scenes/vedettes.html)
#   376-414 raccord (frames/raccord : recul de l'aéroport à l'île, puis images 507-513 de la v1 sans fil ni compteur)
#   415-770 images 514-869 du montage v1 (rdv3/frames/montage), sans modification ; la tenue finale (identique) commence à 701 (= 800 de la v1)
# puis encodage par une copie de rdv1/encoder-fixe.sh (débit plafonné : MAXRATE, défaut 6M) et planche de 12 vignettes.
set -e
V2=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3/v2; SP=$V2/../..; cd "$V2"
OUT=$SP/livraison/LABUSE-film-rdv/LABUSE-rdv-3-richesse-v2-1920x1080.mp4
rm -rf frames/montage; mkdir -p frames/montage out
for c in $(seq 0 375); do f=$(printf %05d $c); [ -s frames/vedettes/$f.png ] || { echo "manque vedette $f"; exit 1; }; ln -s "$V2/frames/vedettes/$f.png" frames/montage/$f.png; done
for c in $(seq 376 414); do f=$(printf %05d $c); [ -s frames/raccord/$f.png ] || { echo "manque raccord $f"; exit 1; }; ln -s "$V2/frames/raccord/$f.png" frames/montage/$f.png; done
for c in $(seq 415 770); do ln -s "$(readlink -f $SP/rdv3/frames/montage/$(printf %05d $((c+99))).png)" frames/montage/$(printf %05d $c).png; done
echo "images : $(ls frames/montage | wc -l)"
MAXRATE=${MAXRATE:-6M} bash encoder-fixe.sh frames/montage %05d.png out/rdv3-v2.mp4 701
cp out/rdv3-v2.mp4 "$OUT"
ffprobe -v error -show_entries stream=codec_name,profile,width,height,r_frame_rate,nb_frames,pix_fmt -show_entries format=duration,size,bit_rate -of compact "$OUT"
