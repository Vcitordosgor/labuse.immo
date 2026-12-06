#!/bin/bash
# v2 : rendu d'une plage de la scène probleme2.html (UN seul processus, nice 19) ; drapeau journaux/<nom>.fini
#   ./rendre-v2.sh <nom> <dpr> <de s> <a s> [q]
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2
N=$1; rm -f journaux/$N.fini; mkdir -p frames/$N
nice -n 19 node lib/rendre.mjs scenes/probleme2.html --dpr $2 --q ${5:-95} --de $3 --a $4 --garder 1 --sortie frames/$N > journaux/$N.log 2>&1
touch journaux/$N.fini
