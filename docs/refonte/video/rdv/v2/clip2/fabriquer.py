# Fabrique scenes/probleme2.html à partir de scenes/probleme.html (v1, non modifiée) : remplacements exacts, chacun vérifié (une seule occurrence).
import re
R='/tmp/claude-0/-home-user-labuse-immo/c63124ce-02a1-58ce-ac83-598cbc29f87a/scratchpad/rdv2'
s=open(R+'/scenes/probleme.html',encoding='utf-8').read()
def rep(a,b):
    global s; n=s.count(a); assert n==1,(n,a[:80]); s=s.replace(a,b)
rep("// CLIP RDV 2 — « LE PROBLÈME RÉSOLU ».", "// CLIP RDV 2 v2 — « LE PROBLÈME RÉSOLU » (v2 : « DEAL Réunion » est la 9e source ; fraîcheur refaite : panneau des dix sources, vague verte, compteur 1/10 → 10/10, chiffres qui roulent).")
rep("//   15,5–19,1 la fraîcheur : une tuile toutes les 0,55 s (actualisation → coche verte)\n//   19,2–20,3 recul vers la composition finale ; le premier titre monte d'un cran\n//   20,5      les six sources validées ensemble                            « Toujours la dernière donnée. » (20,5)\n//   → 24,0    tout se pose (vitesse nulle à la fin) ; le montage ajoute 2 s de dernière image fixe.",
"//   v2 : 15,3–16,5 recul vers la composition finale ; le panneau des dix sources (gris, « 0/10 ») entre à gauche, la parcelle se recentre à sa droite\n//   v2 : 16,5–19,9 la vague verte descend en travers du panneau et de la fiche : chaque source s'allume (« dernière version »), 1/10 → 10/10 (≈ 17,2 → 18,95), chaque tuile prend liseré et coche\n//   v2 : 19,35–21,1 les chiffres roulent et se posent tuile après tuile (U3c, Ouest re-tapés) ; 21,05–21,5 le premier titre monte\n//   v2 : 21,5 tout bat ensemble                                             « Toujours la dernière donnée. » (21,5)\n//   → 24,8    tout se pose (vitesse nulle à la fin) ; le montage ajoute 2 s de dernière image fixe.")
rep("window.DUR=24;","window.DUR=24.8;")
rep("FRAIS:15.5, ENSEMBLE:20.5, FIN:24.0}","FRAIS:15.3, ENSEMBLE:21.5, FIN:24.8}")
rep("'Infogreffe','Météo-France','Mairie'","'Infogreffe','DEAL Réunion','Mairie'")
rep("const PAS_FRAIS=0.55, TOUR=0.8;                   // fraîcheur : une tuile toutes les 0,55 s ; l'icône tourne 0,8 s avant la coche\nconst T_RECUL=[19.2,20.3], T_MONTE=[19.85,20.3];",
    "const T_RECUL=[15.3,16.5], T_MONTE=[21.05,21.5];  // v2 : le recul a lieu AVANT la vague (toute la fiche est balayée)")
rep("const z=1+0.015*ease.smooth(prog(t,14.4,19.2))*(1-ease.smooth(prog(t,19.2,20.0)))+derive(t,20.0,20.6,23.95,0.0028);",
    "const z=1+0.015*ease.smooth(prog(t,14.4,19.2))*(1-ease.smooth(prog(t,T_RECUL[0],T_RECUL[1])))+derive(t,16.3,21.6,T.FIN-0.05,0.0018);")
rep("const s=S_LAB*(1+derive(t,T_PLONGE[1],20.0,23.95,0.004)+0.06*lisse5(prog(t,T.CLIC,13.4)));",
    "const s=S_LAB*(1+derive(t,T_PLONGE[1],21.6,T.FIN-0.05,0.004)+0.06*lisse5(prog(t,T.CLIC,13.4)));")
rep("return {x:TERRAIN.x,y:TERRAIN.y,cx:PARC0.x+(pxl-1920)/2,cy,s}; }",
    "return {x:TERRAIN.x,y:TERRAIN.y,cx:(pxl+PR*lisse5(prog(t,15.25,16.45)))/2,cy,s}; }     // v2 : centrée entre le panneau des sources et la fiche")
# l'ancienne fraîcheur → la nouvelle
a=s.index("// ───── NOUVEAU : la fraîcheur."); b=s.index("// le curseur de la vidéo 2")
s=s[:a]+open(R+'/v2src/fraicheur2.js',encoding='utf-8').read()+s[b:]
rep("cadresTuiles(c,e,t); fraicheur(c,e,t); c.restore(); } }",
    "cadresTuiles(c,e,t); tuilesFraiches(c,e,t); recalcul(c,e,t); vague(c,t); c.restore(); } }\n  // v2 : le panneau des dix sources\n  panneauSources(c,t);")
rep("t<T_EFFACE[0]?5:t<T_RECUL[0]-0.05?3:t<20.45?6:1;",
    "t<T_EFFACE[0]?5:t<T_RECUL[0]-0.05?3:t<16.6?6:t<19.3?3:t<21.15?6:t<21.6?3:1;")
rep("BTN=SOURCES.map(n=>meta.elements.find(x=>x.t===n).r);","BTN=SOURCES.map(n=>meta.elements.find(x=>x.t===n).r); instants();")
rep("const larg=placerTitres();",
    "const larg=placerTitres();\n  g.font='500 24px Inter'; const lmax=Math.max(...NOMS.map(n=>g.measureText(n).width)); g.font='500 16px \"JetBrains Mono\"'; const lv=g.measureText('dernière version').width;\n  console.log(`[rdv2] v2 panneau : nom le plus long ${lmax.toFixed(1)} px (fin x ${(pastX+28+lmax).toFixed(0)}), « dernière version » ${lv.toFixed(1)} px (début x ${(PANEL.x+PANEL.w-20-lv).toFixed(0)}) ; sources allumées à ${T_LIT.map(x=>x.toFixed(2)).join(', ')} ; tuiles à ${T_TUILE.map(x=>x.toFixed(2)).join(', ')}`);")
rep("'500 30px \"JetBrains Mono\"','700 30px \"JetBrains Mono\"']","'500 30px \"JetBrains Mono\"','700 30px \"JetBrains Mono\"','500 16px \"JetBrains Mono\"','700 17px \"JetBrains Mono\"','700 38px \"JetBrains Mono\"','500 24px Inter']")
assert 'Météo' not in s
open(R+'/scenes/probleme2.html','w',encoding='utf-8').write(s); print('écrit', len(s))
