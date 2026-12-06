#!/bin/bash
# (v6) Rend scenes/vol6.html sur DEUX processus (images paires / impaires), en priorité basse. Jamais plus de deux rendus à la fois.
# Les images sont des images du FILM (temps τ). Par défaut seulement celles qui changent : 286 → 465 (286 et 465 servent de contrôle : elles doivent
# redonner les images 286 et 482 de la v5). Le reste se RECOPIE de frames/vol5-1080 (voir reprise-v6.md).
#   nohup setsid outils/rendre6.sh vol6-1080 1 > /dev/null 2>&1 &      (fin signalée par journaux/vol6-1080.fini)
R=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/vol
S=${1:-vol6-1080}; DPR=${2:-1}; DE=${3:-9.5333}; A=${4:-15.5334}; P=${5:-sortie=a}
case "$S" in vol-1080|vol-540a|vol2-1080|vol3-1080|vol3-1080-passe1|vol4-1080|vol5-1080) echo "refus : dossier d'une version précédente"; exit 1;; esac
cd $R && mkdir -p frames/$S journaux && rm -f journaux/$S.fini
for r in 0 1; do
  nice -n 19 node lib/rendre-b.mjs scenes/vol6.html --dpr $DPR --de $DE --a $A --garder 1 --reprise 1 --mod 2 --reste $r --params "$P" --sortie frames/$S >> journaux/$S-$r.log 2>&1 &
done
wait; date > journaux/$S.fini
