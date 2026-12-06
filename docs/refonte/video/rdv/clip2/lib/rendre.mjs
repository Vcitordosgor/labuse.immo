// Rendu image par image d'une scène du clip rdv-2 (copie de v6/lib/rendre.mjs) :
//   node lib/rendre.mjs <scène relative à rdv2/> --w 1920 --h 1080 [--dpr 1] [--de s] [--a s] [--pas N] [--images i,j,…] [--sortie dossier] [--png 1] [--q 95] [--canvas id]
// La scène lit window.W / window.H (posés avant chargement), expose window.DUR, window.render(t) et window.pret.
// --canvas id : au lieu d'une capture d'écran, enregistre le contenu PNG du canevas (utilisé pour la photo aérienne fixe).
import { mkdirSync, rmSync, writeFileSync } from 'fs';
const SP='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad', V6=SP+'/rdv2';
const A=process.argv.slice(2); const scene=A[0]; const opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1];};
const { launch } = await import(SP+'/video/browser.mjs'); const { servir } = await import(V6+'/lib/serveur.mjs');
const W=+opt('w',1920), H=+opt('h',1080), dpr=+opt('dpr',1), pas=+opt('pas',1), q=+opt('q',95), png=!!+opt('png',0), cv=opt('canvas',null);
const sortie=opt('sortie',V6+'/frames/essai').replace(/^(?!\/)/,V6+'/');
const srv=await servir(0); const port=srv.address().port;
const b=await launch(['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);
const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:dpr});
p.on('console',m=>{const t=m.type(); if(t==='error'||t==='warning'||m.text().startsWith('[rdv2]'))console.log('  [page]',m.text().slice(0,400));}); p.on('pageerror',e=>console.log('  [erreur]',String(e).slice(0,400)));
await p.addInitScript(([w,h,d])=>{window.W=w;window.H=h;window.DPR=d;},[W,H,dpr]);
await p.goto(`http://127.0.0.1:${port}/rdv2/${scene}`,{waitUntil:'networkidle'});
await p.evaluate(async()=>{await document.fonts.ready; if(window.pret) await window.pret;});
const DUR=await p.evaluate(()=>window.DUR||0); const fps=30;
if(!+opt('garder',0)) rmSync(sortie,{recursive:true,force:true}); mkdirSync(sortie,{recursive:true});
let liste=[]; if(opt('images',null)) liste=opt('images').split(',').map(Number);
else { const i0=Math.round(+opt('de',0)*fps), i1=Math.round(+opt('a',DUR)*fps); for(let i=i0;i<i1;i+=pas) liste.push(i); }
const t0=Date.now(); let n=0;
for(const i of liste){ await p.evaluate(async t=>{await window.render(t);}, i/fps);
  const f=`${sortie}/${String(i).padStart(4,'0')}`;
  if(cv){ const d=await p.evaluate(id=>document.getElementById(id).toDataURL('image/png'),cv); writeFileSync(f+'.png',Buffer.from(d.split(',')[1],'base64')); }
  else if(png) await p.screenshot({path:f+'.png'}); else await p.screenshot({path:f+'.jpg',type:'jpeg',quality:q});
  n++; if(n%30===0) console.log(`  ${n}/${liste.length} images, ${((Date.now()-t0)/1000).toFixed(0)} s`); }
console.log(`${scene} ${W}×${H} dpr ${dpr} : ${n} images en ${((Date.now()-t0)/1000).toFixed(1)} s → ${sortie}`);
await b.close(); srv.close();
