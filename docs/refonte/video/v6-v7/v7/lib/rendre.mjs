// (copie de lib/rendre.mjs avec délai de capture long et reprise par image ; la capture est écrite sous un nom provisoire puis renommée)
// Rendu image par image d'une scène : node lib/rendre-b.mjs scenes/x.html [--de 0] [--a DUR] [--fps 30] [--sortie frames/x] [--pas N] [--temps "0,2.5"] [--l 1920 --h 1080] [--dpr 0.5] [--garder 1] [--reprise 1] [--mod 2 --reste 0] [--q 95] [--params "a=1&b=2"]
// La scène expose window.DUR (secondes) et window.render(t) (peut être asynchrone) ; window.pret (promesse) si elle charge des données.
// Tout est fonction de t : on peut relancer un morceau (--de, --a, --garder 1) ou répartir sur deux processus (--mod 2 --reste 0|1).
import { mkdirSync, rmSync, existsSync, renameSync } from 'fs';
const A=process.argv.slice(2); const scene=A[0]; const opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1];};
const ROOT='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/v7';
const { chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { servir } = await import(ROOT+'/lib/serveur.mjs');
const fps=+opt('fps',30), L=+opt('l',1920), H=+opt('h',1080), pas=+opt('pas',1), qual=+opt('q',95), mod=+opt('mod',1), reste=+opt('reste',0), params=opt('params','');
const nom=scene.replace(/^.*\//,'').replace(/\.html$/,''); const sortie=ROOT+'/'+opt('sortie','frames/'+nom);
const srv=await servir(0); const port=srv.address().port;
const b=await chromium.launch({ executablePath:'/opt/pw-browsers/chromium', args:['--force-color-profile=srgb','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--max-old-space-size=8192'] });
const p=await b.newPage({viewport:{width:L,height:H},deviceScaleFactor:+opt('dpr',1)});
p.on('console',m=>{const t=m.text(); if(m.type()==='error'||t.startsWith('[v7]'))console.log('  [page]',t.slice(0,600));}); p.on('pageerror',e=>console.log('  [erreur]',String(e).slice(0,600)));
await p.goto(`http://127.0.0.1:${port}/${scene}${params?'?'+params:''}`,{waitUntil:'load',timeout:600000});
await p.evaluate(async()=>{await document.fonts.ready; if(window.pret) await window.pret;});
const DUR=await p.evaluate(()=>window.DUR); const de=+opt('de',0), a=+opt('a',DUR);
if(!opt('garder',false)){rmSync(sortie,{recursive:true,force:true});} mkdirSync(sortie,{recursive:true});
const i0=Math.round(de*fps), i1=Math.round(a*fps); const t0=Date.now(); let n=0;
const liste=opt('temps','')?opt('temps','').split(',').map(v=>Math.round(+v*fps)):null;          // --temps "0,2.5,12" : seulement ces instants
const indices=[]; if(liste) indices.push(...liste); else for(let i=i0;i<i1;i+=pas) indices.push(i);
for(const i of indices){ if(mod>1&&((i-i0)/pas)%mod!==reste) continue; const f=`${sortie}/${String(i).padStart(5,'0')}.jpg`; if(opt('reprise',false)&&existsSync(f)) continue;
  // (rendre-b) machine chargée : la capture peut dépasser les 30 s par défaut de Playwright — délai long, et jusqu'à trois essais par image
  for(let essai=1;;essai++){ try{ await p.evaluate(async t=>{await window.render(t);}, i/fps); await p.screenshot({path:f+'.tmp.jpg',type:'jpeg',quality:qual,timeout:300000}); renameSync(f+'.tmp.jpg',f); break; }
    catch(e){ console.log(`  [reprise] image ${i}, essai ${essai} : ${String(e).slice(0,160)}`); if(essai>=3) throw e; } }
  n++;
  if(n%20===0) console.log(`  … ${n} images, ${((Date.now()-t0)/1000/n).toFixed(2)} s/image`); }
console.log(`${nom} : ${n} images (${de}s → ${a}s sur ${DUR}s, ${fps} i/s) en ${((Date.now()-t0)/1000).toFixed(1)} s (${((Date.now()-t0)/1000/Math.max(1,n)).toFixed(2)} s/image) → ${sortie.replace(ROOT+'/','')}`);
await b.close(); srv.close();
