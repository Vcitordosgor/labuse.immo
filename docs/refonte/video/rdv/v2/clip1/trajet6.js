// « Le vol » (version 6, pour le clip 1 « Ouverture » v2 du film de rendez-vous) — enveloppe de lib/trajet5.js, INCHANGÉ (qui enveloppe lui-même lib/trajet3.js).
// Deux ajouts, rien d'autre :
//  1. LE TEMPS DU FILM (tempsScene) : le passage de l'oiseau joue 1,1 fois plus vite. τ = temps du film, t = temps de la scène (celui de trajet5).
//     t = τ jusqu'à τA = 9,5333 s (image 286 : les images 0 → 286 sont celles de la v5) ; la vitesse dt/dτ passe ensuite de 1,0 à 1,1 en 0,3 s (en douceur,
//     smoothstep : accélération continue), reste à 1,1, puis revient à 1,0 en 0,3 s ; elle vaut de nouveau 1,0 à τB = 15,5 s, où t = 16,0667 s
//     (première image noire de la v5, image 482, après le volet d'aile). Ensuite t = τ + 17/30 : l'image τ du film est EXACTEMENT l'image τ + 17 de la v5
//     (la signature garde son animation à l'image près ; elle arrive 0,567 s plus tôt).
//  2. L'ONDE ACCROCHÉE À L'OISEAU (ondeCentre, ondeHist) : le centre de l'onde suit le point de la carte qui est sous l'oiseau à l'écran (le rayon de la caméra
//     qui passe par l'oiseau, prolongé jusqu'au sol), lissé par un RESSORT AMORTI CRITIQUE (ω = OM_ONDE) qui vise la cible avec une avance de 2/ω :
//     pour un mouvement régulier il n'a aucun retard, et il ne dépasse jamais (amortissement critique). Le rayon reste celui de la v3/v4/v5 (rayonOnde).
//     Ce qui a été dévoilé reste dévoilé : la zone révélée est la réunion des disques passés (échantillonnés tous les 1/30 s de scène, ceux qu'un disque
//     plus récent contient sont retirés) ; ondeHist(t) les donne à la scène.
import {creerTrajet as creerTrajet5,T_RACC,DUR,FOV_H,CENTRE_ILE,clamp,lerp,prog,smooth,inOut,hash,cles} from './trajet5.js';
export {T_RACC,DUR,FOV_H,CENTRE_ILE,clamp,lerp,prog,smooth,inOut,hash,cles};
// ------------------------------------------------------------------ 1. le temps du film
export const ACC={tauA:286/30, rampe:0.3, k:1.1, decalage:17/30};       // le plateau se déduit du décalage voulu : 0,1·(plateau + rampe) = 17/30
ACC.plateau=(ACC.decalage/(ACC.k-1))-ACC.rampe; ACC.tauB=ACC.tauA+2*ACC.rampe+ACC.plateau;      // τB = 15,5 s
const S1=(u)=>u*u*u-u*u*u*u/2;                                         // ∫0^u smoothstep
export function tempsScene(tau){ const {tauA,rampe,k,plateau,tauB,decalage}=ACC, e=k-1;
  if(tau<=tauA) return tau; if(tau>=tauB) return tau+decalage;
  let x=tau-tauA, a=0;
  if(x<rampe) return tau+e*rampe*S1(x/rampe);
  a=e*rampe/2; x-=rampe;
  if(x<plateau) return tau+a+e*x;
  a+=e*plateau; x-=plateau; return tau+a+e*rampe*(S1(1)-S1(1-x/rampe));      // descente : la vitesse vaut 1 + e·smoothstep((τB − τ)/rampe)
}
export function vitesseTemps(tau){ const {tauA,rampe,k,plateau,tauB}=ACC, e=k-1; if(tau<=tauA||tau>=tauB) return 1;
  const x=tau-tauA; if(x<rampe) return 1+e*smooth(x/rampe); if(x<rampe+plateau) return k; return 1+e*smooth((tauB-tau)/rampe); }
// ------------------------------------------------------------------ 2. l'onde accrochée à l'oiseau
export function creerTrajet(zSol=null,opts={}){
  const tr=creerTrajet5(zSol,opts); const T=tr.T;
  const OM=opts.omOnde??32, AV=opts.avOnde??(2/OM), FIXE=opts.ondeFixe?1:0;          // ω du ressort (rad/s) ; avance de la visée (s) ; ?ondeFixe=1 : l'onde de la v5
  const T0=T.ONDE, T1=T.ILE+0.35;                                       // l'onde est visible de T.ONDE à T.ILE + 0,3 s ; ensuite son centre ne bouge plus (son rayon couvre déjà toute l'île)
  const zs=zSol||(()=>0);
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  function cible(t){ const c=tr.camera(t), o=c.oiseau, v=sub([o.x,o.y,o.z],c.pos); let zg=0, x=o.x, y=o.y;      // le rayon caméra → oiseau, prolongé jusqu'au sol
    if(v[2]>=-1e-6) return [o.x,o.y];
    for(let i=0;i<8;i++){ const l=(zg-c.pos[2])/v[2]; x=c.pos[0]+v[0]*l; y=c.pos[1]+v[1]*l; zg=Math.max(0,zs(x,y)); } return [x,y]; }
  // le ressort : x'' = ω²·(cible(t + avance) − x) − 2ω·x' (amortissement critique), intégré finement ; départ au point de départ de l'onde de la v5, à la vitesse de la cible
  const DT=1/1200, N=Math.ceil((T1-T0)/DT), CX=new Float64Array(N+1), CY=new Float64Array(N+1);
  { let x=tr.ONDE.x, y=tr.ONDE.y; const a=cible(T0+AV-0.004), b=cible(T0+AV+0.004); let vx=(b[0]-a[0])/0.008, vy=(b[1]-a[1])/0.008;
    CX[0]=x; CY[0]=y; const h=DT/4;
    for(let k=1;k<=N;k++){ for(let s=0;s<4;s++){ const t=T0+(k-1)*DT+(s+0.5)*h, g=cible(t+AV); const ax=OM*OM*(g[0]-x)-2*OM*vx, ay=OM*OM*(g[1]-y)-2*OM*vy; vx+=ax*h; vy+=ay*h; x+=vx*h; y+=vy*h; }
      CX[k]=x; CY[k]=y; } }
  const ondeCentre=(t)=>{ if(FIXE||t<=T0) return [tr.ONDE.x,tr.ONDE.y]; const u=Math.min((t-T0)/DT,N-1e-9), k=Math.floor(u), f=u-k; return [lerp(CX[k],CX[k+1],f),lerp(CY[k],CY[k+1],f)]; };
  // la zone dévoilée : réunion des disques passés. Échantillons tous les 1/30 s de scène ; un disque est retiré s'il est contenu (bord doux compris) dans un plus récent.
  const PAS=1/(opts.frOnde??30), HMAX=opts.hMax??64;
  const contient=(cj,rj,ci,ri)=>Math.hypot(cj[0]-ci[0],cj[1]-ci[1])<=0.97*(rj-ri)-0.5;      // le bord doux fait 0,03·r + 20 m : voir le calcul dans reprise-v6.md
  function ondeHist(t){ if(FIXE||t<=T0) return []; const tf=Math.min(t,T1), L=[];
    for(let ti=T0+PAS;ti<tf-1e-9;ti+=PAS) L.push({c:ondeCentre(ti),r:tr.rayonOnde(ti)});
    const cur={c:ondeCentre(tf),r:tr.rayonOnde(t)}; const garde=[];
    for(let i=L.length-1;i>=0;i--){ const d=L[i]; if(d.r<=0) continue; if(contient(cur.c,cur.r,d.c,d.r)) continue; let dedans=false; for(const g of garde) if(contient(g.c,g.r,d.c,d.r)){ dedans=true; break; } if(!dedans) garde.push(d); }
    // (garde : du plus récent au plus ancien ; un disque contenu dans un disque retiré est contenu dans celui qui le contient, la vérification contre « garde » suffit)
    if(garde.length>HMAX){ garde.length=HMAX; }
    return garde.map(d=>[d.c[0],d.c[1],d.r]); }
  return {...tr,cible,ondeCentre,ondeHist,OM_ONDE:OM,AV_ONDE:AV,tempsScene,vitesseTemps,ACC,v5:tr};
}
