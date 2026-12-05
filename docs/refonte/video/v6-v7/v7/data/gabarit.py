import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reculs import R, aire, decale, VOIE
from PIL import Image, ImageDraw
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A0 = aire(R); Z = decale(R, lambda i: 4.0 if i in VOIE else 3.0)
cible = 3015 / 3 * A0 / 3722                       # emprise d'un niveau (3 015 m² de SDP sur R+2), en surface du tracé
# Emprise : la zone d'implantation légèrement en retrait (2,5 m, façades nettes), coupée au sud par une façade droite
# pour éviter la pointe effilée du terrain ; la coupe est placée pour que l'emprise fasse exactement la surface voulue.
def coupe(P, yc):                                  # garde la partie y > yc (Sutherland-Hodgman, un seul bord)
    Q = []
    for i in range(len(P)):
        a, b = P[i - 1], P[i]; ia, ib = a[1] > yc, b[1] > yc
        if ia != ib:
            t = (yc - a[1]) / (b[1] - a[1]); Q.append((a[0] + t * (b[0] - a[0]), yc))
        if ib: Q.append(b)
    return Q
Z2 = decale(Z, lambda i: 2.5)
lo, hi = min(p[1] for p in Z2), max(p[1] for p in Z2)
for _ in range(60):
    m = (lo + hi) / 2
    (lo, hi) = (m, hi) if aire(coupe(Z2, m)) > cible else (lo, m)
F = coupe(Z2, lo)
print('façade sud à y =', round(lo, 1), 'm → emprise', round(aire(F)), 'm² (tracé) =', round(aire(F) * 3722 / A0), 'm² (contenance) ; × 3 niveaux =', round(3 * aire(F) * 3722 / A0), 'm²')
xs = [p[0] for p in F]; ys = [p[1] for p in F]; print('emprise : largeur', round(max(xs) - min(xs)), 'm × hauteur', round(max(ys) - min(ys)), 'm')
json.dump({'parcelle': R, 'zone': Z, 'emprise': F, 'retrait_emprise_m': lo,
           'app': {'idu': '97415000EY1231', 'surface': 3722, 'zone_implantation': 2866, 'hauteur_max_m': 12, 'egout_m': 9, 'sdp': 3015, 'niveaux': 'R+2',
                   'recul_voie_m': 4, 'recul_limites_m': 3, 'zone_plu': 'U3c', 'adresse': '50 Avenue des Bengalis, 97460 Saint-Paul'}},
          open('gabarit.json', 'w'), indent=1)
im = Image.open('ortho.jpg').convert('RGB'); S = 4096 / 600; px = lambda x, y: (2048 + x * S, 2048 - y * S)
d = ImageDraw.Draw(im, 'RGBA')
d.polygon([px(*p) for p in Z], fill=(74, 222, 128, 70)); d.line([px(*p) for p in Z + [Z[0]]], fill=(74, 222, 128, 255), width=5)
d.polygon([px(*p) for p in F], fill=(232, 239, 234, 150))
d.line([px(*p) for p in R + [R[0]]], fill=(74, 222, 128, 255), width=10)
im.crop((2048 - 500, 2048 - 500, 2048 + 500, 2048 + 500)).resize((700, 700)).save('controle-gabarit.jpg', quality=88)
