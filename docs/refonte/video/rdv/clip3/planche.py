# Planche de contrôle : /usr/bin/python3 -I planche.py dossier sortie.jpg [colonnes] [largeur_vignette]
import sys, os
from PIL import Image, ImageDraw, ImageFont
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 5; W = int(sys.argv[4]) if len(sys.argv) > 4 else 480
fs = sorted(f for f in os.listdir(d) if f.endswith(('.jpg', '.png')))
H = W * 9 // 16; rows = (len(fs) + cols - 1) // cols
S = Image.new('RGB', (cols * W, rows * H), (40, 40, 40)); dr = ImageDraw.Draw(S)
try: fn = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', max(14, W // 22))
except Exception: fn = ImageFont.load_default()
for k, f in enumerate(fs):
    im = Image.open(os.path.join(d, f)).convert('RGB').resize((W, H), Image.LANCZOS); x, y = (k % cols) * W, (k // cols) * H; S.paste(im, (x, y))
    n = int(f[:5]); dr.text((x + 6, y + 4), f'{n}  {n/30:.2f}s', fill=(255, 255, 0), font=fn, stroke_width=2, stroke_fill=(0, 0, 0))
S.save(out, quality=88); print(out, S.size)
