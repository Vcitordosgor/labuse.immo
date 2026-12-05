# Prépare les données de la scène 3D (mètres locaux, origine = centre du terrain, x vers l'est, y vers le nord).
import json, math, os
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
E = json.load(open('emprise.json')); G = json.load(open('gabarit.json')); V = json.load(open('voisinage.json')); B = json.load(open('bat.json'))
N = 301; D = 300.0
z = np.fromfile('mnt.bil', dtype='<f4').reshape(N, N)            # ligne 0 = nord
def alt(x, y):                                                  # altitude (m) au point local (x, y), bilinéaire
    c = (x + D) / (2 * D) * (N - 1); r = (D - y) / (2 * D) * (N - 1)
    c0, r0 = int(np.clip(math.floor(c), 0, N - 2)), int(np.clip(math.floor(r), 0, N - 2)); fc, fr = c - c0, r - r0
    return float(z[r0, c0] * (1 - fc) * (1 - fr) + z[r0, c0 + 1] * fc * (1 - fr) + z[r0 + 1, c0] * (1 - fc) * fr + z[r0 + 1, c0 + 1] * fc * fr)
lon0, lat0 = E['lon0'], E['lat0']; K = math.cos(math.radians(lat0))
geo = lambda lon, lat: ((lon - lon0) * 111320 * K, (lat - lat0) * 110540)
bats = []
for f in B['features']:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    h = f['properties'].get('hauteur') or (3.0 * (f['properties'].get('nombre_d_etages') or 2))
    for poly in polys:
        ring = [geo(q[0], q[1]) for q in poly[0]]
        if ring[0] == ring[-1]: ring = ring[:-1]
        cx = sum(p[0] for p in ring) / len(ring); cy = sum(p[1] for p in ring) / len(ring)
        if abs(cx) > 290 or abs(cy) > 290: continue
        base = min(alt(*p) for p in ring)                      # posé au point le plus bas : rien ne flotte
        bats.append({'r': [[round(p[0], 2), round(p[1], 2)] for p in ring], 'b': round(base, 2), 'h': round(float(h), 1)})
F = G['emprise']; altF = [alt(*p) for p in F]
z0 = alt(0, 0)
# terrain sous l'emprise : le bâtiment est posé à l'altitude moyenne, un socle descend jusqu'au point le plus bas
ys, xs = np.meshgrid(np.linspace(min(p[1] for p in F), max(p[1] for p in F), 20), np.linspace(min(p[0] for p in F), max(p[0] for p in F), 20))
out = {
  'z0': round(z0, 2), 'demi': D, 'n': N,
  'mnt': [round(float(v) - z0, 2) for v in z.flatten()],        # altitudes relatives au centre du terrain
  'parcelle': G['parcelle'], 'zone': G['zone'], 'emprise': F,
  'emprise_alt': {'min': round(min(altF) - z0, 2), 'max': round(max(altF) - z0, 2), 'moy': round(sum(altF) / len(altF) - z0, 2)},
  'voisins': [[[round(q[0], 2), round(q[1], 2)] for q in p['r'][0]] for p in V['voisins'] if p['id'] != '97415000EY1231'],
  'batiments': [dict(b, b=round(b['b'] - z0, 2)) for b in bats],
  'app': G['app'],
}
json.dump(out, open('scene.json', 'w'))
print('bâtiments', len(bats), '| voisins', len(out['voisins']), '| terrain sous l\'emprise : de', out['emprise_alt']['min'], 'à', out['emprise_alt']['max'], 'm (moy.', out['emprise_alt']['moy'], ')')
print('pente : altitude à 30 m à l\'ouest', round(alt(-30, 0) - z0, 1), 'm · à 30 m à l\'est', round(alt(30, 0) - z0, 1), 'm  (exposition attendue : Ouest)')
print('scene.json', round(os.path.getsize('scene.json') / 1e6, 2), 'Mo')
