#!/bin/bash
# Montage de la vidéo 7 : film (450 images) + carton de fin (90 images) → MP4, puis planche de 20 images tirée du fichier encodé.
# bash monter.sh h169 1920 1080   |   bash monter.sh v916 1080 1920
set -e
D=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad; V=$D/v7; F=$1; W=$2; H=$3
S=$V/seq-$F; mkdir -p $S; find $S -maxdepth 1 -name '*.jpg' -delete
i=0; for f in $V/frames/$F/*.jpg; do ln -sf $f $S/$(printf %05d $i).jpg; i=$((i+1)); done
for f in $V/frames/carton-$F/*.png; do nice -n 10 ffmpeg -v error -y -i $f -q:v 1 $S/$(printf %05d $i).jpg; i=$((i+1)); done
OUT=$D/livraison/LABUSE-video7-gabarit-3d-${W}x${H}.mp4
nice -n 10 ffmpeg -v error -y -framerate 30 -i $S/%05d.jpg \
  -vf "scale=$W:$H:flags=lanczos:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 18 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an $OUT
echo "$OUT : $i images"
