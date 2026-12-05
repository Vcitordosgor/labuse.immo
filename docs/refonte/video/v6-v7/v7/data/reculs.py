# Zone d'implantation de 97415000EY1231 : reculs du règlement U3c lus dans la fiche de l'application
# (recul voie 4 m, art. 6 ; recul limites 3 m, art. 7.2). Côtés sur voie : bord ouest (route) et courbe sud-est (route).
import json, math
V = json.load(open('voisinage.json')); R = V['terrain']['r'][0][:-1]          # anneau sans le point de fermeture
def aire(P): return 0.5 * abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))))
def signe(P): return 1 if sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))) > 0 else -1
VOIE = set(range(0, 4)) | set(range(4, 15))       # arêtes i→i+1 sur voie : 0..14 ; 15→16 et 16→0 : limites séparatives
def decale(P, dist):
    s = signe(P); n = len(P); L = []
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]; dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy)
        nx, ny = (-dy / l, dx / l) if s > 0 else (dy / l, -dx / l)          # normale vers l'intérieur
        d = dist(i); L.append(((a[0] + nx * d, a[1] + ny * d), (b[0] + nx * d, b[1] + ny * d)))
    Q = []
    for i in range(n):
        (p1, p2), (p3, p4) = L[i - 1], L[i]
        den = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
        if abs(den) < 1e-9: Q.append(p3); continue
        t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / den
        Q.append((p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])))
    return Q
if __name__ == '__main__':
    A0 = aire(R)
    Z = decale(R, lambda i: 4.0 if i in VOIE else 3.0)
    print('parcelle (tracé)', round(A0), 'm² · contenance 3 722 m²')
    print('zone d\'implantation (reculs 4 m / 3 m sur le tracé) :', round(aire(Z)), 'm² · application : 2 866 m²')
    print('même calcul ramené à la contenance :', round(aire(Z) * 3722 / A0), 'm²')
