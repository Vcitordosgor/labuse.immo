# (v6) Suite d'images du clip 1 « Ouverture » v2 (liens symboliques dans frames/clip1-v2), comme la v1 (images 0 → 548 de la v5 + 60 copies de la 599) :
#   0 → 286 : frames/vol5-1080 (identiques : le temps du film n'est pas encore accéléré)
#   287 → 464 : frames/vol6-1080 (rendues : passage accéléré de 10 %, onde accrochée à l'oiseau)
#   465 → 531 : frames/vol5-1080 image + 17 (482 → 548 : temps de scène = temps du film + 17/30 ; la signature est celle de la v5)
#   532 → 591 : 60 copies de frames/vol5-1080/00599.jpg (tenue finale, comme la v1)
#   /usr/bin/python3 -I outils/suite6.py
import os, sys, shutil
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V5=R+'/frames/vol5-1080'; V6=R+'/frames/vol6-1080'; D=R+'/frames/clip1-v2'
shutil.rmtree(D,ignore_errors=True); os.makedirs(D)
src=[]
for i in range(0,287): src.append(f'{V5}/{i:05d}.jpg')
for i in range(287,465): src.append(f'{V6}/{i:05d}.jpg')
for i in range(465,532): src.append(f'{V5}/{i+17:05d}.jpg')
for i in range(60): src.append(f'{V5}/00599.jpg')
for k,s in enumerate(src):
    if not os.path.isfile(s): sys.exit('manque '+s)
    os.symlink(s,f'{D}/{k:05d}.jpg')
print(D,len(src),'images ; première image de tenue :',len(src)-60)
