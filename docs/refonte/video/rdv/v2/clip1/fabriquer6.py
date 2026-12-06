# (v6) FABRIQUE lib/monde6.js (à partir de lib/monde4.js) et scenes/vol6.html (à partir de scenes/vol5.html), par remplacements exacts (chacun trouvé une fois).
#   /usr/bin/python3 -I outils/fabriquer6.py
# Les fichiers des versions précédentes ne sont que LUS. Deux changements seulement (demande du dirigeant sur le clip 1 « Ouverture ») :
#  1. le temps du film : la scène reçoit le temps du film τ et le convertit en temps de scène t = trajet.tempsScene(τ) (lib/trajet6.js) : de 9,53 à 15,5 s
#     le passage de l'oiseau joue 1,1 fois plus vite (entrée et sortie en douceur sur 0,3 s) ; l'obturateur suit (même angle d'obturation à l'image) ;
#  2. l'onde accrochée à l'oiseau : son centre suit l'oiseau (trajet.ondeCentre, ressort amorti critique) et la zone dévoilée est la réunion des disques
#     passés (trajet.ondeHist → uniformes uOndeH/uOndeN de lib/monde6.js) : ce qui a été dévoilé ne se recouvre pas.
import os, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def fabriquer(src,dst,rempl):
    s=open(R+'/'+src,encoding='utf-8').read()
    for k,(a,b) in enumerate(rempl):
        n=s.count(a)
        if n!=1: sys.exit(f'{src} · remplacement {k} : trouvé {n} fois : {a[:90]!r}')
        s=s.replace(a,b)
    open(R+'/'+dst,'w',encoding='utf-8').write(s); print(dst,len(s),'octets,',len(rempl),'remplacements')

NH=64
HIST_GLSL=f'''uniform vec4 uOndeH[{NH}]; uniform int uOndeN;      // (v6) les disques déjà dévoilés (centre x, y ; rayon), du plus récent au plus ancien
      float revPasse(vec2 p,float rev){{ for(int i=0;i<{NH};i++){{ if(i>=uOndeN||rev>=1.0) break; vec4 h=uOndeH[i]; rev=max(rev,smoothstep(0.0,1.0,(h.z-length(p-h.xy))/(0.03*h.z+20.0))); }} return rev; }}
      '''
ONDE=r'''if(uOnde.z>0.0){ rev=smoothstep(0.0,1.0,(uOnde.z-rO)/(0.03*uOnde.z+20.0)); lueur=rev*exp(-max(uOnde.z-rO,0.0)/(0.10*uOnde.z+60.0)); }'''
M=[]
M.append((r'''// « Le vol » (version 4) — le monde de la v3''',
r'''// « Le vol » (version 6) — le monde de la v4 ; seule l'onde change : son centre suit l'oiseau (uOnde.xy, posé par la scène) et ce qu'elle a dévoilé
// le reste (réunion des disques passés : uOndeH, uOndeN). FICHIER FABRIQUÉ par outils/fabriquer6.py à partir de lib/monde4.js — ne pas le modifier à la main.
// « Le vol » (version 4) — le monde de la v3'''))
M.append((r'''uPixAng:{value:0.00087}, uOnde:{value:new THREE.Vector4(0,0,0,0)},''',
f'''uPixAng:{{value:0.00087}}, uOnde:{{value:new THREE.Vector4(0,0,0,0)}}, uOndeH:{{value:Array.from({{length:{NH}}},()=>new THREE.Vector4(0,0,0,0))}}, uOndeN:{{value:0}},'''))
# le sol (texture du tracé de l'île)
M.append((r'''uniform sampler2D tReliefIle,tReliefC; uniform vec4 uOnde; uniform float uExpoSol,uPixAng,uPx,uRelief,uCreux;
      ''',
r'''uniform sampler2D tReliefIle,tReliefC; uniform vec4 uOnde; uniform float uExpoSol,uPixAng,uPx,uRelief,uCreux;
      '''+HIST_GLSL))
M.append((r'''float rO=length(vP.xy-uOnde.xy), rev=0.0, lueur=0.0; '''+ONDE,
r'''float rO=length(vP.xy-uOnde.xy), rev=0.0, lueur=0.0; '''+ONDE+''' rev=revPasse(vP.xy,rev);'''))
# les traits vectoriels du couloir
M.append((r'''uniform float uClair,uTrait,uDiscret,uNet,uEclat,uLargN,uLoinN; uniform vec4 uOnde; uniform vec3 uTraitCoul; uniform vec2 uRelais;
      ''',
r'''uniform float uClair,uTrait,uDiscret,uNet,uEclat,uLargN,uLoinN; uniform vec4 uOnde; uniform vec3 uTraitCoul; uniform vec2 uRelais;
      '''+HIST_GLSL))
M.append((r'''float rO=length((iA.xy+iB.xy)*0.5-uOnde.xy), rev=0.0, lueur=0.0; '''+ONDE,
r'''float rO=length((iA.xy+iB.xy)*0.5-uOnde.xy), rev=0.0, lueur=0.0; '''+ONDE+''' rev=revPasse((iA.xy+iB.xy)*0.5,rev);'''))
fabriquer('lib/monde4.js','lib/monde6.js',M)

S=[]
S.append(("/* Vidéo 1 « Le vol », version 5 — 1920×1080.","""/* Vidéo 1 « Le vol », version 6 (clip 1 « Ouverture » v2 du film de rendez-vous) — la v5, avec deux changements :
   (1) render(τ) reçoit le temps du FILM ; t = trajet.tempsScene(τ) (lib/trajet6.js) : de 9,53 à 15,5 s le passage de l'oiseau joue 1,1 fois plus vite (rampes douces de 0,3 s) ;
   (2) le centre de l'onde suit l'oiseau (ressort amorti critique) et ce qu'elle a dévoilé reste dévoilé (lib/monde6.js).
   FICHIER FABRIQUÉ par outils/fabriquer6.py à partir de scenes/vol5.html — ne pas le modifier à la main.
   Vidéo 1 « Le vol », version 5 — 1920×1080."""))
S.append(("from '/lib/trajet5.js';","from '/lib/trajet6.js';"))
S.append(("from '/lib/monde4.js';","from '/lib/monde6.js';"))
S.append(("window.render=async(t)=>{\n  signature(t);","window.render=async(tau)=>{\n  const t=trajet.tempsScene(tau), VIT=trajet.vitesseTemps(tau);      // (v6) temps du film → temps de la scène\n  signature(t);"))
S.append(("const U=monde.U, dtImg=1/FPS;","const U=monde.U, dtImg=VIT/FPS;      /* (v6) l'obturateur garde le même angle à l'image */"))
S.append(("U.uOnde.value.set(trajet.ONDE.x,trajet.ONDE.y,trajet.rayonOnde(t),iO); }",
          "const cO=trajet.ondeCentre(t); U.uOnde.value.set(cO[0],cO[1],trajet.rayonOnde(t),iO);      // (v6) le centre de l'onde suit l'oiseau\n    const hO=trajet.ondeHist(t); U.uOndeN.value=hO.length; hO.forEach((h,i)=>U.uOndeH.value[i].set(h[0],h[1],h[2],0)); }      // ce qui a déjà été dévoilé"))
S.append(("U.uOnde.value.z=trajet.rayonOnde(tk);","{ const cK=trajet.ondeCentre(tk); U.uOnde.value.x=cK[0]; U.uOnde.value.y=cK[1]; } U.uOnde.value.z=trajet.rayonOnde(tk);"))
fabriquer('scenes/vol5.html','scenes/vol6.html',S)
