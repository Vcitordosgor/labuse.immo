# controle.py <film.mp4> <planche.jpg> : planche de 12 vignettes tirées du fichier encodé (réparties sur toute la durée, la dernière = la dernière image, temps sur chaque vignette)
# + contrôles : nombre d'images, durée, taille, format, et nombre d'images finales identiques au pixel près.
import sys, subprocess, json, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
f, out = sys.argv[1], sys.argv[2]
pr = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,profile,width,height,pix_fmt,color_space,color_range,color_primaries,color_transfer,r_frame_rate,nb_frames:format=duration,size,bit_rate','-of','json',f]))
print(json.dumps(pr, ensure_ascii=False))
w, h = pr['streams'][0]['width'], pr['streams'][0]['height']
raw = subprocess.run(['ffmpeg','-v','error','-i',f,'-f','rawvideo','-pix_fmt','rgb24','-'], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3); N = len(a)
same = 1
while same < N and np.array_equal(a[N-1-same], a[N-1]): same += 1
print(f'images décodées : {N} ({N/30:.2f} s) ; dernières images identiques au pixel près : {same} ({same/30:.2f} s) ; taille {os.path.getsize(f)/1e6:.2f} Mo')
idx = [round(k*(N-1)/11) for k in range(12)]
larg, cols = 480, 4; th = round(h*larg/w); rows = 3
P = Image.new('RGB', (cols*larg+(cols+1)*8, rows*(th+34)+8), (24,26,25)); d = ImageDraw.Draw(P)
try: fo = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 18)
except Exception: fo = ImageFont.load_default()
for k, i in enumerate(idx):
    r, c = divmod(k, cols); x = 8+c*(larg+8); y = 8+r*(th+34)
    P.paste(Image.fromarray(a[i]).resize((larg, th), Image.LANCZOS), (x, y))
    d.text((x, y+th+6), f'{i/30:6.2f} s   image {i+1}/{N}', fill=(225,232,228), font=fo)
P.save(out, quality=90); print(out, 'vignettes', [f'{i/30:.2f}' for i in idx])
