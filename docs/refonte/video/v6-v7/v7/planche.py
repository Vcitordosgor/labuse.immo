# Planche d'un dossier d'images : /usr/bin/python3 -I planche.py dossier sortie.jpg [colonnes] [largeur vignette]
import sys, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 5; tw = int(sys.argv[4]) if len(sys.argv) > 4 else 480
fs = sorted(f for f in os.listdir(d) if f.endswith(('.jpg', '.png')))
im0 = Image.open(f'{d}/{fs[0]}'); th = round(tw * im0.size[1] / im0.size[0]); rows = (len(fs) + cols - 1) // cols
pl = Image.new('RGB', (cols * tw + (cols + 1) * 4, rows * th + (rows + 1) * 4), (70, 70, 70)); dr = ImageDraw.Draw(pl)
for k, f in enumerate(fs):
    im = Image.open(f'{d}/{f}').convert('RGB').resize((tw, th), Image.LANCZOS); x, y = 4 + (k % cols) * (tw + 4), 4 + (k // cols) * (th + 4); pl.paste(im, (x, y))
    n = int(os.path.splitext(f)[0]); dr.rectangle([x, y, x + 74, y + 16], fill=(0, 0, 0)); dr.text((x + 4, y + 2), f'{n / 30:.2f} s', fill=(255, 230, 0))
pl.save(out, quality=87); print(out, pl.size)
