#!/bin/bash
# Essai en demi-définition des deux formats (deux rendus en parallèle, nice 19), journal dans journaux/
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/v6
N=${1:-demi}
rm -f journaux/$N-*.fini
( nice -n 19 node lib/rendre.mjs scenes/dix-onglets.html --w 1920 --h 1080 --dpr 0.5 --sortie frames/$N-h > journaux/$N-h.log 2>&1; touch journaux/$N-h.fini ) &
( nice -n 19 node lib/rendre.mjs scenes/dix-onglets.html --w 1080 --h 1920 --dpr 0.5 --sortie frames/$N-v > journaux/$N-v.log 2>&1; touch journaux/$N-v.fini ) &
wait
