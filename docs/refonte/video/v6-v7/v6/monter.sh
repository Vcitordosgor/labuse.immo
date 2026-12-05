#!/bin/bash
# Montage : 450 images de la scène + 90 images du carton commun (rendu depuis la dernière image PNG) → MP4 H.264 High, yuv420p, bt709 tv, 30 i/s, sans son.
# ./monter.sh <nom du rendu, ex. final2>
set -e
SP=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad; V=$SP/v6; N=${1:-final2}
for F in "h 1920 1080" "v 1080 1920"; do set -- $F; K=$1; W=$2; H=$3
  nice -n 19 node $SP/carton/rendre-carton.mjs $W $H $V/frames/carton-$K $V/frames/$N-$K-der/0449.png
  S=$V/frames/seq-$K; rm -rf $S; mkdir -p $S; i=0
  for f in $V/frames/$N-$K/*.jpg; do ln -s $f $S/$(printf %05d $i).jpg; i=$((i+1)); done
  for f in $V/frames/carton-$K/*.png; do nice -n 19 ffmpeg -v error -y -i $f -q:v 1 $S/$(printf %05d $i).jpg; i=$((i+1)); done
  OUT=$SP/livraison/LABUSE-video6-dix-onglets-${W}x${H}.mp4
  nice -n 19 ffmpeg -v error -y -framerate 30 -i $S/%05d.jpg \
    -vf "scale=$W:$H:flags=lanczos:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
    -c:v libx264 -preset slow -crf 18 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -movflags +faststart -an $OUT
  echo "$OUT : $i images"
done
