#!/bin/bash
# Les images des vedettes identiques à celles de la vidéo 4 (même temps du modèle : vérifié, écart moyen < 0,1 niveau) sont copiées de v4/frames/couches-v3 :
# plan n : images [F_n+3, F_{n+1}) du clip = images + décalage de la v4 (le titre du clip à Cf_n ↔ titre de la v4 à 40+61n). Le reste est rendu (rendre-vedettes.sh).
SP=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad; V2=$SP/rdv3/v2; mkdir -p $V2/frames/vedettes
cp1(){ for f in $(seq $1 $(($2-1))); do d=$(printf "$V2/frames/vedettes/%05d.png" $f); [ -s "$d" ] || cp "$(printf "$SP/v4/frames/couches-v3/%05d.png" $((f+$3)))" "$d"; done; }
cp1 34 59 11            # plan 0 (0-33 rendus : la montée en lumière d'ouverture et le rythme de la carte postale diffèrent)
cp1 62 105 26; cp1 108 151 41; cp1 154 196 57; cp1 199 241 73; cp1 244 285 90; cp1 288 329 107; cp1 332 372 125
ls $V2/frames/vedettes | wc -l
