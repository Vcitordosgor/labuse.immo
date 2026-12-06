#!/bin/bash
# Montage : les images de la scène (frames/<nom>/0000…) + la dernière image dupliquée 60 fois (2 s strictement fixes) → MP4 H.264 High, yuv420p, bt709 tv, 30 i/s, sans son.
# ./monter.sh <nom du rendu> <sortie.mp4> [largeur hauteur]   (crf 20, débit plafonné à 5 Mbit/s ; journal sur la sortie standard)
set -e
R=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2; N=$1; OUT=$2; W=${3:-1920}; H=${4:-1080}
S=$R/frames/seq-$N; rm -rf $S; mkdir -p $S; i=0
for f in $(ls $R/frames/$N/*.jpg $R/frames/$N/*.png 2>/dev/null | sort); do ln -s $f $S/$(printf %05d $i).${f##*.}; DER=$f; i=$((i+1)); done
EXT=${DER##*.}; [ "$(ls $S/*.$EXT | wc -l)" = "$i" ] || { echo "formats mêlés dans frames/$N"; exit 1; }
for k in $(seq 1 60); do ln -s $DER $S/$(printf %05d $i).$EXT; i=$((i+1)); done
# tenue finale strictement fixe : image clé forcée sur la première image de la tenue (qualité haute, q 14), puis les 59 suivantes en q 51 → x264 n'y code
# aucun résidu (blocs sautés) : à la lecture, les 60 dernières images sont identiques au pixel près (sans cela, x264 « raffine » l'image fixe d'une image à l'autre).
T0=$((i-60)); KT=$(/usr/bin/python3 -c "print($T0/30)")
nice -n 19 ffmpeg -v error -y -framerate 30 -i $S/%05d.$EXT \
  -vf "scale=$W:$H:flags=lanczos:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 20 -maxrate 5M -bufsize 10M -profile:v high -pix_fmt yuv420p -g 900 -force_key_frames $KT -x264-params "zones=$T0,$T0,q=14/$((T0+1)),$((i-1)),q=51" \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -movflags +faststart -an $OUT
echo "$OUT : $i images ($(du -b $OUT | cut -f1) octets)"
