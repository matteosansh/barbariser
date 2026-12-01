/* ===== BARBARE : DONNÉES DU COURS (seul bloc à remplacer pour un autre cours) ===== */
/* Cours d'exemple, inventé pour la démonstration. Remplace tout ce bloc par les données de ton cours. */
const META={course:"Les Probabilités",titleLines:["Les","Probabilités"],key:"demo-proba",credit:"",sources:"un cours d'exemple",art:"<polygon class=\"slab\" points=\"70,0 480,0 410,500 0,500\"/><polygon class=\"card\" points=\"96,34 448,26 392,470 40,478\"/><g clip-path=\"url(#cl)\"><clipPath id=\"cl\"><polygon points=\"96,34 448,26 392,470 40,478\"/></clipPath><path class=\"acid-f pop\" style=\"animation-delay:1.7s;opacity:.35\" d=\"M200 360 C230 300 240 250 250 250 C260 250 270 300 300 360 L300 420 L200 420 Z\"/><path class=\"ink-s\" stroke-width=\"3\" d=\"M70 422 H430\"/><path class=\"draw ink-s\" stroke-width=\"7\" stroke-linecap=\"round\" d=\"M80 420 C150 420 170 410 200 360 C230 300 240 250 250 250 C260 250 270 300 300 360 C330 410 350 420 420 420\"/><g class=\"pop\" style=\"animation-delay:500ms\" transform=\"translate(175 150) rotate(-14)\"><rect x=\"-48\" y=\"-48\" width=\"96\" height=\"96\" rx=\"12\" class=\"acid-f\"/><rect x=\"-48\" y=\"-48\" width=\"96\" height=\"96\" rx=\"12\" class=\"ink-s\" stroke-width=\"5\"/><circle cx=\"-24\" cy=\"-24\" r=\"7\" class=\"ink-f\"/><circle cx=\"24\" cy=\"-24\" r=\"7\" class=\"ink-f\"/><circle cx=\"0\" cy=\"0\" r=\"7\" class=\"ink-f\"/><circle cx=\"-24\" cy=\"24\" r=\"7\" class=\"ink-f\"/><circle cx=\"24\" cy=\"24\" r=\"7\" class=\"ink-f\"/></g><g class=\"pop\" style=\"animation-delay:750ms\" transform=\"translate(320 175) rotate(11)\"><rect x=\"-48\" y=\"-48\" width=\"96\" height=\"96\" rx=\"12\" class=\"acid-f\"/><rect x=\"-48\" y=\"-48\" width=\"96\" height=\"96\" rx=\"12\" class=\"ink-s\" stroke-width=\"5\"/><circle cx=\"-24\" cy=\"-24\" r=\"7\" class=\"ink-f\"/><circle cx=\"0\" cy=\"0\" r=\"7\" class=\"ink-f\"/><circle cx=\"24\" cy=\"24\" r=\"7\" class=\"ink-f\"/></g></g><text x=\"300\" y=\"470\" class=\"lbl\">P(A|B)</text>",artLabel:"Deux dés et une courbe en cloche",
  // Classement multijoueur (optionnel) : adresse du projet Supabase + clé PUBLIQUE (publishable/anon). Supprime la ligne pour jouer sans classement.
  board:{url:"https://xahhmschfstmwtvoikkn.supabase.co",key:"sb_publishable_N0bmWYrF89VhPu7UzE2XTA_uPt-j3b3"}};
const LEVELS=[
{id:"cm1",code:"CM1",name:"Événements et probabilités",alt:"Camp de base",boss:0,
lesson:[
["Univers et événements","L'univers Ω est l'ensemble des issues possibles d'une expérience. Un événement est une partie de Ω. Exemple : pour un dé, Ω = {1, 2, 3, 4, 5, 6} et « obtenir un nombre pair » = {2, 4, 6}."],
["Probabilité","Une probabilité P associe à chaque événement un nombre entre 0 et 1, avec P(Ω) = 1. En cas d'équiprobabilité : P(A) = nombre d'issues favorables / nombre d'issues possibles."],
["Complémentaire et réunion","P(Ā) = 1 − P(A). P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si A et B sont incompatibles, P(A ∩ B) = 0."],
["Indépendance","A et B sont indépendants si P(A ∩ B) = P(A) × P(B) : savoir que A s'est produit ne change pas la probabilité de B."]],
qs:[
{q:"On lance un dé équilibré. Quelle est la probabilité d'obtenir un nombre pair ? (décimal)",n:0.5,t:0.001,e:"3 issues favorables (2, 4, 6) sur 6 : 3/6 = 0,5."},
{q:"Si P(A) = 0,3, combien vaut P(Ā) ?",n:0.7,t:0.001,e:"P(Ā) = 1 − P(A) = 0,7."},
{ek:"venn",q:"Quelle formule donne P(A ∪ B) dans le cas général ?",o:["P(A) + P(B) − P(A ∩ B)","P(A) + P(B) − P(A) × P(B)","P(A) + P(B) + P(A ∩ B)","P(A) × P(B) − P(A ∩ B)"],e:"On retire P(A ∩ B), compté deux fois."},
{q:"Deux événements sont indépendants si…",o:["P(A ∩ B) = P(A) × P(B)","P(A ∩ B) = 0 (incompatibles)","P(A | B) = P(B | A) toujours","P(A ∪ B) = P(A) + P(B)"],e:"P(A ∩ B) = 0 correspond aux événements incompatibles, pas indépendants."},
{tf:false,q:"Vrai ou faux : deux événements incompatibles de probabilités non nulles sont indépendants.",e:"Faux : P(A ∩ B) = 0 alors que P(A) × P(B) > 0."},
{q:"Que vaut P(Ω) ?",n:1,t:0,e:"L'univers est certain : sa probabilité vaut 1."}]},
{id:"td1",code:"TD1",name:"Probabilités conditionnelles",alt:"Boss · Le test de dépistage",boss:1,
lesson:[
["Probabilité conditionnelle","P(A | B) = P(A ∩ B) / P(B), avec P(B) > 0 : probabilité de A sachant que B est réalisé."],
["Formule des probabilités totales","Si B et B̄ partitionnent Ω : P(A) = P(A | B) P(B) + P(A | B̄) P(B̄)."],
["Formule de Bayes","P(B | A) = P(A | B) P(B) / P(A). Elle permet d'inverser le conditionnement."]],
qs:[
{g:"cond",p:{},q:"P(A ∩ B) = 0,12 et P(B) = 0,4. Combien vaut P(A | B) ?",n:0.3,t:0.001,e:"0,12 / 0,4 = 0,3."},
{q:"Maladie : P(M) = 0,01 ; test positif si malade : 0,99 ; positif si sain : 0,05. P(positif) ? (4 décimales)",n:0.0594,t:0.0001,e:"0,99 × 0,01 + 0,05 × 0,99 = 0,0099 + 0,0495 = 0,0594."},
{q:"Maladie : P(M) = 0,01, P(positif | M) = 0,99, P(positif | sain) = 0,05. Quelle est P(malade | positif) ? (3 décimales)",n:0.167,t:0.002,e:"Bayes : 0,0099 / 0,0594 ≈ 0,167. Un test positif ne signifie pas qu'on est malade quand la maladie est rare."},
{ek:"arbre",q:"À quoi sert la formule de Bayes ?",o:["Passer de P(A | B) à P(B | A)","Calculer P(A ∪ B) sans connaître P(A ∩ B)","Vérifier que A et B sont indépendants","Calculer l'espérance d'une variable aléatoire"],e:"Elle relie les deux conditionnements via P(A) et P(B)."}]}
];
const EXTRA={};
const WIKI=[
{id:"cm1",code:"CM1",title:"Événements et probabilités",sections:[
{id:"cm1-univers",h:"1. Univers et événements",b:`L'univers Ω est l'ensemble des issues possibles d'une expérience aléatoire. Un événement est une partie de Ω.
Exemple : pour un dé à six faces, Ω = {1, 2, 3, 4, 5, 6}.
- Événement certain : Ω.
- Événement impossible : ∅.
- Événements incompatibles : A ∩ B = ∅.`},
{id:"cm1-proba",h:"2. Probabilité",b:`Une probabilité associe à chaque événement A un nombre P(A) entre 0 et 1, avec P(Ω) = 1.
## Équiprobabilité
$ P(A) = nombre d'issues favorables / nombre d'issues possibles
## Complémentaire
$ P(Ā) = 1 − P(A)`},
{id:"cm1-reunion",h:"3. Réunion de deux événements",b:`$ P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
!fig venn
On retire l'intersection, comptée deux fois. Si les événements sont incompatibles, P(A ∪ B) = P(A) + P(B).`},
{id:"cm1-indep",h:"4. Indépendance",b:`A et B sont indépendants si :
$ P(A ∩ B) = P(A) × P(B)
Ne pas confondre avec des événements incompatibles : deux événements incompatibles de probabilité non nulle ne sont jamais indépendants.`}]},
{id:"td1",code:"TD1",title:"Probabilités conditionnelles",sections:[
{id:"td1-cond",h:"1. Probabilité conditionnelle",b:`$ P(A | B) = P(A ∩ B) / P(B), avec P(B) > 0
Exemple : P(A ∩ B) = 0,12 et P(B) = 0,4 donnent P(A | B) = 0,3.`},
{id:"td1-totales",h:"2. Formule des probabilités totales",b:`Si B et B̄ forment une partition de l'univers :
!fig arbre
$ P(A) = P(A | B) P(B) + P(A | B̄) P(B̄)`},
{id:"td1-bayes",h:"3. Formule de Bayes et test de dépistage",b:`$ P(B | A) = P(A | B) P(B) / P(A)
Exercice : P(M) = 0,01, P(+ | M) = 0,99, P(+ | M̄) = 0,05.
- P(+) = 0,99 × 0,01 + 0,05 × 0,99 = 0,0594 (probabilités totales).
- P(M | +) = 0,0099 / 0,0594 ≈ 0,167.
Quand la maladie est rare, la plupart des tests positifs sont des faux positifs.`}]}
];
const GLOSS=[["univers","cm1-univers"],["événement","cm1-univers"],["incompatibles","cm1-univers"],["probabilité","cm1-proba"],["équiprobabilité","cm1-proba"],["complémentaire","cm1-proba"],["indépendants","cm1-indep"],["indépendance","cm1-indep"],["probabilité conditionnelle","td1-cond"],["sachant","td1-cond"],["probabilités totales","td1-totales"],["partition","td1-totales"],["Bayes","td1-bayes"],["faux positifs","td1-bayes"]];
/* Exercices générés (optionnel) : une question {g:"nom",p:{…}} est recréée avec de nouvelles valeurs à chaque partie. */
const GEN=(()=>{const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],f=(v,d)=>(d==null?String(v):(Math.round(v*10**d)/10**d).toFixed(d)).replace(".",",");
return {
 cond(){const pb=pick([0.2,0.25,0.4,0.5,0.6,0.8]),pab=Math.round(pb*pick([0.1,0.2,0.25,0.3,0.5,0.6,0.75])*1000)/1000,v=Math.round(pab/pb*1000)/1000;
  return {q:"Avec ces probabilités, combien vaut P(A | B) (3 décimales) ?",n:v,t:0.002,e:"P(A | B) = P(A ∩ B) / P(B) = "+f(pab)+" / "+f(pb)+" ≈ "+f(v,3)+".",
   fig:'<table class="qtab"><tbody><tr><th>P(A ∩ B)</th><td>'+f(pab)+'</td></tr><tr><th>P(B)</th><td>'+f(pb)+'</td></tr></tbody></table>',side:"right"};}
};})();
/* Schémas du cours : FIG.nom() renvoie un SVG (classes qsvg, fl, fd, fz, fa, fk, ft, ax ; légende <p class="leg">).
   Utilisation : ek:"nom" (schéma de la correction), fk:"nom" (schéma de l'énoncé), ligne « !fig nom » dans le wiki. */
const FIG={
 venn(){return '<svg viewBox="0 0 320 170" class="qsvg" role="img" aria-label="Deux événements A et B qui se chevauchent"><rect x="6" y="6" width="308" height="158" class="fbox"/><circle cx="125" cy="85" r="62" class="fz"/><circle cx="195" cy="85" r="62" class="fz"/><circle cx="125" cy="85" r="62" class="fl"/><circle cx="195" cy="85" r="62" class="fl"/><text x="90" y="90" class="ft" text-anchor="middle">A</text><text x="230" y="90" class="ft" text-anchor="middle">B</text><text x="160" y="90" class="ft" text-anchor="middle">A∩B</text><text x="18" y="24" class="ax" text-anchor="start">Ω</text></svg><p class="leg">A∩B est compté deux fois dans P(A) + P(B) : on le retire une fois.</p>';},
 arbre(){const t=(x,y,s,a)=>'<text x="'+x+'" y="'+y+'" class="'+(s||"ft")+'" text-anchor="'+(a||"middle")+'">';return '<svg viewBox="0 0 320 180" class="qsvg" role="img" aria-label="Arbre de probabilités malade / test"><path d="M30 90L130 40M30 90L130 140M150 40L270 18M150 40L270 62M150 140L270 118M150 140L270 162" class="fl"/>'+t(140,44)+'M</text>'+t(140,144)+'M̄</text>'+t(280,22,"ft","start")+'+</text>'+t(280,66,"ft","start")+'−</text>'+t(280,122,"ft","start")+'+</text>'+t(280,166,"ft","start")+'−</text>'+t(72,56,"ax")+'P(M)</text>'+t(72,132,"ax")+'P(M̄)</text>'+t(205,20,"ax")+'P(+|M)</text>'+t(205,128,"ax")+'P(+|M̄)</text></svg><p class="leg">P(+) = P(+|M)P(M) + P(+|M̄)P(M̄), puis Bayes : P(M|+) = P(+|M)P(M) / P(+)</p>';}
};
