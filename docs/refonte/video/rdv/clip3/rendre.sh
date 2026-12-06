#!/bin/bash
# Rendu du clip rdv 3 en pleine définition (PNG) : bash rendre.sh DE_S A_S nom   (secondes ; images [DE×30, A×30[ ) — au plus deux à la fois
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3
mkdir -p frames/hd journaux
echo "DÉBUT $(date -u +%H:%M:%S)" > journaux/rendu-$3.txt
nice -n 19 node lib/rendre.mjs scenes/rdv3.html --sortie frames/hd --de $1 --a $2 --png 1 --garder 1 >> journaux/rendu-$3.txt 2>&1
echo "FIN $(date -u +%H:%M:%S)" >> journaux/rendu-$3.txt
