// Rend le carton de fin : node rendre-carton.mjs <largeur> <hauteur> <dossier de sortie> [image de départ]
import { mkdirSync, rmSync } from 'fs';
const SP = '/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad';
const [W, H, OUT, FROM] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5]];
const { launch } = await import(SP + '/video/browser.mjs');
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const b = await launch(['--allow-file-access-from-files']);
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.addInitScript(([w, h, f]) => { window.W = w; window.H = h; if (f) window.FROM = f; }, [W, H, FROM ? 'file://' + FROM : null]);
await p.goto('file://' + SP + '/carton/carton.html', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
const N = Math.round(30 * await p.evaluate(() => window.DUR));
for (let i = 0; i < N; i++) { await p.evaluate(t => window.render(t), i / 30); await p.screenshot({ path: `${OUT}/${String(i).padStart(4, '0')}.png` }); }
console.log('carton', W + '×' + H, N, 'images →', OUT);
await b.close();
