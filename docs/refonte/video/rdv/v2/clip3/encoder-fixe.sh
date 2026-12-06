#!/bin/bash
# Encode une suite d'images (00000.jpg|png …) en MP4 1920×1080 30 i/s, avec une tenue finale STRICTEMENT fixe :
# la première image de la tenue est une image clé, les suivantes sont forcées en copie exacte (zone x264 à q=51 : le
# codeur n'a plus intérêt à « retoucher » l'image fixe, il la recopie). Sans cela l'image fixe « respire » légèrement.
#   encoder-fixe.sh <dossier> <motif ex. %05d.jpg> <sortie.mp4> <index de la 1re image de tenue>
set -e
DIR=$1; PAT=$2; OUT=$3; H=$4
N=$(ls $DIR | grep -cE '\.(jpg|png)$'); LAST=$((N-1)); T=$(echo "scale=6; $H/30" | bc)
nice -n 19 ffmpeg -v error -y -framerate 30 -i "$DIR/$PAT" \
  -vf "scale=1920:1080:flags=lanczos:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 20 -maxrate ${MAXRATE:-6M} -bufsize ${BUFSIZE:-12M} -bf 0 -force_key_frames "$T" \
  -x264-params "keyint=300:scenecut=0:zones=$((H+1)),$LAST,q=51" \
  -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an "$OUT"
# contrôle : les images H … LAST décodées doivent être identiques
nice -n 19 ffmpeg -v error -i "$OUT" -vf "select='gte(n\,$H)'" -vsync 0 -f rawvideo -pix_fmt yuv420p - | /usr/bin/python3 -I -c "
import sys, numpy as np
b=np.frombuffer(sys.stdin.buffer.read(),dtype=np.uint8); fs=1920*1080*3//2; n=len(b)//fs; f=b[:n*fs].reshape(n,fs)
d=[int(np.abs(f[i].astype(np.int16)-f[0]).max()) for i in range(n)]
print('tenue :', n, 'images ·', 'STRICTEMENT FIXE' if max(d)==0 else 'ÉCART MAX %d'%max(d))"
ls -la "$OUT" | awk '{printf "%s : %.1f Mo\n", $9, $5/1e6}'
