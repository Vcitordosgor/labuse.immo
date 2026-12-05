#!/bin/bash
# Rendu définitif des deux formats (taille native, dpr 1), deux processus au plus, nice 19 ; journal dans journaux/
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/v6
N=${1:-final}
rm -f journaux/$N-*.fini
for F in "h 1920 1080" "v 1080 1920"; do set -- $F
 ( nice -n 19 node lib/rendre.mjs scenes/dix-onglets.html --w $2 --h $3 --q 97 --sortie frames/$N-$1 > journaux/$N-$1.log 2>&1 &&
   nice -n 19 node lib/rendre.mjs scenes/dix-onglets.html --w $2 --h $3 --png 1 --images 449 --sortie frames/$N-$1-der >> journaux/$N-$1.log 2>&1; touch journaux/$N-$1.fini ) &
done
wait
