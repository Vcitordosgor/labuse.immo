# Planche de 12 vignettes tirées du fichier encodé, de la première à la dernière image : planche12.py film.mp4 sortie.jpg
import sys, subprocess, os, tempfile
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
n = int(subprocess.check_output(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', src]))
idx = [round(i * (n - 1) / 11) for i in range(12)]
tmp = tempfile.mkdtemp(dir=os.path.dirname(out))
sel = '+'.join(f'eq(n\\,{i})' for i in idx)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f"select='{sel}'", '-vsync', '0', f'{tmp}/%02d.png'], check=True)
fs = sorted(os.listdir(tmp)); tw, th, cols = 600, 338, 4
pl = Image.new('RGB', (cols * tw + (cols + 1) * 8, 3 * th + 4 * 8 + 3 * 28), (48, 48, 48)); dr = ImageDraw.Draw(pl)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 18)
except Exception: font = None
for k, (i, f) in enumerate(zip(idx, fs)):
    x, y = 8 + (k % cols) * (tw + 8), 8 + (k // cols) * (th + 8 + 28)
    pl.paste(Image.open(f'{tmp}/{f}').convert('RGB').resize((tw, th), Image.LANCZOS), (x, y))
    dr.text((x + 2, y + th + 4), f'{i / 30:5.2f} s  · image {i}' + ('  (dernière)' if i == n - 1 else ''), fill=(255, 230, 0), font=font)
pl.save(out, quality=88)
for f in fs: os.remove(f'{tmp}/{f}')
os.rmdir(tmp); print(out, pl.size, n, 'images')
