#!/bin/bash
# Rendu définitif (1920×1080, dpr 1, JPEG 97), en deux moitiés parallèles (nice 19) ; drapeau journaux/<nom>.fini à la fin.
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2
N=${1:-final}; rm -f journaux/$N.fini; rm -rf frames/$N; mkdir -p frames/$N
( nice -n 19 node lib/rendre.mjs scenes/probleme.html --dpr 1 --q 97 --de 0 --a 12 --garder 1 --sortie frames/$N > journaux/$N-a.log 2>&1 ) &
( nice -n 19 node lib/rendre.mjs scenes/probleme.html --dpr 1 --q 97 --de 12 --a 24 --garder 1 --sortie frames/$N > journaux/$N-b.log 2>&1 ) &
wait; touch journaux/$N.fini
