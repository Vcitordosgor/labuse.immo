#!/bin/bash
# Montage du clip rdv 3 : images frames/hd/00000…00809.png, puis la dernière image (00809) répétée 60 fois (tenue fixe de 2 s) → 870 images, 29,0 s.
# Tenue fixe AU PIXEL PRÈS après décodage : l'image 800 (déjà identique aux images 801-809 rendues) est une image clé, et les images 801-869 sont codées
# au quantificateur 51 : leur résidu est nul, ce ne sont que des blocs « sautés », copies exactes de l'image 800 décodée.
# bash monter.sh [crf]   (défaut 20 ; plafond 5 Mbit/s)
set -e
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3
CRF=${1:-20}; LIV=../livraison/LABUSE-toutes-les-videos/LABUSE-rdv-3-richesse-1920x1080.mp4
n=$(ls frames/hd/*.png | wc -l); [ "$n" -eq 810 ] || { echo "il manque des images : $n/810"; exit 1; }
rm -rf frames/montage; mkdir -p frames/montage
for i in $(seq 0 809); do ln -s ../hd/$(printf %05d $i).png frames/montage/$(printf %05d $i).png; done
for i in $(seq 810 869); do ln -s ../hd/00809.png frames/montage/$(printf %05d $i).png; done
mkdir -p out
nice -n 19 ffmpeg -v error -y -framerate 30 -i frames/montage/%05d.png \
  -vf "scale=1920:1080:in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -profile:v high -preset slow -crf $CRF -maxrate 5M -bufsize 10M -threads 2 \
  -force_key_frames "expr:eq(n,800)" -x264-params "zones=801,869,q=51" \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -an out/rdv3-hd.mp4
cp out/rdv3-hd.mp4 "$LIV"
ffprobe -v error -show_entries stream=profile,width,height,r_frame_rate,nb_frames,pix_fmt,color_space,color_range -show_entries format=duration,size,bit_rate -of compact "$LIV"
