// Clip rdv 3 — les points des parcelles, À PLAT (copie de promo/lib/s-points.js, vidéo 2 v3).
// Seule différence : la projection est donnée par deux échelles (sx, sy) et une origine (OX, OY) en pixels écran,
// pour que les points tombent exactement sur la capture de la carte de l'application (calée en Web Mercator).
// Chaque parcelle allumée est un disque #4ADE80 opaque ; couverture accumulée au pixel (plafonnée à 1), puis posée en source-over.
import {ile} from '/lib/ile.js';
let acc=null,img=null,W=0,H=0,tmp=null;
// P : {OX,OY,sx,sy} → écran x = OX + X·sx, y = OY − Y·sy ; rayonDe(j,i) : rayon de la parcelle de rang j (≤ 0 : pas dessinée)
export function semerPlat(ctx,P,{n=ile.N,de=0,rayon=1.2,rayonDe=null,alpha=1}={}){
  const cv=ctx.canvas; if(cv.width!==W||cv.height!==H){ W=cv.width; H=cv.height; acc=new Float32Array(W*H); img=ctx.createImageData(W,H); tmp=document.createElement('canvas'); tmp.width=W; tmp.height=H;
    const d=img.data; for(let q=0;q<d.length;q+=4){ d[q]=74; d[q+1]=222; d[q+2]=128; d[q+3]=0; } }
  n=Math.min(Math.round(n),ile.N); de=Math.max(0,Math.round(de)); if(alpha<=0.003||n<=de) return 0;
  acc.fill(0); const {X,Y,ordre}=ile; let vus=0;
  for(let j=de;j<n;j++){ const i=ordre[j], r=rayonDe?rayonDe(j,i):rayon; if(r<=0.05) continue;
    const fx=P.OX+X[i]*P.sx, fy=P.OY-Y[i]*P.sy, R=r+0.5, R2=R*R;
    const xa=Math.max(0,Math.floor(fx-R)), xb=Math.min(W-1,Math.floor(fx+R)), ya=Math.max(0,Math.floor(fy-R)), yb=Math.min(H-1,Math.floor(fy+R)); if(xa>xb||ya>yb) continue; vus++;
    for(let y=ya;y<=yb;y++){ const dy=y+0.5-fy, dy2=dy*dy, l=y*W; for(let x=xa;x<=xb;x++){ const dx=x+0.5-fx, d2=dx*dx+dy2; if(d2>=R2) continue; const c=R-Math.sqrt(d2); acc[l+x]+=c>=1?1:c; } } }
  const d=img.data; for(let p=0,q=3;p<acc.length;p++,q+=4){ const a=acc[p]; d[q]=a<=0?0:a>=1?255:(a*255+0.5)|0; }
  tmp.getContext('2d').putImageData(img,0,0);
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='source-over'; ctx.filter='none'; ctx.globalAlpha=alpha; ctx.drawImage(tmp,0,0); ctx.restore(); return vus;
}
