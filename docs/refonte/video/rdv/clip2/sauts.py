# Écart moyen d'une image à la suivante dans un film encodé ; signale les pics (saut possible) : écart > 3 × la médiane locale et > 2.
import sys, subprocess, numpy as np
f=sys.argv[1]
w,h=map(int,subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f]).decode().strip().split(','))
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=%d:%d'%(w//4,h//4),'-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,h//4,w//4).astype(np.float32)
d=np.abs(np.diff(a,axis=0)).mean((1,2))
pics=[]
for i in range(len(d)):
    loc=np.median(d[max(0,i-4):i+5]); 
    if d[i]>2 and d[i]>3*max(loc,0.3): pics.append((i,i+1,round(float(d[i]),2),round(float(loc),2)))
print(f.split('/')[-1], 'images', len(a), 'écart max', round(float(d.max()),2), 'à', int(d.argmax()), '; identiques (écart<0,02) :', int((d<0.02).sum()))
print("pics :", pics)
z=[i for i in range(len(d)) if d[i]<0.02]; print("identiques (indices) :", z[:60])
