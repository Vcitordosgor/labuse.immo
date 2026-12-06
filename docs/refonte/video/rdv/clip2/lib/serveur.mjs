// Serveur local du clip rdv-2 : /rdv2/… → SP/rdv2/… ; tout le reste → SP/promo/… (bibliothèques et données de la vidéo 2, lues sans être modifiées),
// sauf si une copie existe sous SP/rdv2/overlay/… (captures de la fiche où la valeur « Identité » est masquée).
// Garde-fou : une capture de la fiche (/data/fiche…/*.png) n'est JAMAIS servie depuis promo (non masquée) : 404 si elle manque dans overlay.
import http from 'http'; import { createReadStream, existsSync, statSync } from 'fs'; import { extname, join, normalize } from 'path';
const SP='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad';
const PROMO=SP+'/promo', R2=SP+'/rdv2', OVER=SP+'/rdv2/overlay';
const T={'.mjs':'text/javascript','.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.json':'application/json','.geojson':'application/json','.bin':'application/octet-stream','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.gz':'application/gzip'};
const chemin=(u)=>{ const p=decodeURIComponent(u.split('?')[0]);
  if(p.startsWith('/rdv2/')){ const f=normalize(join(R2,p.slice(5))); return f.startsWith(R2)?f:null; }
  const o=normalize(join(OVER,p)); if(o.startsWith(OVER)&&existsSync(o)&&statSync(o).isFile()) return o;
  if(/^\/data\/fiche[^/]*\/.*\.png$/.test(p)){ console.log('[serveur] refusé (capture non masquée) : '+p); return null; }
  const f=normalize(join(PROMO,p)); return f.startsWith(PROMO)?f:null; };
export const servir=(port=0)=>new Promise(r=>{const s=http.createServer((q,res)=>{const f=chemin(q.url);
  if(!f||!existsSync(f)||!statSync(f).isFile()){res.writeHead(404);return res.end();}
  res.writeHead(200,{'content-type':T[extname(f)]||'application/octet-stream','cache-control':'no-store'});createReadStream(f).pipe(res);}).listen(port,'127.0.0.1',()=>r(s));});
