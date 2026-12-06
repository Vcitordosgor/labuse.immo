#!/bin/bash
# Rendu pleine définition des vedettes du clip rdv 3 v2 (racine4/scenes/vedettes.html) dans frames/vedettes : ne rend que les images absentes.
#   bash rendre-vedettes.sh <première> <dernière+1> <étiquette>   (journal : journaux/vedettes-<étiquette>.txt, terminé par FIN)
#   ou : bash rendre-vedettes.sh 0 0 <étiquette> <liste d images>  (seulement ces images, si absentes)
V2=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3/v2; cd "$V2"; mkdir -p frames/vedettes journaux
DE=${1:-0}; A=${2:-402}; J=journaux/vedettes-${3:-x}.txt
L=""; for i in $(seq "$DE" $((A-1))); do f=$(printf "frames/vedettes/%05d.png" "$i"); [ -s "$f" ] || L="$L,$i"; done; L=${L#,}
[ -n "$4" ] && { L=""; for i in $(echo $4 | tr , ' '); do f=$(printf "frames/vedettes/%05d.png" "$i"); [ -s "$f" ] || L="$L,$i"; done; L=${L#,}; }
echo "DÉBUT $(date -u +%H:%M:%S)" > "$J"
if [ -n "$L" ]; then RACINE=$V2/racine4 nice -n 19 node lib/rendre.mjs scenes/vedettes.html --sortie ../frames/vedettes --garder 1 --png 1 --images "$L" >> "$J" 2>&1; fi
echo "FIN $(date -u +%H:%M:%S)" >> "$J"
