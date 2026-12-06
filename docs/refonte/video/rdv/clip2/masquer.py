# Copie de v6/masquer.py (rdv2) : même masque, sortie dans rdv2/overlay.
# Masque la valeur de la ligne « Identité » (nom du propriétaire) dans les 10 captures de la fiche : rectangle repeint du fond exact de la ligne, rgb(18,24,21).
# Rectangle (px CSS) : x 200 → 350, y 380 → 428 (texte mesuré : x 214,2 → 341,4 ; y 388,8 → 417,0 ; chevron à x 358,6 ; étiquette « Identité » x 73 → 121).
import glob, os, numpy as np
from PIL import Image
SP='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad'
FOND=(18,24,21)
for f in sorted(glob.glob(SP+'/promo/data/fiche5/*.png')+glob.glob(SP+'/promo/data/fiche/*.png')):
    D=5 if '/fiche5/' in f else 3
    im=Image.open(f).convert('RGB'); a=np.array(im)
    a[380*D:428*D, 200*D:350*D]=FOND
    reg=a[374*D:434*D, 160*D:352*D].astype(int); reste=(np.abs(reg-np.array(FOND)).sum(2)>0).sum()
    out=f.replace(SP+'/promo/', SP+'/rdv2/overlay/'); Image.fromarray(a).save(out, optimize=False, compress_level=3)
    print(os.path.basename(os.path.dirname(f))+'/'+os.path.basename(f), 'pixels non-fond restants dans la zone :', reste)
