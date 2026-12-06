// ───── NOUVEAU (v2) : LA FRAÎCHEUR. Un panneau des dix sources (à gauche, sur la photo), une vague verte qui descend en travers de la fiche et du panneau :
// à son passage chaque source s'allume (pastille verte cochée, « dernière version »), le compteur monte de 1/10 à 10/10 « sources à jour », chaque tuile
// prend son liseré et sa coche ; puis les chiffres des tuiles roulent comme un compteur mécanique et se posent sur leurs valeurs réelles (captures),
// U3c et Ouest se re-tapent. Aucune date, aucun millésime, aucun numéro de version. À la fin, les pixels affichés sont ceux des captures.
const SOURCES=['Source : Surface','Source : Zone','Source : Pente','Source : Exposition','Source : Risques','Source : SDP restante'];
let BTN=[];
const PANEL={x:56,y:48,w:424,head:76,row:48}; PANEL.h=PANEL.head+10*PANEL.row+12;      // 48 → 616 px : au-dessus des titres (haut du titre monté ≈ 660 px)
const PANEL_IN=[15.4,15.95], PR=PANEL.x+PANEL.w+12;                               // le panneau entre pendant le recul ; la parcelle se recentre à sa droite
// la vague : centre y = yc(t) + SL·(x − 960) ; rapide en entrant, lente sur les sources, rapide en sortant (interpolation cubique monotone)
const SL=0.12, VAGUE=[[16.5,-140],[17.15,250],[18.95,712],[19.9,1380]];
const W0=VAGUE[0][0], W1=VAGUE[VAGUE.length-1][0];
const pentes=(()=>{ const K=VAGUE, n=K.length, d=[], m=[]; for(let i=0;i<n-1;i++) d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));
  m[0]=d[0]; m[n-1]=d[n-2]; for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]); return m; })();
function yc(t){ const K=VAGUE; if(t<=K[0][0]) return K[0][1]+pentes[0]*(t-K[0][0]); const n=K.length; if(t>=K[n-1][0]) return K[n-1][1]+pentes[n-1]*(t-K[n-1][0]);
  let i=0; while(t>K[i+1][0]) i++; const h=K[i+1][0]-K[i][0], s=(t-K[i][0])/h, s2=s*s, s3=s2*s;
  return (2*s3-3*s2+1)*K[i][1]+(s3-2*s2+s)*h*pentes[i]+(-2*s3+3*s2)*K[i+1][1]+(s3-s2)*h*pentes[i+1]; }
const bissect=(f,a,b)=>{ for(let k=0;k<50;k++){ const m=(a+b)/2; if(f(m)<0) a=m; else b=m; } return (a+b)/2; };
let T_LIT=[], T_TUILE=[];                                                          // instants où la vague touche chaque source / chaque tuile (calculés au chargement)
const rowY=(i)=>PANEL.y+PANEL.head+i*PANEL.row+PANEL.row/2, pastX=PANEL.x+20+14;
function instants(){
  T_LIT=NOMS.map((_,i)=>bissect(t=>yc(t)+SL*(pastX-960)-rowY(i),W0-1,W1+1));
  T_TUILE=[0,1,2,3,4,5].map(i=>bissect(t=>{ const R=ecran(etatFiche(t),fiche.ind[i]); return yc(t)+SL*(R[0]+R[2]/2-960)-(R[1]+R[3]/2); },W0-1,W1+1));
}
// le roulement des chiffres : le rouleau accélère, file, ralentit et se pose (profil de vitesse intégré une fois), puis un petit rebond mécanique
const G_LUT=(()=>{ const N=600, v=[], g=[0]; for(let i=0;i<=N;i++){ const u=i/N; v.push(Math.pow(Math.min(1,u/0.2),2)*Math.pow(1-u,2.2)); }
  for(let i=1;i<=N;i++) g.push(g[i-1]+(v[i]+v[i-1])/2); return g.map(x=>x/g[N]); })();
const gRoule=(u)=>{ u=clamp(u); const f=u*600, i=Math.floor(f); return i>=600?1:lerp(G_LUT[i],G_LUT[i+1],f-i); };
const T_ROULE=19.35, T_POSE0=20.15, PAS_POSE=0.14, PAS_CHIFFRE=0.06, PAS_LETTRE=0.065;
// valeurs des tuiles (relevées sur la capture à 5 px) : centres des chiffres (px CSS), ligne de base ; textes : début de la première cellule (avance 10,2 px)
const VALEURS=[
  {d:[[30.0,3],[45.5,7],[55.6,2],[65.8,2]], base:186.2},
  {txt:'U3c', x:150.7, base:186.2},
  {d:[[281.8,1],[291.5,3],[312.0,2]], base:186.2},
  {txt:'Ouest', x:25.0, base:261.8},
  {d:[[155.6,1]], base:261.8},
  {d:[[281.3,3],[296.7,0],[307.2,1],[317.2,5]], base:261.8}];
const ADV=10.2, PAS_R=21, FONTV='700 17px "JetBrains Mono"', FOND_T='rgb(20,26,23)';
const tPose=(i)=>T_POSE0+i*PAS_POSE;                                               // la tuile i a fini de se poser (dernier chiffre / dernière lettre)
const finTuile=(i)=>{ const v=VALEURS[i]; return tPose(i)+(v.d?(v.d.length-1)*PAS_CHIFFRE:0); };
function recalcul(c,e,t){
  if(t<T_ROULE) return; c.save(); c.translate(e.px,e.py); c.scale(e.k,e.k); c.font=FONTV; c.textBaseline='alphabetic';
  VALEURS.forEach((v,i)=>{
    const tr=T_ROULE+i*0.03, fin=finTuile(i), fondu=1-ease.smooth(prog(t,fin+0.24,fin+0.4)); if(fondu<=0.002) return;   // ensuite : les pixels de la capture
    c.save(); c.globalAlpha=fondu;
    if(v.d){ v.d.forEach(([cx,cible],j)=>{ const te=tPose(i)+j*PAS_CHIFFRE, dur=te-tr, N=Math.max(1,Math.round(dur*1.4)), D=10*N;
        let p=cible+D*gRoule(prog(t,tr,te)); if(t>te){ const s=t-te; p+=0.11*Math.sin(2*Math.PI*3.2*s)*Math.exp(-9*s); }
        const vit=t<te?D*(gRoule(prog(t+0.01,tr,te))-gRoule(prog(t-0.01,tr,te)))/0.02:0;   // chiffres par seconde
        const x0=cx-ADV/2-0.3, y0=v.base-17.2, hh=21.6;
        c.fillStyle=FOND_T; c.fillRect(x0,y0,ADV+0.6,hh);
        c.save(); c.beginPath(); c.rect(x0,y0,ADV+0.6,hh); c.clip();
        const n=Math.floor(p), fr=p-n, chaud=clamp(vit/14);
        c.fillStyle=mix(COL.hi,'#4ADE80',0.55*chaud); c.textAlign='center';
        for(const [dg,dy] of [[n,-fr*PAS_R],[n+1,(1-fr)*PAS_R],[n-1,(-1-fr)*PAS_R]]) c.fillText(String(((dg%10)+10)%10),cx,v.base+dy);
        const gr1=c.createLinearGradient(0,y0,0,y0+5), gr2=c.createLinearGradient(0,y0+hh-4,0,y0+hh);           // les bords du rouleau s'estompent
        gr1.addColorStop(0,FOND_T); gr1.addColorStop(1,'rgba(20,26,23,0)'); gr2.addColorStop(0,'rgba(20,26,23,0)'); gr2.addColorStop(1,FOND_T);
        c.fillStyle=gr1; c.fillRect(x0,y0,ADV+0.6,5); c.fillStyle=gr2; c.fillRect(x0,y0+hh-4,ADV+0.6,4);
        c.restore(); }); }
    else { const L=v.txt.length, x0=v.x-0.6, y0=v.base-17.2, ww=L*ADV+1.2, te=tPose(i);
      const tape=te-L*PAS_LETTRE, efface=Math.max(tr+0.08,tape-L*0.05-0.22);                                   // effacée lettre à lettre (de droite à gauche), puis re-tapée
      let n=L; if(t>=efface&&t<tape) n=Math.max(0,L-Math.floor((t-efface)/0.05)-1); else if(t>=tape) n=Math.min(L,Math.floor((t-tape)/PAS_LETTRE)+1);
      c.fillStyle=FOND_T; c.fillRect(x0,y0,ww+3,21.6);
      c.fillStyle=COL.hi; c.textAlign='left'; for(let k=0;k<n;k++) c.fillText(v.txt[k],v.x+k*ADV,v.base);
      const car=t<efface?ease.smooth(prog(t,tr,efface)):1-ease.smooth(prog(t,te+0.12,te+0.26));
      if(car>0.01&&(t<te||Math.floor((t-te)/0.12)%2===0)){ c.globalAlpha=fondu*car; c.fillStyle='#4ADE80'; c.fillRect(v.x+n*ADV+0.6,v.base-13.4,1.7,15.6); } }
    c.restore(); });
  c.restore();
}
// les tuiles : liseré et coche au passage de la vague, éclat quand leurs chiffres se posent, toutes ensemble à la fin
function tuilesFraiches(c,e,t){
  if(t<W0) return; const k=e.k, ens=pouls(t,T.ENSEMBLE,0.1,0.5);
  fiche.ind.forEach((r,i)=>{ const tc=T_TUILE[i]; if(t<tc-0.05) return; const R=ecran(e,r), b=BTN[i], bx=e.px+k*(b[0]+b[2]/2), by=e.py+k*(b[1]+b[3]/2), rb=7.2*k;
    const flash=pouls(t,tc,0.08,0.5), pose=pouls(t,finTuile(i)+0.02,0.06,0.45), att=ease.smooth(prog(t,tc-0.05,tc+0.1));
    vert(c,R,{alpha:Math.min(1,0.42*att+0.58*flash+0.45*pose+0.5*ens),ep:2+2.6*flash+1.6*pose+2.2*ens,lueur:6+22*flash+16*pose+22*ens,rayon:k*8.5,plein:0.06*flash+0.04*pose+0.06*ens,gonfle:1.5*flash+1*pose+2*ens});
    if(t<tc) return;
    const p=ressort(t-tc,22,0.5), s=(0.55+0.45*p)*(1+0.22*pouls(t,tc,0.06,0.3)+0.14*ens);
    c.save(); c.translate(bx,by); c.fillStyle='rgb(20,26,23)'; c.beginPath(); c.arc(0,0,rb,0,7); c.fill();
    c.scale(s,s); c.fillStyle='#4ADE80'; c.beginPath(); c.arc(0,0,rb*0.97,0,7); c.fill();
    const d=ease.out(prog(t,tc+0.03,tc+0.2)), P=[[-3.1*k,0.1*k],[-0.9*k,2.5*k],[3.3*k,-2.3*k]], L1=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]), L2=Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1]);
    c.strokeStyle='#0A0C0B'; c.lineWidth=1.75*k; c.lineCap='round'; c.lineJoin='round'; c.setLineDash([L1+L2,L1+L2+10]); c.lineDashOffset=(L1+L2)*(1-d);
    c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.lineTo(...P[2]); c.stroke(); c.setLineDash([]); c.restore();
    const q=prog(t,tc,tc+0.45); if(q<1){ c.save(); c.globalAlpha=Math.pow(1-q,1.4)*0.9; c.strokeStyle='#4ADE80'; c.lineWidth=lerp(2.6,1,ease.out(q)); c.beginPath(); c.arc(bx,by,lerp(rb,rb*3.2,ease.out(q)),0,7); c.stroke(); c.restore(); }
  });
}
// la bande lumineuse (dans la zone déjà découpée par l'appelant) : traînée douce au-dessus, cœur net, avant léger
function vague(c,t){
  if(t<W0||t>W1+0.3) return; const a=ease.smooth(prog(t,W0,W0+0.15))*(1-ease.smooth(prog(t,W1-0.2,W1+0.25))); if(a<=0.003) return;
  const y=yc(t); c.save(); c.globalCompositeOperation='lighter'; c.translate(960,y); c.rotate(Math.atan(SL));
  const gr=c.createLinearGradient(0,-300,0,110);
  [[0,0],[0.25,0.035],[0.5,0.07],[0.62,0.12],[0.7,0.2],[0.718,0.34],[0.732,0.46],[0.746,0.3],[0.8,0.1],[0.88,0.035],[1,0]].forEach(([o,al])=>gr.addColorStop(o,`rgba(74,222,128,${(al*a).toFixed(4)})`));
  c.fillStyle=gr; c.fillRect(-1400,-300,2800,410);
  c.fillStyle=`rgba(200,255,220,${(0.28*a).toFixed(4)})`; c.fillRect(-1400,-1.2,2800,2.4);
  c.restore();
}
// le panneau des dix sources
function panneauSources(c,t){
  const a=ease.out(prog(t,PANEL_IN[0],PANEL_IN[1])); if(a<=0.003) return;
  const {x,y,w,h,head,row}=PANEL, ens=pouls(t,T.ENSEMBLE,0.1,0.5), n=T_LIT.filter(tl=>t>=tl).length, tous=n===10?ease.smooth(prog(t,T_LIT[9],T_LIT[9]+0.3)):0;
  const coup=n>0?pouls(t,T_LIT[n-1],0.05,0.3):0, bat10=n===10?pouls(t,T_LIT[9],0.08,0.6):0;
  c.save(); c.globalAlpha=a; c.translate(-28*(1-a),0);
  c.save(); c.shadowColor='rgba(0,0,0,0.55)'; c.shadowBlur=36*DPR; c.shadowOffsetY=12*DPR; rr(c,x,y,w,h,16); c.fillStyle='rgba(12,16,14,0.9)'; c.fill(); c.restore();
  c.save(); rr(c,x,y,w,h,16); c.clip(); vague(c,t); c.restore();
  c.save(); c.lineWidth=1.5+1.5*ens+1.2*bat10; c.strokeStyle=mix('#2A342F','#4ADE80',Math.min(1,0.35*tous+0.6*bat10+0.65*ens)); if(ens+bat10>0.01){ c.shadowColor='#4ADE80'; c.shadowBlur=(18*ens+14*bat10)*DPR; }
  rr(c,x+0.75,y+0.75,w-1.5,h-1.5,16); c.stroke(); c.restore();
  // le compteur
  // le nombre est calé à droite dans la place de « 10/10 » (le libellé ne bouge pas) ; il bat autour de son centre à chaque source allumée
  const num=`${n}/10`; c.textBaseline='alphabetic'; c.font='700 38px "JetBrains Mono"'; const nw=c.measureText('10/10').width, w1=c.measureText(num).width;
  c.save(); const s=1+0.14*coup+0.1*ens, bx=x+22+nw-w1/2, by=y+52; c.translate(bx,by-13); c.scale(s,s); c.textAlign='center'; c.fillStyle=mix(n?COL.hi:COL.dim,'#4ADE80',tous); c.fillText(num,0,13); c.restore();
  c.textAlign='left'; c.font='500 24px Inter'; c.fillStyle=mix(COL.txt,COL.hi,tous); c.fillText('sources à jour',x+22+nw+14,y+51);
  c.fillStyle=COL.sep; c.fillRect(x+16,y+head-10,w-32,1);
  NOMS.forEach((nom,i)=>{ const ry=y+head+i*row, cy=ry+row/2, ar=ease.out(prog(t,15.6+i*0.045,15.9+i*0.045)); if(ar<=0.003) return;
    const tl=T_LIT[i], lit=t>=tl, q=ease.smooth(prog(t,tl,tl+0.22)), fl=pouls(t,tl,0.05,0.6);
    c.save(); c.globalAlpha=a*ar; c.translate(-10*(1-ar),0);
    if(fl>0.003){ c.fillStyle=`rgba(74,222,128,${(0.13*fl).toFixed(4)})`; rr(c,x+8,ry+3,w-16,row-6,10); c.fill(); }
    const px=pastX, R=14;
    c.fillStyle=COL.pastille; c.beginPath(); c.arc(px,cy,R,0,7); c.fill();
    if(!lit||q<1){ c.save(); c.globalAlpha*=1-q; c.fillStyle=COL.pastTxt; c.font='700 14px "JetBrains Mono"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(INIT[i],px,cy+1); c.restore(); }
    if(lit){ const sp=(0.5+0.5*clamp(ressort(t-tl,22,0.5),0,1.2))*(1+0.18*pouls(t,tl,0.05,0.3)+0.12*ens);
      c.save(); c.translate(px,cy); c.scale(sp,sp); c.fillStyle='#4ADE80'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
      const d=ease.out(prog(t,tl+0.03,tl+0.2)), P=[[-6.0,0.3],[-1.8,4.6],[6.2,-4.4]], L=Math.hypot(4.2,4.3)+Math.hypot(8,9);
      c.strokeStyle='#0A0C0B'; c.lineWidth=2.6; c.lineCap='round'; c.lineJoin='round'; c.setLineDash([L,L+10]); c.lineDashOffset=L*(1-d);
      c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.lineTo(...P[2]); c.stroke(); c.restore();
      const qa=prog(t,tl,tl+0.45); if(qa<1){ c.save(); c.globalAlpha*=Math.pow(1-qa,1.4)*0.9; c.strokeStyle='#4ADE80'; c.lineWidth=lerp(2.4,1,ease.out(qa)); c.beginPath(); c.arc(px,cy,lerp(R,R*2.6,ease.out(qa)),0,7); c.stroke(); c.restore(); } }
    c.font='500 24px Inter'; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=mix(COL.txt,COL.hi,q); c.fillText(nom,px+R+14,cy+1);
    if(lit){ const r=ease.out(prog(t,tl+0.04,tl+0.34)), xr=x+w-20; c.font='500 16px "JetBrains Mono"'; c.textAlign='right'; const tw=c.measureText('dernière version').width;
      c.save(); c.beginPath(); c.rect(xr-tw-2,ry,(tw+4)*r,row); c.clip(); c.globalAlpha*=0.35+0.65*r; c.fillStyle='#4ADE80'; c.fillText('dernière version',xr,cy+1); c.restore(); }
    c.restore(); });
  c.restore();
}
