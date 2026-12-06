#!/bin/bash
# Rendu du raccord (racine3/scenes/raccord.html) : images 475-506 de la scène en 5 à 41 sous-images selon la vitesse du recul (outils/sous.py, obturateur 0,3 image), images 507-513 simples.
# Les vedettes doivent être rendues (frames/vedettes). Le zoom de la caméra de la vedette, image par image, est lu dans journaux/vedettes-*.txt.
#   bash rendre-raccord.sh   (journal : journaux/raccord.txt, terminé par FIN)
V2=/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv3/v2; cd "$V2"; J=journaux/raccord.txt
ln -sfn "$V2/frames/vedettes" racine3/vedettes
ZA=$(/usr/bin/python3 -I -c "
import glob,re,json,urllib.parse
d={}
for f in sorted(glob.glob('$V2/journaux/vedettes-*.txt')):
    for m in re.finditer(r'\[rdv3v2\] cam (\d+) ([\d.]+)',open(f).read()): d[int(m.group(1))]=float(m.group(2))
print(urllib.parse.quote(json.dumps(d,separators=(',',':'))))")
FR=$(/usr/bin/python3 -I outils/sous.py liste)
echo "DÉBUT $(date -u +%H:%M:%S)" > $J
RACINE=$V2/racine3 nice -n 19 node lib/rendre.mjs scenes/raccord.html --sortie ../frames/raccord-sous --png 1 --fr "$FR" --param "za=$ZA" >> $J 2>&1
echo "FIN $(date -u +%H:%M:%S)" >> $J
