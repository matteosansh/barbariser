/* FIG : schémas du cours (SVG aux couleurs du thème). Utilisés par les questions (fk = schéma de l'énoncé, ek = schéma de la correction) et par le wiki (ligne « !fig nom »). */
const FIG=(()=>{
const W=320,H=210,L=36,R=306,T=16,B=178;
const X=v=>L+v*(R-L),Y=v=>B-v*(B-T);
const svg=(g,lab,w,h)=>'<svg viewBox="0 0 '+(w||W)+' '+(h||H)+'" class="qsvg" role="img" aria-label="'+lab+'">'+g+'</svg>';
const ax=(xl,yl)=>'<path d="M'+L+' '+(T-6)+'V'+B+'H'+(R+6)+'" class="fl"/><path d="M'+(R+6)+' '+B+'l-7 -4v8z M'+L+' '+(T-6)+'l-4 7h8z" class="fk"/>'+
  '<text x="'+R+'" y="'+(B+28)+'" class="ax" text-anchor="end">'+xl+'</text><text x="'+(L+6)+'" y="'+(T+2)+'" class="ax" style="text-anchor:start">'+yl+'</text>';
const path=(f,a,b,n,cls,extra)=>{let d="";n=n||60;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);d+=(i?"L":"M")+X(x).toFixed(1)+" "+Y(Math.max(-0.05,Math.min(1.05,y))).toFixed(1);}return '<path d="'+d+'" class="'+(cls||"fl")+'"'+(extra||"")+'/>';};
const txt=(x,y,t,cls,anc)=>'<text x="'+x+'" y="'+y+'" class="'+(cls||"ft")+'" text-anchor="'+(anc||"start")+'">'+t+'</text>';
const dot=(x,y,c,r)=>c?'<path d="M'+(x-6)+' '+(y-6)+'l12 12m0-12l-12 12" class="fa-s"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+(r||6)+'" class="fk"/>';
const leg=t=>'<p class="leg">'+t+'</p>';
const LEG01='<i class="dot"></i> classe 0 <i class="crs">×</i> classe 1';
/* nuage pseudo-aléatoire fixe (mêmes points à chaque affichage) */
const rng=s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
const F={
 // ---------- CM1 ----------
 fits(){const pts=[[.08,.2],[.18,.38],[.3,.42],[.42,.6],[.55,.58],[.66,.75],[.78,.7],[.9,.88]];
  const panel=(ox,t,f)=>{let g='<g transform="translate('+ox+',0)">';g+='<rect x="4" y="8" width="96" height="96" class="fbox"/>';
    pts.forEach(p=>g+='<circle cx="'+(8+p[0]*88)+'" cy="'+(100-p[1]*88)+'" r="3.5" class="fk"/>');
    let d="";for(let i=0;i<=60;i++){const x=i/60;d+=(i?"L":"M")+(8+x*88).toFixed(1)+" "+(100-Math.max(0,Math.min(1.05,f(x)))*88).toFixed(1);}
    return g+'<path d="'+d+'" class="fa-s" style="stroke-width:3"/><text x="52" y="124" class="ax" text-anchor="middle" style="font-size:11px">'+t+'</text></g>';};
  const lag=x=>{let s=0;for(let i=0;i<pts.length;i++){let p=pts[i][1];for(let j=0;j<pts.length;j++)if(j!==i)p*=(x-pts[j][0])/(pts[i][0]-pts[j][0]);s+=p;}return s;};
  return svg(panel(0,"Trop simple",x=>.55)+panel(106,"Juste",x=>.18+.72*x)+panel(212,"Trop complexe",lag),"Trois ajustements : trop simple, juste, trop complexe",320,132);},
 biasvar(){let g="";
  g+='<rect x="'+X(0)+'" y="'+T+'" width="'+(X(.32)-X(0))+'" height="'+(B-T)+'" class="fz2"/><rect x="'+X(.68)+'" y="'+T+'" width="'+(X(1)-X(.68))+'" height="'+(B-T)+'" class="fz2"/>'+ax("complexité du modèle →","erreur");
  g+=path(x=>.85*Math.exp(-3.2*x)+.05,0,1,60,"fd")+path(x=>.85*Math.exp(-3.2*x)+.12+.9*x*x*x+.0,0,1,60,"fa-s");
  g+='<line x1="'+X(.5)+'" y1="'+T+'" x2="'+X(.5)+'" y2="'+B+'" class="fm"/>';
  g+=txt(X(.16),T+14,"sous-","ax","middle")+txt(X(.16),T+26,"apprentissage","ax","middle")+txt(X(.84),T+14,"sur-","ax","middle")+txt(X(.84),T+26,"apprentissage","ax","middle")+txt(X(.5),B-6,"optimum","ax","middle");
  return svg(g,"Erreur d’entraînement et erreur de test selon la complexité")+leg('<i class="lna"></i> erreur de test <i class="lnd"></i> erreur d’entraînement');},
 split(){const seg=[[0,.70,"Entraînement 70 %","fa",92],[.70,.85,"Validation 15 %","fk2",92],[.85,1,"Test 15 %","fk",110]];let g="";
  seg.forEach(s=>{g+='<rect x="'+(10+s[0]*300)+'" y="30" width="'+((s[1]-s[0])*300-3)+'" height="40" class="'+s[3]+'"/>';g+=txt(s[0]<.8?10+(s[0]+s[1])/2*300:308,s[4],s[2],"ax",s[0]<.8?(s[0]?"end":"middle"):"end");});
  g+=txt(10,20,"Données","ft")+txt(308,126,"le test est gardé pour la fin","ax","end");
  return svg(g,"Découpage entraînement, validation, test",320,136);},
 kfold(){let g="";for(let r=0;r<5;r++){for(let c=0;c<5;c++)g+='<rect x="'+(70+c*48)+'" y="'+(8+r*26)+'" width="44" height="20" class="'+(r===c?"fa":"fk2")+'"/>';g+=txt(8,22+r*26,"Tour "+(r+1),"ax","start");}
  g+=txt(160,150,"5 tours : chaque bloc sert une fois de validation","ax","middle");return svg(g,"Validation croisée à 5 blocs",320,160)+leg('<i class="sq a"></i> validation <i class="sq k"></i> entraînement');},
 // ---------- CM2 / TD ----------
 gdcurves(){let g=ax("itérations →","J(β)");
  g+=path(x=>.9*Math.exp(-6*x)+.08,0,1,60,"fa-s")+path(x=>.9*Math.exp(-1.2*x)+.08,0,1,60,"fd")+path(x=>.12+.06*Math.exp(4.5*x)*Math.abs(Math.cos(28*x))+.3*x,0,.62,90,"fl");
  return svg(g,"Évolution de J(β) selon le taux d’apprentissage")+leg('<i class="lna"></i> η bien choisi <i class="lnd"></i> η trop petit <i class="lnk"></i> η trop grand');},
 bowl(){let g=ax("β","J(β)");g+=path(x=>3.2*(x-.5)**2+.06,0,1,60,"fl");
  const big=[.1,.86,.16,.8,.24],sm=[.18,.26,.32,.37,.41];const P=x=>[X(x),Y(3.2*(x-.5)**2+.06)];
  for(let i=0;i<big.length-1;i++){const a=P(big[i]),b=P(big[i+1]);g+='<path d="M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1]+'" class="fa-s" style="stroke-width:2.5"/>';}
  big.forEach(x=>{const p=P(x);g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" class="fa"/>';});
  sm.forEach(x=>{const p=P(x);g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" class="fk"/>';});
  return svg(g,"Pas de gradient : trop grands, ils rebondissent ; petits, ils avancent lentement")+leg('<i class="sq a"></i> η trop grand : zigzag <i class="dot"></i> η petit : lent mais sûr');},
 msemae(){let g=ax("erreur e = y − ŷ","perte");const o=.5;
  g+='<line x1="'+X(o)+'" y1="'+T+'" x2="'+X(o)+'" y2="'+B+'" class="fm"/>';
  g+=path(x=>3.6*(x-o)**2,0.02,.98,60,"fa-s")+path(x=>1.9*Math.abs(x-o),0.02,.98,60,"fd");
  return svg(g,"Perte quadratique contre perte absolue")+leg('<i class="lna"></i> MSE (e²) : explose pour les grosses erreurs <i class="lnd"></i> MAE (|e|)');},
 ridgelasso(){const one=(ox,shape,lab)=>{let g='<g transform="translate('+ox+',0)">';const cx=80,cy=112;
   g+='<path d="M'+(cx-70)+' '+cy+'H'+(cx+70)+'M'+cx+' '+(cy+70)+'V'+(cy-74)+'" class="fm"/>';
   g+=shape==="c"?'<circle cx="'+cx+'" cy="'+cy+'" r="34" class="fz"/>':'<path d="M'+cx+' '+(cy-38)+'L'+(cx+38)+' '+cy+'L'+cx+' '+(cy+38)+'L'+(cx-38)+' '+cy+'Z" class="fz"/>';
   const ex=cx+46,ey=cy-56;[14,28,42].forEach(r=>g+='<ellipse cx="'+ex+'" cy="'+ey+'" rx="'+(r*1.3)+'" ry="'+r*.8+'" transform="rotate(-25 '+ex+' '+ey+')" class="fl" style="stroke-width:1.6"/>');
   g+='<circle cx="'+ex+'" cy="'+ey+'" r="3.5" class="fk"/>'+txt(ex+6,ey-6,"β MCO","ax");
   const sx=shape==="c"?cx+20:cx,sy=shape==="c"?cy-27:cy-38;g+='<circle cx="'+sx+'" cy="'+sy+'" r="6" class="fa"/>';
   g+=txt(cx,196,lab,"ft","middle")+txt(cx+70,cy+14,"β₁","ax","end")+txt(cx+6,cy-62,"β₂","ax")+'</g>';return g;};
  return svg(one(0,"c","Ridge : disque")+one(160,"d","Lasso : losange"),"Contraintes Ridge et Lasso face aux courbes de niveau de l’erreur",320,204)+leg('<i class="sq a"></i> solution : sur un coin du losange, β₁ = 0 (Lasso)');},
 corr(){const one=(ox,rx,ry,rot,lab)=>{let g='<g transform="translate('+ox+',0)">';const cx=78,cy=86;g+='<path d="M8 '+cy+'H150M'+cx+' 160V12" class="fm"/>';
   [1,2,3].forEach(k=>g+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx*k+'" ry="'+ry*k+'" transform="rotate('+rot+' '+cx+' '+cy+')" class="fl" style="stroke-width:1.6"/>');
   return g+'<circle cx="'+cx+'" cy="'+cy+'" r="4" class="fa"/>'+txt(cx,185,lab,"ft","middle")+'</g>';};
  return svg(one(0,18,15,0,"Variables indépendantes")+one(160,26,6,-40,"Variables corrélées"),"Courbes de niveau de l’erreur",320,196)+leg("Corrélées : ellipses très allongées, beaucoup de β presque aussi bons");},
 matx(){return '<div class="mx"><span class="mxl">X =</span><table class="qtab"><thead><tr><th>1</th><th>x₁</th><th>x₂</th></tr></thead><tbody><tr><td>1</td><td>x₁₁</td><td>x₁₂</td></tr><tr><td>1</td><td>x₂₁</td><td>x₂₂</td></tr><tr><td>⋮</td><td>⋮</td><td>⋮</td></tr><tr><td>1</td><td>xₙ₁</td><td>xₙ₂</td></tr></tbody></table></div>'+leg("n lignes (observations) × (p + 1) colonnes ; ŷ = Xβ");},
 // ---------- CM3 ----------
 sigmoid(){let g=ax("z = β₀ + β₁x","σ(z)");g+='<line x1="'+L+'" y1="'+Y(.5)+'" x2="'+R+'" y2="'+Y(.5)+'" class="fm"/><line x1="'+X(.5)+'" y1="'+T+'" x2="'+X(.5)+'" y2="'+B+'" class="fm"/>';
  g+=path(x=>1/(1+Math.exp(-12*(x-.5))),0,1,80,"fa-s")+txt(L-4,Y(1)+4,"1","ax","end")+txt(L-4,Y(.5)+4,"0,5","ax","end")+txt(L-4,Y(0)+4,"0","ax","end")+txt(X(.5),B+14,"0","ax","middle");
  return svg(g,"Fonction sigmoïde")+leg("σ(z) = 1 / (1 + e⁻ᶻ) : toujours entre 0 et 1, vaut 0,5 en z = 0");},
 linlog(){let g=ax("taille de la tumeur","y");const r=rng(7);let pts="";
  [.05,.1,.14,.2,.24,.3].forEach(x=>pts+=dot(X(x),Y(0),0,4.5));[.42,.48,.55,.6,.66].forEach(x=>pts+=dot(X(x),Y(1),1));[.93,.97].forEach(x=>pts+=dot(X(x),Y(1),1));
  g+=path(x=>-.06+1.02*x,0,1,10,"fd")+path(x=>1/(1+Math.exp(-28*(x-.36))),0,1,80,"fa-s")+pts+txt(X(.95),Y(1)+18,"géantes","ax","middle");
  g+='<line x1="'+L+'" y1="'+Y(.5)+'" x2="'+R+'" y2="'+Y(.5)+'" class="fm"/>';
  return svg(g,"Régression linéaire et logistique sur des tumeurs")+leg('<i class="lnd"></i> linéaire : aplatie par les tumeurs géantes <i class="lna"></i> logistique : seuil net');},
 bce(){let g=ax("p̂ (probabilité donnée à la bonne classe)","perte −ln p̂");g+=path(x=>-Math.log(Math.max(x,.004))/5.5,.004,1,90,"fa-s");
  g+=txt(X(0)+4,B+14,"0","ax")+txt(X(1),B+14,"1","ax","middle")+txt(X(.1),Y(.62),"très sûr et faux : perte énorme","ax")+txt(X(.82),Y(.12),"juste : ≈ 0","ax","middle");
  return svg(g,"Perte d’entropie croisée");},
 // ---------- CM4 ----------
 confusion(){return '<table class="qtab"><thead><tr><th></th><th>Prédit −</th><th>Prédit +</th></tr></thead><tbody><tr><td><b>Réel −</b></td><td>VN</td><td>FP</td></tr><tr><td><b>Réel +</b></td><td>FN</td><td>VP</td></tr></tbody></table>'+leg("Précision = VP/(VP+FP) · Rappel = VP/(VP+FN) · TFP = FP/(FP+VN)");},
 roc(){let g=ax("taux de faux positifs (TFP)","taux de vrais positifs");g+='<path d="M'+X(0)+' '+Y(0)+' '+(()=>{let d="";for(let i=0;i<=40;i++){const x=i/40;d+="L"+X(x).toFixed(1)+" "+Y(1-Math.pow(1-x,4)).toFixed(1);}return d;})()+'L'+X(1)+' '+Y(0)+'Z" class="fz"/>';
  g+=path(x=>1-Math.pow(1-x,4),0,1,40,"fa-s")+path(x=>x,0,1,2,"fd")+'<circle cx="'+X(0)+'" cy="'+Y(1)+'" r="5" class="fk"/>'+txt(X(0)+10,Y(1)+18,"parfait","ax")+txt(X(.98),Y(.82),"hasard (AUC = 0,5)","ax","end")+txt(X(.55),Y(.22),"AUC = aire colorée","ax","middle");
  return svg(g,"Courbe ROC")+leg("Chaque point = un seuil. Plus la courbe colle au coin haut-gauche, meilleur est le modèle.");},
 thresh(){let g=ax("seuil de décision →","");g+=path(x=>.95-.85*x*x,0,1,50,"fa-s")+path(x=>.35+.6*Math.sqrt(x),0,1,50,"fd");
  g+='<line x1="'+X(.2)+'" y1="'+T+'" x2="'+X(.2)+'" y2="'+B+'" class="fm"/>'+txt(X(.2),B+14,"0,2","ax","middle")+'<line x1="'+X(.5)+'" y1="'+T+'" x2="'+X(.5)+'" y2="'+B+'" class="fm"/>'+txt(X(.5),B+14,"0,5","ax","middle");
  return svg(g,"Précision et rappel selon le seuil")+leg('<i class="lna"></i> rappel : baisse quand le seuil monte <i class="lnd"></i> précision : monte');},
 knn(){const r=rng(11),pts=[];for(let i=0;i<22;i++){const c=i%2,x=c?.35+r()*.6:.05+r()*.55,y=c?.3+r()*.65:.05+r()*.6;pts.push([x,y,c]);}
  const q=[.47,.47];let g='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" class="fbox"/>';
  const d=pts.map(p=>[Math.hypot(p[0]-q[0],(p[1]-q[1])),p]).sort((a,b)=>a[0]-b[0]);const rad=d[4][0]+.01;
  g+='<ellipse cx="'+X(q[0])+'" cy="'+Y(q[1])+'" rx="'+(rad*(R-L))+'" ry="'+(rad*(B-T))+'" class="fz"/>';
  pts.forEach(p=>g+=dot(X(p[0]),Y(p[1]),p[2],4.5));g+='<rect x="'+(X(q[0])-7)+'" y="'+(Y(q[1])-7)+'" width="14" height="14" class="fa" transform="rotate(45 '+X(q[0])+' '+Y(q[1])+')"/>';
  const v=d.slice(0,5).filter(x=>x[1][2]).length;
  return svg(g,"KNN : les 5 plus proches voisins votent")+leg(LEG01+' <i class="dia"></i> point à classer : '+v+' voisins sur 5 en classe 1 → classe '+(v>=3?1:0));},
 kcompare(){const r=rng(5),pts=[];for(let i=0;i<26;i++){const x=r(),y=r(),c=y>.45+.25*Math.sin(6*x)+(r()-.5)*.35?1:0;pts.push([x,y,c]);}
  const panel=(ox,t,smooth)=>{let g='<g transform="translate('+ox+',0)"><rect x="4" y="8" width="148" height="148" class="fbox"/>';
    let d="";for(let i=0;i<=40;i++){const x=i/40;const y=smooth?.5:.45+.25*Math.sin(6*x)+.16*Math.sin(37*x)+.09*Math.cos(71*x);d+=(i?"L":"M")+(6+x*144).toFixed(1)+" "+(154-Math.max(0,Math.min(1,y))*144).toFixed(1);}
    g+='<path d="'+d+'" class="fa-s" style="stroke-width:3"/>';pts.forEach(p=>g+=p[2]?'<path d="M'+(6+p[0]*144-4)+' '+(154-p[1]*144-4)+'l8 8m0-8l-8 8" class="fl" style="stroke-width:2"/>':'<circle cx="'+(6+p[0]*144)+'" cy="'+(154-p[1]*144)+'" r="3.5" class="fk"/>');
    return g+txt(78,176,t,"ft","middle")+'</g>';};
  return svg(panel(4,"k = 1 : frontière dentelée",0)+panel(164,"k très grand : trop lisse",1),"Frontière de KNN selon k",320,184)+leg("k petit : variance (sur-apprentissage) · k grand : biais (sous-apprentissage)");},
 scale(){let g=ax("texture (~10 à 40)","aire (~200 à 2 500)");const r=rng(3);
  for(let i=0;i<24;i++){const x=r(),y=r(),c=y>.5?1:0;g+=dot(X(x),Y(y),c,4);}
  g+='<path d="M'+L+' '+Y(.5)+'H'+R+'" class="fa-s" style="stroke-dasharray:8 5"/>'+txt(R-4,Y(.5)-6,"frontière KNN","ax","end");
  return svg(g,"KNN sans standardisation : seule l’aire compte")+leg("Sans standardisation, les écarts d’aire (des centaines) écrasent ceux de texture (quelques unités) : frontière horizontale.");},
 // ---------- CM5 ----------
 svm(){let g='<defs><clipPath id="svmc"><rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'"/></clipPath></defs><rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" class="fbox"/>';const a=-.9;const line=(o,cls)=>{const y0=.95+o,y1=.95+a+o;return '<path d="M'+X(0)+' '+Y(y0)+'L'+X(1)+' '+Y(y1)+'" class="'+cls+'"/>';};
  g+='<g clip-path="url(#svmc)">'+line(0,"fa-s")+line(.17,"fd")+line(-.17,"fd")+'</g>';
  [[.1,.2],[.25,.12],[.18,.45,1],[.4,.2],[.08,.6],[.33,.42]].forEach(p=>{g+=dot(X(p[0]),Y(p[1]),0,5);if(p[2])g+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="10" class="fsv"/>';});
  [[.7,.75],[.85,.6],[.62,.92],[.9,.9],[.6,.52,1],[.78,.38,1]].forEach(p=>{g+=dot(X(p[0]),Y(p[1]),1);if(p[2])g+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="10" class="fsv"/>';});
  return svg(g,"SVM : hyperplan, marge et vecteurs de support")+leg('<i class="lna"></i> frontière <i class="lnd"></i> bords de la marge · cerclés : vecteurs de support');},
 hinge(){let g=ax("y·f(x)","perte");g+='<line x1="'+X(.5)+'" y1="'+T+'" x2="'+X(.5)+'" y2="'+B+'" class="fm"/><line x1="'+X(.7)+'" y1="'+T+'" x2="'+X(.7)+'" y2="'+B+'" class="fm"/>';
  g+=path(x=>x<.7?(.7-x)*1.3:0,0,1,40,"fa-s")+txt(X(.5),B+14,"0","ax","middle")+txt(X(.7),B+14,"1","ax","middle")+txt(X(.85),Y(.12),"perte nulle","ax","middle")+txt(X(.22),Y(.95),"mal classé","ax","middle");
  return svg(g,"Hinge loss")+leg("max(0, 1 − y·f(x)) : nulle au-delà de la marge, linéaire sinon");},
 cmargin(){const panel=(ox,t,w)=>{let g='<g transform="translate('+ox+',0)"><rect x="4" y="8" width="148" height="148" class="fbox"/>';
   const ln=o=>'<path d="M'+(6)+' '+(30+o)+'L150 '+(130+o)+'" class="'+(o?"fd":"fa-s")+'"/>';g+=ln(0)+ln(-w)+ln(w);
   [[30,110],[50,135],[20,80],[70,120],[96,104]].forEach(p=>g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" class="fk"/>');
   [[110,40],[130,70],[90,30],[60,48]].forEach(p=>g+='<path d="M'+(p[0]-4)+' '+(p[1]-4)+'l8 8m0-8l-8 8" class="fl" style="stroke-width:2"/>');
   return g+txt(78,176,t,"ft","middle")+'</g>';};
  return svg(panel(4,"C petit : marge large",30)+panel(164,"C grand : marge étroite",9),"Effet de C sur la marge",320,184)+leg("C grand : peu d’erreurs tolérées → marge étroite, risque de sur-apprentissage");},
 kernel(){let g='<g>'+'<path d="M10 70H150" class="fm"/>';const xs=[-3,-2.4,-1.8,-1,-.5,0,.5,1,1.8,2.4,3];
  xs.forEach(x=>{const c=Math.abs(x)>1.5?1:0;g+=dot(80+x*21,70,c,4);});g+=txt(80,100,"1D : pas séparable","ft","middle")+'</g>';
  g+='<g transform="translate(166,0)"><path d="M6 150H150M78 156V10" class="fm"/>';xs.forEach(x=>{const c=Math.abs(x)>1.5?1:0;g+=dot(78+x*21,150-x*x*14,c,4);});
  g+='<path d="M6 '+(150-2.4*14)+'H150" class="fa-s"/>'+txt(78,176,"2D : une droite suffit","ft","middle")+txt(150,144,"x","ax","end")+txt(84,18,"x²","ax","start")+'</g>';
  return svg(g,"Astuce du noyau : on plonge les données dans un espace plus grand",320,184);},
 gamma(){const r=rng(9),pts=[];for(let i=0;i<18;i++){const x=r(),y=r();pts.push([x,y,(x-.5)**2+(y-.5)**2<.09?1:0]);}
  const panel=(ox,t,small)=>{let g='<g transform="translate('+ox+',0)"><rect x="4" y="8" width="148" height="148" class="fbox"/>';
    if(small)g+='<circle cx="78" cy="82" r="47" class="fz"/>';else pts.filter(p=>p[2]).forEach(p=>g+='<circle cx="'+(6+p[0]*144)+'" cy="'+(154-p[1]*144)+'" r="11" class="fz"/>');
    pts.forEach(p=>g+=p[2]?'<path d="M'+(6+p[0]*144-4)+' '+(154-p[1]*144-4)+'l8 8m0-8l-8 8" class="fl" style="stroke-width:2"/>':'<circle cx="'+(6+p[0]*144)+'" cy="'+(154-p[1]*144)+'" r="3.5" class="fk"/>');
    return g+txt(78,176,t,"ft","middle")+'</g>';};
  return svg(panel(4,"γ petit : zone lisse",1)+panel(164,"γ très grand : îlots",0),"Effet de γ (noyau RBF)",320,184)+leg("γ grand : chaque point a sa bulle → sur-apprentissage");},
 moonsq(){let g='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" class="fbox"/>';
  for(let i=0;i<=12;i++){const t=Math.PI*i/12;g+=dot(X(.12+.3*(1-Math.cos(t))),Y(.35+.45*Math.sin(t)),0,4);g+=dot(X(.42+.3*(1-Math.cos(t))),Y(.62-.45*Math.sin(t)),1);}
  return svg(g,"Deux croissants imbriqués")+leg(LEG01);},
 scaleq(){let g=ax("texture (~10 à 40)","aire (~200 à 2 500)");const r=rng(3);
  for(let i=0;i<24;i++){const x=r(),y=r(),c=y>.5?1:0;g+=dot(X(x),Y(y),c,4);}
  return svg(g,"Tumeurs selon la texture et l’aire, non standardisées")+leg(LEG01);},
 moons(){let g='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" class="fbox"/>';
  for(let i=0;i<=12;i++){const t=Math.PI*i/12;g+=dot(X(.12+.3*(1-Math.cos(t))),Y(.35+.45*Math.sin(t)),0,4);g+=dot(X(.42+.3*(1-Math.cos(t))),Y(.62-.45*Math.sin(t)),1);}
  g+='<path d="M'+X(.05)+' '+Y(.15)+'L'+X(.95)+' '+Y(.85)+'" class="fd"/>';
  let d="";for(let i=0;i<=40;i++){const x=i/40;d+=(i?"L":"M")+X(.04+x*.92)+" "+Y(.49+.2*Math.cos(Math.PI*(x*1.6-.25)));}g+='<path d="'+d+'" class="fa-s"/>';
  return svg(g,"Deux croissants imbriqués")+leg(LEG01+' · <i class="lnd"></i> SVM linéaire <i class="lna"></i> SVM RBF');},
 // ---------- CM6 ----------
 rects(){let g='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" class="fbox"/>';
  g+='<rect x="'+X(.55)+'" y="'+T+'" width="'+(R-X(.55))+'" height="'+(Y(.4)-T)+'" class="fz"/><rect x="'+L+'" y="'+T+'" width="'+(X(.55)-L)+'" height="'+(Y(.75)-T)+'" class="fz"/>';
  g+='<path d="M'+X(.55)+' '+T+'V'+B+'M'+X(.55)+' '+Y(.4)+'H'+R+'M'+L+' '+Y(.75)+'H'+X(.55)+'" class="fa-s"/>';
  const r=rng(4);for(let i=0;i<26;i++){const x=r(),y=r(),c=(x>.55&&y>.4)||(x<=.55&&y>.75)?1:0;g+=dot(X(x),Y(y),c,4);}
  g+=txt(X(.55),B+14,"x₁ ≥ s₁ ?","ax","middle")+txt(R,Y(.4)-4,"x₂ ≥ s₂ ?","ax","end");
  return svg(g,"Frontière d’un arbre : des rectangles")+leg("Chaque question coupe une seule variable : frontières parallèles aux axes.");},
 ginicurve(){let g=ax("proportion p de la classe 1 dans le nœud","Gini");g+=path(x=>2*x*(1-x)/.5*.9,0,1,60,"fa-s");
  g+=txt(X(0),B+14,"0","ax","middle")+txt(X(.5),B+14,"0,5","ax","middle")+txt(X(1),B+14,"1","ax","middle")+txt(L-4,Y(.9)+4,"0,5","ax","end")+txt(X(.5),Y(.9)-6,"mélange maximal","ax","middle")+txt(X(.04),Y(.08),"pur","ax","start")+txt(X(.96),Y(.08),"pur","ax","end");
  return svg(g,"Indice de Gini d’un nœud à deux classes")+leg("Gini = 1 − p² − (1 − p)² : 0 si le nœud est pur, 0,5 au maximum");},
 depth(){let g=ax("profondeur max de l’arbre →","accuracy");g+=path(x=>.6+.4*(1-Math.exp(-5*x)),0,1,50,"fd")+path(x=>.6+.3*(1-Math.exp(-6*x))-.18*Math.max(0,x-.35)**1.3,0,1,50,"fa-s");
  g+='<line x1="'+X(.35)+'" y1="'+T+'" x2="'+X(.35)+'" y2="'+B+'" class="fm"/>'+txt(X(.35),B+14,"bon choix","ax","middle")+txt(X(.82),Y(.98)+14,"feuilles pures","ax","middle");
  return svg(g,"Accuracy d’entraînement et de test selon la profondeur")+leg('<i class="lnd"></i> entraînement (→ 100 %) <i class="lna"></i> test');},
 forest(){let g="";const tree=(x,y,c)=>'<path d="M'+x+' '+(y-16)+'l-14 22h28z" class="'+(c?"fa":"fk2")+'"/><rect x="'+(x-2)+'" y="'+(y+6)+'" width="4" height="8" class="fk"/>';
  g+='<rect x="120" y="4" width="80" height="24" class="fk"/>'+txt(160,21,"Données","ft fw","middle");
  [40,107,173,240].forEach((x,i)=>{g+='<path d="M160 28L'+x+' 52" class="fm"/>'+txt(x,64,"tirage "+(i+1),"ax","middle")+tree(x,92,i!==2)+txt(x,124,i!==2?"classe 1":"classe 0","ax","middle")+'<path d="M'+x+' 130L160 150" class="fm"/>';});
  g+='<rect x="100" y="150" width="120" height="26" class="fa"/>'+txt(160,168,"Vote : classe 1","ft","middle");
  return svg(g,"Forêt aléatoire : des arbres sur des tirages différents, puis un vote",320,184);},
 boost(){let g="";[0,1,2].forEach(i=>{const x=8+i*106;g+='<rect x="'+x+'" y="36" width="92" height="52" class="'+(i===2?"fa":"fk2")+'"/>'+txt(x+46,56,"arbre "+(i+1),"ft","middle")+txt(x+46,74,["petit arbre","corrige 1","corrige 1 + 2"][i],i===2?"ft":"ax","middle");if(i<2)g+='<path d="M'+(x+92)+' 62h12" class="fa-s"/><path d="M'+(x+106)+' 62l-7 -4v8z" class="fk"/>';});
  g+=txt(160,120,"Prédiction = somme des arbres","ft","middle");return svg(g,"Boosting : des arbres en série",320,132);}
};
return F;})();
