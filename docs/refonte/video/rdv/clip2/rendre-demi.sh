#!/bin/bash
# Essai complet en demi-définition (dpr 0,5), en deux moitiés parallèles (nice 19) ; journaux dans journaux/, drapeau journaux/<nom>.fini à la fin.
cd /tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2
N=${1:-demi}; rm -f journaux/$N.fini journaux/$N-*.fini; rm -rf frames/$N; mkdir -p frames/$N
( nice -n 19 node lib/rendre.mjs scenes/probleme.html --dpr 0.5 --de 0 --a 12 --garder 1 --sortie frames/$N > journaux/$N-a.log 2>&1; touch journaux/$N-a.fini ) &
( nice -n 19 node lib/rendre.mjs scenes/probleme.html --dpr 0.5 --de 12 --a 24 --garder 1 --sortie frames/$N > journaux/$N-b.log 2>&1; touch journaux/$N-b.fini ) &
wait; touch journaux/$N.fini
