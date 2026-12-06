// (v6) contrôle : le temps du film (τ → t) et l'onde accrochée à l'oiseau. node outils/essai-onde6.mjs [omOnde]
import {creerSol} from './sol.mjs';
const {creerTrajet,tempsScene,vitesseTemps,ACC}=await import('../lib/trajet6.js');
const zSol=creerSol(); const om=process.argv[2]?+process.argv[2]:undefined; const tr=creerTrajet(zSol,{sortie:'a',omOnde:om}); const T=tr.T; const TG=Math.tan(40*Math.PI/180), FOC=960/TG;
console.log('ACC',JSON.stringify(ACC));
for(const tau of [9.5,9.5333,9.6,9.8333,10,12,15,15.2,15.4,15.4667,15.5,15.5333,17.7]) console.log('τ',tau.toFixed(4),'t',tempsScene(tau).toFixed(5),'v',vitesseTemps(tau).toFixed(4),'t-τ (images)',((tempsScene(tau)-tau)*30).toFixed(4));
let mx=0; for(let i=0;i<600;i++){ const a=tempsScene(i/30), b=tempsScene((i+1)/30); const v=(b-a)*30; if(i>0){ const a0=tempsScene((i-1)/30); mx=Math.max(mx,Math.abs(v-(a-a0)*30)); } } console.log('variation max de la vitesse d\'une image à la suivante',mx.toFixed(5));
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], nz=(a)=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
function repere(c){ const d=nz(c.dir); const r=nz(cr(d,c.haut)); const u=cr(r,d); return {d,r,u,C:c.pos}; }
const ecr=(R,P)=>{ const v=sub(P,R.C), z=dot(v,R.d); return [dot(v,R.r)/z*FOC, dot(v,R.u)/z*FOC, z]; };
let pire=0,tp=0,nmax=0; const lignes=[];
for(let i=Math.round(12.05*30);i<=Math.round(15.3*30);i++){ const t=i/30; const c=tr.camera(t), R=repere(c), o=c.oiseau; const eo=ecr(R,[o.x,o.y,o.z]); const cc=tr.ondeCentre(t), zc=Math.max(0,zSol(cc[0],cc[1])); const ec=ecr(R,[cc[0],cc[1],zc]);
  const r=tr.rayonOnde(t), rpx=r/(ec[2]/FOC), err=Math.hypot(ec[0]-eo[0],ec[1]-eo[1]); const h=tr.ondeHist(t); nmax=Math.max(nmax,h.length);
  if(t<=15.2&&rpx<1400&&err>pire){ pire=err; tp=t; }
  if(i%3===0) lignes.push(`${t.toFixed(3)} oiseau ${eo[0].toFixed(0).padStart(5)} ${eo[1].toFixed(0).padStart(5)}  centre ${ec[0].toFixed(1).padStart(7)} ${ec[1].toFixed(1).padStart(7)}  écart ${err.toFixed(1).padStart(5)} px  rayon ${rpx.toFixed(0).padStart(5)} px  disques gardés ${h.length}`); }
console.log(lignes.join('\n')); console.log('écart max centre/oiseau à l\'écran (rond visible, ≤ 15,2 s) :',pire.toFixed(1),'px à',tp.toFixed(3),'s · disques gardés au plus',nmax);
