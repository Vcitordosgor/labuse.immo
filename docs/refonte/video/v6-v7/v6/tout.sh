#!/bin/bash
# Chaîne complète : rendu des deux formats, montage avec le carton, planches livrées, contrôle des sauts.
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/v6
N=${1:-final3}
./rendre-final.sh $N && ./monter.sh $N > journaux/monter-$N.log 2>&1 && cd .. &&
/usr/bin/python3 -I v6/planche.py livraison/LABUSE-video6-dix-onglets-1920x1080.mp4 livraison/planche-video6-1920x1080.jpg --n 20 --cols 5 --larg 384 &&
/usr/bin/python3 -I v6/planche.py livraison/LABUSE-video6-dix-onglets-1080x1920.mp4 livraison/planche-video6-1080x1920.jpg --n 20 --cols 10 --larg 240 &&
for f in livraison/LABUSE-video6-*.mp4; do /usr/bin/python3 -I v6/sauts.py $f; done > v6/journaux/sauts-$N.log 2>&1
touch v6/journaux/tout-$N.fini
