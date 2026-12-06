# planche.py <video|dossier> <sortie.jpg> [--de s] [--a s] [--n N] [--cols C] [--larg px] [--images i,j,...]
import sys, subprocess, os, glob, numpy as np
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1:]; src, out = a[0], a[1]
def opt(k, d):
    return a[a.index(k)+1] if k in a else d
de, fin, n, cols, larg = float(opt('--de', 0)), opt('--a', None), int(opt('--n', 20)), int(opt('--cols', 5)), int(opt('--larg', 384))
fps = 30
if os.path.isdir(src):
    files = sorted(glob.glob(src + '/*.png') + glob.glob(src + '/*.jpg'))
    N = len(files)
    get = lambda i: Image.open(files[i]).convert('RGB')
    num = lambda i: int(os.path.basename(files[i]).split('.')[0])
else:
    N = int(subprocess.check_output(['ffprobe','-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=nb_read_frames','-of','csv=p=0',src]).strip())
    w, h = map(int, subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',src]).decode().strip().split(','))
    raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'], capture_output=True).stdout
    arr = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3); N = len(arr)
    get = lambda i: Image.fromarray(arr[i])
    num = lambda i: i
if '--images' in a:
    idx = [int(x) for x in opt('--images','').split(',')]
else:
    i0 = int(round(de*fps)); i1 = int(round(float(fin)*fps)) if fin else N-1
    i1 = min(i1, N-1)
    idx = [int(round(i0 + (i1-i0)*k/(n-1))) for k in range(n)] if n > 1 else [i0]
im0 = get(idx[0]); sc = larg / im0.width; th = int(im0.height*sc)
rows = (len(idx)+cols-1)//cols
P = Image.new('RGB', (cols*larg + (cols+1)*6, rows*(th+30) + 6), (40,40,40))
d = ImageDraw.Draw(P)
try: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 16)
except Exception: f = ImageFont.load_default()
for k, i in enumerate(idx):
    r, c = divmod(k, cols); x = 6 + c*(larg+6); y = 6 + r*(th+30)
    P.paste(get(i).resize((larg, th), Image.LANCZOS), (x, y))
    d.text((x, y+th+3), f'{num(i)/fps:6.2f} s  #{num(i)}', fill=(230,230,230), font=f)
P.save(out, quality=88); print(out, len(idx), 'vignettes, N =', N)
