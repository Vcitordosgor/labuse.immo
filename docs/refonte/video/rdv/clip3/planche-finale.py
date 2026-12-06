# Planche de livraison : 12 vignettes tirées du .mp4 encodé, réparties sur toute la durée, la dernière = la dernière image, avec le temps.
# /usr/bin/python3 -I planche-finale.py
import subprocess, os
from PIL import Image, ImageDraw, ImageFont
D = '/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad'
V = D + '/livraison/LABUSE-toutes-les-videos/LABUSE-rdv-3-richesse-1920x1080.mp4'; OUT = D + '/livraison/planche-rdv-3.jpg'; T = D + '/rdv3/tmp/planche'
os.makedirs(T, exist_ok=True)
n = int(subprocess.check_output(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).decode().strip())
idx = [round(k * (n - 1) / 11) for k in range(12)]
sel = '+'.join(f'eq(n\\,{i})' for i in idx)
for f in os.listdir(T): os.remove(os.path.join(T, f))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}'", '-vsync', '0', T + '/v%02d.png'], check=True)
W, H = 640, 360; cols = 4; S = Image.new('RGB', (cols * W + 5 * 8, 3 * H + 4 * 8), (30, 30, 30)); dr = ImageDraw.Draw(S)
fn = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
for k, i in enumerate(idx):
    im = Image.open(f'{T}/v{k+1:02d}.png').convert('RGB').resize((W, H), Image.LANCZOS); x = 8 + (k % cols) * (W + 8); y = 8 + (k // cols) * (H + 8); S.paste(im, (x, y))
    lab = f'{i/30:.2f} s  (image {i})' + ('  dernière' if k == 11 else '')
    dr.text((x + 10, y + 8), lab, fill=(255, 235, 80), font=fn, stroke_width=3, stroke_fill=(0, 0, 0))
S.save(OUT, quality=90); print(OUT, S.size, 'images', n, idx)
