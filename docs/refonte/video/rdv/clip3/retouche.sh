#!/bin/bash
# Retouche : ré-rendre une liste d'images dans frames/hd : bash retouche.sh LISTE nom
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3
echo "DÉBUT $(date -u +%H:%M:%S)" > journaux/retouche-$2.txt
nice -n 19 node lib/rendre.mjs scenes/rdv3.html --sortie frames/hd --images $1 --png 1 --garder 1 >> journaux/retouche-$2.txt 2>&1
echo "FIN $(date -u +%H:%M:%S)" >> journaux/retouche-$2.txt
