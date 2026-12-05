# Planche de 20 images réparties sur toute la durée, tirées du fichier encodé : planche20.py film.mp4 sortie.jpg colonnes largeur
import sys, subprocess, os, tempfile
from PIL import Image, ImageDraw
src, out, cols, tw = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
T = [round(dur * (i + 0.5) / 20, 2) for i in range(20)]
tmp = tempfile.mkdtemp(dir=os.path.dirname(out)); ims = []
for k, t in enumerate(T):
    f = f'{tmp}/{k:02d}.png'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', src, '-frames:v', '1', f], check=True); ims.append(Image.open(f).convert('RGB'))
th = round(tw * ims[0].size[1] / ims[0].size[0]); rows = (20 + cols - 1) // cols
pl = Image.new('RGB', (cols * tw + (cols + 1) * 6, rows * th + (rows + 1) * 6), (60, 60, 60)); dr = ImageDraw.Draw(pl)
for k, (t, im) in enumerate(zip(T, ims)):
    x, y = 6 + (k % cols) * (tw + 6), 6 + (k // cols) * (th + 6); pl.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    dr.rectangle([x, y, x + 86, y + 20], fill=(0, 0, 0)); dr.text((x + 6, y + 4), f'{t:05.2f} s', fill=(255, 230, 0))
pl.save(out, quality=88)
for f in os.listdir(tmp): os.remove(f'{tmp}/{f}')
os.rmdir(tmp); print(out, pl.size)
