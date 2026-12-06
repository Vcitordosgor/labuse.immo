// Rendu image par image d'une scène de la vidéo 4 (copie de promo/lib/rendre.mjs, racine = v4) :
//   node lib/rendre.mjs scenes/x.html [--de 0] [--a DUR] [--fps 30] [--sortie frames/x] [--pas N] [--images 0,12,31]
//                       [--param "ech=0.5&n=8"] [--dpr 1] [--png 1] [--q 96] [--garder 1] [--l 1920 --h 1080]
// La scène expose window.DUR (secondes) et window.render(t) (asynchrone possible) ; window.pret (promesse) si elle charge des données.
// --param est passé tel quel dans l'adresse de la scène (aperçus rapides : ech = échelle du canevas WebGL, à accorder avec --dpr).
// --images : liste de numéros d'images à rendre (au lieu de l'intervalle --de/--a). --garder 1 : ne vide pas le dossier de sortie.
import { mkdirSync, rmSync } from 'fs';
const A=process.argv.slice(2); const scene=A[0]; const opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1];};
const SP='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad';
const ROOT=SP+'/rdv3';
const { launch } = await import(SP+'/video/browser.mjs'); const { servir } = await import(ROOT+'/lib/serveur.mjs');
const fps=+opt('fps',30), L=+opt('l',1920), H=+opt('h',1080), pas=+opt('pas',1), qual=+opt('q',96), png=+opt('png',0), param=opt('param','');
const nom=scene.replace(/^.*\//,'').replace(/\.html$/,''); const sortie=ROOT+'/'+opt('sortie','frames/'+nom);
const srv=await servir(0); const port=srv.address().port;
const b=await launch(['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);
const p=await b.newPage({viewport:{width:L,height:H},deviceScaleFactor:+opt('dpr',1)});
p.setDefaultTimeout(900000);   // sous SwiftShader, une image à 72 poses peut demander plus des 30 s par défaut
p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('[rdv3]'))console.log('  [page]',m.text().slice(0,400));}); p.on('pageerror',e=>console.log('  [erreur]',String(e).slice(0,600)));
await p.goto(`http://127.0.0.1:${port}/${scene}${param?'?'+param:''}`,{waitUntil:'networkidle'});
await p.evaluate(async()=>{await document.fonts.ready; if(window.pret) await window.pret;});
const DUR=await p.evaluate(()=>window.DUR); const de=+opt('de',0), a=+opt('a',DUR);
if(!opt('garder',false)){rmSync(sortie,{recursive:true,force:true});} mkdirSync(sortie,{recursive:true});
let liste=[]; const im=opt('images','');
if(im) liste=im.split(',').map(Number); else { const i0=Math.round(de*fps), i1=Math.round(a*fps); for(let i=i0;i<i1;i+=pas) liste.push(i); }
const t0=Date.now(); let n=0; const ext=png?'png':'jpg';
for(const i of liste){ await p.evaluate(async t=>{await window.render(t);}, i/fps);
  await p.screenshot(png?{path:`${sortie}/${String(i).padStart(5,'0')}.png`,type:'png'}:{path:`${sortie}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:qual}); n++;
  if(n%30===0) console.log(`  … ${n}/${liste.length} images, ${((Date.now()-t0)/1000).toFixed(0)} s`); }
console.log(`${nom} : ${n} images .${ext} (${liste[0]} → ${liste[liste.length-1]}, ${DUR} s à ${fps} i/s) en ${((Date.now()-t0)/1000).toFixed(1)} s → ${sortie.replace(ROOT+'/','')}`);
await b.close(); srv.close();
